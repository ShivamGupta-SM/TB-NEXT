# Transfers Components (5)

> **Navigation**: [← Previous](04-ACCOUNTS.md) | [Index](00-INDEX.md) | [Next →](06-MULTI-TRANSFERS.md)

---

## 4. TRANSFERS COMPONENTS

### 4.1 Transfer List Table

**Source:** DASHBOARD_DESIGN_COMPLETE.md + DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Comprehensive with quick actions

```
┌──────────────────────────────────────────────────────────────────────┐
│ ID ↕      │ From      │ To        │ Amount    │ Status  │ Time      │
├──────────────────────────────────────────────────────────────────────┤
│ 500...001 │ 100...001 │ 200...002 │ $5,000    │ ✅Posted│ 2m ago    │
│ 500...002 │ 100...003 │ 200...004 │ $10,000   │ ⏳Pending│ 5m ago   │
│ 500...003 │ 100...005 │ 200...006 │ $2,500    │ ✅Posted│ 10m ago   │
│ 500...004 │ 100...007 │ 200...008 │ $750      │ ❌Voided│ 1h ago    │
├──────────────────────────────────────────────────────────────────────┤
│ Showing 1-50 of 5,678,901                          [← 1 2 3 ... →]  │
└──────────────────────────────────────────────────────────────────────┘

Status Legend:
✅ Posted  ⏳ Pending  ❌ Voided  🔗 Linked
```

**With Actions Column:**

```
┌──────────────────────────────────────────────────────────────┐
│ ID ↕    │From→To  │Amount │Status  │Time  │Actions          │
├──────────────────────────────────────────────────────────────┤
│500...001│100→200  │$5,000 │🟢Posted│2m ago│[View]           │
│500...002│100→200  │$10,000│🟡Pending│5m ago│[⚡Complete][❌] │
│500...003│100→200  │$2,500 │🟢Posted│10m  │[View]           │
│500...004│100→200  │$750   │🔴Voided│1h ago│[View]           │
└──────────────────────────────────────────────────────────────┘

Actions:
⚡ = Complete (POST /transfers/:id/completion)
❌ = Void (POST /transfers/:id/void)
```

**API:** `GET /transfers?filters&limit=50&sort=-timestamp`

---

### 4.2 Transfer Filters & Search

**Source:** DASHBOARD_DESIGN_COMPLETE.md
**Why Best:** Comprehensive filtering options

```
┌──────────────────────────────────────────────────────────────┐
│ 🔍 Search Transfer ID or Account ID...                       │
│                                                              │
│ Status: [All ▼] Ledger: [All ▼] Code: [All ▼]              │
│ From: [_______________] To: [_______________]                │
│ Amount: [$_____ to $_____]                                   │
│ Date: [2024-01-01] to [2024-12-31]                          │
│ Flags: ☐ Pending ☐ Linked ☐ Imported                        │
│ [Apply] [Reset]                           [+ Create Transfer]│
└──────────────────────────────────────────────────────────────┘
```

---

### 4.3 Transfer Detail View

**Source:** DASHBOARD_DESIGN_COMPLETE.md
**Why Best:** Visual flow diagram with before/after balances

```
┌─────────────────────────────────────────────────────────────┐
│ ← Back                                                      │
│                                                             │
│ Transfer #5000000000000001                                  │
│ Status: ✅ Posted | Created: 2024-01-15 14:30:00           │
│ Ledger: 1 | Code: 1 | Flags: [linked]                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TRANSFER FLOW                            │
│                                                             │
│   Account #100...001         ──→   Account #200...002      │
│   ┌──────────────┐   $5,000   ┌──────────────┐           │
│   │ DEBIT        │     ──→     │ CREDIT       │           │
│   │ Before: $55K │             │ Before: $20K │           │
│   │ After:  $50K │             │ After:  $25K │           │
│   └──────────────┘             └──────────────┘           │
└─────────────────────────────────────────────────────────────┘

Details:
ID:               5000000000000001
Debit Account:    1000000000000001 [View →]
Credit Account:   2000000000000002 [View →]
Amount:           $5,000.00 (500000000 cents)
Ledger:           1
Code:             1
Timestamp:        2024-01-15T14:30:00.123456789Z
Flags:            linked
User Data 128:    0x1234567890abcdef...

[View Raw JSON] [Export] [Create Reversal]
```

