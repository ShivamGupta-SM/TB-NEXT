import { format as formatDate } from 'date-fns'
import numeral from 'numeral'

export function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseInt(amount, 10) : amount
  return numeral(num / 100).format('$0,0.00')
}

export function formatAccountId(id: string): string {
  if (id.length <= 12) return id
  return `${id.slice(0, 8)}...${id.slice(-4)}`
}

export function formatTimestamp(timestamp: string | number): string {
  const date = typeof timestamp === 'string'
    ? new Date(timestamp)
    : new Date(timestamp * 1000)
  return formatDate(date, 'MMM dd, yyyy HH:mm:ss')
}

export function formatNumber(num: number): string {
  return numeral(num).format('0,0')
}
