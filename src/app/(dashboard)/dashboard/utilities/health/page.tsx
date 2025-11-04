'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/api/client'
import { RefreshCw, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy'
  apiReachable: boolean
  responseTime: number | null
  timestamp: string
}

export default function HealthPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const checkHealth = async () => {
    setIsChecking(true)
    const startTime = Date.now()

    try {
      // Try to fetch accounts as a health check
      await apiClient.get('/accounts', { params: { limit: 1 } })
      const responseTime = Date.now() - startTime

      setHealth({
        status: responseTime < 1000 ? 'healthy' : 'degraded',
        apiReachable: true,
        responseTime,
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      setHealth({
        status: 'unhealthy',
        apiReachable: false,
        responseTime: null,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setIsChecking(false)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  const getStatusIcon = () => {
    if (!health) return <AlertCircle className="h-8 w-8 text-gray-400" />

    switch (health.status) {
      case 'healthy':
        return <CheckCircle className="h-8 w-8 text-green-600" />
      case 'degraded':
        return <AlertCircle className="h-8 w-8 text-yellow-600" />
      case 'unhealthy':
        return <XCircle className="h-8 w-8 text-red-600" />
    }
  }

  const getStatusColor = () => {
    if (!health) return 'text-gray-600'

    switch (health.status) {
      case 'healthy':
        return 'text-green-600'
      case 'degraded':
        return 'text-yellow-600'
      case 'unhealthy':
        return 'text-red-600'
    }
  }

  const getStatusBgColor = () => {
    if (!health) return 'bg-gray-100'

    switch (health.status) {
      case 'healthy':
        return 'bg-green-50'
      case 'degraded':
        return 'bg-yellow-50'
      case 'unhealthy':
        return 'bg-red-50'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">System Health</h1>
          <p className="text-gray-500 mt-1">
            Monitor the status of your TigerBeetle API
          </p>
        </div>
        <Button onClick={checkHealth} disabled={isChecking}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isChecking ? 'animate-spin' : ''}`} />
          Check Health
        </Button>
      </div>

      <Card className={getStatusBgColor()}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">System Status</CardTitle>
              <CardDescription>
                {health
                  ? `Last checked: ${new Date(health.timestamp).toLocaleString()}`
                  : 'Checking system health...'}
              </CardDescription>
            </div>
            {getStatusIcon()}
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-3xl font-bold ${getStatusColor()}`}>
            {health ? health.status.toUpperCase() : 'CHECKING...'}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Reachable</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {health ? (
                health.apiReachable ? (
                  <span className="text-green-600">Yes</span>
                ) : (
                  <span className="text-red-600">No</span>
                )
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {health && health.responseTime !== null ? (
                <span
                  className={
                    health.responseTime < 500
                      ? 'text-green-600'
                      : health.responseTime < 1000
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }
                >
                  {health.responseTime}ms
                </span>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Endpoint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-mono break-all">
              {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Health Check Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>Healthy:</strong> API is responding quickly ({"<"}1000ms) and all systems
            are operational.
          </p>
          <p>
            <strong>Degraded:</strong> API is reachable but responding slowly. This may
            indicate high load or network issues.
          </p>
          <p>
            <strong>Unhealthy:</strong> API is not reachable. Check your network connection
            and ensure the TigerBeetle API is running.
          </p>
          <p className="mt-4">
            <strong>Note:</strong> This health check performs a simple API request to verify
            connectivity and response time. It does not check the underlying TigerBeetle
            database cluster health.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
