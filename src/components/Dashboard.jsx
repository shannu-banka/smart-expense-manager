function Dashboard({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0)

  const byCategory = {}
  expenses.forEach((item) => {
    byCategory[item.category] = (byCategory[item.category] ?? 0) + Number(item.amount)
  })

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total spent: ₹{total}</p>
      <ul>
        {Object.entries(byCategory).map(([category, amount]) => (
          <li key={category}>{category}: ₹{amount}</li>
        ))}
      </ul>
    </div>
  )
}

export default Dashboard