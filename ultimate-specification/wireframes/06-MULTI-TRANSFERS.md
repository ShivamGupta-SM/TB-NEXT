# Multi-Transfer Components (4)

> **Navigation**: [← Previous](05-TRANSFERS.md) | [Index](00-INDEX.md) | [Next →](07-UTILITIES.md)

---

## Overview

Multi-transfer forms enable complex financial operations involving multiple accounts in a single atomic operation.

**Total Components**: 4
**API Endpoints**: `/multi-transfers/*`
**Complexity**: Advanced

---

## 5.1 Multi-Debit Transfer Form

**Source:** DASHBOARD_DESIGN_ULTIMATE_PART3.md (lines 1530-1839)
**Why Best:** Professional HTML layout with visual diagrams, rich account detail cards, real-time balance validation, and inline balance checks per account

### Unique Features
- Visual transfer flow diagram (Sources A,B,C → Destination D)
- Account detail cards showing ledger, code, and current balance
- Per-row balance validation with check icons
- Real-time total summary with large display
- Collapsible JSON preview
- Professional form wizard layout

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ Multi-Debit Transfer                                             │
│ Multiple accounts → One account                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│ ┌─ VISUAL DIAGRAM ─────────────────────────────────────────────┐│
│ │                                                               ││
│ │  ┌─ DEBIT ACCOUNTS ──┐         ┌─ CREDIT ACCOUNT ──┐        ││
│ │  │   (Sources)       │         │   (Destination)   │        ││
│ │  │                   │         │                   │        ││
│ │  │      [A]          │         │                   │        ││
│ │  │      [B]          │  ──→   │       [D]         │        ││
│ │  │      [C]          │         │   (Primary)       │        ││
│ │  │                   │         │                   │        ││
│ │  └───────────────────┘         └───────────────────┘        ││
│ │                                                               ││
│ └───────────────────────────────────────────────────────────────┘│
│                                                                  │
│ Destination Account (Credit) *                                  │
│ ┌────────────────────────────────────────────────────────────┐ │
│ │ 🔍 Search or enter account ID...                           │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Selected Account:                                     [Change]   │
│ ┌────────────────────────────────────────────────────────────┐ │
│ │ #2000000000000001                                          │ │
│ │ Ledger: [1]  Code: [200]  Current Balance: $10,000.00     │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Source Accounts (Debits) *                       [+ Add Account]│
│ Multiple accounts that will send funds to the destination.      │
│                                                                  │
│ ┌────────────────────────────────────────────────────────────┐ │
│ │ 1.  Account                         Amount                 │ │
│ │     [1000000000000001          ]    [$     1,500.00   ] [×]│ │
│ │     #1000000000000001 • Ledger 1 • Available: $5,000      │ │
│ │     ✓ Within available balance                             │ │
│ ├────────────────────────────────────────────────────────────┤ │
│ │ 2.  Account                         Amount                 │ │
│ │     [1000000000000002          ]    [$     1,500.00   ] [×]│ │
│ │     #1000000000000002 • Ledger 1 • Available: $3,000      │ │
│ │     ✓ Within available balance                             │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ ℹ️ Add 2-10 source accounts. All must be in the same ledger.    │
│                                                                  │
│ ┌─ SUMMARY ────────────────────────────────────────────────────┐│
│ │ Total Debits:              $3,000.00                        ││
│ │ Number of Accounts:        2                                ││
│ │ Destination will receive:  +$3,000.00                       ││
│ └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│ Ledger: [1 ▼]  Code: [1 ▼]                                     │
│                                                                  │
│ ▸ Preview JSON Request                                          │
│                                                                  │
│                                        [Cancel] [Create Transfer]│
└──────────────────────────────────────────────────────────────────┘
```

### API

**Endpoint:** `POST /multi-transfers/multi-debit`

**Request Body:**
```json
{
  "credit_account_id": "2000000000000001",
  "debit_transfers": [
    {
      "debit_account_id": "1000000000000001",
      "amount": "150000000"
    },
    {
      "debit_account_id": "1000000000000002",
      "amount": "150000000"
    }
  ],
  "ledger": 1,
  "code": 1
}
```

### Use Cases
- Split payment from multiple sources
- Collecting funds from multiple accounts
- Group contributions to shared account

### Implementation Notes
- Real-time balance validation per row
- Visual diagram updates dynamically as accounts are added
- Account detail cards fetch and display current balance
- Submit button disabled until all validations pass
- Supports 2-10 source accounts

---

## 5.2 Multi-Credit Transfer Form

**Source:** DASHBOARD_DESIGN_SIMPLIFIED.md + DASHBOARD_DESIGN_V2_ENHANCED.md (combined)
**Why Best:** Payroll-optimized with CSV import option

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│ Multi-Credit Transfer                                │
│ One pays → Multiple receive                          │
├──────────────────────────────────────────────────────┤
│                                                      │
│ Source (Debit) *                                     │
│ [1000000000000001 ▼] Who pays?                      │
│ Available: $50,000 | Ledger: 1                      │
│                                                      │
│ Destinations (Credits)                  [+ Add Row]  │
│ ┌──────────────────────────────────────────────────┐ │
│ │ 1. [200...001 ▼]  Amt: [$2,000]  ✅         [×] │ │
│ ├──────────────────────────────────────────────────┤ │
│ │ 2. [200...002 ▼]  Amt: [$2,000]  ✅         [×] │ │
│ ├──────────────────────────────────────────────────┤ │
│ │ 3. [200...003 ▼]  Amt: [$1,000]  ✅         [×] │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│ Total: $5,000 | Remaining: $45,000                  │
│ Ledger: [1 ▼]  Code: [1 ▼]                         │
│                                                      │
│ Bulk Import: [📤 Upload CSV]                        │
│ CSV Format: account_id,amount                       │
│                                                      │
│                        [Cancel] [Create Transfer]    │
└──────────────────────────────────────────────────────┘
```

