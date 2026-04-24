import { categoryOptions } from '../constants'
import type { DateSort } from '../types'
import { CategoryDropdown } from './CategoryDropdown'

type Props = {
  category: string
  date: string
  sort: DateSort
  count: number
  onCategoryChange: (value: string) => void
  onDateChange: (value: string) => void
  onSortChange: (value: DateSort) => void
}

export function FilterBar(props: Props) {
  const sortText = props.sort === 'date_desc' ? 'newest first' : 'oldest first'

  return (
    <div className="list-tools">
      <div><h2>Expenses</h2><p>{props.count} entries, {sortText}</p></div>
      <div className="filter-controls">
        <CategoryDropdown label="Category filter" value={props.category}
          options={categoryOptions} placeholder="All categories" includeAll
          onChange={props.onCategoryChange} />
        <label><span>Date filter</span><input type="date" value={props.date}
          onChange={(event) => props.onDateChange(event.target.value)} /></label>
        <label><span>Date sort</span><select value={props.sort}
          onChange={(event) => props.onSortChange(event.target.value as DateSort)}>
          <option value="date_desc">Newest first</option>
          <option value="date_asc">Oldest first</option>
        </select></label>
      </div>
    </div>
  )
}
