# Advanced Features (6)

> **Navigation**: [← Previous](09-ADVANCED-LIBRARY.md) | [Index](00-INDEX.md)

---

## 9. WORKSPACE & ADVANCED FEATURES


### 9.1 Transfer Templates

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 576-600)
**Why Best:** Save common transfer patterns for reuse, perfect for recurring operations like payroll

**Unique Features:**
- Save transfer configurations as reusable templates
- Variable amount fields
- Multi-debit/multi-credit template support
- Template categories
- One-click template usage
- Template sharing

```
┌───────────────────────────────────────────────────────────┐
│ Templates                              [+ New Template]   │
├───────────────────────────────────────────────────────────┤
│                                                           │
│ 📋 Single Account Transfer                                │
│    Account A → Account B                                  │
│    Code: 1, Ledger: 1                                    │
│    [Use Template] [Edit] [Duplicate]                     │
│                                                           │
│ 📋 Multi-Credit Distribution                              │
│    Account #100...001 → 5 Accounts                        │
│    Splits: 40%, 25%, 15%, 12%, 8%                       │
│    [Use Template] [Edit] [Duplicate]                     │
│                                                           │
│ 📋 Multi-Debit Collection                                 │
│    5 Accounts → Account #200...001                        │
│    Amount: Variable per source                           │
│    [Use Template] [Edit] [Duplicate]                     │
│                                                           │
│ 📋 Batch Account Credits                                  │
│    Account #100...001 → Multiple Accounts                 │
│    Amount: Fixed per destination                         │
│    [Use Template] [Edit] [Duplicate]                     │
│                                                           │
└───────────────────────────────────────────────────────────┘

Using a Template:
┌──────────────────────────────────────────────────────────┐
│ Create Transfer from Template: Single Account Transfer  │
├──────────────────────────────────────────────────────────┤
│ From Account: #1000000000000001 ✓                       │
│                                                          │
│ To Account:                                              │
│ [🔍 Search or select account...                   ▼]    │
│                                                          │
│ Amount: [$ 5,000.00_____________]                        │
│                                                          │
│ Ledger: [1 ▼]  Code: [1 ▼]                             │
│                                                          │
│                          [Cancel] [Create Transfer]      │
└──────────────────────────────────────────────────────────┘
```

**Use Cases:**
- Recurring account-to-account transfers
- Multi-account distribution operations
- Multi-account collection operations
- Batch credit operations
- Ledger-to-ledger transfers

---


## 10. ADVANCED ANALYTICS & TOOLS

### 10.2 Notification Center

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 696-749)
**Why Best:** Centralized notification hub for system alerts and transfer events

**Unique Features:**
- Categorized notifications
- Mark all read
- Inline actions (Review, Download, Retry)
- Priority/severity levels
- Polling-based updates (every 10-30 seconds)

```
┌───────────────────────────────────────────────────────────┐
│ 🔔 Notifications (5 unread)                    [Mark All] │
├───────────────────────────────────────────────────────────┤
│                                                           │
│ ⚠️ System Alert - 2 mins ago                             │
│    12 pending transfers expiring in <1 hour              │
│    [Review Now] [Dismiss]                                │
│                                                           │
│ 🟢 Transfer Completed - 5 mins ago                        │
│    Transfer #500...123 posted successfully               │
│    $5,000 from #100...001 to #200...002                  │
│    [View Details] [Dismiss]                              │
│                                                           │
│ 📊 Report Ready - 1 hour ago                              │
│    Daily Reconciliation Report generated                 │
│    [Download PDF] [View Online] [Dismiss]                │
│                                                           │
│ 🔴 Error Alert - 2 hours ago                              │
│    Transfer #500...789 failed: insufficient_funds        │
│    [Retry] [View Details] [Dismiss]                      │
│                                                           │
└───────────────────────────────────────────────────────────┘

```

**Notification Types:**
- System alerts (expiring pending transfers, errors)
- Transfer events (completed, failed, posted)
- Reports (generated, ready)

**Implementation:**
- Polling: Query API every 10-30 seconds for updates
- Check pending transfers for expiration warnings
- Monitor failed transfers from error responses
- Show last updated timestamp