**Create Reversal Dialog:**
```
┌──────────────────────────────────────────────────────────┐
│ Create Compensating Transfer                             │
├──────────────────────────────────────────────────────────┤
│ This will create a NEW transfer to reverse the effects   │
│ of transfer #5000000000000001                            │
│                                                          │
│ Original Transfer:                                       │
│ • From: Account #100...001                               │
│ • To: Account #200...002                                 │
│ • Amount: $5,000.00                                      │
│                                                          │
│ Reversal Transfer:                                       │
│ • From: Account #200...002 (reversed)                    │
│ • To: Account #100...001 (reversed)                      │
│ • Amount: $5,000.00                                      │
│ • Code: 999 (Correction)                                 │
│ • Linked to original via user_data_128                   │
│                                                          │
│ ⚠️ IMPORTANT: This creates a new transfer. The original │
│ transfer remains in the ledger for audit purposes.       │
│ TigerBeetle transfers are immutable and cannot be        │
│ deleted or modified.                                     │
│                                                          │
│ Reason for reversal:                                     │
│ ● Error  ○ Duplicate  ○ Wrong Amount  ○ Other           │
│                                                          │
│          [Cancel] [Create Reversal Transfer]             │
└──────────────────────────────────────────────────────────┘
```

**API:** `GET /transfers/:id`

**Implementation Notes:**
- API returns `flags` as **bitmask** (number), not human-readable
- Example: `"flags": 2` = "linked" flag (use flags-converter.ts)
- Status determination: Check if `pending_id === "0"` → Posted, else → Pending
- Amount conversion: Use dashboard currency settings (e.g., divide by 100 for USD)
- Timestamp: Convert nanoseconds to ISO 8601 format
- **Immutability:** Transfers cannot be edited/deleted - create compensating transfers for corrections

---

### 4.4 Create Transfer Form (Simple)

**Source:** DASHBOARD_DESIGN_PRACTICAL.md + DASHBOARD_DESIGN_SIMPLIFIED.md
**Why Best:** Clean, focused, with real-time validation

```
┌──────────────────────────────────────────────────────────┐
│ Create Transfer                                [✕ Close] │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ Type: ● Simple (immediate)  ○ Pending (two-phase)       │
│                                                          │
│ From Account (Debit) *                                   │
│ [1000000000000001▼] Search...                           │
│ Available: $50,000 | Ledger: 1                          │
│                                                          │
│ To Account (Credit) *                                    │
│ [2000000000000002▼] Search...                           │
│ Ledger: 1 ✅ (matches)                                   │
│                                                          │
│ Amount * (in dollars)                                    │
│ [$5,000.00      ] Max available: $50,000                │
│ = 500000000 (in cents)                                   │
│                                                          │
│ Ledger * [1 ▼]   Code * [1 ▼]                           │
│                                                          │
│ Advanced [▼]                                             │
│ ─────────────────────────────────────────────────────    │
│ ☐ Pending (requires completion later)                   │
│ ☐ Linked (atomic with other transfers)                  │
│   Timeout (if pending): [3600] seconds (1h)              │
│                                                          │
│ User Data:                                               │
│ user_data_128: [_____________________________]           │
│                                                          │
│ ───────────────────────────────────────────────────────  │
│ PREVIEW                                                   │
│ $5,000 from Account #100...001 to #200...002            │
│                                                          │
│                               [Cancel] [Create Transfer] │
└──────────────────────────────────────────────────────────┘
```

**API:** `POST /transfers`

---

### 4.5 Pending Transfers List

**Source:** DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Urgency-based color coding with countdown

```
┌──────────────────────────────────────────────────────────┐
│ Pending Transfers                          234 pending 🟡│
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ [All] [Expiring Soon <1h] [Expiring Today]              │
│ Selected: 0 [✅Complete Selected] [❌Void Selected]      │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│☐│ID      │From→To   │Amount │Timeout Left│Actions       │
├──────────────────────────────────────────────────────────┤
│☐│500...10│100→200   │$10,000│🔴 15m left  │[⚡][❌]       │
│☐│500...11│100→200   │$5,000 │🟡 2h 30m   │[⚡][❌]       │
│☐│500...12│100→200   │$7,500 │🟢 5h 45m   │[⚡][❌]       │
└──────────────────────────────────────────────────────────┘

Color coding:
🔴 Red = <1h | 🟡 Yellow = <24h | 🟢 Green = >24h
Auto-update countdown every 10 seconds
```

