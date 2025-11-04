'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePendingTransfers, usePostTransfer, useVoidTransfer } from '@/lib/hooks/use-transfers'
import { formatCurrency, formatAccountId, formatTimestamp } from '@/lib/utils/format'
import type { Transfer } from '@/types/transfer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Search, CheckCircle, XCircle, ExternalLink } from 'lucide-react'

export default function PendingTransfersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const { data: transfers, isLoading, error } = usePendingTransfers()
  const postTransfer = usePostTransfer()
  const voidTransfer = useVoidTransfer()

  const filteredTransfers = transfers?.filter((transfer: Transfer) => {
    if (!searchTerm) return true
    return (
      transfer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.debit_account_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.credit_account_id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const handlePost = async (id: string) => {
    if (confirm('Are you sure you want to post this transfer?')) {
      await postTransfer.mutateAsync(id)
    }
  }

  const handleVoid = async (id: string) => {
    if (confirm('Are you sure you want to void this transfer?')) {
      await voidTransfer.mutateAsync(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pending Transfers</h1>
          <p className="text-gray-500 mt-1">
            Review and manage pending transfers
          </p>
        </div>
        <Link href="/dashboard/transfers">
          <Button variant="outline">View All Transfers</Button>
        </Link>
      </div>

      {/* Stats Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Transfers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{transfers?.length || 0}</div>
          <p className="text-xs text-gray-500 mt-1">
            Awaiting approval or timeout
          </p>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search by transfer ID or account ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading pending transfers...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Failed to load pending transfers. Please try again.
            </div>
          ) : !filteredTransfers || filteredTransfers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchTerm ? 'No pending transfers found matching your search.' : 'No pending transfers at this time.'}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transfer ID</TableHead>
                    <TableHead>Debit Account</TableHead>
                    <TableHead>Credit Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransfers.map((transfer: Transfer) => (
                    <TableRow key={transfer.id}>
                      <TableCell className="font-mono">
                        {formatAccountId(transfer.id)}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {formatAccountId(transfer.debit_account_id)}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {formatAccountId(transfer.credit_account_id)}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(transfer.amount)}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {formatTimestamp(transfer.timestamp)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePost(transfer.id)}
                            disabled={postTransfer.isPending}
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleVoid(transfer.id)}
                            disabled={voidTransfer.isPending}
                          >
                            <XCircle className="h-4 w-4 text-red-600" />
                          </Button>
                          <Link href={`/dashboard/transfers/${transfer.id}`}>
                            <Button variant="ghost" size="sm">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
