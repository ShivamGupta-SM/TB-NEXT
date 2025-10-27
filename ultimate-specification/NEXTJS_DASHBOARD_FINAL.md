# TigerBeetle Dashboard - Final Implementation Plan

> **Simple, well-integrated dashboard with proven tech stack**

**Timeline**: 4-6 weeks
**Focus**: Essential features, stable dependencies, production-ready
**Philosophy**: Keep it simple, keep it working

---

## Tech Stack (Proven & Stable)

| Category | Technology | Version | Why This Version |
|----------|-----------|---------|------------------|
| **Framework** | Next.js | 14.2.x | Stable App Router, proven in production |
| **React** | React | 18.3.x | Battle-tested, wide ecosystem support |
| **Language** | TypeScript | 5.3.x - 5.6.x | Mature, stable type system |
| **Styling** | Tailwind CSS | 3.4.x | Production-ready, extensive plugins |
| **UI Components** | shadcn/ui | Latest | Radix UI under the hood, accessible |
| **Icons** | Lucide React | Latest | Clean, tree-shakeable icons |
| **State Management** | Zustand | 4.5.x | Simple, performant, minimal boilerplate |
| **Forms** | React Hook Form | 7.51.x | Best form performance, minimal re-renders |
| **Validation** | Zod | 3.23.x | Type-safe schemas, great DX |
| **Data Fetching** | TanStack Query | 5.51.x | Industry standard for server state |
| **Tables** | TanStack Table | 8.17.x | Headless, powerful, flexible |
| **Virtualization** | TanStack Virtual | 3.8.x | Handle large lists efficiently |
| **Charts** | Recharts | 2.12.x | Declarative, composable charts |
| **Date Handling** | date-fns | 3.6.x | Lightweight, modular date utils |
| **Formatting** | numeral | 2.0.6 | Currency and number formatting |

### HTTP Client
- **axios** 1.6.x - Simple, reliable API calls

---

## Quick Start

```bash
# 1. Create Next.js app
npx create-next-app@14.2.15 tigerbeetle-dashboard \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd tigerbeetle-dashboard

# 2. Install core dependencies
npm install @tanstack/react-query@5.51.21 \
  @tanstack/react-table@8.17.3 \
  axios@1.6.8 \
  date-fns@3.6.0 \
  numeral@2.0.6 \
  zustand@4.5.4 \
  react-hook-form@7.51.5 \
  zod@3.23.8 \
  @hookform/resolvers@3.9.0

# 3. Install shadcn/ui
npx shadcn-ui@latest init

# 4. Install types
npm install -D @types/numeral@2.0.5

# 5. Start development
npm run dev
```

---

## Complete Package.json

**File**: `package.json`

```json
{
  "name": "tigerbeetle-dashboard",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.15",
    "react": "18.3.1",
    "react-dom": "18.3.1",

    "@tanstack/react-query": "^5.51.21",
    "@tanstack/react-table": "^8.17.3",
    "@tanstack/react-virtual": "^3.8.4",

    "axios": "^1.6.8",
    "zustand": "^4.5.4",

    "react-hook-form": "^7.51.5",
    "@hookform/resolvers": "^3.9.0",
    "zod": "^3.23.8",

    "date-fns": "^3.6.0",
    "numeral": "^2.0.6",

    "recharts": "^2.12.7",
    "lucide-react": "^0.424.0",

    "tailwindcss": "^3.4.10",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.2",

    "@radix-ui/react-dialog": "^1.1.1",
    "@radix-ui/react-dropdown-menu": "^2.1.1",
    "@radix-ui/react-select": "^2.1.1",
    "@radix-ui/react-toast": "^1.2.1"
  },
  "devDependencies": {
    "@types/node": "^20.14.15",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/numeral": "^2.0.5",

    "typescript": "^5.5.4",

    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.15",

    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.41"
  }
}
```

---

## Project Structure (Minimal but Complete)

