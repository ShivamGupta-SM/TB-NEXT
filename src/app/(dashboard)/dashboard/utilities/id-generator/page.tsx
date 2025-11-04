'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Copy, RefreshCw } from 'lucide-react'

function generateId(): string {
  // Generate a random 128-bit ID (similar to TigerBeetle IDs)
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

export default function IdGeneratorPage() {
  const [count, setCount] = useState(1)
  const [ids, setIds] = useState<string[]>([])

  const handleGenerate = () => {
    const newIds = Array.from({ length: count }, () => generateId())
    setIds(newIds)
  }

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id)
    alert('ID copied to clipboard!')
  }

  const handleCopyAll = () => {
    navigator.clipboard.writeText(ids.join('\n'))
    alert('All IDs copied to clipboard!')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">ID Generator</h1>
        <p className="text-gray-500 mt-1">
          Generate random 128-bit IDs for accounts and transfers
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Generate IDs</CardTitle>
            <CardDescription>
              Create one or more unique identifiers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="count">Number of IDs</Label>
              <Input
                id="count"
                type="number"
                min="1"
                max="100"
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value) || 1)}
              />
            </div>

            <Button onClick={handleGenerate} className="w-full">
              <RefreshCw className="mr-2 h-4 w-4" />
              Generate IDs
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated IDs</CardTitle>
            <CardDescription>
              {ids.length > 0 ? `${ids.length} ID(s) generated` : 'No IDs generated yet'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {ids.length > 0 ? (
              <div className="space-y-4">
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {ids.map((id, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-gray-50 rounded border"
                    >
                      <code className="flex-1 text-sm font-mono">{id}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(id)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {ids.length > 1 && (
                  <Button variant="outline" onClick={handleCopyAll} className="w-full">
                    <Copy className="mr-2 h-4 w-4" />
                    Copy All IDs
                  </Button>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Click "Generate IDs" to create new identifiers
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About ID Generation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>128-bit IDs:</strong> Each ID is 32 hexadecimal characters (128 bits)
            providing 2^128 possible unique identifiers.
          </p>
          <p>
            <strong>Cryptographically Random:</strong> IDs are generated using the Web Crypto API
            for secure randomness.
          </p>
          <p>
            <strong>Usage:</strong> Use these IDs when creating accounts or transfers if you want
            to specify custom IDs instead of auto-generating them.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
