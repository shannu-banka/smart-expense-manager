import { useState } from 'react'

function useExpenses() {
     const [expenses, setExpenses] = useState([])
     const [editing, setEditing] = useState(null)
  function addExpense(expense) {
  setExpenses([...expenses, { ...expense, id: crypto.randomUUID() }])
  }
  function deleteExpense(id) {
    setExpenses(expenses.filter((item) => item.id!==id))
  }
  function updateExpense(updated) {
      setExpenses(expenses.map((item)=>item.id===updated.id? updated : item ))

  }
  return { expenses, addExpense,deleteExpense,updateExpense,editing, setEditing }
}

export default useExpenses