'use client'

import { useState } from 'react'
import { useAccounts } from '@/lib/hooks/use-accounts'
import { useTransfers } from '@/lib/hooks/use-transfers'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Download, FileJson, FileSpreadsheet } from 'lucide-react'

export default function ExportPage() {
  const [dataType, setDataType] = useState<'accounts' | 'transfers'>('accounts')
  const [format, setFormat] = useState<'json' | 'csv'>('json')

  const { data: accounts } = useAccounts()
  const { data: transfers } = useTransfers()

  const exportToJson = (data: any[], filename: string) => {
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportToCsv = (data: any[], filename: string) => {
    if (data.length === 0) {
      alert('No data to export')
      return
    }

    const headers = Object.keys(data[0])
    const csvRows = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header]
          // Escape values that contain commas or quotes
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value
        }).join(',')
      )
    ]

    const csv = csvRows.join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExport = () => {
    const timestamp = new Date().toISOString().split('T')[0]
    const data = dataType === 'accounts' ? accounts : transfers

    if (!data || data.length === 0) {
      alert('No data available to export')
      return
    }

    const filename = `tigerbeetle-${dataType}-${timestamp}.${format}`

    if (format === 'json') {
      exportToJson(data, filename)
    } else {
      exportToCsv(data, filename)
    }
  }

  const recordCount = dataType === 'accounts'
    ? accounts?.length || 0
    : transfers?.length || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Export Data</h1>
        <p className="text-gray-500 mt-1">
          Export your accounts and transfers data
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Export Settings</CardTitle>
            <CardDescription>
              Choose what to export and in which format
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="data-type">Data Type</Label>
              <Select value={dataType} onValueChange={(value: any) => setDataType(value)}>
                <SelectTrigger id="data-type">
                  <SelectValue placeholder="Select data type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="accounts">Accounts</SelectItem>
                  <SelectItem value="transfers">Transfers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="format">Export Format</Label>
              <Select value={format} onValueChange={(value: any) => setFormat(value)}>
                <SelectTrigger id="format">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="json">JSON</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 space-y-2">
              <div className="text-sm text-gray-600">
                <strong>Records to export:</strong> {recordCount}
              </div>
              <Button onClick={handleExport} className="w-full" disabled={recordCount === 0}>
                <Download className="mr-2 h-4 w-4" />
                Export {dataType.charAt(0).toUpperCase() + dataType.slice(1)}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Formats</CardTitle>
            <CardDescription>
              Information about available export formats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded border">
              <FileJson className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium">JSON</h4>
                <p className="text-sm text-gray-600 mt-1">
                  JavaScript Object Notation - best for importing into other applications
                  or for programmatic processing. Preserves all data types and structure.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded border">
              <FileSpreadsheet className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">CSV</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Comma-Separated Values - ideal for spreadsheet applications like Excel
                  or Google Sheets. Easy to view and analyze in table format.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>Regular Backups:</strong> Export your data regularly to maintain backups
            of your accounts and transfer history.
          </p>
          <p>
            <strong>Data Analysis:</strong> Use CSV exports with spreadsheet software for
            detailed analysis and reporting.
          </p>
          <p>
            <strong>Migration:</strong> JSON exports are perfect for migrating data between
            systems or environments.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
