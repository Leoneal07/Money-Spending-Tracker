import { formatCurrency } from '../lib/format.js'

function MonthSummary({ total, byCategory }) {
  const rows = Object.entries(byCategory)
  const maxValue = rows.reduce((max, [, value]) => Math.max(max, value), 0)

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
          {rows.map(([category, value]) => {
            const percent = maxValue > 0 ? (value / maxValue) * 100 : 0
            return (
              <li key={category} className="breakdown-row">
                <div className="breakdown-head">
                  <span className="breakdown-name">{category}</span>
                  <span className="breakdown-value">{formatCurrency(value)}</span>
                </div>
                <div className="breakdown-track" aria-hidden="true">
                  <div className="breakdown-bar" style={{ width: `${percent}%` }} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default MonthSummary
