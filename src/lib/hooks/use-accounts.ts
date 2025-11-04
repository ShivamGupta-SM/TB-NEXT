import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { accountsApi } from '@/lib/api/accounts'
import type { CreateAccountDTO, AccountFilters } from '@/types/account'
import { toast } from '@/components/ui/use-toast'

export function useAccounts(filters?: AccountFilters) {
  return useQuery({
    queryKey: ['accounts', filters],
    queryFn: () => accountsApi.getAll(filters),
  })
}

export function useAccount(id: string) {
  return useQuery({
    queryKey: ['account', id],
    queryFn: () => accountsApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (account: CreateAccountDTO) => accountsApi.create(account),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      toast({
        title: 'Success',
        description: 'Account created successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to create account',
        variant: 'destructive',
      })
    },
  })
}

export function useAccountTransfers(id: string, params?: any) {
  return useQuery({
    queryKey: ['account-transfers', id, params],
    queryFn: () => accountsApi.getTransfers(id, params),
    enabled: !!id,
  })
}

export function useAccountBalances(id: string, params?: any) {
  return useQuery({
    queryKey: ['account-balances', id, params],
    queryFn: () => accountsApi.getBalances(id, params),
    enabled: !!id,
  })
}