```
tigerbeetle-dashboard/
├── src/
│   ├── app/
│   │   ├── (dashboard)/                    # Dashboard routes
│   │   │   ├── layout.tsx                  # Sidebar + header layout
│   │   │   ├── page.tsx                    # Home (redirect to accounts)
│   │   │   ├── accounts/
│   │   │   │   ├── page.tsx                # List accounts
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Account details
│   │   │   ├── transfers/
│   │   │   │   ├── page.tsx                # List transfers
│   │   │   │   ├── pending/
│   │   │   │   │   └── page.tsx            # Pending transfers
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Transfer details
│   │   │   └── utilities/
│   │   │       ├── id-generator/
│   │   │       │   └── page.tsx
│   │   │       ├── export/
│   │   │       │   └── page.tsx
│   │   │       └── health/
│   │   │           └── page.tsx
│   │   ├── layout.tsx                      # Root layout
│   │   ├── globals.css                     # Global styles
│   │   └── providers.tsx                   # React Query provider
│   │
│   ├── components/
│   │   ├── ui/                             # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── table.tsx
│   │   │   └── toast.tsx
│   │   ├── layout/
│   │   │   ├── sidebar.tsx
│   │   │   └── header.tsx
│   │   ├── accounts/
│   │   │   ├── account-table.tsx
│   │   │   ├── account-filters.tsx
│   │   │   └── create-account-dialog.tsx
│   │   └── transfers/
│   │       ├── transfer-table.tsx
│   │       ├── transfer-filters.tsx
│   │       └── create-transfer-dialog.tsx
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts                   # Axios instance
│   │   │   ├── accounts.ts                 # Account API
│   │   │   └── transfers.ts                # Transfer API
│   │   ├── hooks/
│   │   │   ├── use-accounts.ts             # Account hooks
│   │   │   └── use-transfers.ts            # Transfer hooks
│   │   ├── stores/
│   │   │   └── ui-store.ts                 # UI state (sidebar, etc)
│   │   └── utils/
│   │       ├── cn.ts                       # Class name helper
│   │       └── format.ts                   # Formatters
│   │
│   └── types/
│       ├── account.ts
│       ├── transfer.ts
│       └── index.ts
│
├── public/
├── docker/
│   └── Dockerfile
├── docker-compose.yml
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Core Implementation

### 1. Next.js Config

**File**: `next.config.js`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // For Docker

  // Disable telemetry
  reactStrictMode: true,

  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
```

### 2. Tailwind Config

**File**: `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}

export default config
```

### 3. Global Styles

**File**: `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

### 4. React Query Provider

**File**: `src/app/providers.tsx`

```typescript
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

### 5. Root Layout

**File**: `src/app/layout.tsx`

```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TigerBeetle Dashboard',
  description: 'Financial accounting dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

### 6. API Client

**File**: `src/lib/api/client.ts`

```typescript
import axios, { AxiosError } from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = typeof window !== 'undefined'
      ? localStorage.getItem('auth_token')
      : null

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)
```

### 7. Accounts API

**File**: `src/lib/api/accounts.ts`

```typescript
import { apiClient } from './client'
import type { Account, CreateAccountDTO, AccountFilters } from '@/types/account'

export const accountsApi = {
  getAll: async (params?: AccountFilters) => {
    const { data } = await apiClient.get<{ success: boolean; data: Account[] }>(
      '/accounts',
      { params }
    )
    return data.data
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<{ success: boolean; data: Account }>(
      `/accounts/${id}`
    )
    return data.data
  },

  create: async (account: CreateAccountDTO) => {
    const { data } = await apiClient.post<{ success: boolean; data: Account[] }>(
      '/accounts',
      [account] // API expects array
    )
    return data.data[0]
  },

  lookup: async (ids: string[]) => {
    const { data } = await apiClient.post<{ success: boolean; data: Account[] }>(
      '/accounts/lookup',
      { ids }
    )
    return data.data
  },

  getTransfers: async (id: string, params?: any) => {
    const { data } = await apiClient.get(`/accounts/${id}/transfers`, { params })
    return data.data
  },

  getBalances: async (id: string, params?: any) => {
    const { data } = await apiClient.get(`/accounts/${id}/balances`, { params })
    return data.data
  },
}
```

### 8. Transfers API

**File**: `src/lib/api/transfers.ts`

```typescript
import { apiClient } from './client'
import type { Transfer, CreateTransferDTO, TransferFilters } from '@/types/transfer'

