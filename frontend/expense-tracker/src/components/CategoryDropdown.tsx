import { useState } from 'react'

type Props = {
  label: string
  value: string
  options: string[]
  placeholder: string
  includeAll?: boolean
  onChange: (value: string) => void
}

export function CategoryDropdown(props: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const { includeAll = false, label, onChange, options, placeholder, value } = props
  const selectCategory = (category: string) => {
    onChange(category)
    setIsOpen(false)
  }
  return (
    <div className="category-control">
      <span>{label}</span>
      <div className="category-dropdown">
        <button type="button" className="category-trigger" onClick={() => setIsOpen(!isOpen)}>
          {value || placeholder}
          <span aria-hidden="true">▾</span>
        </button>
        {isOpen && <div className="category-menu" role="menu">
          {includeAll && <button type="button" onClick={() => selectCategory('')}>All categories</button>}
          {options.map((category) => <button type="button" key={category}
            onClick={() => selectCategory(category)}>{category}</button>)}
        </div>}
      </div>
    </div>
  )
}
