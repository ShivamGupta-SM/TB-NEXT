# Pages: Dashboard & Accounts

> **Navigation**: [← Previous](03-LAYOUT-NAVIGATION.md) | [Index](00-DESIGN-INDEX.md) | [Next →](05-PAGES-ACCOUNT-DETAILS.md)

---

## Contents

- Dashboard Home
- All Accounts Page

---

# 4. Every Page (Detailed Specs)

## 4.1 Dashboard Home (`/`)

### Purpose
At-a-glance overview of system health and quick access to common actions.

**Note:** KPI cards and charts removed - they require aggregation APIs which are not available. Use Quick Actions for navigation.

### Layout
```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Dashboard</h1>
      <p class="page-description">Monitor your TigerBeetle system at a glance</p>
    </div>
    <div class="page-actions">
      <span class="text-sm text-gray-500">Last updated: 2s ago</span>
      <button class="btn-icon btn-ghost" aria-label="Refresh">
        <RefreshIcon />
      </button>
    </div>
  </div>

  <!-- System Health Card -->
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">System Health</h2>
      <span class="badge badge-success">Healthy</span>
    </div>
    <div class="card-body">
      <div class="health-grid">
        <div class="health-item">
          <div class="health-label">TigerBeetle</div>
          <div class="health-value">
            <span class="health-status health-status-success">●</span>
            Connected (12ms)
          </div>
        </div>
        <div class="health-item">
          <div class="health-label">API Server</div>
          <div class="health-value">
            <span class="health-status health-status-success">●</span>
            v4.0.0 • Uptime: 7d 3h
          </div>
        </div>
        <div class="health-item">
          <div class="health-label">Memory</div>
          <div class="health-value">
            256 MB / 512 MB (50%)
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: 50%;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Quick Actions -->
  <div class="card">
    <div class="card-header">
      <h3 class="card-title">Quick Actions</h3>
    </div>
    <div class="card-body">
      <div class="quick-actions-grid">
        <button class="quick-action-card">
          <PlusIcon />
          <span>Create Account</span>
        </button>
        <button class="quick-action-card">
          <ArrowRightLeftIcon />
          <span>Create Transfer</span>
        </button>
        <button class="quick-action-card">
          <ClockIcon />
          <span>View Pending (234)</span>
        </button>
        <button class="quick-action-card">
          <HashIcon />
          <span>Generate IDs</span>
        </button>
      </div>
    </div>
  </div>
</div>
```

### APIs Used
```javascript
// Poll every 30 seconds for system health
GET /api/v1/health

// No aggregation APIs needed - removed KPI cards and charts
// Quick actions link directly to create modals (no API calls)
```

### Styles
```css
.page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: var(--space-6);
}

.page-title {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.page-description {
  font-size: var(--text-base);
  color: var(--gray-600);
}

.page-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.health-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-6);
}

.health-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.health-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-600);
}

.health-value {
  font-size: var(--text-base);
  color: var(--gray-900);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.health-status {
  font-size: var(--text-2xl);
  line-height: 1;
}

.health-status-success {
  color: var(--success-500);
}

.quick-actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--space-4);
}

.quick-action-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-6);
  border: 2px dashed var(--gray-300);
  border-radius: var(--radius-lg);
  background: none;
  cursor: pointer;
  transition: var(--transition-all);
  color: var(--gray-700);
  font-weight: var(--font-medium);
}

.quick-action-card:hover {
  border-color: var(--primary-500);
  background-color: var(--primary-50);
  color: var(--primary-700);
}

.quick-action-card svg {
  width: var(--space-8);
  height: var(--space-8);
}
```

---

## 4.2 All Accounts Page (`/accounts`)

### Purpose
Browse, search, filter, and manage all accounts.

