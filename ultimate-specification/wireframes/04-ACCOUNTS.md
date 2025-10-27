# Accounts Components (6)

> **Navigation**: [← Previous](03-DASHBOARD-OVERVIEW.md) | [Index](00-INDEX.md) | [Next →](05-TRANSFERS.md)

---

## 3. ACCOUNTS COMPONENTS

### 3.1 Account List Table

**Source:** DASHBOARD_DESIGN_COMPLETE.md + DASHBOARD_DESIGN_V2.md (combined)
**Why Best:** Data-dense with all critical info, sortable, virtualized

```
┌──────────────────────────────────────────────────────────────────────┐
│ ID ↕        │ Ledger│ Code │ Credits    │ Debits     │ Balance│ Flags│
├──────────────────────────────────────────────────────────────────────┤
│ 100...001   │  1    │ 100  │ $125,000   │ $75,000    │ +50K   │ 📊   │
│ 100...002   │  1    │ 200  │ $50,000    │ $50,000    │ $0     │ 📊🔒 │
│ 100...003   │  2    │ 100  │ $200,000   │ $150,000   │ +50K   │      │
├──────────────────────────────────────────────────────────────────────┤
│ Showing 1-50 of 1,234,567                     [← 1 2 3 ... 24,692 →] │
└──────────────────────────────────────────────────────────────────────┘
```

**Enhanced Table with Selection:**
```
┌──────────────────────────────────────────────────────────────────────┐
│ Accounts                                        [+ Create Account]   │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│☐│ ID ↕         │Ledger│Code│Credits  │Debits  │Balance│Flags │Action│
├──────────────────────────────────────────────────────────────────────┤
│☐│12345...67890 │ USD 1│ 100│$125,000 │$75,000 │+$50K  │📊🔒  │ ⋮    │
│ │              │      │    │ Posted  │Posted  │       │      │      │
│☐│12345...67891 │ USD 1│ 200│ $50,000 │$50,000 │  $0   │📊    │ ⋮    │
│ │              │      │    │ Posted  │Posted  │       │      │      │
│☐│12345...67892 │ EUR 2│ 100│$200,000 │$150K   │+$50K  │      │ ⋮    │
│ │              │      │    │ Posted  │Posted  │       │      │      │
└──────────────────────────────────────────────────────────────────────┘
```

**Column Details:**
- **☐**: Select checkbox for bulk operations
- **ID**: Truncated, click to copy full ID
- **Ledger**: Shows ledger number + optional name badge
- **Code**: Account code with color coding
- **Credits/Debits**: Shows posted amounts, pending in lighter text
- **Balance**: Color-coded (green positive, red negative, gray zero)
- **Flags**: Icon badges (📊 history, 🔒 debits_must_not_exceed_credits, etc.)
- **⋮**: Actions menu (View, Edit, Close)

**Row Interactions:**
- Click row: Navigate to detail page
- Hover: Highlight with subtle background
- Right-click: Context menu
- Double-click: Open in slide-out panel

**Flag Legend:**
```
📊 history
🔒 debits_must_not_exceed_credits
🔓 credits_must_not_exceed_debits
📥 imported
🔗 linked
🔴 closed
```

**Sorting:**
- Click column header to sort
- Arrow indicates direction (↑ asc, ↓ desc)
- Multi-column sort: Hold Shift + click

**Bulk Actions Toolbar (appears when rows selected):**
```
┌─────────────────────────────────────────────────────────────────┐
│ 5 accounts selected  [Export CSV]  [Close Accounts]  [Cancel]   │
└─────────────────────────────────────────────────────────────────┘
```

**API Used:**
- `GET /accounts?ledger={}&code={}&limit=50&offset={}&sort={}`

**Performance:**
- Virtualized rendering (TanStack Virtual)
- Only render 50 visible rows
- Smooth scrolling for millions of records

---

### 3.2 Account Filters & Search

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md + DASHBOARD_DESIGN_FINAL.md (combined)
**Why Best:** Visual filter builder with saved views

```
┌──────────────────────────────────────────────────────────────┐
│ 🔍 Search by ID...                                           │
│                                                              │
│ Filters:                                                     │
│ Ledger: [All ▼]  Code: [All ▼]  Flags: [Any ▼]             │
│ Balance: [$0] to [$∞]                                        │
│ [Apply Filters] [Reset] [Export CSV]                        │
└──────────────────────────────────────────────────────────────┘
```

