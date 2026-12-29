import { useState } from 'react'
import { categories } from './categories.js'

function CategorySelect({ value, onChange }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="custom-select"
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button type="button" className="custom-select-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {categories[value] ?? 'Select category'} <span>▾</span>
      </button>
      {open && (
        <ul className="custom-select-menu" role="listbox" onMouseDown={(e) => e.preventDefault()}>
          {Object.entries(categories).map(([key, label]) => (
            <li key={key} role="presentation">
              <button type="button" role="option" aria-selected={key === value} className="custom-select-option"
                onClick={() => { onChange(key); setOpen(false) }}>
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CategorySelect
