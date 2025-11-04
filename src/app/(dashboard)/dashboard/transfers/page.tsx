'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTransfers } from '@/lib/hooks/use-transfers'
import { formatCurrency, formatAccountId, formatTimestamp } from '@/lib/utils/format'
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
import { CreateTransferDialog } from '@/components/transfers/create-transfer-dialog'
import { Search, ExternalLink } from 'lucide-react'

export default function TransfersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const { data: transfers, isLoading, error } = useTransfers()

  const filteredTransfers = transfers?.filter((transfer) => {
    if (!searchTerm) return true
    return (
      transfer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.debit_account_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.credit_account_id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const totalTransferAmount =
    transfers?.reduce((sum, t) => sum + parseInt(t.amount, 10), 0) || 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Transfers</h1>
          <p className="text-gray-500 mt-1">
            View and manage your TigerBeetle transfers
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/transfers/pending">
            <Button variant="outline">View Pending</Button>
          </Link>
          <CreateTransferDialog />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transfers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{transfers?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalTransferAmount)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Transfer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(
                transfers && transfers.length > 0
                  ? totalTransferAmount / transfers.length
                  : 0
              )}
            </div>
          </CardContent>
        </Card>
      </div>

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
            <div className="text-center py-8 text-gray-500">Loading transfers...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Failed to load transfers. Please try again.
            </div>
          ) : !filteredTransfers || filteredTransfers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchTerm ? 'No transfers found matching your search.' : 'No transfers yet. Create your first transfer!'}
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
                    <TableHead>Ledger/Code</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransfers.map((transfer) => (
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
                      <TableCell>
                        {transfer.ledger} / {transfer.code}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {formatTimestamp(transfer.timestamp)}
                      </TableCell>
                      <TableCell>
                        <Link href={`/dashboard/transfers/${transfer.id}`}>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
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