**Advanced Filter Panel (Slide-out):**
```
┌────────────────────────────────┐
│ FILTERS                  [✕]   │
├────────────────────────────────┤
│                                │
│ Search                         │
│ [ID or user data...]           │
│                                │
│ Ledger                         │
│ ☑ Ledger 1 (1.2M)             │
│ ☑ Ledger 2 (34K)              │
│ ☐ Ledger 3 (890)              │
│                                │
│ Account Code                   │
│ [100, 200, 300...     ▼]      │
│ Multi-select dropdown          │
│                                │
│ Balance Range                  │
│ Min: [$_______]                │
│ Max: [$_______]                │
│                                │
│ Flags                          │
│ ☐ history                      │
│ ☐ debits_must_not_exceed...    │
│ ☐ credits_must_not_exceed...   │
│ ☐ linked                       │
│ ☐ imported                     │
│ ☐ closed                       │
│                                │
│ Created Date                   │
│ [2024-01-01] to [2024-12-31]   │
│                                │
│ ──────────────────────────────│
│                                │
│ Active Filters (3):            │
│ × Ledger: 1                    │
│ × Balance > $1,000             │
│ × Flags: history               │
│                                │
│ [Clear All]                    │
│                                │
│ ──────────────────────────────│
│                                │
│ [💾 Save as View]              │
│ [Apply]  [Reset]               │
│                                │
└────────────────────────────────┘
```

**Saved Views:**
```
┌──────────────────────────────────────┐
│ Views: [All Accounts ▼]             │
│                                      │
│ • All Accounts (default)             │
│ • My Accounts                        │
│ • High Balance (>$100K)              │
│ • With History Flag                  │
│ • Recently Created                   │
│ • [+ Save Current View]              │
└──────────────────────────────────────┘
```

**Search Features:**
- Autocomplete with recent searches
- Search by: ID, ledger, code, user_data fields
- Debounced input (300ms)
- Instant results preview (max 10)
- Click result to navigate

**Filter Chip Display:**
```
Active Filters: × Ledger: 1  × Balance > $1000  × history  [Clear All]
```

**API Queries Generated:**
- `GET /accounts?ledger=1&credits_posted[$gte]=100000&flags=history`

---

### 3.3 Account Detail View

**Source:** DASHBOARD_DESIGN_COMPLETE.md + DASHBOARD_DESIGN_PRACTICAL.md (combined)
**Why Best:** Comprehensive detail panel with tab-based organization

```
┌──────────────────────────────────┐
│ Account Details            [✕]   │
├──────────────────────────────────┤
│                                  │
│ Account #1000000000000001        │
│ Ledger: 1 | Code: 100            │
│ Created: Jan 15, 2024 10:30      │
│                                  │
│ ──────────────────────────────── │
│ BALANCES                         │
│                                  │
│ Credits:                         │
│ • Posted:  $125,000 (523 txns)   │
│ • Pending: $5,000 (12 pending)   │
│ Total: $130,000                  │
│                                  │
│ Debits:                          │
│ • Posted:  $75,000 (412 txns)    │
│ • Pending: $2,000 (5 pending)    │
│ Total: $77,000                   │
│                                  │
│ Net Balance: $48,000             │
│                                  │
│ [Balance Chart]                  │
│ Credits ████████░░ 63%           │
│ Debits  █████░░░░░ 37%           │
│                                  │
│ ──────────────────────────────── │
│ FLAGS                            │
│                                  │
│ 📊 history                       │
│ 🔒 debits_must_not_exceed_credits│
│                                  │
│ ──────────────────────────────── │
│ ACTIONS                          │
│                                  │
│ [View Transfers]                 │
│ [View Balance History]           │
│ [Close Account]                  │
│                                  │
│ ──────────────────────────────── │
│ RAW JSON                         │
│ [Copy JSON] [Copy ID]            │
│                                  │
└──────────────────────────────────┘
```

**Full Page Version:**
```
┌─────────────────────────────────────────────────────────────┐
│ ← Back                                                      │
│                                                             │
│ Account #1000000000000001                                   │
│ Ledger: 1 | Code: 100 | Created: 2024-01-15 10:30:00      │
│ Flags: 📊 history                                           │
│                                                             │
│ [View Transfers] [View Balances] [Close Account]           │
└─────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┬──────────────┐
│ CREDITS      │ CREDITS      │ DEBITS       │ DEBITS       │
│ POSTED       │ PENDING      │ POSTED       │ PENDING      │
│              │              │              │              │
│ $125,000     │ $5,000       │ $75,000      │ $2,000       │
│ 523 txns     │ 12 pending   │ 412 txns     │ 5 pending    │
└──────────────┴──────────────┴──────────────┴──────────────┘

┌─────────────────────────────────────┐
│ NET BALANCE: $48,000                │
│ (credits - debits, excl. pending)   │
└─────────────────────────────────────┘

[Overview] [Transfers] [Balances] [Metadata] [Activity Log]
──────────────────────────────────────────────────────────────
```

