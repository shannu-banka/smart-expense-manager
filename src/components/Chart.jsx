import { useState } from 'react'
import { categories } from './categories'

const colors = { food: '#e8890c', transport: '#0e9aa7', utilities: '#c0497a', health: '#2d8a5f', education: '#3b6fd8', entertainment: '#9b4dca', other: '#8a948e' }

function Chart({ expenses }) {
  const [picked, setPicked] = useState(null)
  const sum = (list) => list.reduce((total, item) => total + Number(item.amount), 0)
  const total = sum(expenses)
  if (total === 0) return null

  let start = 0
  const parts = Object.keys(categories).map((key) => {
    const amount = sum(expenses.filter((item) => item.category === key))
    const from = start
    start += (amount / total) * 100
    return { key, amount, from, to: start }
  }).filter((part) => part.amount > 0)

  const active = parts.find((p) => p.key === picked)
  const toggle = (key) => setPicked(key === picked ? null : key)
  const gradient = parts.map((p) => `${colors[p.key]}${active && p !== active ? '33' : ''} ${p.from}% ${p.to}%`).join(', ')

  // turn the click position into a percentage around the circle
  function handleClick(e) {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left - box.width / 2
    const y = e.clientY - box.top - box.height / 2
    const percent = ((Math.atan2(x, -y) / (2 * Math.PI)) * 100 + 100) % 100
    const hit = parts.find((p) => percent >= p.from && percent < p.to)
    if (hit) toggle(hit.key)
  }

  return (
    <section className="list-card chart-card">
      <div className="donut-box">
        <div className="donut" onClick={handleClick} style={{ background: `conic-gradient(${gradient})` }} />
        <strong>₹{(active ? active.amount : total).toLocaleString('en-IN')}</strong>
      </div>
      <div>
        {parts.map((p) => (
          <button key={p.key} className={p === active ? 'legend on' : 'legend'} onClick={() => toggle(p.key)}>
            <span style={{ background: colors[p.key] }} />
            {categories[p.key]} {Math.round((p.amount / total) * 100)}%
          </button>
        ))}
      </div>
    </section>
  )
}

export default Chart