export const transfersApi = {
  getAll: async (params?: TransferFilters) => {
    const { data } = await apiClient.get<{ success: boolean; data: Transfer[] }>(
      '/transfers',
      { params }
    )
    return data.data
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<{ success: boolean; data: Transfer }>(
      `/transfers/${id}`
    )
    return data.data
  },

  create: async (transfer: CreateTransferDTO) => {
    const { data } = await apiClient.post<{ success: boolean; data: Transfer[] }>(
      '/transfers',
      [transfer] // API expects array
    )
    return data.data[0]
  },

  post: async (id: string) => {
    const { data } = await apiClient.post(`/transfers/${id}/post`)
    return data
  },

  void: async (id: string) => {
    const { data } = await apiClient.post(`/transfers/${id}/void`)
    return data
  },

  getPending: async (params?: any) => {
    const { data } = await apiClient.get('/transfers', {
      params: { ...params, flags: 'pending' },
    })
    return data.data
  },
}
```

### 9. React Query Hooks - Accounts

**File**: `src/lib/hooks/use-accounts.ts`

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { accountsApi } from '@/lib/api/accounts'
import type { CreateAccountDTO, AccountFilters } from '@/types/account'
import { toast } from '@/components/ui/use-toast'

export function useAccounts(filters?: AccountFilters) {
  return useQuery({
    queryKey: ['accounts', filters],
    queryFn: () => accountsApi.getAll(filters),
  })
}

export function useAccount(id: string) {
  return useQuery({
    queryKey: ['account', id],
    queryFn: () => accountsApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (account: CreateAccountDTO) => accountsApi.create(account),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      toast({
        title: 'Success',
        description: 'Account created successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to create account',
        variant: 'destructive',
      })
    },
  })
}
```

### 10. React Query Hooks - Transfers

**File**: `src/lib/hooks/use-transfers.ts`

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { transfersApi } from '@/lib/api/transfers'
import type { CreateTransferDTO, TransferFilters } from '@/types/transfer'
import { toast } from '@/components/ui/use-toast'

export function useTransfers(filters?: TransferFilters) {
  return useQuery({
    queryKey: ['transfers', filters],
    queryFn: () => transfersApi.getAll(filters),
  })
}

export function useTransfer(id: string) {
  return useQuery({
    queryKey: ['transfer', id],
    queryFn: () => transfersApi.getById(id),
    enabled: !!id,
  })
}

export function usePendingTransfers(params?: any) {
  return useQuery({
    queryKey: ['transfers', 'pending', params],
    queryFn: () => transfersApi.getPending(params),
  })
}

export function useCreateTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (transfer: CreateTransferDTO) => transfersApi.create(transfer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer created successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to create transfer',
        variant: 'destructive',
      })
    },
  })
}

export function usePostTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transfersApi.post(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer posted successfully',
      })
    },
  })
}

export function useVoidTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transfersApi.void(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] })
      toast({
        title: 'Success',
        description: 'Transfer voided successfully',
      })
    },
  })
}
```

### 11. Utilities

**File**: `src/lib/utils/cn.ts`

```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**File**: `src/lib/utils/format.ts`

```typescript
import { format as formatDate } from 'date-fns'
import numeral from 'numeral'

export function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseInt(amount, 10) : amount
  return numeral(num / 100).format('$0,0.00')
}

export function formatAccountId(id: string): string {
  if (id.length <= 12) return id
  return `${id.slice(0, 8)}...${id.slice(-4)}`
}

export function formatTimestamp(timestamp: string | number): string {
  const date = typeof timestamp === 'string'
    ? new Date(timestamp)
    : new Date(timestamp * 1000)
  return formatDate(date, 'MMM dd, yyyy HH:mm:ss')
}

export function formatNumber(num: number): string {
  return numeral(num).format('0,0')
}
```

### 12. UI Store (Zustand)

**File**: `src/lib/stores/ui-store.ts`

```typescript
import { create } from 'zustand'

interface UIStore {
  sidebarOpen: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
```

### 13. TypeScript Types

**File**: `src/types/account.ts`

```typescript
export interface Account {
  id: string
  ledger: number
  code: number
  flags: string[]
  debits_pending: string
  debits_posted: string
  credits_pending: string
  credits_posted: string
  timestamp: string
}

export interface CreateAccountDTO {
  id?: string
  ledger: number
  code: number
  flags?: string[]
}

export interface AccountFilters {
  ledger?: number
  code?: number
  limit?: number
  offset?: number
}
```

**File**: `src/types/transfer.ts`

```typescript
export interface Transfer {
  id: string
  debit_account_id: string
  credit_account_id: string
  amount: string
  ledger: number
  code: number
  flags: string[]
  timestamp: string
  pending_id?: string
  timeout?: number
}

export interface CreateTransferDTO {
  id?: string
  debit_account_id: string
  credit_account_id: string
  amount: string | number
  ledger: number
  code: number
  flags?: string[]
  pending_id?: string
  timeout?: number
}

export interface TransferFilters {
  ledger?: number
  code?: number
  flags?: string
  limit?: number
  offset?: number
}
```

---

## Docker Deployment

### Docker Compose

**File**: `docker-compose.yml`

