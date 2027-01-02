function Summary({ income, expenses }) {
  const sum = (list) => list.reduce((total, item) => total + Number(item.amount), 0)
  const earned = sum(income)
  const spent = sum(expenses)
  // round to paise to avoid results like 0.30000000000000004
  const balance = Math.round((earned - spent) * 100) / 100

  const cards = [
    ['Income', earned],
    ['Spent', spent],
    ['Balance', balance],
  ]

  return (
    <div className="category-grid" style={{ marginTop: 16 }}>
      {cards.map(([label, value]) => (
        <div key={label} className="category-card">
          <span className="category-name">{label}</span>
          <span className="category-amount">₹{value.toLocaleString('en-IN')}</span>
        </div>
      ))}
    </div>
  )
}

export default Summary
