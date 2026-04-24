import { formatCurrency } from '../utils/money'

type Props = {
  total: number
}

export function AppHeader({ total }: Props) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Expense Tracker</p>
        <h1>Daily spending</h1>
      </div>
      <div className="total-panel" aria-live="polite">
        <span>Total</span>
        <strong>{formatCurrency(total)}</strong>
      </div>
    </header>
  )
}
