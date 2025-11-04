'use client'

import { use } from 'react'
import Link from 'next/link'
import { useTransfer, usePostTransfer, useVoidTransfer } from '@/lib/hooks/use-transfers'
import { useAccount } from '@/lib/hooks/use-accounts'
import { formatCurrency, formatTimestamp } from '@/lib/utils/format'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react'

export default function TransferDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { data: transfer, isLoading, error } = useTransfer(id)
  const { data: debitAccount } = useAccount(transfer?.debit_account_id || '')
  const { data: creditAccount } = useAccount(transfer?.credit_account_id || '')
  const postTransfer = usePostTransfer()
  const voidTransfer = useVoidTransfer()

  const handlePost = async () => {
    if (transfer && confirm('Are you sure you want to post this transfer?')) {
      await postTransfer.mutateAsync(transfer.id)
    }
  }

  const handleVoid = async () => {
    if (transfer && confirm('Are you sure you want to void this transfer?')) {
      await voidTransfer.mutateAsync(transfer.id)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-lg text-gray-500">Loading transfer details...</div>
      </div>
    )
  }

  if (error || !transfer) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-lg text-red-500 mb-4">Failed to load transfer</div>
        <Link href="/dashboard/transfers">
          <Button variant="outline">Back to Transfers</Button>
        </Link>
      </div>
    )
  }

  const isPending = transfer.flags.includes('pending')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/transfers">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Transfer Details</h1>
            <p className="text-gray-500 mt-1 font-mono">{transfer.id}</p>
          </div>
        </div>

        {isPending && (
          <div className="flex gap-2">
            <Button
              onClick={handlePost}
              disabled={postTransfer.isPending}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Post Transfer
            </Button>
            <Button
              variant="destructive"
              onClick={handleVoid}
              disabled={voidTransfer.isPending}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Void Transfer
            </Button>
          </div>
        )}
      </div>

      {/* Transfer Amount Card */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer Amount</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary">
            {formatCurrency(transfer.amount)}
          </div>
          {isPending && (
            <div className="mt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                Pending
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Accounts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Debit Account</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div>
                <div className="text-sm text-gray-500">Account ID</div>
                <div className="font-mono">{transfer.debit_account_id}</div>
              </div>
              {debitAccount && (
                <>
                  <div>
                    <div className="text-sm text-gray-500">Ledger / Code</div>
                    <div>{debitAccount.ledger} / {debitAccount.code}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Current Balance</div>
                    <div className="font-medium">
                      {formatCurrency(
                        parseInt(debitAccount.credits_posted, 10) -
                          parseInt(debitAccount.debits_posted, 10)
                      )}
                    </div>
                  </div>
                </>
              )}
              <Link href={`/dashboard/accounts/${transfer.debit_account_id}`}>
                <Button variant="outline" size="sm" className="mt-2">
                  View Account
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Credit Account</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div>
                <div className="text-sm text-gray-500">Account ID</div>
                <div className="font-mono">{transfer.credit_account_id}</div>
              </div>
              {creditAccount && (
                <>
                  <div>
                    <div className="text-sm text-gray-500">Ledger / Code</div>
                    <div>{creditAccount.ledger} / {creditAccount.code}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Current Balance</div>
                    <div className="font-medium">
                      {formatCurrency(
                        parseInt(creditAccount.credits_posted, 10) -
                          parseInt(creditAccount.debits_posted, 10)
                      )}
                    </div>
                  </div>
                </>
              )}
              <Link href={`/dashboard/accounts/${transfer.credit_account_id}`}>
                <Button variant="outline" size="sm" className="mt-2">
                  View Account
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transfer Details */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer Information</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-500">Transfer ID</dt>
              <dd className="mt-1 text-sm font-mono">{transfer.id}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Created</dt>
              <dd className="mt-1 text-sm">{formatTimestamp(transfer.timestamp)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Ledger</dt>
              <dd className="mt-1 text-sm">{transfer.ledger}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Code</dt>
              <dd className="mt-1 text-sm">{transfer.code}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Flags</dt>
              <dd className="mt-1 text-sm">
                {transfer.flags.length > 0 ? transfer.flags.join(', ') : 'None'}
              </dd>
            </div>
            {transfer.pending_id && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Pending ID</dt>
                <dd className="mt-1 text-sm font-mono">{transfer.pending_id}</dd>
              </div>
            )}
            {transfer.timeout && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Timeout</dt>
                <dd className="mt-1 text-sm">{transfer.timeout}s</dd>
              </div>
            )}
          </dl>
        </CardContent>
      </Card>
    </div>
  )
}
