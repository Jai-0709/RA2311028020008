import type { Notification } from '../App'

interface Props {
  value: 'All' | Notification['Type']
  onChange: (val: 'All' | Notification['Type']) => void
}

const Filter = ({ value, onChange }: Props) => {
  return (
    <div className="filter">
      <label htmlFor="notif-filter">Filter by type</label>
      <select
        id="notif-filter"
        value={value}
        onChange={(e) => onChange(e.target.value as Props['value'])}
      >
        <option value="All">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>
    </div>
  )
}

export default Filter