---

### 11.1 Mobile Dashboard

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 755-796)
**Why Best:** Fully responsive mobile layout with bottom navigation and touch-optimized interactions

**Unique Features:**
- Stacked metric cards
- Condensed charts
- Bottom tab navigation
- Touch-optimized controls
- Swipe gestures
- Hamburger menu for secondary nav

```
┌─────────────────────────────┐
│ ☰  TigerBeetle      🔔 [3] │
├─────────────────────────────┤
│                             │
│ 📊 TODAY                    │
│ ┌─────────┬─────────────┐  │
│ │Transfers│   Volume    │  │
│ │ 5,234   │   $4.2M     │  │
│ │ ↑ 15%   │   ↑ 12%     │  │
│ └─────────┴─────────────┘  │
│ ┌─────────┬─────────────┐  │
│ │Accounts │   Errors    │  │
│ │ +123    │   2 (0.04%) │  │
│ │ ↑ 8.5%  │   ↓ 50%     │  │
│ └─────────┴─────────────┘  │
│                             │
│ ⚡ ACTIONS (12)             │
│ ┌─────────────────────────┐│
│ │ ⚠️ Pending expiring     ││
│ │ 12 transfers < 1hr      ││
│ │ [Review →]              ││
│ └─────────────────────────┘│
│                             │
│ 🔄 RECENT ACTIVITY          │
│ ┌─────────────────────────┐│
│ │ 🟢 Transfer posted      ││
│ │ #500...123  $5K         ││
│ │ 2 mins ago              ││
│ ├─────────────────────────┤│
│ │ 🔵 Account created      ││
│ │ #100...999              ││
│ │ 5 mins ago              ││
│ └─────────────────────────┘│
│                             │
├─────────────────────────────┤
│ 🏠  📊  💸  🔍  ⋮          │  ← Bottom Navigation
└─────────────────────────────┘
    Home Accounts Transfers
         Search More
```

**Bottom Navigation:**
- 🏠 Home (Dashboard)
- 📊 Accounts
- 💸 Transfers
- 🔍 Search
- ⋮ More (Settings, Tools, etc.)

---

### 11.2 Mobile Swipe Actions

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 796-809)
**Why Best:** Touch-optimized swipe gestures for quick actions on mobile

**Unique Features:**
- Swipe left to reveal actions (Complete, Void, View for pending transfers)
- Color-coded action buttons
- Haptic feedback
- Quick actions for pending transfers only (cannot undo posted transfers)
- Swipe right to mark notifications as read

```
Mobile Table Row (Swipe Left):
┌─────────────────────────────┐
│ Transfer #500...123         │
│ $5,000                      │
│ Status: Pending             │
└─────────────────────────────┘
    ← Swipe left
┌───────────────┬──────┬──────┐
│ Transfer #500 │ ✓    │ ✕    │ ← Actions revealed
│ $5,000        │Complete Void│
│ Status: Pend  │ (Green)(Red)│
└───────────────┴──────┴──────┘

Swipe Action Examples:
• Swipe left → Show actions (Complete, Void, View)
• Swipe right → Mark as read / Archive
• Pull down → Refresh list
• Long press → Multi-select mode
```

**Actions by Context:**
- **Pending Transfers**: Complete, Void, View Details
- **Accounts**: View, Close, Export
- **Notifications**: Mark Read, Reply, Dismiss
- **Templates**: Use, Edit, Duplicate

---

## 12. TABLE ENHANCEMENTS

### 12.1 Expandable Table Rows

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 332-360)
**Why Best:** Click-to-expand inline details without leaving the table view, shows full account/transfer info without navigation

**Unique Features:**
- Click row to expand inline
- Collapsible detail panel within table
- Mini table for recent transfers
- Quick action buttons
- Smooth expand/collapse animation
- No page navigation required

