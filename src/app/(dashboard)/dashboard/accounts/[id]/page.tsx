'use client'

import { use } from 'react'
import Link from 'next/link'
import { useAccount, useAccountTransfers } from '@/lib/hooks/use-accounts'
import { formatCurrency, formatTimestamp } from '@/lib/utils/format'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { data: account, isLoading, error } = useAccount(id)
  const { data: transfers, isLoading: transfersLoading } = useAccountTransfers(id)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-lg text-gray-500">Loading account details...</div>
      </div>
    )
  }

  if (error || !account) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-lg text-red-500 mb-4">Failed to load account</div>
        <Link href="/dashboard/accounts">
          <Button variant="outline">Back to Accounts</Button>
        </Link>
      </div>
    )
  }

  const debits = parseInt(account.debits_posted, 10)
  const credits = parseInt(account.credits_posted, 10)
  const balance = credits - debits

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/accounts">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Account Details</h1>
          <p className="text-gray-500 mt-1 font-mono">{account.id}</p>
        </div>
      </div>

      {/* Account Info Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                balance >= 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {formatCurrency(balance)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Debits Posted</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(debits)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Credits Posted</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(credits)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ledger / Code</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {account.ledger} / {account.code}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Details */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-500">Account ID</dt>
              <dd className="mt-1 text-sm font-mono">{account.id}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Created</dt>
              <dd className="mt-1 text-sm">{formatTimestamp(account.timestamp)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Ledger</dt>
              <dd className="mt-1 text-sm">{account.ledger}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Code</dt>
              <dd className="mt-1 text-sm">{account.code}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Debits Pending</dt>
              <dd className="mt-1 text-sm">{formatCurrency(account.debits_pending)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Credits Pending</dt>
              <dd className="mt-1 text-sm">{formatCurrency(account.credits_pending)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Flags</dt>
              <dd className="mt-1 text-sm">
                {account.flags.length > 0 ? account.flags.join(', ') : 'None'}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Transfers */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transfers</CardTitle>
        </CardHeader>
        <CardContent>
          {transfersLoading ? (
            <div className="text-center py-8 text-gray-500">Loading transfers...</div>
          ) : !transfers || transfers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transfers found for this account.
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Transfer ID</TableHead>
                    <TableHead>Other Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transfers.map((transfer: any) => {
                    const isDebit = transfer.debit_account_id === account.id
                    const otherAccountId = isDebit
                      ? transfer.credit_account_id
                      : transfer.debit_account_id

                    return (
                      <TableRow key={transfer.id}>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              isDebit
                                ? 'bg-red-100 text-red-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {isDebit ? 'Debit' : 'Credit'}
                          </span>
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {transfer.id.slice(0, 12)}...
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {otherAccountId.slice(0, 12)}...
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(transfer.amount)}
                        </TableCell>
                        <TableCell>{formatTimestamp(transfer.timestamp)}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
