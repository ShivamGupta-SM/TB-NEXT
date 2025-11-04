import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { transfersApi } from '@/lib/api/transfers'
import type { CreateTransferDTO, TransferFilters } from '@/types/transfer'
import { toast } from '@/components/ui/use-toast'

export function useTransfers(filters?: TransferFilters) {
  return useQuery({
    queryKey: ['transfers', filters],
    queryFn: () => transfersApi.getAll(filters),
  })
}

export function useTransfer(id: string) {
  return useQuery({
    queryKey: ['transfer', id],
    queryFn: () => transfersApi.getById(id),
    enabled: !!id,
  })
}

export function usePendingTransfers(params?: any) {
  return useQuery({
    queryKey: ['transfers', 'pending', params],
    queryFn: () => transfersApi.getPending(params),
  })
}

export function useCreateTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (transfer: CreateTransferDTO) => transfersApi.create(transfer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer created successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to create transfer',
        variant: 'destructive',
      })
    },
  })
}

export function usePostTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transfersApi.post(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer posted successfully',
      })
    },
  })
}

export function useVoidTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transfersApi.void(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer voided successfully',
      })
    },
  })
}