```
Collapsed Row:
┌───────────────────────────────────────────────────────────┐
│ ▶ │ 100...001    │ $50,000   │ [Sparkline]│ 📊🔒   │ [...] │
│   │ Ledger: 1    │ +$2.5K    │ 523 txns   │        │       │
│   │ Code: 100    │ ↑ 5.2%    │            │        │       │
└───────────────────────────────────────────────────────────┘

Expanded Row:
┌───────────────────────────────────────────────────────────┐
│ ▼ │ 100...001    │ $50,000   │ [Sparkline]│ 📊🔒   │ [...] │
│   │ Ledger: 1    │ +$2.5K    │ 523 txns   │        │       │
│   │ Code: 100    │ ↑ 5.2%    │            │        │       │
├───┴───────────────────────────────────────────────────────┤
│   ┌───────────────────────────────────────────────────────┐│
│   │ ACCOUNT DETAILS                                       ││
│   │                                                       ││
│   │ Balances:                                             ││
│   │ • Credits Posted: $125,000  • Credits Pending: $5,000││
│   │ • Debits Posted:  $75,000   • Debits Pending: $2,000 ││
│   │                                                       ││
│   │ Flags:                                                ││
│   │ 📊 history - Balance snapshots enabled               ││
│   │ 🔒 debits_must_not_exceed_credits - Overdraft protect││
│   │                                                       ││
│   │ Recent Transfers (Last 5):                           ││
│   │ ┌─────────────────────────────────────────────────┐  ││
│   │ │ ID          │ Amount  │ Status    │ Timestamp   │  ││
│   │ │ 500...123   │ +$5,000 │ Posted    │ 2 mins ago  │  ││
│   │ │ 500...124   │ -$1,000 │ Posted    │ 1 hour ago  │  ││
│   │ │ 500...125   │ +$2,500 │ Pending   │ 2 hours ago │  ││
│   │ └─────────────────────────────────────────────────┘  ││
│   │                                                       ││
│   │ [View Full Details] [View All Transfers] [Close Account]││
│   └───────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────┘
```

**Use Cases:**
- Quick account inspection without navigation
- Review transfer details inline
- Verify flags and balances
- Access recent activity

---

## 13. ADVANCED FILTERING & SEARCH

### 13.1 Advanced Filter Builder

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md (lines 478-509)
**Why Best:** Visual query builder with AND conditions, field dropdowns, operator selection, and live preview of results

**Unique Features:**
- Visual condition builder (no SQL knowledge needed)
- Dropdown field selection
- Operator selection (equals, >, <, contains, etc.)
- Multiple AND conditions
- Live result preview
- Save filter as view
- Clear visual hierarchy

```
┌───────────────────────────────────────────────────────────┐
│ Filter Accounts                                  [Apply]  │
├───────────────────────────────────────────────────────────┤
│                                                           │
│ WHERE                                                     │
│ ┌─────────────────────────────────────────────────────┐  │
│ │ [Ledger       ▼] [equals ▼] [1          ]     [×]  │  │
│ └─────────────────────────────────────────────────────┘  │
│ AND                                                       │
│ ┌─────────────────────────────────────────────────────┐  │
│ │ [Credits Posted▼] [>     ▼] [$10,000    ]     [×]  │  │
│ └─────────────────────────────────────────────────────┘  │
│ AND                                                       │
│ ┌─────────────────────────────────────────────────────┐  │
│ │ [Flags        ▼] [contains▼] [history   ]     [×]  │  │
│ └─────────────────────────────────────────────────────┘  │
│                                                           │
│ [+ Add Condition]                                         │
│                                                           │
│ ─────────────────────────────────────────────────────     │
│                                                           │
│ Preview: 234 accounts match                               │
│                                                           │
│ [Save as View]  [Apply Filter]  [Clear]                  │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

**Field Options:**
- Ledger, Code, Credits Posted, Credits Pending, Debits Posted, Debits Pending
- Flags, Timestamp, User Data (128 bytes)

**Operator Options:**
- Numbers: equals, >, <, >=, <=, between
- Strings: equals, contains, starts with, ends with
- Flags: contains, does not contain
- Dates: before, after, between

**Implementation Notes:**
- Generates query params for TigerBeetle API
- Shows result count before applying
- Can save as named view for reuse

---

---

## 14. NOTIFICATIONS & FEEDBACK ⭐ NEW

### 14.1 Toast Notifications (4 Variants)

**Source:** DASHBOARD_DESIGN_ULTIMATE_PART3.md (Section 5, lines 3838-4055)
**Why Best:** Essential feedback mechanism for all user actions with 4 semantic variants

**Unique Features:**
- Auto-dismiss (5 seconds) or manual close
- Fixed positioning (top-right corner)
- Stacking support for multiple toasts
- Accessible (role="alert", aria-live)
- Semantic color coding

**Success Toast:**
```
┌────────────────────────────────────────┐
│ ✓ Account Created                 [✕] │
│   Account #100...001 has been          │
│   created successfully                 │
└────────────────────────────────────────┘
  (Green background, white text)
