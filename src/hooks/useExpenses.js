import { useState } from 'react'

function useExpenses() {
  const [expenses, setExpenses] = useState([])

  function addExpense(expense) {
    setExpenses([...expenses, expense])
  }

  return { expenses, addExpense }
}

export default useExpenses