# Utility Components (4)

> **Navigation**: [← Previous](06-MULTI-TRANSFERS.md) | [Index](00-INDEX.md) | [Next →](08-UI-COMPONENTS.md)

---

## 6. UTILITY COMPONENTS

### 6.1 ID Generator

**Source:** DASHBOARD_DESIGN_FINAL.md + DASHBOARD_DESIGN_PRACTICAL.md (combined)
**Why Best:** Batch generation with individual copy and bulk download

```
┌──────────────────────────────────────────────────────────┐
│ ID Generator                                             │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ How many IDs do you need?                                │
│ Quantity: [10   ] (1-100)              [Generate IDs]   │
│                                                          │
│ Generated IDs:                                           │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 1234567890123456789  [📋 Copy]                     │  │
│ │ 1234567890123456790  [📋 Copy]                     │  │
│ │ 1234567890123456791  [📋 Copy]                     │  │
│ │ 1234567890123456792  [📋 Copy]                     │  │
│ │ 1234567890123456793  [📋 Copy]                     │  │
│ │ 1234567890123456794  [📋 Copy]                     │  │
│ │ 1234567890123456795  [📋 Copy]                     │  │
│ │ 1234567890123456796  [📋 Copy]                     │  │
│ │ 1234567890123456797  [📋 Copy]                     │  │
│ │ 1234567890123456798  [📋 Copy]                     │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│ [📥 Copy All]  [📥 Download as CSV]  [Generate More]    │
└──────────────────────────────────────────────────────────┘
```

**API:** `GET /ids/new` (called N times in parallel)

**Features:**
- Generate 1-100 IDs at once
- Individual copy buttons (clipboard API)
- Bulk copy all (newline-separated)
- Download as CSV for batch imports
- Tooltip shows "Copied!" on click

---

### 6.2 Export Data Interface

**Source:** DASHBOARD_DESIGN_FINAL.md
**Why Best:** Comprehensive with preview and progress tracking

```
┌──────────────────────────────────────────────────────────┐
│ Export Data                                              │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ What to export:                                          │
│ ● Accounts  ○ Transfers                                  │
│                                                          │
│ Apply current filters?                                   │
│ ☑ Yes (use active filters from list page)               │
│ Current: Ledger=1, Balance>$1000                         │
│                                                          │
│ Format:                                                   │
│ ● CSV  ○ JSON                                            │
│                                                          │
│ Limit:                                                    │
│ ● Current page (50 items)                                │
│ ○ All matching results (1,234 items - may take time)    │
│ ○ Custom: [____] items (max: 10,000)                    │
│                                                          │
│ [Preview First 10 Rows]                                  │
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ ID               │Ledger│Code│Credits │Debits     │  │
│ │ 1234567890123456 │ 1    │100 │$125,000│$75,000    │  │
│ │ 1234567890123457 │ 1    │200 │$50,000 │$50,000    │  │
│ │ ...                                                 │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│                                  [Cancel] [📥 Export]    │
└──────────────────────────────────────────────────────────┘
```

**During Export (Large datasets):**
```
┌──────────────────────────────────────┐
│ Exporting...                         │
│                                      │
│ [████████████░░░░░░░░░░]  60%       │
│                                      │
│ 6,000 of 10,000 records processed    │
│ Estimated time: 15 seconds           │
│                                      │
│ [Cancel Export]                      │
└──────────────────────────────────────┘
```

**Implementation:**
- Fetch via existing GET endpoints
- Stream data for large exports (chunks of 1000)
- Convert to CSV/JSON client-side
- Use browser download API
- Show progress bar for > 1000 records

---

### 6.3 Health Check Dashboard

**Source:** DASHBOARD_DESIGN_FINAL.md + DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Comprehensive system monitoring with alerts

```
┌──────────────────────────────────────────────────────────────┐
│ System Health                         Last updated: 2s ago   │
├──────────────────────────────────────────────────────────────┤
│ OVERALL: 🟢 HEALTHY                                          │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ TigerBeetle Connection                                  │  │
│ │ Status: 🟢 Connected                                    │  │
│ │ Response: 12ms (threshold: 100ms warn, 500ms crit)     │  │
│ │ Last Check: 2024-01-15 14:30:02                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ API Server                                              │  │
│ │ Version: 4.0.0                                          │  │
│ │ Status: 🟢 Running                                      │  │
│ │ Uptime: 7 days, 3 hours, 24 minutes                    │  │
│ │ PID: 12345                                              │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ Memory Usage                                            │  │
│ │ 256 MB / 512 MB (50%)                                   │  │
│ │ [████████████████░░░░░░░░░░░░]                         │  │
│ │ Warn: 90% | Critical: 95%                              │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                              │
│ Warnings: None                                               │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ Response Time (Last Hour)                              │  │
│ │ [Line Chart showing response time trend]               │  │
│ │ Avg: 12ms | p95: 45ms | p99: 120ms                     │  │
│ └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

**APIs:**
- `GET /health` - Auto-poll every 5 seconds
- `GET /healthz` - Liveness check
- `GET /readyz` - Readiness check

**Alert States:**
- 🟢 Green: All systems healthy
- 🟡 Yellow: Warning (slow response 100-500ms, memory 90-95%)
- 🔴 Red: Critical (response >500ms, memory >95%, disconnected)

---

### 6.4 Error Display

**Source:** DASHBOARD_DESIGN_FINAL.md (your actual error format)
**Why Best:** Uses your exact API error format with helpful suggestions

```
┌─────────────────────────────────────────────────────┐
│ ❌ Transfer Failed                                  │
├─────────────────────────────────────────────────────┤
│ Error: exceeds_credits                              │
│                                                     │
│ This transfer would exceed the credit account's     │
│ limit. The account has 'credits_must_not_exceed_   │
│ debits' flag enabled.                               │
│                                                     │
│ 💡 Suggestions:                                     │
│ • Process a debit to the credit account first       │
│ • Create new account without flag, transfer balance │
│ • Reduce the transfer amount                        │
│ • Review account constraints before large transfers │
│                                                     │
│ ℹ️ Note: Account flags are immutable after creation│
│                                                     │
│ Request ID: req_error789                            │
│ TigerBeetle Code: 18                                │
│                                                     │
│ [Copy Error Details] [Contact Support]              │
└─────────────────────────────────────────────────────┘
```

**Field-Level Validation:**
```
┌──────────────────────────────────────────┐
│ ⚠️ Validation Errors                    │
├──────────────────────────────────────────┤
│ Ledger                                   │
│ The ledger field cannot be zero (0).     │
│ Please specify a valid ledger ID.        │
│                                          │
│ Amount                                   │
│ Amount must be greater than 0            │
│                                          │
│ Request ID: req_abc123                   │
│ [Copy for Debugging]                     │
└──────────────────────────────────────────┘
```

---

---

> **Navigation**: [← Previous](06-MULTI-TRANSFERS.md) | [Index](00-INDEX.md) | [Next →](08-UI-COMPONENTS.md)