```

**Error Toast:**
```
┌────────────────────────────────────────┐
│ ✕ Transfer Failed                 [✕] │
│   Insufficient funds in source         │
│   account                              │
└────────────────────────────────────────┘
  (Red background, white text)
```

**Warning Toast:**
```
┌────────────────────────────────────────┐
│ ⚠ Transfer Expiring Soon          [✕] │
│   Pending transfer #500...123          │
│   expires in 5 minutes                 │
└────────────────────────────────────────┘
  (Orange background, dark text)
```

**Info Toast:**
```
┌────────────────────────────────────────┐
│ ℹ System Maintenance              [✕] │
│   Scheduled maintenance tonight        │
│   at 2:00 AM                           │
└────────────────────────────────────────┘
  (Blue background, white text)
```

**Triggers:**
- Success: Account created, transfer posted, batch upload complete
- Error: API errors, validation failures, insufficient funds
- Warning: Pending transfer expiring, large transfer confirmation needed
- Info: System messages, scheduled maintenance notifications

**Implementation:** See DASHBOARD_DESIGN_ULTIMATE_PART3.md Section 5 for complete HTML/CSS specs
---

## 17. BATCH OPERATIONS ⭐ NEW

### 17.1 Batch Upload Interface (CSV/JSON)
**Source:** DASHBOARD_DESIGN_FINAL.md (lines 1324-1414)

Supports up to 8,191 items per atomic batch operation with validation preview.

```
┌──────────────────────────────────────────────────────────────┐
│ Batch Create Accounts                                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Upload Method:                                              │
│ ( ) Manual Entry  (•) CSV Upload  ( ) JSON Upload          │
│                                                              │
│ [📁 Choose File] accounts.csv                              │
│                                                              │
│ Preview (first 5 rows):                                     │
│ ┌──────────────┬────────┬──────┬─────────────────────────┐ │
│ │ ID           │ Ledger │ Code │ Flags                   │ │
│ ├──────────────┼────────┼──────┼─────────────────────────┤ │
│ │ 1000...001   │   1    │ 100  │ history                 │ │
│ │ 1000...002   │   1    │ 200  │                         │ │
│ │ 1000...003   │   2    │ 100  │ debits_must_not_exceed  │ │
│ │ ...          │        │      │                         │ │
│ └──────────────┴────────┴──────┴─────────────────────────┘ │
│                                                              │
│ Total: 950 accounts                                          │
│ Max allowed: 1,000 per batch ✓                              │
│                                                              │
│ ⚠️ Important: This is an atomic operation                  │
│ All 950 accounts will be created together, or none will.   │
│ If any account fails validation, the entire batch rolls    │
│ back.                                                        │
│                                                              │
│ ℹ️ Note: For >1,000 items, split into multiple batches    │
│ (each batch is atomic, but batches are independent)        │
│                                                              │
│ Validation Results:                                         │
│ ✓ All IDs unique                                           │
│ ✓ All ledgers valid                                        │
│ ✓ All codes valid                                          │
│ ✓ No duplicate IDs with existing accounts                 │
│                                                              │
│ [Cancel] [▶️ Create 950 Accounts]                          │
└──────────────────────────────────────────────────────────────┘
```

**Batch Error Handling:**
```
┌──────────────────────────────────────────────────────────────┐
│ Batch Operation Failed                                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ❌ Account creation failed at index 347                    │
│                                                              │
│ Error: Account with this ID already exists                 │
│ TigerBeetle Code: 26 (exists)                              │
│                                                              │
│ Failed Account:                                             │
│ • ID: 1000000000000123                                      │
│ • Ledger: 1                                                 │
│ • Code: 100                                                 │
│                                                              │
│ Batch Status:                                               │
│ • Total: 950 accounts                                       │
│ • Failed: 1 account (index 347)                            │
│ • Created: 0 (entire batch rolled back) ❌                 │
│                                                              │
│ ℹ️ TigerBeetle uses atomic batch operations. If any item  │
│ fails, the entire batch is rolled back.                    │
│                                                              │
│ Actions:                                                    │
│ [Export Failed Item] [Fix and Retry] [Cancel]             │
└──────────────────────────────────────────────────────────────┘
```

**Why Best:**
- Supports 3 upload methods (manual, CSV, JSON)
- Atomic operation guarantee (all-or-nothing per batch)
- Real-time validation before submission
- Preview first 5 rows for verification
- Shows exact batch limits (1,000 max per API request)
- Clear error reporting with item index
- Export failed items for correction
- Progress indicators during processing

**Unique Features:**
- Atomic batch operations (up to 1,000 items per batch)
- Pre-validation (ID uniqueness, ledger/code validity)
- Smart error recovery (export failed item, fix, retry)
- Batch size auto-splitting (if >1,000, splits into multiple batches)
- Supports both accounts and transfers batch creation
- CSV parsing (client-side using PapaParse or similar)

**Important Limits:**
- API batch limit: **1,000 items** per request
- TigerBeetle supports up to 8,191, but API is limited to 1,000
- For >1,000 items: Automatically splits into multiple batches
- ⚠️ Multiple batches are NOT atomic across batches

**Use Cases:**
- Bulk account creation (CSV import from legacy system)
- Batch transfer creation (payroll, dividends)
- Data migration (import existing account balances)
- Testing (create thousands of test accounts)
- Scheduled operations (recurring batch transfers)

---

**Last Updated:** 2025-10-25 ✅ CLEANED, AUDITED & API-ALIGNED
**Desktop Components:** 48 (lean and API-aligned)
**Mobile Components:** 2 → See [DASHBOARD_DESIGN_MOBILE.md](DASHBOARD_DESIGN_MOBILE.md)

**Active Components (48):**
- Navigation (5), Dashboard (4), Accounts (6), Transfers (5), Multi-Transfer (4), Utility (4)
- UI Components (8), Advanced Library (4), Workspaces (3), Notification Center (1)
- Table Enhancements (1), Advanced Filtering (1), Toast (1), Batch (1)

**Removed (13):**
- AI Search, Collaboration (2), Dashboard Builder, Wizard, Scheduled Operations
- Status Badge (merged), Confirmations (2 merged), Mobile (2 moved)

**API Alignments Applied:**
- ✅ Removed Scheduled Operations (requires external cron)
- ✅ Removed AI features from Notification Center (no ML infrastructure)
- ✅ Updated Recent Activity to polling-based (no WebSocket)
- ✅ Fixed batch limit from 8,191 to 1,000 (API constraint)
- ✅ Added implementation notes for currency conversion and flag decoding

**Dependencies:** ZERO (no AI, no WebSocket, no external schedulers) ✅

**Documentation:**
- [INVALID_UI_PATTERNS_REPORT.md](INVALID_UI_PATTERNS_REPORT.md) - **🔴 Immutability violations fixed** (306 lines) ⭐ NEW
- [FINAL_API_VERIFICATION.md](FINAL_API_VERIFICATION.md) - **✅ 100% API verified** (350 lines)
- [API_WIREFRAMES_AUDIT.md](API_WIREFRAMES_AUDIT.md) - API alignment audit (420 lines)
- [WIREFRAMES_AUDIT_REPORT.md](WIREFRAMES_AUDIT_REPORT.md) - Component deduplication audit (300 lines)
- [DASHBOARD_DESIGN_MOBILE.md](DASHBOARD_DESIGN_MOBILE.md) - Mobile spec (342 lines)
- [WIREFRAMES_CLEANUP_SUMMARY.md](WIREFRAMES_CLEANUP_SUMMARY.md) - Executive summary (290 lines)

---

---

> **Navigation**: [← Previous](09-ADVANCED-LIBRARY.md) | [Index](00-INDEX.md)
