# TigerBeetle Dashboard - Component Inventory

> **Navigation**: [← Index](00-INDEX.md) | [Next: Navigation & Layout →](02-NAVIGATION-LAYOUT.md)

---

## 📋 COMPLETE COMPONENT INVENTORY

**Total**: 45 Desktop Web Components ✅

### Navigation & Layout (5 components)
- [x] App Shell Layout
- [x] Top Navigation Bar
- [x] Sidebar Navigation
- [x] Command Palette (⌘K)
- [x] Breadcrumbs

**See**: [02-NAVIGATION-LAYOUT.md](02-NAVIGATION-LAYOUT.md)

---

### Dashboard & Overview (3 components)
- ~~Dashboard Home (KPI Cards)~~ → REMOVED (requires aggregation logic)
- [x] System Health Panel
- [x] Recent Activity Stream
- [x] Quick Actions Widget

**See**: [03-DASHBOARD-OVERVIEW.md](03-DASHBOARD-OVERVIEW.md)

---

### Accounts Components (6 components)
- [x] Account List Table
- [x] Account Filters & Search
- [x] Account Detail View
- [x] Create Account Form
- [x] Account Balance Card
- [x] Account Flags Display

**See**: [04-ACCOUNTS.md](04-ACCOUNTS.md)

---

### Transfers Components (5 components)
- [x] Transfer List Table
- [x] Transfer Filters & Search
- [x] Transfer Detail View
- [x] Create Transfer Form (Simple)
- [x] Pending Transfers List
- ~~Transfer Status Badges~~ → MERGED into StatusBadge

**See**: [05-TRANSFERS.md](05-TRANSFERS.md)

---

### Multi-Transfer Components (4 components)
- [x] Multi-Debit Transfer Form - **VERIFIED BEST** ✅
- [x] Multi-Credit Transfer Form - **VERIFIED BEST** ✅ (CSV import + checkmarks)
- [x] Multi-Debit-Credit Form - **VERIFIED BEST** ✅ (V2 flow builder)
- [x] Transfer Flow Diagram - **VERIFIED BEST** ✅

**See**: [06-MULTI-TRANSFERS.md](06-MULTI-TRANSFERS.md)

---

### Utility Components (4 components)
- [x] ID Generator
- [x] Export Data Interface
- [x] Health Check Dashboard
- [x] Error Display

**See**: [07-UTILITIES.md](07-UTILITIES.md)

---

### UI Components (8 components)
- [x] Data Table (Generic)
- [x] Pagination
- [x] Modal/Dialog
- [x] Form Input Fields
- [x] Buttons & Actions
- [x] Status Indicators
- [x] Loading States
- [x] Empty States

**See**: [08-UI-COMPONENTS.md](08-UI-COMPONENTS.md)

---

### Advanced Component Library (4 components) ⭐ NEW
- [x] StatusBadge (TypeScript Component)
- [x] AccountSelector (Combobox)
- [x] CurrencyInput
- [x] ConfirmDialog

**See**: [09-ADVANCED-LIBRARY.md](09-ADVANCED-LIBRARY.md)

---

### Advanced Features (6 components) ⭐ NEW

**Workspace & Advanced Features (1 component)**
- ~~Custom Workspaces~~ → REMOVED (requires user preferences API)
- ~~Saved Views~~ → REMOVED (requires user preferences API)
- [x] Transfer Templates (localStorage)
- ~~Scheduled Operations~~ → REMOVED (requires external cron scheduler)

**Advanced Analytics & Tools (1 component)**
- ~~Custom Dashboard Builder~~ → REMOVED (too meta)
- [x] Notification Center (polling-based, no AI)

**Table Enhancements (1 component)**
- [x] Expandable Table Rows

**Advanced Filtering & Search (1 component)**
- [x] Advanced Filter Builder
- ~~Natural Language Search (AI-powered)~~ → REMOVED (AI dependency)

**Notifications & Feedback (1 component)**
- [x] Toast Notifications (Success, Error, Warning, Info)

**Batch Operations (1 component)**
- [x] Batch Upload Interface (CSV/JSON with validation)

**See**: [10-ADVANCED-FEATURES.md](10-ADVANCED-FEATURES.md)

---

### Removed/Deprecated Components

**Mobile Components** → Moved to separate spec
- ~~Mobile Dashboard~~ → MOVED to DASHBOARD_DESIGN_MOBILE.md
- ~~Mobile Swipe Actions~~ → MOVED to DASHBOARD_DESIGN_MOBILE.md

**Collaboration Features** → REMOVED (WebSocket dependency)
- ~~User Presence Indicator~~ → REMOVED
- ~~Comments & Annotations~~ → REMOVED

**Multi-Step Wizards** → REMOVED (duplicate)
- ~~Create Transfer Wizard (3-Step)~~ → REMOVED (duplicate of simple form)

**Confirmation Dialogs** → MERGED
- ~~Void/Delete Confirmation Dialog~~ → MERGED into ConfirmDialog
- ~~Post/Complete Confirmation Dialog~~ → MERGED into ConfirmDialog

---

## Summary Statistics

| Category | Count |
|----------|-------|
| Navigation & Layout | 5 |
| Dashboard & Overview | 3 |
| Accounts | 6 |
| Transfers | 5 |
| Multi-Transfers | 4 |
| Utilities | 4 |
| UI Components | 8 |
| Advanced Library | 4 |
| Advanced Features | 6 |
| **Total** | **45** |

---

## Change Log

**Original**: 40 components

**Added**: 9 new components
- Advanced Library (4)
- Workspace Features (1)
- Analytics (1)
- Table Enhancements (1)
- Advanced Filtering (1)
- Notifications (1)

**Removed**: 11 components
- Dashboard KPIs (1)
- Custom Workspaces (2)
- AI Search (1)
- Collaboration (2)
- Dashboard Builder (1)
- Wizard (1)
- Scheduled Operations (1)
- Mobile (2 - moved to separate spec)

**Merged**: 3 components
- Status Badge
- Confirmation Dialogs (2)

**API-Aligned**: ✅ Removed features requiring API additions or complex aggregations

---

## Mobile Support

**2 components** in separate file: [DASHBOARD_DESIGN_MOBILE.md](../DASHBOARD_DESIGN_MOBILE.md)

---

## Audit & Verification

**Audit Report**: [WIREFRAMES_AUDIT_REPORT.md](../WIREFRAMES_AUDIT_REPORT.md)

**Source**: Curated from 7 design iterations

**Status**: Production Ready ✅

---

> **Navigation**: [← Index](00-INDEX.md) | [Next: Navigation & Layout →](02-NAVIGATION-LAYOUT.md)
