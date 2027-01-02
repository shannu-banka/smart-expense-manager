import { useState } from 'react'

function Income({ income, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [source, setSource] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')

  function resetForm() {
    setEditingId(null)
    setSource('')
    setAmount('')
    setDate('')
  }

  function startEdit(item) {
    setEditingId(item.id)
    setSource(item.source)
    setAmount(item.amount)
    setDate(item.date)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const data = { source, amount, date }
    if (editingId) onUpdate({ ...data, id: editingId })
    else onAdd(data)
    resetForm()
  }

  return (
    <div className="app-grid">
      <section className="form-card">
        <h2 className="section-title">{editingId ? 'Edit income' : 'New income'}</h2>
        <form className="expense-form" onSubmit={handleSubmit}>
          <input className="form-input" placeholder="Source (salary, pocket money...)" value={source} onChange={(e) => setSource(e.target.value)} required />
          <div className="form-row">
            <input className="form-input" type="number" min="0.01" step="0.01" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
            <input className="form-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Income'}</button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="list-card">
        <h2 className="section-title">Income</h2>
        {income.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">No income yet</p>
            <p className="empty-text">Add where your money comes from.</p>
          </div>
        ) : (
          <ul className="expense-list">
            {income.map((item) => (
              <li key={item.id} className="expense-item">
                <div className="expense-info">
                  <span className="expense-name">{item.source}</span>
                  <div className="expense-meta">{item.date}</div>
                </div>
                <div className="expense-right">
                  <span className="expense-amount">₹{Number(item.amount).toLocaleString('en-IN')}</span>
                  <div className="expense-actions">
                    <button className="btn-ghost" onClick={() => startEdit(item)}>Edit</button>
                    <button className="btn-ghost btn-delete" onClick={() => { onDelete(item.id); if (editingId === item.id) resetForm() }}>Delete</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default Income
