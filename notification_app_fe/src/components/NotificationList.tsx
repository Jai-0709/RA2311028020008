import type { Notification } from '../App'

interface ListProps {
  notifications: Notification[]
  onToggleRead: (id: string) => void
}

const NotificationList = ({ notifications, onToggleRead }: ListProps) => {
  if (notifications.length === 0) {
    return <p className="status">Nothing to show right now.</p>
  }

  return (
    <ul className="notification-list">
      {notifications.map((n) => {
        const isRead = n.read ? ' read' : ''
        
        return (
          <li
            key={n.ID}
            className={`notification-card${isRead}`}
            onClick={() => onToggleRead(n.ID)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onToggleRead(n.ID)
              }
            }}
          >
            <div className="notification-meta">
              <span className="notification-type">{n.Type}</span>
              <span>{n.Timestamp}</span>
            </div>
            <p className="notification-message">{n.Message}</p>
          </li>
        )
      })}
    </ul>
  )
}

export default NotificationList

