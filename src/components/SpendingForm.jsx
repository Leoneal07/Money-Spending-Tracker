import { useState } from 'react'
import { CATEGORIES } from '../lib/categories.js'

function blankValues() {
  return {
    amount: '',
    category: CATEGORIES[0],
    note: '',
    date: '',
    error: '',
  }
}

function valuesFromEntry(entry) {
  return {
    amount: String(entry.amount),
    category: entry.category,
    note: entry.note,
    date: entry.date,
    error: '',
  }
}

function SpendingForm({ onAdd, onUpdate, editingEntry, onCancelEdit, suggestDate }) {
  const isEditing = Boolean(editingEntry)
  const [values, setValues] = useState(() => blankValues())

  function setField(field) {
    return (value) => setValues((current) => ({ ...current, [field]: value }))
  }

  const effectiveValues = isEditing ? valuesFromEntry(editingEntry) : values

  function resetForm() {
    setValues(blankValues())
  }

  function handleSubmit(event) {
    event.preventDefault()
    const parsed = Number(effectiveValues.amount)

    if (!String(effectiveValues.amount).trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setValues((current) => ({ ...current, error: 'Enter an amount greater than 0.' }))
      return
    }

    const entry = {
      amount: parsed,
      category: effectiveValues.category,
      note: effectiveValues.note.trim(),
      date: effectiveValues.date || suggestDate(),
    }

    if (isEditing) {
      onUpdate(editingEntry.id, entry)
    } else {
      onAdd(entry)
    }

    resetForm()
  }

  function handleCancel() {
    resetForm()
    onCancelEdit()
  }

  function updateField(field) {
    const setter = setField(field)
    return (event) => setter(event.target.value)
  }

  const { amount, category, note, date, error } = effectiveValues

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">{isEditing ? 'Edit expense' : 'Add an expense'}</h2>

      <div className="field">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={updateField('amount')}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'amount-error' : undefined}
        />
        {error && (
          <p className="field-error" id="amount-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={category}
          onChange={updateField('category')}
        >
          {CATEGORIES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="note">What it was for</label>
        <input
          id="note"
          name="note"
          type="text"
          placeholder="e.g. lunch with friends"
          value={note}
          onChange={updateField('note')}
        />
      </div>

      <div className="field">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={date}
          onChange={updateField('date')}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save changes' : 'Add expense'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-ghost" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default SpendingForm
