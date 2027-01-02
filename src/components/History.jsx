import { useState } from 'react'

function History({ income, expenses }) {
  const [filter, setFilter] = useState('all')

  const all = [
    ...income.map((item) => ({ ...item, type: 'income', title: item.source })),
    ...expenses.map((item) => ({ ...item, type: 'expense', title: item.name })),
  ]
  // newest first; entries without a date go to the bottom
  const rows = all
    .filter((item) => filter === 'all' || item.type === filter)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))

  return (
    <section className="list-card" style={{ marginTop: 24 }}>
      <h2 className="section-title">Transaction history</h2>
      <div className="form-actions">
        {['all', 'income', 'expense'].map((type) => (
          <button key={type} className={filter === type ? 'btn btn-primary' : 'btn btn-secondary'} onClick={() => setFilter(type)}>
            {type[0].toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      {rows.length === 0 ? (
        <p className="empty-state">No transactions yet</p>
      ) : (
        <ul key={filter} className="expense-list history-list">
          {rows.map((item) => (
            <li key={item.id} className="expense-item">
              <div className="expense-info">
                <span className="expense-name">{item.title}</span>
                <div className="expense-meta">{item.date || 'No date'} · {item.type}</div>
              </div>
              <span className="expense-amount">
                {item.type === 'income' ? '+' : '−'}₹{Number(item.amount).toLocaleString('en-IN')}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default History