```yaml
version: '3.9'

services:
  # TigerBeetle Cluster
  tigerbeetle-1:
    image: ghcr.io/tigerbeetle/tigerbeetle:latest
    container_name: tb-replica-1
    volumes:
      - tb-data-1:/data
    ports:
      - "3001:3000"
    command: start --addresses=0.0.0.0:3000 /data/0_0.tigerbeetle
    networks:
      - tb-network
    restart: unless-stopped

  tigerbeetle-2:
    image: ghcr.io/tigerbeetle/tigerbeetle:latest
    container_name: tb-replica-2
    volumes:
      - tb-data-2:/data
    ports:
      - "3002:3000"
    command: start --addresses=0.0.0.0:3000 /data/0_1.tigerbeetle
    networks:
      - tb-network
    restart: unless-stopped

  tigerbeetle-3:
    image: ghcr.io/tigerbeetle/tigerbeetle:latest
    container_name: tb-replica-3
    volumes:
      - tb-data-3:/data
    ports:
      - "3003:3000"
    command: start --addresses=0.0.0.0:3000 /data/0_2.tigerbeetle
    networks:
      - tb-network
    restart: unless-stopped

  # REST API (your existing API)
  api:
    build:
      context: ../TB TEST
      dockerfile: Dockerfile.clustered
    container_name: tb-api
    ports:
      - "8080:8080"
    environment:
      - NODE_ENV=production
      - TIGERBEETLE_ADDRESSES=tigerbeetle-1:3000,tigerbeetle-2:3000,tigerbeetle-3:3000
      - CORS_ORIGIN=http://localhost:3000,http://dashboard:3000
    depends_on:
      - tigerbeetle-1
      - tigerbeetle-2
      - tigerbeetle-3
    networks:
      - tb-network
    restart: unless-stopped

  # Dashboard (Next.js)
  dashboard:
    build:
      context: .
      dockerfile: docker/Dockerfile
    container_name: tb-dashboard
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8080/api/v1
    depends_on:
      - api
    networks:
      - tb-network
    restart: unless-stopped

volumes:
  tb-data-1:
  tb-data-2:
  tb-data-3:

networks:
  tb-network:
    driver: bridge
```

### Dockerfile

**File**: `docker/Dockerfile`

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

---

## Implementation Checklist

### Week 1: Foundation
- [ ] Create Next.js project
- [ ] Install all dependencies (exact versions above)
- [ ] Set up Tailwind CSS
- [ ] Initialize shadcn/ui
- [ ] Create folder structure
- [ ] Set up API client (axios)
- [ ] Create React Query provider
- [ ] Create utility functions (format, cn)
- [ ] Create TypeScript types
- [ ] Set up Zustand store

### Week 2: Accounts Module
- [ ] Install shadcn components (button, input, dialog, table)
- [ ] Create Sidebar component
- [ ] Create Header component
- [ ] Create Dashboard layout
- [ ] Create Accounts API hooks
- [ ] Create Accounts list page
- [ ] Create Account detail page
- [ ] Create Account creation dialog
- [ ] Add basic filtering

### Week 3: Transfers Module
- [ ] Create Transfers API hooks
- [ ] Create Transfers list page
- [ ] Create Transfer detail page
- [ ] Create Transfer creation dialog
- [ ] Create Pending transfers page
- [ ] Add Post/Void actions
- [ ] Add basic filtering

### Week 4: Polish & Deploy
- [ ] Create utility pages (ID generator, export, health)
- [ ] Add loading states
- [ ] Add error handling
- [ ] Make responsive (mobile)
- [ ] Test all flows
- [ ] Set up Docker Compose
- [ ] Deploy and verify

---

## Environment Variables

**File**: `.env.example`

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1

# Node Environment
NODE_ENV=development
```

**File**: `.env.local` (create this, don't commit)

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
NODE_ENV=development
```

---

## Deployment Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f dashboard

# Rebuild dashboard
docker-compose up -d --build dashboard

# Stop all services
docker-compose down

# Stop and remove data (DANGER)
docker-compose down -v
```

---

## What You Get

### ✅ Features
- List/view/create accounts
- List/view/create transfers
- Pending transfers with post/void
- ID generator
- Export to CSV
- Health monitoring
- Responsive design
- Loading states
- Error handling

### ✅ Tech Stack
- Proven, stable versions
- Wide community support
- Good documentation
- Production-ready

### ✅ Code Quality
- TypeScript for type safety
- React Hook Form for performant forms
- Zod for validation
- TanStack Query for server state
- Zustand for minimal client state

---

## Next Steps

**Start now**:

```bash
# 1. Run the Quick Start commands at the top
# 2. Copy the code files above
# 3. Start coding Week 1 tasks
```

**Timeline**: 4 weeks to production-ready dashboard

**Questions?** Everything is documented above with working code examples.