**APIs:**
- `GET /transfers?flags=pending&sort=timeout`
- `POST /transfers/:id/completion` or `POST /transfers/:id/post`
- `POST /transfers/:id/void` or `DELETE /transfers/:id/pending`
- `POST /transfers/batch-completion`

**Implementation Notes:**
- API returns `timeout` in seconds and `timestamp` in nanoseconds
- Calculate time remaining: `time_left = (timestamp + timeout * 1e9) - now()`
- Use client-side JavaScript interval to update countdown every 10 seconds
- Color coding based on time_left (not from API):
  - 🔴 Red: < 1 hour remaining
  - 🟡 Yellow: < 24 hours remaining
  - 🟢 Green: > 24 hours remaining
- Sort by urgency: Expiring soonest first

---

### 5.1 Multi-Debit Transfer Form

**Source:** DASHBOARD_DESIGN_ULTIMATE_PART3.md (lines 1530-1839)
**Why Best:** Professional HTML layout with visual diagrams, rich account detail cards, real-time balance validation, and inline balance checks per account

**Unique Features:**
- Visual transfer flow diagram (Sources A,B,C → Destination D)
- Account detail cards showing ledger, code, and current balance
- Per-row balance validation with check icons
- Real-time total summary with large display
- Collapsible JSON preview
- Professional form wizard layout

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

**API:** `POST /multi-transfers/multi-debit`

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

**Use Cases:**
- Split payment from multiple sources
- Collecting funds from multiple accounts
- Group contributions to shared account

**Implementation Notes:**
- Real-time balance validation per row
- Visual diagram updates dynamically as accounts are added
- Account detail cards fetch and display current balance
- Submit button disabled until all validations pass
- Supports 2-10 source accounts

---

### 5.2 Multi-Credit Transfer Form

**Source:** DASHBOARD_DESIGN_SIMPLIFIED.md + DASHBOARD_DESIGN_V2_ENHANCED.md (combined)
**Why Best:** Payroll-optimized with CSV import option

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

**API:** `POST /multi-transfers/multi-credit`

**Use Cases:**
- Payroll (Company → Employees)
- Dividend distribution
- Batch refunds

---

### 5.3 Multi-Debit-Credit Form

**Source:** DASHBOARD_DESIGN_V2.md (lines 764-814)
**Why Best:** Visual flow builder with side-by-side layout, unallocated fund warnings, real-time balance mismatch detection, drag & drop support, and animated flow lines

**Unique Features:**
- Side-by-side visual flow builder (Debit | Credit columns)
- Visual flow lines showing money movement between accounts
- Unallocated fund warnings when debits > credits
- Real-time balance mismatch alerts with difference calculation
- Drag & drop to reorder accounts
- Submit button disabled until balanced
- Keyboard support (Tab navigation, Enter to add row)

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

**Interactive Features:**
- **Drag & Drop**: Reorder accounts within columns
- **Real-time Validation**: Balance check, duplicate detection
- **Visual Flow**: Animated lines showing money flow from debits to credits
- **Unallocated Warnings**: Shows when debit totals exceed credit allocations
- **Keyboard Support**: Tab navigation, Enter to add row

**Validation States:**
```
✅ BALANCED
Debits: $10,000 = Credits: $10,000
[Submit] button enabled

❌ NOT BALANCED
Debits: $10,000 ≠ Credits: $8,000
Difference: $2,000 (unallocated)
[Submit] button disabled
```

**API:** `POST /multi-transfers/multi-debit-credit`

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

**Use Cases:**
- Complex fund distributions (many → many)
- Payroll splits with multiple sources
- Settlement systems
- Fund rebalancing operations

**Implementation Notes:**
- Must validate sum(debits) === sum(credits) before submission
- Visual flow lines update dynamically as amounts change
- Unallocated funds highlighted in red with warning icon
- Supports drag & drop for reordering (uses React DnD or similar)

---

### 5.4 Transfer Flow Diagram

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md
**Why Best:** Visual representation with drag-and-drop builder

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

**Implementation:** Uses React Flow or D3.js for visual flow building

---

---

> **Navigation**: [← Previous](04-ACCOUNTS.md) | [Index](00-INDEX.md) | [Next →](06-MULTI-TRANSFERS.md)
