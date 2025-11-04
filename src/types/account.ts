export interface Account {
  id: string
  ledger: number
  code: number
  flags: string[]
  debits_pending: string
  debits_posted: string
  credits_pending: string
  credits_posted: string
  timestamp: string
}

export interface CreateAccountDTO {
  id?: string
  ledger: number
  code: number
  flags?: string[]
}

export interface AccountFilters {
  ledger?: number
  code?: number
  limit?: number
  offset?: number
}
