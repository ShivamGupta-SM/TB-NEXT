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
import { useCreateAccount } from '@/lib/hooks/use-accounts'
import { Plus } from 'lucide-react'

const accountSchema = z.object({
  ledger: z.number().min(1, 'Ledger must be at least 1'),
  code: z.number().min(1, 'Code must be at least 1'),
  id: z.string().optional(),
})

type AccountFormData = z.infer<typeof accountSchema>

export function CreateAccountDialog() {
  const [open, setOpen] = useState(false)
  const createAccount = useCreateAccount()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
  })

  const onSubmit = async (data: AccountFormData) => {
    try {
      await createAccount.mutateAsync({
        ledger: data.ledger,
        code: data.code,
        id: data.id || undefined,
      })
      setOpen(false)
      reset()
    } catch (error) {
      console.error('Failed to create account:', error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Account
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create Account</DialogTitle>
            <DialogDescription>
              Create a new TigerBeetle account. Leave ID empty to auto-generate.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="id">Account ID (Optional)</Label>
              <Input
                id="id"
                placeholder="Leave empty to auto-generate"
                {...register('id')}
              />
              {errors.id && (
                <p className="text-sm text-red-500">{errors.id.message}</p>
              )}
            </div>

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

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createAccount.isPending}>
              {createAccount.isPending ? 'Creating...' : 'Create Account'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
