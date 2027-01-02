import { categories } from './categories'

const colors = { food: '#e8890c', health: '#2d8a5f', education: '#3b6fd8', entertainment: '#9b4dca', other: '#8a948e' }

function Chart({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0)
  if (total === 0) return null

  let start = 0
  const parts = Object.keys(categories).map((key) => {
    const amount = expenses.filter((item) => item.category === key).reduce((sum, item) => sum + Number(item.amount), 0)
    const from = start
    start += (amount / total) * 100
    return { key, from, to: start, percent: Math.round((amount / total) * 100) }
  }).filter((part) => part.to > part.from)

  const gradient = parts.map((p) => `${colors[p.key]} ${p.from}% ${p.to}%`).join(', ')

  return (
    <section className="list-card chart-card">
      <div className="donut" style={{ background: `conic-gradient(${gradient})` }} />
      <ul>
        {parts.map((p) => (
          <li key={p.key}><span style={{ background: colors[p.key] }} />{categories[p.key]} {p.percent}%</li>
        ))}
      </ul>
    </section>
  )
}

export default Chart
