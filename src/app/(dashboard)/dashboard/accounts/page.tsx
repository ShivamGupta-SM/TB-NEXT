'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAccounts } from '@/lib/hooks/use-accounts'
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
import { CreateAccountDialog } from '@/components/accounts/create-account-dialog'
import { Search, ExternalLink } from 'lucide-react'

export default function AccountsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const { data: accounts, isLoading, error } = useAccounts()

  const filteredAccounts = accounts?.filter((account) => {
    if (!searchTerm) return true
    return (
      account.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.ledger.toString().includes(searchTerm) ||
      account.code.toString().includes(searchTerm)
    )
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Accounts</h1>
          <p className="text-gray-500 mt-1">
            Manage your TigerBeetle accounts
          </p>
        </div>
        <CreateAccountDialog />
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accounts?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Debits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(
                accounts?.reduce(
                  (sum, acc) => sum + parseInt(acc.debits_posted, 10),
                  0
                ) || 0
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(
                accounts?.reduce(
                  (sum, acc) => sum + parseInt(acc.credits_posted, 10),
                  0
                ) || 0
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
                placeholder="Search by ID, ledger, or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading accounts...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Failed to load accounts. Please try again.
            </div>
          ) : !filteredAccounts || filteredAccounts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchTerm ? 'No accounts found matching your search.' : 'No accounts yet. Create your first account!'}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Ledger</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead className="text-right">Debits Posted</TableHead>
                    <TableHead className="text-right">Credits Posted</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAccounts.map((account) => {
                    const debits = parseInt(account.debits_posted, 10)
                    const credits = parseInt(account.credits_posted, 10)
                    const balance = credits - debits

                    return (
                      <TableRow key={account.id}>
                        <TableCell className="font-mono">
                          {formatAccountId(account.id)}
                        </TableCell>
                        <TableCell>{account.ledger}</TableCell>
                        <TableCell>{account.code}</TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(debits)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(credits)}
                        </TableCell>
                        <TableCell
                          className={`text-right font-medium ${
                            balance >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {formatCurrency(balance)}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {formatTimestamp(account.timestamp)}
                        </TableCell>
                        <TableCell>
                          <Link href={`/dashboard/accounts/${account.id}`}>
                            <Button variant="ghost" size="sm">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </Link>
                        </TableCell>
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
