import { useState } from 'react'

// local date as YYYY-MM-DD (toISOString would use UTC and can give yesterday)
const toText = (d) => d.toLocaleDateString('en-CA')
const day = (y, m, d) => toText(new Date(y, m, d))

// first and last day of a period; back = 1 means the previous one
function getRange(budget, back = 0) {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const d = now.getDate()
  if (budget.period === 'custom') return [budget.from, budget.to]
  if (budget.period === 'daily') return [day(y, m, d - back), day(y, m, d - back)]
  if (budget.period === 'weekly') {
    const monday = d - ((now.getDay() + 6) % 7) - back * 7
    return [day(y, m, monday), day(y, m, monday + 6)]
  }
  return [day(y, m - back, 1), day(y, m - back + 1, 0)]
}

function spentBetween(expenses, [from, to]) {
  return expenses
    .filter((item) => item.date >= from && item.date <= to)
    .reduce((sum, item) => sum + Number(item.amount), 0)
}

const money = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })

function Notice({ bad, children }) {
  return (
    <p role={bad ? 'alert' : 'status'} style={{ marginTop: 12, padding: 12, borderRadius: 8,
      background: bad ? 'var(--danger-soft)' : 'var(--accent-soft)',
      color: bad ? 'var(--danger)' : 'var(--accent)' }}>
      {children}
    </p>
  )
}

function Budget({ expenses, budget, onSave }) {
  const [limit, setLimit] = useState(budget?.limit ?? '')
  const [period, setPeriod] = useState(budget?.period ?? 'weekly')
  const [from, setFrom] = useState(budget?.from ?? '')
  const [to, setTo] = useState(budget?.to ?? '')

  function handleSubmit(e) {
    e.preventDefault()
    onSave({ limit, period, from, to, since: toText(new Date()) })
  }

  let message = null
  if (budget) {
    const max = Number(budget.limit)
    const range = getRange(budget)
    const spent = spentBetween(expenses, range)
    const today = toText(new Date())
    const ended = budget.period === 'custom' && budget.to < today
    const previous = budget.period === 'custom' ? null : getRange(budget, 1)
    // praise the last period only if the limit existed for all of it
    const keptLast = previous && budget.since <= previous[0] && spentBetween(expenses, previous) <= max

    message = (
      <>
        {spent > max ? (
          <Notice bad>Limit exceeded by {money(spent - max)}. Spent {money(spent)} of {money(max)}.</Notice>
        ) : ended ? (
          <Notice>Good job! You stayed within your limit and kept {money(max - spent)}.</Notice>
        ) : (
          <Notice>{money(max - spent)} left. Spent {money(spent)} of {money(max)}.</Notice>
        )}
        <div className="progress">
          <div style={{ width: Math.min((spent / max) * 100, 100) + '%',
            background: spent > max ? '#d64545' : spent > max * 0.75 ? '#e0a100' : '#2d8a5f' }} />
        </div>
        <p className="empty-text">{range[0]} to {range[1]}</p>
        {keptLast && <Notice>Good job! You stayed within your limit last time.</Notice>}
      </>
    )
  }

  return (
    <section className="list-card" style={{ marginTop: 24 }}>
      <h2 className="section-title">Spending limit</h2>
      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input className="form-input" type="number" min="1" placeholder="Limit amount" value={limit} onChange={(e) => setLimit(e.target.value)} required />
          <select className="form-input" value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        {period === 'custom' && (
          <div className="form-row">
            <input className="form-input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} required />
            <input className="form-input" type="date" min={from} value={to} onChange={(e) => setTo(e.target.value)} required />
          </div>
        )}
        <div className="form-actions">
          <button className="btn btn-primary">Save Limit</button>
          {budget && <button type="button" className="btn btn-secondary" onClick={() => onSave(null)}>Remove</button>}
        </div>
      </form>
      {message}
    </section>
  )
}

export default Budget
