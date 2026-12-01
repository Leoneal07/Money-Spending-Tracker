import { formatCurrency, formatEntryDate } from '../lib/format.js'

function EntryRow({ entry, isEditing, onEdit, onDelete }) {
  return (
    <li className={isEditing ? 'entry entry--editing' : 'entry'}>
      <div className="entry-main">
        <span className="entry-note">{entry.note || 'No description'}</span>
        <span className="entry-meta">
          <span className="entry-chip">{entry.category}</span>
          <span className="entry-date">{formatEntryDate(entry.date)}</span>
        </span>
      </div>
      <div className="entry-actions">
        <span className="entry-amount">{formatCurrency(entry.amount)}</span>
        <div className="entry-buttons">
          <button type="button" className="link-btn" onClick={() => onEdit(entry.id)}>
            Edit
          </button>
          <button type="button" className="link-btn link-btn--danger" onClick={() => onDelete(entry.id)}>
            Delete
          </button>
        </div>
      </div>
    </li>
  )
}

export default EntryRow
