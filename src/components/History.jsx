import { useState } from 'react'

const types = ['all', 'income', 'expense']

function History({ income, expenses }) {
  const [filter, setFilter] = useState('all')
  const [month, setMonth] = useState(() => new Date().toLocaleDateString('en-CA').slice(0, 7))
  const [day, setDay] = useState('')

  const all = [
    ...income.map((item) => ({ ...item, type: 'income', title: item.source })),
    ...expenses.map((item) => ({ ...item, type: 'expense', title: item.name })),
  ].filter((item) => filter === 'all' || item.type === filter)

  const rows = all
    .filter((item) => !day || item.date === day)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))

  const [year, mon] = month.split('-').map(Number)
  const blanks = (new Date(year, mon - 1, 1).getDay() + 6) % 7 // week starts Monday
  const days = new Date(year, mon, 0).getDate()

  return (
    <section className="list-card">
      <h2 className="section-title">Transaction history</h2>
      <div className="segment">
        <i style={{ transform: `translateX(${types.indexOf(filter) * 100}%)` }} />
        {types.map((type) => (
          <button key={type} className={filter === type ? 'on' : ''} onClick={() => setFilter(type)}>
            {type[0].toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      <input className="form-input" type="month" value={month} onChange={(e) => { if (e.target.value) { setMonth(e.target.value); setDay('') } }} />
      <div className="calendar">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((name) => <small key={name}>{name}</small>)}
        {Array.from({ length: blanks }, (_, i) => <span key={'b' + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const date = `${month}-${String(i + 1).padStart(2, '0')}`
          const marked = all.some((item) => item.date === date)
          return (
            <button key={date} className={`${day === date ? 'on' : ''} ${marked ? 'marked' : ''}`} onClick={() => setDay(day === date ? '' : date)}>
              {i + 1}
            </button>
          )
        })}
      </div>
      <p className="empty-text">{day ? `Showing ${day}. Tap it again to see all.` : 'Tap a date to see that day.'}</p>
      <ul key={filter + day} className="expense-list history-list">
        {rows.map((item) => (
          <li key={item.id} className="expense-item">
            <div className="expense-info">
              <span className="expense-name">{item.title}</span>
              <div className="expense-meta">{item.date || 'No date'} · {item.type}</div>
            </div>
            <span className="expense-amount">{item.type === 'income' ? '+' : '−'}₹{Number(item.amount).toLocaleString('en-IN')}</span>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="empty-state">No transactions</p>}
    </section>
  )
}

export default History
