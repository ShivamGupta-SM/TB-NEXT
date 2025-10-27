# Navigation & Layout Components (5)

> **Navigation**: [← Inventory](01-COMPONENT-INVENTORY.md) | [Index](00-INDEX.md) | [Next: Dashboard →](03-DASHBOARD-OVERVIEW.md)

---

## 1.1 App Shell Layout

**Source:** DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Clean separation of concerns, standard responsive layout

```
┌─────────────────────────────────────────────────────────────┐
│ 🐯 TigerBeetle  |  Press ⌘K to search...  |  🔔  👤 Admin  │  Top Bar (60px)
└─────────────────────────────────────────────────────────────┘
┌─────────┬───────────────────────────────────────────────────┐
│         │                                                   │
│ Sidebar │           Main Content Area                       │
│  (Nav)  │                                                   │
│ 200px   │                                                   │
│         │                                                   │
│         │                                                   │
│         │                                                   │
└─────────┴───────────────────────────────────────────────────┘
```

### Key Features
- Fixed top navigation bar (60px height)
- Fixed sidebar (200px width, collapsible)
- Scrollable main content area
- Responsive: sidebar collapses to hamburger on mobile (<768px)

### Layout Breakpoints
- **Desktop**: 1024px+ (full layout)
- **Tablet**: 768px-1023px (collapsible sidebar)
- **Mobile**: <768px (hamburger menu)

---

## 1.2 Top Navigation Bar

**Source:** DASHBOARD_DESIGN_PRACTICAL.md + DASHBOARD_DESIGN_V2_ENHANCED.md (combined)
**Why Best:** Combines essential navigation with search and user actions

```
┌────────────────────────────────────────────────────────────────┐
│ 🐯 TigerBeetle REST API  | ⌘K Search...  | 🔔 (3) | 👤 Admin ▼│
└────────────────────────────────────────────────────────────────┘
```

### Expanded View with Details

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│  🐯 TigerBeetle     [🔍 Press ⌘K to search...]      🔔  👤     │
│  REST API v4.0.0                                    (3)  Admin │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### Components (Left to Right)
1. **Logo + Version** - Brand identity, links to home
2. **Search Bar** - Click to open command palette (⌘K)
3. **Notifications** - Badge shows unread count, opens panel
4. **User Menu** - Dropdown with profile, settings, logout

### Notification Panel (Click 🔔)

```
┌──────────────────────────────────────────────────┐
│ Notifications                          [Mark All]│
├──────────────────────────────────────────────────┤
│ 🔴 12 pending transfers expiring <1h    2m ago   │
│ 🟢 Transfer #500...123 completed        5m ago   │
│ 🔵 New account #100...999 created       15m ago  │
└──────────────────────────────────────────────────┘
```

### User Menu Dropdown

```
┌──────────────────────┐
│ 👤 Admin             │
├──────────────────────┤
│ Profile              │
│ Settings             │
│ API Keys             │
│ ──────────────────   │
│ Documentation        │
│ Support              │
│ ──────────────────   │
│ Logout               │
└──────────────────────┘
```

---

## 1.3 Sidebar Navigation

**Source:** DASHBOARD_DESIGN_PRACTICAL.md
**Why Best:** Organized by logical categories, shows pending count badges

```
┌───────────────────────┐
│ 🏠 Dashboard          │
├───────────────────────┤
│ 💼 Accounts           │
│   • All Accounts      │
│   • Create Account    │
├───────────────────────┤
│ 💸 Transfers          │
│   • All Transfers     │
│   • Create Transfer   │
│   • Pending (234) ⚠️  │
├───────────────────────┤
│ 🔗 Multi-Transfers    │
│   • Multi-Debit       │
│   • Multi-Credit      │
│   • Multi-Debit-Credit│
├───────────────────────┤
│ 📚 Ledgers            │
│   • Overview          │
├───────────────────────┤
│ 🏥 Health             │
│   • System Status     │
├───────────────────────┤
│ 🛠️ Utilities          │
│   • ID Generator      │
│   • Export Data       │
│   • API Docs          │
└───────────────────────┘
```