**APIs Used:**
- `GET /accounts/:id`
- `GET /accounts/:id/transfers?include=both&limit=50`
- `GET /accounts/:id/balances?reversed=true&limit=100`

---

### 3.4 Create Account Form

**Source:** DASHBOARD_DESIGN_FINAL.md + DASHBOARD_DESIGN_COMPLETE.md (combined)
**Why Best:** Comprehensive with real-time validation and preview

```
┌──────────────────────────────────────────────────────────┐
│ Create Account                                 [✕ Close] │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ Account ID (optional)                                    │
│ [___________________] Leave empty for auto-generate      │
│                                                          │
│ Ledger * (required)                                      │
│ [1              ▼] Cannot be zero                        │
│                                                          │
│ Code * (required)                                        │
│ [100            ▼] Common: 100=Asset, 200=Liability      │
│                                                          │
│ Flags (Optional)                                         │
│ ☐ history - Track balance snapshots                     │
│ ☐ debits_must_not_exceed_credits - Prevent overdrafts   │
│ ☐ credits_must_not_exceed_debits - Reverse constraint   │
│ ☐ imported - Custom timestamp                           │
│ ☐ linked - Atomic batch operation                       │
│                                                          │
│ User Data (Optional)                                     │
│ user_data_128: [_________________________________]        │
│ user_data_64:  [________________]                        │
│ user_data_32:  [________________]                        │
│                                                          │
│ ───────────────────────────────────────────────────────  │
│ PREVIEW REQUEST                                          │
│ {                                                        │
│   "ledger": 1,                                           │
│   "code": 100,                                           │
│   "flags": ["history"]                                   │
│ }                                                        │
│                                                          │
│                                [Cancel] [Create Account] │
└──────────────────────────────────────────────────────────┘
```

**API:** `POST /accounts`

---

### 3.5 Account Balance Card

**Source:** DASHBOARD_DESIGN_COMPLETE.md
**Why Best:** Clear breakdown with visual indicators

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ CREDITS      │ CREDITS      │ DEBITS       │ DEBITS       │
│ POSTED       │ PENDING      │ POSTED       │ PENDING      │
│              │              │              │              │
│ $125,000     │ $5,000       │ $75,000      │ $2,000       │
│ 523 txns     │ 12 pending   │ 412 txns     │ 5 pending    │
└──────────────┴──────────────┴──────────────┴──────────────┘

┌─────────────────────────────────────┐
│ NET BALANCE: $48,000                │
│ (credits - debits, excl. pending)   │
│                                     │
│ [████████████████░░░░░░]            │
│ Credits 63%        Debits 37%       │
└─────────────────────────────────────┘
```

**Implementation Note:**
- TigerBeetle is **currency-agnostic** - stores raw amounts only
- API returns amounts as strings (e.g., `"credits_posted": "12500000"`)
- Dashboard currency settings determine display format:
  - USD: `12500000 / 100 = $125,000.00` (2 decimals)
  - JPY: `12500000 / 1 = ¥12,500,000` (0 decimals)
  - BTC: `12500000 / 100000000 = ₿0.125` (8 decimals)
- Use client-side formatting: `Intl.NumberFormat` with currency config
- Currency settings stored per-ledger in dashboard configuration

---

### 3.6 Account Flags Display

**Source:** All files (standardized)
**Why Best:** Icon + tooltip pattern

```
Flags: 📊 🔒

Hover for details:
┌────────────────────────────────────┐
│ 📊 history                         │
│ Balance snapshots enabled          │
│                                    │
│ 🔒 debits_must_not_exceed_credits  │
│ Overdraft protection active        │
└────────────────────────────────────┘
```

**All Flag Icons:**

```
📊 history
🔒 debits_must_not_exceed_credits
🔓 credits_must_not_exceed_debits
📥 imported
🔗 linked
🔴 closed
```

---

---

> **Navigation**: [← Previous](03-DASHBOARD-OVERVIEW.md) | [Index](00-INDEX.md) | [Next →](05-TRANSFERS.md)
