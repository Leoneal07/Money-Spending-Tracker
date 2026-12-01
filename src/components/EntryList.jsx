import EmptyState from './EmptyState.jsx'
import EntryRow from './EntryRow.jsx'

function EntryList({ entries, editingId, onEdit, onDelete }) {
  return (
    <section className="card list" aria-labelledby="list-title">
      <h2 id="list-title" className="card-title">
        This month
      </h2>
      {entries.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="entry-list">
          {entries.map((entry) => (
            <EntryRow
              key={entry.id}
              entry={entry}
              isEditing={entry.id === editingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default EntryList
