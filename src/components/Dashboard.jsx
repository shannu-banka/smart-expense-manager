import { categories } from './categories.js'

function Dashboard({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0)
  const byCategory = {}
  expenses.forEach((item) => {
    byCategory[item.category] = (byCategory[item.category] ?? 0) + Number(item.amount)
  })

  return (
    <section className="dashboard">
      <div className="total-card">
        <span className="total-label">Total spent</span>
        <span className="total-amount">₹{total.toLocaleString('en-IN')}</span>
      </div>
      <div className="category-grid">
        {Object.entries(byCategory).map(([key, amount]) => (
          <div key={key} className="category-card">
            <span className="category-name">
              <span className="category-dot" data-category={categories[key]}></span>
              {categories[key]}
            </span>
            <span className="category-amount">₹{amount.toLocaleString('en-IN')}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Dashboard
