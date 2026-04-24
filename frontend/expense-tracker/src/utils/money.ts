export const sanitizeAmount = (value: string) => {
  const numericValue = value.replace(/[^\d.]/g, '')
  const [whole = '', decimal = '', ...extraParts] = numericValue.split('.')

  if (extraParts.length > 0 || numericValue.includes('.')) {
    return `${whole}.${decimal.slice(0, 2)}`
  }

  return whole
}

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount)