### API

**Endpoint:** `POST /multi-transfers/multi-credit`

**Request Body:**
```json
{
  "debit_account_id": "1000000000000001",
  "credit_transfers": [
    {
      "credit_account_id": "2000000000000001",
      "amount": "200000000"
    },
    {
      "credit_account_id": "2000000000000002",
      "amount": "200000000"
    },
    {
      "credit_account_id": "2000000000000003",
      "amount": "100000000"
    }
  ],
  "ledger": 1,
  "code": 1
}
```

### Use Cases
- Payroll (Company → Employees)
- Dividend distribution
- Batch refunds

### Features
- CSV import for bulk operations
- Real-time remaining balance display
- Per-row validation with checkmarks
- Dynamic row addition/removal

---

## 5.3 Multi-Debit-Credit Form

**Source:** DASHBOARD_DESIGN_V2.md (lines 764-814)
**Why Best:** Visual flow builder with side-by-side layout, unallocated fund warnings, real-time balance mismatch detection, drag & drop support, and animated flow lines

### Unique Features
- Side-by-side visual flow builder (Debit | Credit columns)
- Visual flow lines showing money movement between accounts
- Unallocated fund warnings when debits > credits
- Real-time balance mismatch alerts with difference calculation
- Drag & drop to reorder accounts
- Submit button disabled until balanced
- Keyboard support (Tab navigation, Enter to add row)

### Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Multi-Debit-Credit Transfer Builder               [Save] [Submit]│
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ ┌─ DEBIT ACCOUNTS ─────────┐    ┌─ CREDIT ACCOUNTS ─────────┐  │
│ │                          │    │                           │  │
│ │ ┌──────────────────────┐ │    │ ┌──────────────────────┐ │  │
│ │ │ Account: #123...001  │ │    │ │ Account: #789...001  │ │  │
│ │ │ Amount: $5,000       │─┼────┼→│ Amount: $5,000       │ │  │
│ │ │ [Remove]             │ │    │ │ [Remove]             │ │  │
│ │ └──────────────────────┘ │    │ └──────────────────────┘ │  │
│ │                          │    │                           │  │
│ │ ┌──────────────────────┐ │    │ ┌──────────────────────┐ │  │
│ │ │ Account: #123...002  │ │    │ │ Account: #789...002  │ │  │
│ │ │ Amount: $3,000       │─┼────┼→│ Amount: $3,000       │ │  │
│ │ │ [Remove]             │ │    │ │ [Remove]             │ │  │
│ │ └──────────────────────┘ │    │ └──────────────────────┘ │  │
│ │                          │    │                           │  │
│ │ ┌──────────────────────┐ │    │                           │  │
│ │ │ Account: #123...003  │ │    │                           │  │
│ │ │ Amount: $2,000       │─┼─┐  │                           │  │
│ │ │ [Remove]             │ │ │  │                           │  │
│ │ └──────────────────────┘ │ │  │                           │  │
│ │                          │ └──┼→ (Unallocated: $2,000)    │  │
│ │                          │    │ Add credit account...     │  │
│ │ [+ Add Debit Account]    │    │                           │  │
│ │                          │    │ [+ Add Credit Account]    │  │
│ │                          │    │                           │  │
│ │ Total Debits: $10,000    │    │ Total Credits: $8,000     │  │
│ └──────────────────────────┘    └───────────────────────────┘  │
│                                                                  │
│ ❌ Balance Mismatch: Debits ($10,000) ≠ Credits ($8,000)        │
│ Difference: $2,000                                               │
│                                                                  │
│ Ledger: [1 ▼]  Code: [1 ▼]                                      │
│                                                                  │
│                                           [Cancel] [Submit]      │
│                                           (disabled until balanced)│
└─────────────────────────────────────────────────────────────────┘
```

### Interactive Features
- **Drag & Drop**: Reorder accounts within columns
- **Real-time Validation**: Balance check, duplicate detection
- **Visual Flow**: Animated lines showing money flow from debits to credits
- **Unallocated Warnings**: Shows when debit totals exceed credit allocations
- **Keyboard Support**: Tab navigation, Enter to add row

### Validation States

```
✅ BALANCED
Debits: $10,000 = Credits: $10,000
[Submit] button enabled

