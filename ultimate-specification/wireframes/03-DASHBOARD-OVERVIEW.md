# Dashboard & Overview Components (3)

> **Navigation**: [← Previous](02-NAVIGATION-LAYOUT.md) | [Index](00-INDEX.md) | [Next →](04-ACCOUNTS.md)

---

## 2. DASHBOARD & OVERVIEW COMPONENTS


### 2.2 System Health Panel

**Source:** DASHBOARD_DESIGN_PRACTICAL.md + DASHBOARD_DESIGN_FINAL.md (combined)
**Why Best:** Comprehensive health info with clear thresholds and visual indicators

```
┌─────────────────────────────────────────────────────────────┐
│ SYSTEM HEALTH                      GET /health (poll: 5s)   │
├─────────────────────────────────────────────────────────────┤
│ 🟢 TigerBeetle: Connected (12ms)  Memory: 256MB (50%)       │
│ 🟢 API: Healthy (8ms)              Uptime: 7d 3h            │
└─────────────────────────────────────────────────────────────┘
```

**Expanded View:**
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

**Health Status Colors:**
- 🟢 Green: Healthy (< 100ms response)
- 🟡 Yellow: Warning (100-500ms response, 90-95% memory)
- 🔴 Red: Critical (> 500ms response, > 95% memory, disconnected)

**APIs Used:**
- `GET /health` - Auto-poll every 5 seconds
- `GET /healthz` - Liveness check
- `GET /readyz` - Readiness check

**Auto-refresh:**
- Pause polling when tab inactive (save resources)
- Resume on tab focus
- Show "stale" indicator if > 30s old

---

### 2.3 Recent Activity Stream

**Source:** DASHBOARD_DESIGN.md + DASHBOARD_DESIGN_V2_ENHANCED.md (combined)
**Why Best:** Polling-based activity feed with color-coded events and interactive elements

```
┌─────────────────────────────────────────────────────────────┐
│ 🔄 RECENT ACTIVITY                      [↻ Refresh] [Filter]│
│ Last updated: 5 seconds ago                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ⏱️ Just now                                                 │
│ 🟢 Transfer #500...123 posted                    $5,000    │
│    100...001 → 200...002                                    │
│    [View Details]                                           │
│                                                             │
│ ⏱️ 3 seconds ago                                            │
│ 🔵 Account #100...999 created                              │
│    Ledger: 1 | Code: 100 | Flags: [history]               │
│    [View Account]                                           │
│                                                             │
│ ⏱️ 8 seconds ago                                            │
│ 🟡 Pending Transfer #500...124 created         $10,000    │
│    Timeout: 3600s (1 hour)                                  │
│    [⚡Complete] [❌Void]                                     │
│                                                             │
│ ⏱️ 15 seconds ago                                           │
│ 🟢 Multi-Credit completed                      $15,000    │
│    Company → 3 employees                                    │
│    [View Details]                                           │
│                                                             │
│ ⏱️ 20 seconds ago                                           │
│ 🔴 Pending #500...120 voided                   $7,500     │
│    Reason: Timeout exceeded                                 │
│    [View Details]                                           │
│                                                             │
│ [Load More (50 older)]                                      │
└─────────────────────────────────────────────────────────────┘
```

**Event Types & Colors:**
- 🟢 Green: Completed transfers, successful operations
- 🔵 Blue: New account created
- 🟡 Yellow: Pending transfers created
- 🔴 Red: Voided transfers, errors
- 🟣 Purple: Multi-transfer operations

**Features:**
- Auto-refresh (poll every 10-30 seconds)
- Manual refresh button
- Filter by event type
- Click to view details
- Quick actions on pending transfers
- Relative timestamps (5s ago, 2m ago, 1h ago)
- Last updated timestamp shown

**Filter Options:**
```
┌──────────────────────────┐
│ Filter Events            │
├──────────────────────────┤
│ ☑ Transfers Posted       │
│ ☑ Accounts Created       │
│ ☑ Pending Created        │
│ ☑ Pending Completed      │
│ ☑ Pending Voided         │
│ ☐ Multi-Transfers        │
│ ☐ Errors Only            │
│                          │
│ [Apply] [Reset]          │
└──────────────────────────┘
```

**Implementation:**
- Client-side polling (10-30 second intervals)
- Query: `GET /transfers?limit=50&reversed=true` for recent transfers
- Query: `GET /accounts?limit=50&reversed=true` for recent accounts
- Merge and sort results by timestamp
- Store last 100 events in client state
- Infinite scroll for older events (pagination)

---

### 2.4 Quick Actions Widget

**Source:** DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Simple, focused on most common tasks

```
┌─────────────────────────────────────────────────────────────┐
│ QUICK ACTIONS                                               │
├─────────────────────────────────────────────────────────────┤
│ [+ Create Account] [+ Create Transfer] [View Pending (234)] │
└─────────────────────────────────────────────────────────────┘
```

**Enhanced Version (with icons):**
```
┌─────────────────────────────────────────────────────────────┐
│ QUICK ACTIONS                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌───────────────┬───────────────┬───────────────┐          │
│ │ 💼 Create     │ 💸 Create     │ ⏳ Pending    │          │
│ │   Account     │   Transfer    │   (234) ⚠️    │          │
│ │               │               │               │          │
│ │ [Create →]    │ [Create →]    │ [Review →]    │          │
│ └───────────────┴───────────────┴───────────────┘          │
│                                                             │
│ ┌───────────────┬───────────────┬───────────────┐          │
│ │ 🔗 Multi-     │ 🔢 Generate   │ 📥 Export     │          │
│ │   Transfer    │   IDs         │   Data        │          │
│ │               │               │               │          │
│ │ [Create →]    │ [Generate →]  │ [Export →]    │          │
│ └───────────────┴───────────────┴───────────────┘          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Card Hover Effects:**
- Subtle lift (scale 1.02)
- Shadow increase
- Icon color shift

**Keyboard Shortcuts:**
- ⌘⇧A: Create Account
- ⌘⇧T: Create Transfer
- ⌘P: View Pending
- ⌘G: Generate IDs

**Badge Indicators:**
- Shows count for pending transfers
- ⚠️ warning if > 10 expiring soon
- Updates in real-time

---

---

> **Navigation**: [← Previous](02-NAVIGATION-LAYOUT.md) | [Index](00-INDEX.md) | [Next →](04-ACCOUNTS.md)
