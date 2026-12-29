import { useState } from 'react'
import CategorySelect from './CategorySelect.jsx'

function ExpenseForm({ editing, onAdd, onUpdate, onDone }) {
  const [name, setName] = useState(editing?.name ?? '')
  const [amount, setAmount] = useState(editing?.amount ?? '')
  const [category, setCategory] = useState(editing?.category ?? '')
  const [note, setNote] = useState(editing?.note ?? '')
  const [date, setDate] = useState(editing?.date ?? '')

  function handleSubmit(e) {
    e.preventDefault()
    if (!category) return alert('Please choose a category')
    const data = { name, amount, category, note, date }
    if (editing) {
      onUpdate({ ...data, id: editing.id })
      onDone()
    } else {
      onAdd(data)
    }
    setName(''); setAmount(''); setCategory(''); setNote(''); setDate('')
  }

  return (
    <section className="form-card">
      <h2 className="section-title">{editing ? 'Edit expense' : 'New expense'}</h2>
      <form className="expense-form" onSubmit={handleSubmit}>
        <input className="form-input" placeholder="Expense name" value={name} onChange={(e) => setName(e.target.value)} required />
        <div className="form-row">
          <input className="form-input" type="number" min="0.01" step="0.01" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <input className="form-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <CategorySelect value={category} onChange={setCategory} />
        <textarea className="form-textarea" placeholder="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="form-actions">
          <button className="btn btn-primary">{editing ? 'Save Changes' : 'Add Expense'}</button>
          {editing && <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>}
        </div>
      </form>
    </section>
  )
}

export default ExpenseForm