### Features
- Active page highlighted (background color)
- Badge notifications (234 pending)
- Icons for visual scanning
- Collapsible sections
- Grouped by feature domain

### Collapsed View (Icon Only)

```
┌────┐
│ 🏠 │
├────┤
│ 💼 │
├────┤
│ 💸 │
├────┤
│ 🔗 │
├────┤
│ 📚 │
├────┤
│ 🏥 │
├────┤
│ 🛠️ │
└────┘
```

### Collapse Toggle
- Button at bottom of sidebar
- Persists state in localStorage
- Keyboard shortcut: `⌘B`

---

## 1.4 Command Palette (⌘K)

**Source:** DASHBOARD_DESIGN_PRACTICAL.md + DASHBOARD_DESIGN_V2_ENHANCED.md (combined)
**Why Best:** Comprehensive, includes recent items and smart categorization

```
┌──────────────────────────────────────────────────────────┐
│ 🔍 Type to search accounts, transfers, or commands...   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ QUICK ACTIONS                                            │
│ → Create Account                              ⌘⇧A        │
│ → Create Transfer                             ⌘⇧T        │
│ → View Pending Transfers                      ⌘P         │
│ → Generate IDs                                ⌘G         │
│                                                          │
│ NAVIGATE                                                 │
│ → Dashboard                                   ⌘1         │
│ → Accounts                                    ⌘2         │
│ → Transfers                                   ⌘3         │
│ → Health                                      ⌘4         │
│                                                          │
│ RECENT                                                   │
│ 📄 Account #1000...001                   Viewed 2m ago   │
│ 💸 Transfer #5000...123                  Viewed 5m ago   │
│                                                          │
│ SEARCH RESULTS (as you type: "100...")                  │
│ 💼 Account #1000000000000001     Balance: $50,000       │
│ 💸 Transfer #5000000000000123    Amount: $5,000         │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Search Syntax
- **Plain text**: Search all (accounts + transfers)
- **`#` prefix**: Search accounts only (`#1000...`)
- **`$` prefix**: Search transfers only (`$5000...`)
- **`>` prefix**: Commands only (`>create`)

### Features
- Fuzzy search across all IDs
- Keyboard navigation (↑/↓ arrow keys, Enter to select, Esc to close)
- Shows recent items when empty
- Instant navigation to results
- Keyboard shortcuts for common actions
- Recent history (last 10 items visited)

### Implementation
Uses `cmdk` library (same as Linear, GitHub)

### API Integration
- Debounced search (300ms)
- `GET /accounts?id[$regex]={query}&limit=10`
- `GET /transfers?id[$regex]={query}&limit=10`
- Client-side caching for recent searches

---

## 1.5 Breadcrumbs

**Source:** DASHBOARD_DESIGN_V2_ENHANCED.md
**Why Best:** Shows full navigation path with back button

```
┌─────────────────────────────────────────────────────────────────┐
│ Home > Accounts > Account #100...001 > Transfers                │
│                                                                  │
│ [← Back]  [Jump to: ▼]                                         │
└─────────────────────────────────────────────────────────────────┘
```

### Interactive Features
- Each segment is clickable
- "Back" button uses browser history
- "Jump to" dropdown for quick navigation to related pages
- Auto-truncates long IDs (shows first 6 + last 3 digits)

### Jump To Dropdown Example

```
┌────────────────────────────┐
│ Jump to:                   │
├────────────────────────────┤
│ → Account Details          │
│ → Account Transfers        │
│ → Account Balances         │
│ → Close Account            │
└────────────────────────────┘
```

---

> **Navigation**: [← Inventory](01-COMPONENT-INVENTORY.md) | [Index](00-INDEX.md) | [Next: Dashboard →](03-DASHBOARD-OVERVIEW.md)
