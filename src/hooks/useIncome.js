import { useState, useEffect } from 'react'

function useIncome() {
  const [income, setIncome] = useState(
    () => JSON.parse(localStorage.getItem('income')) ?? []
  )

  useEffect(() => {
    localStorage.setItem('income', JSON.stringify(income))
  }, [income])

  function addIncome(entry) {
    setIncome([...income, { ...entry, id: crypto.randomUUID() }])
  }

  function updateIncome(updated) {
    setIncome(income.map((item) => (item.id === updated.id ? updated : item)))
  }

  function deleteIncome(id) {
    setIncome(income.filter((item) => item.id !== id))
  }

  return { income, addIncome, updateIncome, deleteIncome }
}

export default useIncome