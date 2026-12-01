import { useMemo, useState } from 'react'
import { getCurrentMonthLabel, isInCurrentMonth, todayISO } from './lib/format.js'
import { loadEntries, saveEntries } from './lib/storage.js'
import SpendingForm from './components/SpendingForm.jsx'
import MonthSummary from './components/MonthSummary.jsx'
import EntryList from './components/EntryList.jsx'

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `entry-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function App() {
  const [entries, setEntries] = useState(() => loadEntries())
  const [editingId, setEditingId] = useState(null)

  function commit(nextEntries) {
    setEntries(nextEntries)
    saveEntries(nextEntries)
  }

  function addEntry(values) {
    commit([{ id: createId(), ...values }, ...entries])
  }

  function updateEntry(id, values) {
    commit(entries.map((entry) => (entry.id === id ? { ...entry, ...values } : entry)))
    setEditingId(null)
  }

  function deleteEntry(id) {
    commit(entries.filter((entry) => entry.id !== id))
    setEditingId((current) => (current === id ? null : current))
  }

  const monthEntries = useMemo(
    () => entries.filter((entry) => isInCurrentMonth(entry.date)),
    [entries],
  )

  const total = useMemo(
    () => monthEntries.reduce((sum, entry) => sum + entry.amount, 0),
    [monthEntries],
  )

  const byCategory = useMemo(() => {
    const result = {}
    for (const entry of monthEntries) {
      result[entry.category] = (result[entry.category] ?? 0) + entry.amount
    }
    return result
  }, [monthEntries])

  const editingEntry = entries.find((entry) => entry.id === editingId) ?? null

  return (
    <main className="app">
      <header className="app-header">
        <h1 className="app-title">My Spending</h1>
        <p className="app-month">{getCurrentMonthLabel()}</p>
      </header>

      <SpendingForm
        onAdd={addEntry}
        onUpdate={updateEntry}
        editingEntry={editingEntry}
        onCancelEdit={() => setEditingId(null)}
        suggestDate={todayISO}
      />
      <MonthSummary total={total} byCategory={byCategory} />
      <EntryList
        entries={monthEntries}
        editingId={editingId}
        onEdit={setEditingId}
        onDelete={deleteEntry}
      />
    </main>
  )
}

export default App
