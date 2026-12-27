import { useState } from 'react'
function ExpenseForm({onAdd}){
    const [name, setName] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('')
    const [note, setNote] = useState('')
    const [date, setDate] = useState('')
    function handleSubmit(e){
        e.preventDefault()
        onAdd({ name, amount, category, note, date })
        console.log(name)
        console.log(amount)
        console.log(category)
        console.log(note)
        console.log(date)
    }
    return (
      <form onSubmit={handleSubmit}>
          <input type="text" placeholder='Expense Name' value={name} onChange={(e)=> setName(e.target.value)} required/>
          <input type="number" placeholder='Expense Amount' value={amount} onChange={(e)=>setAmount(e.target.value)} min="0.01" step="0.01" required/>
          <select value={category} onChange={(e)=>setCategory(e.target.value)} required>
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="health">Health</option>
            <option value="education">Education</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>
          <textarea placeholder='Note' value={note} onChange={(e)=>setNote(e.target.value)}></textarea>
          <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
          <input type="submit" value="Add Expense" />
      </form>
    )
}
export default ExpenseForm