# Accessibility Guidelines (WCAG AA)

> **Navigation**: [← Previous](12-RESPONSIVE-DESIGN.md) | [Index](00-DESIGN-INDEX.md) | [Next →](14-IMPLEMENTATION-GUIDE.md)

---

## Contents

- ARIA
- Keyboard Navigation
- Screen Readers

---

├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 5.3 Implementation Phases

### Phase 1: Foundation (Week 1-2)
**Goal:** Set up project and implement design system

Tasks:
1. ✅ Initialize project (Vite + React + TypeScript)
2. ✅ Set up design tokens (CSS variables from Part 1)
3. ✅ Implement base components (Button, Input, Select, etc.)
4. ✅ Create layout shell (App Shell, Sidebar, TopBar)
5. ✅ Set up routing (React Router)
6. ✅ Configure API client (Axios with interceptors)

**Deliverable:** Working app shell with navigation

### Phase 2: Core Features (Week 3-5)
**Goal:** Implement accounts and transfers pages

Tasks:
1. ✅ Dashboard Home page
   - System health widget
   - Quick actions grid
   - (KPI cards removed - no aggregation API)
2. ✅ All Accounts page
   - Account list table
   - Filters and search
   - Pagination
3. ✅ Account Detail panel
4. ✅ Create Account modal
5. ✅ All Transfers page
6. ✅ Transfer Detail panel
7. ✅ Create Transfer modal (simple)

**Deliverable:** View and create accounts/transfers

### Phase 3: Advanced Features (Week 6-7)
**Goal:** Multi-transfers and pending transfer management

Tasks:
1. ✅ Multi-Debit Transfer form
2. ✅ Multi-Credit Transfer form
3. ✅ Multi-Debit-Credit Transfer form
4. ✅ Pending Transfers page
   - Timeout tracking
   - Complete/Void actions
   - Batch operations

**Deliverable:** Full transfer capabilities

### Phase 4: Utilities & Polish (Week 8)
**Goal:** Utility pages and final polish

Tasks:
1. ✅ ID Generator page
2. ✅ Export Data page
3. ✅ System Health page
4. ✅ Error handling (toast notifications)
5. ✅ Loading states (skeletons, spinners)
6. ✅ Empty states
7. ✅ Responsive design tweaks
8. ✅ Accessibility audit
9. ✅ Performance optimization

**Deliverable:** Production-ready dashboard

### Phase 5: Testing & Deployment (Week 9-10)
**Goal:** Comprehensive testing and deployment

Tasks:
1. ✅ Unit tests (components)
2. ✅ Integration tests (API calls)
3. ✅ E2E tests (critical flows)
4. ✅ Accessibility testing (axe-core)
5. ✅ Performance testing (Lighthouse)
6. ✅ Browser compatibility testing
7. ✅ Build optimization
8. ✅ Deploy to production

**Deliverable:** Live, tested dashboard

## 5.4 Code Examples

### API Service Setup

```typescript
// src/services/api.ts
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_TOKEN}`,
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Account Service

```typescript
// src/services/accounts.ts
import { api } from './api';
import type { Account, AccountFilters, PaginatedResponse } from './types';

export const accountsService = {
  // Get all accounts
  async getAll(filters?: AccountFilters) {
    const { data } = await api.get<PaginatedResponse<Account>>('/accounts', {
      params: filters,
    });
    return data;
  },

  // Get single account
  async getById(id: string) {
    const { data } = await api.get<{ success: boolean; data: Account }>(`/accounts/${id}`);
    return data.data;
  },

  // Create account(s)
  async create(accounts: Partial<Account>[]) {
    const { data } = await api.post('/accounts', accounts);
    return data;
  },
};
```

### Custom Hook Example

```typescript
// src/hooks/useAccounts.ts
import { useQuery } from '@tanstack/react-query';
import { accountsService } from '../services/accounts';
import type { AccountFilters } from '../services/types';

export function useAccounts(filters?: AccountFilters) {
  return useQuery({
    queryKey: ['accounts', filters],
    queryFn: () => accountsService.getAll(filters),
    staleTime: 30000, // 30 seconds
  });
}

export function useAccount(id: string) {
  return useQuery({
    queryKey: ['account', id],
    queryFn: () => accountsService.getById(id),
    enabled: !!id,
  });
}
```

### Component Example

```typescript
// src/components/Button/Button.tsx
import React from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  className,
---

> **Navigation**: [← Previous](12-RESPONSIVE-DESIGN.md) | [Index](00-DESIGN-INDEX.md) | [Next →](14-IMPLEMENTATION-GUIDE.md)
