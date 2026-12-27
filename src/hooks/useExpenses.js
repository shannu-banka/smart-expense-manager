import {useEffect, useState} from 'react'

function useExpenses() {
     const [expenses, setExpenses] = useState(()=>JSON.parse(localStorage.getItem('expenses'))??[])
     const [editing, setEditing] = useState(null)
    useEffect(() => {localStorage.setItem(('expenses'), JSON.stringify(expenses))},[expenses])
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