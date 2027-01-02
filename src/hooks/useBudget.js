import { useState, useEffect } from 'react'

function useBudget() {
  const [budget, setBudget] = useState(
    () => JSON.parse(localStorage.getItem('budget')) ?? null
  )

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget))
  }, [budget])

  return { budget, setBudget }
}

export default useBudget
