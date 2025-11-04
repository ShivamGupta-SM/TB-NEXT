'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCreateTransfer } from '@/lib/hooks/use-transfers'
import { Plus } from 'lucide-react'

const transferSchema = z.object({
  debit_account_id: z.string().min(1, 'Debit account ID is required'),
  credit_account_id: z.string().min(1, 'Credit account ID is required'),
  amount: z.number().min(1, 'Amount must be at least 1'),
  ledger: z.number().min(1, 'Ledger must be at least 1'),
  code: z.number().min(1, 'Code must be at least 1'),
  id: z.string().optional(),
})

type TransferFormData = z.infer<typeof transferSchema>

export function CreateTransferDialog() {
  const [open, setOpen] = useState(false)
  const createTransfer = useCreateTransfer()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
  })

  const onSubmit = async (data: TransferFormData) => {
    try {
      await createTransfer.mutateAsync({
        debit_account_id: data.debit_account_id,
        credit_account_id: data.credit_account_id,
        amount: data.amount,
        ledger: data.ledger,
        code: data.code,
        id: data.id || undefined,
      })
      setOpen(false)
      reset()
    } catch (error) {
      console.error('Failed to create transfer:', error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Transfer
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create Transfer</DialogTitle>
            <DialogDescription>
              Create a new transfer between two accounts.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="debit_account_id">Debit Account ID</Label>
              <Input
                id="debit_account_id"
                placeholder="Account to debit from"
                {...register('debit_account_id')}
              />
              {errors.debit_account_id && (
                <p className="text-sm text-red-500">
                  {errors.debit_account_id.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="credit_account_id">Credit Account ID</Label>
              <Input
                id="credit_account_id"
                placeholder="Account to credit to"
                {...register('credit_account_id')}
              />
              {errors.credit_account_id && (
                <p className="text-sm text-red-500">
                  {errors.credit_account_id.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="amount">Amount (cents)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="10000"
                {...register('amount', { valueAsNumber: true })}
              />
              {errors.amount && (
                <p className="text-sm text-red-500">{errors.amount.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="ledger">Ledger</Label>
                <Input
                  id="ledger"
                  type="number"
                  placeholder="1"
                  {...register('ledger', { valueAsNumber: true })}
                />
                {errors.ledger && (
                  <p className="text-sm text-red-500">{errors.ledger.message}</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="code">Code</Label>
                <Input
                  id="code"
                  type="number"
                  placeholder="1000"
                  {...register('code', { valueAsNumber: true })}
                />
                {errors.code && (
                  <p className="text-sm text-red-500">{errors.code.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="id">Transfer ID (Optional)</Label>
              <Input
                id="id"
                placeholder="Leave empty to auto-generate"
                {...register('id')}
              />
              {errors.id && (
                <p className="text-sm text-red-500">{errors.id.message}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createTransfer.isPending}>
              {createTransfer.isPending ? 'Creating...' : 'Create Transfer'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