❌ NOT BALANCED
Debits: $10,000 ≠ Credits: $8,000
Difference: $2,000 (unallocated)
[Submit] button disabled
```

### API

**Endpoint:** `POST /multi-transfers/multi-debit-credit`

**Request Body:**
```json
{
  "debit_accounts": [
    {"account_id": "1230000000000001", "amount": "500000000"},
    {"account_id": "1230000000000002", "amount": "300000000"},
    {"account_id": "1230000000000003", "amount": "200000000"}
  ],
  "credit_accounts": [
    {"account_id": "7890000000000001", "amount": "500000000"},
    {"account_id": "7890000000000002", "amount": "300000000"},
    {"account_id": "7890000000000003", "amount": "200000000"}
  ],
  "ledger": 1,
  "code": 1
}
```

### Use Cases
- Complex fund distributions (many → many)
- Payroll splits with multiple sources
- Settlement systems
- Fund rebalancing operations

### Implementation Notes
- Must validate sum(debits) === sum(credits) before submission
- Visual flow lines update dynamically as amounts change
- Unallocated funds highlighted in red with warning icon
- Supports drag & drop for reordering (uses React DnD or similar)

---

## 5.4 Transfer Flow Diagram

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md
**Why Best:** Visual representation with drag-and-drop builder

### Wireframe

```
┌───────────────────────────────────────────────────────────────┐
│ Visual Transfer Flow Builder                  [Save] [Execute]│
├───────────────────────────────────────────────────────────────┤
│                                                               │
│ Drag accounts and connect to create transfer flow:           │
│                                                               │
│   ┌──────────────┐                                           │
│   │ Account A    │                                           │
│   │ #100...001   │───────┐                                   │
│   │ $10K avail   │       │ $3,000                            │
│   └──────────────┘       ↓                                    │
│                      ┌──────────────┐                         │
│   ┌──────────────┐   │ Account D    │                         │
│   │ Account B    │──→│ #200...001   │                         │
│   │ #100...002   │ │ │ Final Dest   │                         │
│   │ $5K avail    │ │ └──────────────┘                         │
│   └──────────────┘ │      ↑                                   │
│                  $2,000   │ $3,500                             │
│   ┌──────────────┐       │                                   │
│   │ Account C    │───────┘                                   │
│   │ #100...003   │                                           │
│   │ $8K avail    │                                           │
│   └──────────────┘                                           │
│                                                               │
│ Summary:                                                      │
│ • Total debits:  $8,500 (A: $3K, B: $2K, C: $3.5K)          │
│ • Total credits: $8,500 (D: $8,500)                          │
│ • Status: ✅ Balanced                                        │
│ • Will create: 3 linked transfers                           │
│                                                               │
│ [Preview JSON] [Test Dry Run] [Execute Transfer]             │
└───────────────────────────────────────────────────────────────┘
```

### Features
- Drag-and-drop account nodes
- Visual connection lines between accounts
- Real-time balance calculation
- Automatic path validation
- JSON preview before execution
- Dry run testing mode

### Use Cases
- Complex multi-hop transfers
- Visual planning of transfer flows
- Teaching/demonstration of transfer logic
- Advanced financial engineering

### Implementation
- Canvas-based rendering (HTML5 Canvas or React Flow)
- Interactive node connections
- Auto-layout algorithms
- Export to JSON for execution
- Save templates for reuse

---

## Summary

| Form Type | Accounts | Direction | Complexity | Use Case |
|-----------|----------|-----------|------------|----------|
| Multi-Debit | Many → One | Multiple sources to single destination | Medium | Collecting funds |
| Multi-Credit | One → Many | Single source to multiple destinations | Medium | Payroll, distribution |
| Multi-Debit-Credit | Many → Many | Complex flows between multiple accounts | High | Settlement, rebalancing |
| Flow Diagram | Variable | Visual planning and execution | Very High | Complex scenarios |

---

## Common Features

All multi-transfer forms include:

- ✅ Real-time balance validation
- ✅ Ledger consistency checks
- ✅ Atomic execution (all or nothing)
- ✅ JSON preview
- ✅ Keyboard shortcuts
- ✅ Responsive design
- ✅ Error handling with rollback
- ✅ Success confirmation

---

## Technical Notes

### Validation Rules
1. All accounts must be in the same ledger
2. Sufficient balance in all debit accounts
3. Sum of debits must equal sum of credits (for multi-debit-credit)
4. No duplicate accounts in same operation
5. Minimum 2 accounts for multi operations
6. Maximum limits per API endpoint

### Performance
- Client-side validation before API call
- Debounced balance checks
- Optimistic UI updates
- Batch API calls where possible

### Error Handling
- Inline validation errors
- Toast notifications for API errors
- Rollback on partial failure
- Clear error messages with remediation steps

---

> **Navigation**: [← Previous](05-TRANSFERS.md) | [Index](00-INDEX.md) | [Next →](07-UTILITIES.md)
