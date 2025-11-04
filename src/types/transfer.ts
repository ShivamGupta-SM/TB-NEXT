export interface Transfer {
  id: string
  debit_account_id: string
  credit_account_id: string
  amount: string
  ledger: number
  code: number
  flags: string[]
  timestamp: string
  pending_id?: string
  timeout?: number
}

export interface CreateTransferDTO {
  id?: string
  debit_account_id: string
  credit_account_id: string
  amount: string | number
  ledger: number
  code: number
  flags?: string[]
  pending_id?: string
  timeout?: number
}

export interface TransferFilters {
  ledger?: number
  code?: number
  flags?: string
  limit?: number
  offset?: number
}
