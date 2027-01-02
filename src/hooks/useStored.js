import { useState, useEffect } from 'react'

// state that is also saved in localStorage
function useStored(key, start) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? start)
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

export default useStored
