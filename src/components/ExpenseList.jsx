import { categories } from './categories.js'

function ExpenseList({ expenses, onDelete, onEdit }) {
  return (
    <section className="list-card">
      <h2 className="section-title">Expenses</h2>
      {expenses.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">No expenses yet</p>
          <p className="empty-text">Add your first one using the form.</p>
        </div>
      ) : (
        <ul className="expense-list">
          {expenses.map((item) => (
            <li key={item.id} className="expense-item">
              <div className="expense-info">
                <span className="expense-name">{item.name}</span>
                <div className="expense-meta">
                  <span className="category-badge" data-category={categories[item.category]}>{categories[item.category]}</span>
                  <span>{item.date}</span>
                </div>
              </div>
              <div className="expense-right">
                <span className="expense-amount">₹{item.amount}</span>
                <div className="expense-actions">
                  <button className="btn-ghost" onClick={() => onEdit(item)}>Edit</button>
                  <button className="btn-ghost btn-delete" onClick={() => onDelete(item.id)}>Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ExpenseList
