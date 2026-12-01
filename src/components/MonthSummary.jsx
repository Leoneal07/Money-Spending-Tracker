import { formatCurrency } from '../lib/format.js'

function MonthSummary({ total, byCategory }) {
  const rows = Object.entries(byCategory)

  return (
    <section className="card summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="card-title">
        This month total
      </h2>
      <p className="summary-total">{formatCurrency(total)}</p>

      {rows.length === 0 ? (
        <p className="summary-hint">No categories yet — add an expense to see the breakdown.</p>
      ) : (
        <ul className="breakdown">
          {rows.map(([category, value]) => (
            <li key={category} className="breakdown-row">
              <span className="breakdown-name">{category}</span>
              <span className="breakdown-value">{formatCurrency(value)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MonthSummary