### Layout
```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Accounts</h1>
      <p class="page-description">12,345 total accounts</p>
    </div>
    <div class="page-actions">
      <button class="btn btn-secondary">
        <DownloadIcon />
        Export
      </button>
      <button class="btn btn-primary">
        <PlusIcon />
        Create Account
      </button>
    </div>
  </div>

  <!-- Filters Bar -->
  <div class="card filters-card">
    <div class="filters-bar">
      <!-- Search -->
      <div class="filter-search">
        <SearchIcon />
        <input
          type="text"
          class="input input-with-icon-left"
          placeholder="Search by account ID..."
        />
      </div>

      <!-- Filters -->
      <div class="filter-group">
        <select class="select">
          <option value="">All Ledgers</option>
          <option value="1">Ledger 1</option>
          <option value="2">Ledger 2</option>
        </select>

        <select class="select">
          <option value="">All Codes</option>
          <option value="100">Code 100</option>
          <option value="200">Code 200</option>
        </select>

        <select class="select">
          <option value="">Any Flags</option>
          <option value="history">History</option>
          <option value="linked">Linked</option>
        </select>

        <button class="btn btn-secondary">Reset</button>
      </div>
    </div>

    <!-- Active Filters -->
    <div class="active-filters">
      <span class="active-filter">
        Ledger: 1
        <button class="active-filter-remove">×</button>
      </span>
      <span class="active-filter">
        Balance > $1,000
        <button class="active-filter-remove">×</button>
      </span>
      <button class="btn btn-ghost btn-xs">Clear All</button>
    </div>
  </div>

  <!-- Table Card -->
  <div class="card">
    <!-- Bulk Actions (shown when rows selected) -->
    <div class="bulk-actions">
      <span class="bulk-actions-count">5 selected</span>
      <div class="bulk-actions-buttons">
        <button class="btn btn-secondary btn-sm">Export Selected</button>
        <button class="btn btn-destructive btn-sm">Close Selected</button>
      </div>
    </div>

    <!-- Table -->
    <div class="table-container">
      <table class="table">
        <thead class="table-header">
          <tr>
            <th class="table-header-cell" style="width: 48px;">
              <input type="checkbox" class="checkbox" />
            </th>
            <th class="table-header-cell table-sortable">
              Account ID
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell">Ledger</th>
            <th class="table-header-cell">Code</th>
            <th class="table-header-cell table-sortable">
              Credits Posted
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell table-sortable">
              Debits Posted
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell table-sortable">
              Balance
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell">Flags</th>
            <th class="table-header-cell" style="width: 80px;">Actions</th>
          </tr>
        </thead>
        <tbody class="table-body">
          <tr class="table-row">
            <td class="table-cell">
              <input type="checkbox" class="checkbox" />
            </td>
            <td class="table-cell table-cell-mono">
              <button class="table-link">100...001</button>
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">100</span>
            </td>
            <td class="table-cell table-cell-mono">$125,000</td>
            <td class="table-cell table-cell-mono">$75,000</td>
            <td class="table-cell table-cell-mono balance-positive">
              +$50,000
            </td>
            <td class="table-cell">
              <div class="flags-container">
                <span class="flag-icon" title="history">📊</span>
                <span class="flag-icon" title="debits_must_not_exceed_credits">🔒</span>
              </div>
            </td>
            <td class="table-cell">
              <button class="btn-icon btn-ghost btn-sm">
                <MoreHorizontalIcon />
              </button>
            </td>
          </tr>
          <!-- More rows -->
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="table-pagination">
      <div class="pagination-info">
        Showing 1-50 of 12,345
      </div>
      <div class="pagination-controls">
        <select class="select select-sm">
          <option value="25">25 per page</option>
          <option value="50" selected>50 per page</option>
          <option value="100">100 per page</option>
        </select>
        <div class="pagination-buttons">
          <button class="btn btn-secondary btn-sm" disabled>
            <ChevronLeftIcon />
            Prev
          </button>
          <button class="btn btn-secondary btn-sm btn-active">1</button>
          <button class="btn btn-secondary btn-sm">2</button>
          <button class="btn btn-secondary btn-sm">3</button>
          <span>...</span>
          <button class="btn btn-secondary btn-sm">247</button>
          <button class="btn btn-secondary btn-sm">
            Next
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### APIs Used
```javascript
// Main query (with filters, pagination)
GET /accounts?ledger=1&code=100&limit=50&offset=0

// For total count
GET /accounts?ledger=1&code=100&limit=1

// Real-time search (debounced 300ms)
GET /accounts?id[$contains]=100
```

### Styles
```css
.filters-card {
  margin-bottom: var(--space-4);
}

.filters-bar {
  display: flex;
  gap: var(--space-4);
  align-items: center;
  flex-wrap: wrap;
}

.filter-search {
  flex: 1;
  min-width: 300px;
  position: relative;
}

.filter-search svg {
  position: absolute;
  left: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  width: var(--space-5);
  height: var(--space-5);
  color: var(--gray-400);
  pointer-events: none;
}

.filter-group {
  display: flex;
  gap: var(--space-2);
  align-items: center;
}

.active-filters {
  display: flex;
  gap: var(--space-2);
  align-items: center;
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--gray-200);
  flex-wrap: wrap;
}

.active-filter {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1-5) var(--space-3);
  background-color: var(--primary-50);
  color: var(--primary-700);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}

.active-filter-remove {
  background: none;
  border: none;
  color: var(--primary-600);
  cursor: pointer;
  font-size: var(--text-lg);
  line-height: 1;
  padding: 0;
  width: var(--space-5);
  height: var(--space-5);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  transition: var(--transition-colors);
}

.active-filter-remove:hover {
  background-color: var(--primary-100);
}

.bulk-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--gray-200);
  background-color: var(--primary-50);
}

.bulk-actions-count {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--primary-700);
}

.bulk-actions-buttons {
  display: flex;
  gap: var(--space-2);
}

.table-link {
  background: none;
  border: none;
  color: var(--primary-600);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  cursor: pointer;
  text-decoration: none;
  transition: var(--transition-colors);
  padding: 0;
}

.table-link:hover {
  color: var(--primary-700);
  text-decoration: underline;
}

.balance-positive {
  color: var(--success-600);
  font-weight: var(--font-semibold);
}

.balance-negative {
  color: var(--error-600);
  font-weight: var(--font-semibold);
}

.balance-zero {
  color: var(--gray-500);
}

.flags-container {
  display: flex;
  gap: var(--space-1);
}

.flag-icon {
  font-size: var(--text-lg);
  cursor: help;
}

.table-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}

.pagination-info {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.pagination-buttons {
  display: flex;
  gap: var(--space-1);
  align-items: center;
}

.btn-active {
  background-color: var(--primary-600);
  color: white;
  border-color: var(--primary-600);
}

.select-sm {
  padding: var(--space-1-5) var(--space-8) var(--space-1-5) var(--space-2-5);
  font-size: var(--text-sm);
}
```

---

Due to the massive size of this specification, I'll create this as a multi-part document. Let me save what I have so far and continue...
---

> **Navigation**: [← Previous](03-LAYOUT-NAVIGATION.md) | [Index](00-DESIGN-INDEX.md) | [Next →](05-PAGES-ACCOUNT-DETAILS.md)
