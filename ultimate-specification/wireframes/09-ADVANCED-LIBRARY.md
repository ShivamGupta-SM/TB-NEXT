# Advanced Component Library (4)

> **Navigation**: [← Previous](08-UI-COMPONENTS.md) | [Index](00-INDEX.md) | [Next →](10-ADVANCED-FEATURES.md)

---

## 8. ADVANCED COMPONENT LIBRARY

### 8.1 StatusBadge (TypeScript Component)

**Source:** DASHBOARD_DESIGN_V2.md (lines 875-939)
**Why Best:** Professional TypeScript interface with complete styling spec, animation support, and size variants

**Unique Features:**
- TypeScript props interface for type safety
- Animated pulsing dot for pending status
- Size variants (sm, md, lg)
- Optional click handlers
- SCSS styling with CSS custom properties
- Semantic color system

```
Visual Variants:
┌────────────┐  ┌─────────────┐  ┌────────────┐  ┌────────────┐
│ 🟢 Posted  │  │ 🟡 Pending  │  │ ⚪ Voided  │  │ 🔴 Failed  │
└────────────┘  └─────────────┘  └────────────┘  └────────────┘

Size Variants:
┌──────────┐  ┌────────────┐  ┌──────────────┐
│ 🟢 Posted│  │ 🟢 Posted  │  │ 🟢 Posted    │  (sm, md, lg)
└──────────┘  └────────────┘  └──────────────┘
```

**TypeScript Interface:**
```typescript
interface StatusBadgeProps {
  status: 'posted' | 'pending' | 'voided' | 'failed';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  onClick?: () => void;
  className?: string;
}

// Usage:
<StatusBadge status="posted" />
<StatusBadge status="pending" size="lg" />
<StatusBadge status="failed" onClick={() => showDetails()} />
```

**Styling:**
```scss
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);

  &.posted {
    background: var(--color-success-surface);
    color: var(--color-success);
  }

  &.pending .dot {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
}
```

---

### 8.2 AccountSelector (Combobox)

**Source:** DASHBOARD_DESIGN_V2.md (lines 943-984)
**Why Best:** Advanced combobox with fuzzy search, recent accounts from localStorage, balance preview, and quick create option

**Unique Features:**
- Fuzzy search by ID or custom fields
- Recent accounts (persisted in localStorage)
- Live balance preview in dropdown
- Quick create new account option
- Keyboard navigation (arrow keys, Enter, Escape)
- Filter by ledger/balance range
- TypeScript props for type safety

```
┌──────────────────────────────────────────────────────────┐
│ 🔍 Search accounts by ID or name...               ▼     │
└──────────────────────────────────────────────────────────┘
        ↓ (When focused, show dropdown)
┌──────────────────────────────────────────────────────────┐
│ Recent Accounts                                          │
├──────────────────────────────────────────────────────────┤
│ > #1234567890123456789 (Balance: $50,000) ←  Highlighted│
│   #9876543210987654321 (Balance: $25,000)               │
│   #1111111111111111111 (Balance: $100)                  │
├──────────────────────────────────────────────────────────┤
│ [+ Create New Account]                                   │
└──────────────────────────────────────────────────────────┘

Keyboard Navigation:
↑↓     Navigate options
Enter  Select highlighted
Esc    Close dropdown
```

**TypeScript Interface:**
```typescript
interface AccountSelectorProps {
  value: string | null;
  onChange: (accountId: string) => void;
  onCreateNew?: () => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  filter?: {
    ledger?: number;
    minBalance?: string;
    maxBalance?: string;
  };
}

// Usage:
<AccountSelector
  value={selectedAccountId}
  onChange={(id) => setSelectedAccountId(id)}
  onCreateNew={() => openCreateModal()}
  filter={{ ledger: 1, minBalance: "0" }}
  required
/>
```

**Implementation Notes:**
- Uses Combobox from Headless UI or Radix UI
- Stores last 10 accessed accounts in localStorage
- Fetches balance on dropdown open
- Debounces search queries (300ms)

---

### 8.3 CurrencyInput

**Source:** DASHBOARD_DESIGN_V2.md (lines 988-1023)
**Why Best:** Locale-aware currency formatting with real-time validation against account balance, min/max validation, and precision control

**Unique Features:**
- Auto-formatting on blur (adds thousands separators)
- Currency symbol support (USD $, EUR €, etc.)
- Configurable decimal precision
- Min/max amount validation
- Optional balance validation (checks if debit amount exceeds balance)
- Locale-aware number formatting
- TypeScript props

