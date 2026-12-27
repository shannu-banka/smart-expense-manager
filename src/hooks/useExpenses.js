import { useState } from 'react'

function useExpenses() {
  const [expenses, setExpenses] = useState([])

  function addExpense(expense) {
  setExpenses([...expenses, { ...expense, id: crypto.randomUUID() }])
  }
  function deleteExpense(id) {
    setExpenses(expenses.filter((item) => item.id!==id))
  }

  return { expenses, addExpense,deleteExpense}
}

export default useExpenses