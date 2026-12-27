import { useState } from 'react'

function ExpenseForm({ editing, onAdd, onUpdate, onDone }) {
  const [name, setName] = useState(editing?.name ?? '')
  const [amount, setAmount] = useState(editing?.amount ?? '')
  const [category, setCategory] = useState(editing?.category ?? '')
  const [note, setNote] = useState(editing?.note ?? '')
  const [date, setDate] = useState(editing?.date ?? '')

  function handleSubmit(e) {
    e.preventDefault()
    const data = { name, amount, category, note, date }

    if (editing) {
      onUpdate({ ...data, id: editing.id })
      onDone()
    } else {
      onAdd(data)
    }

    setName('')
    setAmount('')
    setCategory('')
    setNote('')
    setDate('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Expense Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="number" placeholder="Expense Amount" value={amount} onChange={(e) => setAmount(e.target.value)} min="0.01" step="0.01" required />
      <select value={category} onChange={(e) => setCategory(e.target.value)} required>
        <option value="">Select category</option>
        <option value="food">Food</option>
        <option value="health">Health</option>
        <option value="education">Education</option>
        <option value="entertainment">Entertainment</option>
        <option value="other">Other</option>
      </select>
      <textarea placeholder="Note" value={note} onChange={(e) => setNote(e.target.value)}></textarea>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="submit" value={editing ? 'Save Changes' : 'Add Expense'} />
      {editing && <button type="button" onClick={onDone}>Cancel</button>}
    </form>
  )
}

export default ExpenseForm