```
Input States:

Editing:
┌────────────────────────┐
│ $ 10000.00_            │  ← Raw input during editing
└────────────────────────┘

On Blur (Formatted):
┌────────────────────────┐
│ $ 10,000.00            │  ← Auto-formatted with thousands separator
└────────────────────────┘

Validation Error:
┌────────────────────────┐
│ $ 150,000.00           │
└────────────────────────┘
  ⚠️ Amount exceeds available balance ($100,000)

Balance Check (Success):
┌────────────────────────┐
│ $ 5,000.00             │
└────────────────────────┘
  ✅ Within available balance
```

**TypeScript Interface:**
```typescript
interface CurrencyInputProps {
  value: string | number;
  onChange: (value: string) => void;
  currency?: string; // Default: 'USD'
  precision?: number; // Default: 2
  min?: number;
  max?: number;
  validateBalance?: {
    accountId: string;
    mode: 'debit' | 'credit';
  };
  required?: boolean;
  disabled?: boolean;
}

// Usage:
<CurrencyInput
  value={amount}
  onChange={(val) => setAmount(val)}
  currency="USD"
  precision={2}
  min={1}
  validateBalance={{
    accountId: debitAccountId,
    mode: 'debit'
  }}
  required
/>
```

**Implementation Notes:**
- Uses Intl.NumberFormat for locale-aware formatting
- Validates on blur and on form submit
- Fetches account balance if validateBalance is provided
- Displays inline validation messages

---

### 8.4 ConfirmDialog

**Source:** DASHBOARD_DESIGN_V2.md (lines 1027-1061)
**Why Best:** Safety-first destructive action confirmation with text verification, disabled submit until confirmed, and clear warnings

**Unique Features:**
- Explicit text confirmation ("Type CLOSE to confirm")
- Submit button disabled until user types exact text
- Clear warning messages with icons
- Shows affected resources (account ID, balance, etc.)
- Optional reason/notes field
- Countdown timer for critical actions (database reset)
- Escape key to cancel

```
┌───────────────────────────────────────────────────────────┐
│ ⚠️  Confirm Account Closure                               │
├───────────────────────────────────────────────────────────┤
│ You are about to close account:                           │
│ #1234567890123456789                                      │
│                                                           │
│ Current balance: $25,000.00                               │
│                                                           │
│ This balance will be transferred to:                      │
│ ┌───────────────────────────────────────────────────────┐│
│ │ 🔍 Select destination account...                   ▼ ││
│ └───────────────────────────────────────────────────────┘│
│                                                           │
│ ⚠️ This action cannot be undone.                          │
│                                                           │
│ Type "CLOSE" to confirm:                                  │
│ ┌───────────────────────────────────────────────────────┐│
│ │ [_______________]                                     ││
│ └───────────────────────────────────────────────────────┘│
│                                                           │
│                           [Cancel] [Close Account]        │
│                                   (disabled until typed)  │
└───────────────────────────────────────────────────────────┘

Critical Action Variant (Database Reset):
┌───────────────────────────────────────────────────────────┐
│ 🚨 DANGER: Reset Database                                 │
├───────────────────────────────────────────────────────────┤
│ This will permanently delete:                             │
│ • 1,234,567 accounts                                      │
│ • 5,678,901 transfers                                     │
│ • All pending operations                                  │
│                                                           │
│ 🚨 THIS CANNOT BE UNDONE                                  │
│                                                           │
│ Type "DELETE EVERYTHING" to confirm:                      │
│ [_______________]                                         │
│                                                           │
│ Action will be available in: 10 seconds...                │
│                                                           │
│                           [Cancel] [Reset Database]       │
│                                   (countdown + disabled)  │
└───────────────────────────────────────────────────────────┘
```

**Safety Features:**
- Explicit text confirmation for destructive actions
- Disabled submit until confirmed
- Countdown for critical actions (prevents accidental clicks)
- Clear warning messages with severity icons
- Shows affected resources and counts
- Escape key to cancel
- Optional reason/notes field

**Use Cases:**
- Account closure with balance transfer
- Void/delete transfers
- Database reset (development)
- Bulk operations
- Scheduled operation cancellation

---

---

> **Navigation**: [← Previous](08-UI-COMPONENTS.md) | [Index](00-INDEX.md) | [Next →](10-ADVANCED-FEATURES.md)
