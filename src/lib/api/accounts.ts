import { apiClient } from './client'
import type { Account, CreateAccountDTO, AccountFilters } from '@/types/account'

export const accountsApi = {
  getAll: async (params?: AccountFilters) => {
    const { data } = await apiClient.get<{ success: boolean; data: Account[] }>(
      '/accounts',
      { params }
    )
    return data.data
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<{ success: boolean; data: Account }>(
      `/accounts/${id}`
    )
    return data.data
  },

  create: async (account: CreateAccountDTO) => {
    const { data } = await apiClient.post<{ success: boolean; data: Account[] }>(
      '/accounts',
      [account] // API expects array
    )
    return data.data[0]
  },

  lookup: async (ids: string[]) => {
    const { data } = await apiClient.post<{ success: boolean; data: Account[] }>(
      '/accounts/lookup',
      { ids }
    )
    return data.data
  },

  getTransfers: async (id: string, params?: any) => {
    const { data } = await apiClient.get(`/accounts/${id}/transfers`, { params })
    return data.data
  },

  getBalances: async (id: string, params?: any) => {
    const { data } = await apiClient.get(`/accounts/${id}/balances`, { params })
    return data.data
  },
}
