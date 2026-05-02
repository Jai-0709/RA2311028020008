// campus notification system logic
import { useEffect, useMemo, useState } from 'react'
import NotificationList from './components/NotificationList'
import Filter from './components/Filter'
import './App.css'

export type Notification = {
  ID: string
  Type: 'Event' | 'Result' | 'Placement'
  Message: string
  Timestamp: string
  read?: boolean
}

const API_URL = 'http://20.207.122.201/evaluation-service/notifications'
const TOKEN = 'YOUR_ACCESS_TOKEN'

const priorityRank: Record<Notification['Type'], number> = {
  Placement: 1,
  Result: 2,
  Event: 3,
}

const fallbackNotifications: Notification[] = [
  {
    ID: 'F-1',
    Type: 'Placement',
    Message: 'Placement drive starts Monday at 10 AM.',
    Timestamp: '2026-05-02T10:00:00.000Z',
    read: false,
  },
  {
    ID: 'F-2',
    Type: 'Result',
    Message: 'Semester results are published on the portal.',
    Timestamp: '2026-05-01T18:30:00.000Z',
    read: false,
  },
  {
    ID: 'F-3',
    Type: 'Event',
    Message: 'Tech talk in Auditorium A at 3 PM.',
    Timestamp: '2026-05-01T09:15:00.000Z',
    read: false,
  },
]

type RawNotification = {
  id?: string
  ID?: string
  type?: Notification['Type']
  Type?: Notification['Type']
  message?: string
  Message?: string
  timestamp?: string
  Timestamp?: string
}

const cleanData = (data: RawNotification[]): Notification[] => {
  return data.map((item, index) => ({
    ID: item.ID ?? item.id ?? String(index + 1),
    Type: item.Type ?? item.type ?? 'Event',
    Message: item.Message ?? item.message ?? 'No message',
    Timestamp: item.Timestamp ?? item.timestamp ?? new Date().toISOString(),
    read: false,
  }))
}

function App() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filter, setFilter] = useState<'All' | Notification['Type']>('All')
  const [showTop10, setShowTop10] = useState(false)
  const [status, setStatus] = useState('Loading...')

  useEffect(() => {
    let active = true

    const getNotifications = async () => {
      try {
        const res = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        })

        if (!res.ok) {
          throw new Error(`Failed with status: ${res.status}`)
        }

        const data = (await res.json()) as RawNotification[]
        const readyData = cleanData(data)

        if (active) {
          setNotifications(readyData)
          setStatus(readyData.length ? '' : 'Nothing found at the moment.')
        }
      } catch (err) {
        if (active) {
          const msg = err instanceof Error ? err.message : 'Error fetching data'
          setStatus(`Offline mode. ${msg}`)
          setNotifications(fallbackNotifications)
        }
      }
    }

    getNotifications()

    return () => {
      active = false
    }
  }, [])

  const sortedList = useMemo(() => {
    return [...notifications].sort((a, b) => {
      const diff = priorityRank[a.Type] - priorityRank[b.Type]
      if (diff !== 0) return diff

      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime()
    })
  }, [notifications])

  const filteredList = useMemo(() => {
    if (filter === 'All') return sortedList
    return sortedList.filter((n) => n.Type === filter)
  }, [filter, sortedList])

  const finalItems = showTop10 ? filteredList.slice(0, 10) : filteredList

  const toggleReadStatus = (id: string) => {
    setNotifications((old) =>
      old.map((n) => (n.ID === id ? { ...n, read: !n.read } : n)),
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Campus Alerts</h1>
        <p>Your daily campus updates in one place.</p>
      </header>

      <section className="controls">
        <Filter value={filter} onChange={setFilter} />
        <button
          type="button"
          className={showTop10 ? 'active' : ''}
          onClick={() => setShowTop10(!showTop10)}
        >
          {showTop10 ? 'Showing 10' : 'Show All'}
        </button>
      </section>

      {status && <p className="status">{status}</p>}

      <NotificationList
        notifications={finalItems}
        onToggleRead={toggleReadStatus}
      />
    </div>
  )
}

export default App

