import { apiClient } from './client'
import type { Transfer, CreateTransferDTO, TransferFilters } from '@/types/transfer'

export const transfersApi = {
  getAll: async (params?: TransferFilters) => {
    const { data } = await apiClient.get<{ success: boolean; data: Transfer[] }>(
      '/transfers',
      { params }
    )
    return data.data
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<{ success: boolean; data: Transfer }>(
      `/transfers/${id}`
    )
    return data.data
  },

  create: async (transfer: CreateTransferDTO) => {
    const { data } = await apiClient.post<{ success: boolean; data: Transfer[] }>(
      '/transfers',
      [transfer] // API expects array
    )
    return data.data[0]
  },

  post: async (id: string) => {
    const { data } = await apiClient.post(`/transfers/${id}/post`)
    return data
  },

  void: async (id: string) => {
    const { data } = await apiClient.post(`/transfers/${id}/void`)
    return data
  },

  getPending: async (params?: any) => {
    const { data } = await apiClient.get('/transfers', {
      params: { ...params, flags: 'pending' },
    })
    return data.data
  },
}
