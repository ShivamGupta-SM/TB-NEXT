# Advanced Features & Components

> **Navigation**: [← Previous](08-UTILITY-PAGES.md) | [Index](00-DESIGN-INDEX.md) | [Next →](10-TRANSFER-DETAIL.md)

---

## Contents

- Templates
- Notifications
- Activity Stream
- Filters
- Batch Upload
- Dialogs
- States

---

.toast-info .toast-icon {
  color: var(--info-600);
}

.toast-content {
  flex: 1;
}

.toast-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.toast-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
  line-height: var(--leading-relaxed);
}

.toast-close {
  flex-shrink: 0;
  background: none;
  border: none;
  padding: var(--space-1);
  color: var(--gray-400);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: var(--transition-colors);
}

.toast-close:hover {
  background-color: var(--gray-100);
  color: var(--gray-600);
}

.toast-close svg {
  width: var(--space-4);
  height: var(--space-4);
}

/* Toast exit animation */
.toast-exit {
  animation: fadeOut var(--duration-base) var(--ease-in) forwards;
}
```

---

# 6. Loading & Empty States

## 6.1 Page Loading State

```html
<div class="page">
  <div class="loading-state">
    <div class="loading-spinner-large">
      <div class="spinner"></div>
    </div>
    <div class="loading-text">Loading accounts...</div>
  </div>
</div>
```

```css
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-24);
  text-align: center;
}

.loading-spinner-large .spinner {
  width: var(--space-12);
  height: var(--space-12);
  border-width: 3px;
}

.loading-text {
  margin-top: var(--space-4);
  font-size: var(--text-base);
  color: var(--gray-600);
}
```

## 6.2 Table Skeleton Loading

```html
<div class="table-skeleton">
  <div class="skeleton skeleton-title" style="width: 200px;"></div>
  <div class="skeleton skeleton-rect" style="height: 400px; margin-top: var(--space-4);"></div>
</div>
```

## 6.3 Empty States

```html
<!-- No Results Empty State -->
<div class="empty-state">
  <div class="empty-state-icon">
    <SearchIcon />
  </div>
  <h2 class="empty-state-title">No accounts found</h2>
  <p class="empty-state-description">
    Try adjusting your search or filter criteria
  </p>
  <button class="btn btn-secondary">
    <RefreshIcon />
    Reset Filters
  </button>
</div>

<!-- No Data Empty State -->
<div class="empty-state">
  <div class="empty-state-icon">
    <BuildingIcon />
  </div>
  <h2 class="empty-state-title">No accounts yet</h2>
  <p class="empty-state-description">
    Get started by creating your first account
  </p>
  <button class="btn btn-primary">
    <PlusIcon />
    Create Account
  </button>
</div>

<!-- No Pending Transfers Empty State -->
<div class="empty-state">
  <div class="empty-state-icon empty-state-icon-success">
    <CheckCircleIcon />
  </div>
  <h2 class="empty-state-title">All clear!</h2>
  <p class="empty-state-description">
    No pending transfers require your attention
  </p>
</div>
```

---

# 7. Advanced Features

## 7.1 Transfer Templates

**Purpose:** Save common transfer patterns for reuse, perfect for recurring operations

```html
<div class="templates-page">
  <div class="page-header">
    <h1>Transfer Templates</h1>
    <button class="btn btn-primary">
      <PlusIcon />
      New Template
    </button>
  </div>

  <div class="templates-list">
    <!-- Template Card 1 -->
    <div class="template-card">
      <div class="template-header">
        <div class="template-icon">📋</div>
        <div class="template-content">
          <h3 class="template-title">Single Account Transfer</h3>
          <p class="template-description">Account A → Account B</p>
          <div class="template-meta">
            <span class="badge badge-outline">Code: 1</span>
            <span class="badge badge-outline">Ledger: 1</span>
          </div>
        </div>
      </div>
      <div class="template-actions">
        <button class="btn btn-primary btn-sm">Use Template</button>
        <button class="btn btn-secondary btn-sm">Edit</button>
        <button class="btn btn-ghost btn-sm">Duplicate</button>
      </div>
    </div>

    <!-- Template Card 2 -->
    <div class="template-card">
      <div class="template-header">
        <div class="template-icon">📋</div>
        <div class="template-content">
          <h3 class="template-title">Multi-Credit Distribution</h3>
          <p class="template-description">Account #100...001 → 5 Accounts</p>
          <div class="template-meta">
            <span class="badge badge-outline">Splits: 40%, 25%, 15%, 12%, 8%</span>
          </div>
        </div>
      </div>
      <div class="template-actions">
        <button class="btn btn-primary btn-sm">Use Template</button>
        <button class="btn btn-secondary btn-sm">Edit</button>
        <button class="btn btn-ghost btn-sm">Duplicate</button>
      </div>
    </div>
  </div>
</div>

<!-- Using a Template -->
<div class="modal" role="dialog">
  <div class="modal-content">
    <div class="modal-header">
      <h2 class="modal-title">Create Transfer from Template: Single Account Transfer</h2>
      <button class="btn-icon btn-ghost">
        <XIcon />
      </button>
    </div>

    <div class="modal-body">
      <div class="input-group">
        <label class="input-label">From Account</label>
        <input type="text" class="input" value="#1000000000000001" readonly />
        <span class="input-hint">✓ Pre-filled from template</span>
      </div>

      <div class="input-group">
        <label class="input-label">To Account</label>
        <input type="text" class="input" placeholder="Search or select account..." />
      </div>

      <div class="input-group">
        <label class="input-label">Amount</label>
        <div class="input-wrapper">
          <span class="input-addon-left">$</span>
          <input type="text" class="input input-with-addon-left" placeholder="5,000.00" />
        </div>
      </div>

      <div class="input-group-row">
        <div class="input-group">
          <label class="input-label">Ledger</label>
          <select class="select" disabled>
            <option value="1">1</option>
          </select>
        </div>

        <div class="input-group">
          <label class="input-label">Code</label>
          <select class="select" disabled>
            <option value="1">1</option>
          </select>
        </div>
      </div>
    </div>

    <div class="modal-footer">
      <button class="btn btn-secondary">Cancel</button>
      <button class="btn btn-primary">Create Transfer</button>
    </div>
  </div>
</div>
```

### Styles

```css
.templates-page {
  padding: var(--space-6);
}

.templates-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.template-card {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  transition: var(--transition-all);
}

.template-card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--primary-300);
}

.template-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}

.template-icon {
  font-size: var(--text-2xl);
  flex-shrink: 0;
}

.template-content {
  flex: 1;
}

.template-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.template-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
  margin-bottom: var(--space-2);
}

.template-meta {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.template-actions {
  display: flex;
  gap: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--gray-100);
}
```

### APIs Used

```javascript
// Templates stored in localStorage (no API needed)
const TEMPLATES_KEY = 'tigerbeetle_transfer_templates';

// Save template
function saveTemplate(template) {
  const templates = JSON.parse(localStorage.getItem(TEMPLATES_KEY) || '[]');
  templates.push({
    id: Date.now(),
    ...template,
    createdAt: new Date().toISOString()
  });
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
}

// Get all templates
function getTemplates() {
  return JSON.parse(localStorage.getItem(TEMPLATES_KEY) || '[]');
}

// Use template - creates actual transfer via API
function useTemplate(templateId, params) {
  const template = getTemplates().find(t => t.id === templateId);
  const transferData = {
    ...template,
    ...params // Override with user input
  };

  // POST to actual API
  return POST('/api/v1/transfers', [transferData]);
}
```

---

## 7.2 Notification Center

**Purpose:** Centralized notification hub for system alerts and transfer events

```html
<div class="notification-center">
  <div class="notification-header">
    <div>
      <h2>🔔 Notifications</h2>
      <span class="notification-count">(5 unread)</span>
    </div>
    <div class="notification-header-actions">
      <span class="notification-updated">Last updated: 5 seconds ago</span>
      <button class="btn btn-ghost btn-sm">Mark All Read</button>
    </div>
  </div>

  <div class="notifications-list">
    <!-- System Alert -->
    <div class="notification notification-warning notification-unread">
      <div class="notification-icon">⚠️</div>
      <div class="notification-content">
        <div class="notification-header-row">
          <span class="notification-type">System Alert</span>
          <span class="notification-time">2 mins ago</span>
        </div>
        <div class="notification-message">
          12 pending transfers expiring in <1 hour
        </div>
        <div class="notification-actions">
          <button class="btn btn-primary btn-sm">Review Now</button>
          <button class="btn btn-ghost btn-sm">Dismiss</button>
        </div>
      </div>
    </div>

    <!-- Transfer Completed -->
    <div class="notification notification-success notification-unread">
      <div class="notification-icon">🟢</div>
      <div class="notification-content">
        <div class="notification-header-row">
          <span class="notification-type">Transfer Completed</span>
          <span class="notification-time">5 mins ago</span>
        </div>
        <div class="notification-message">
          Transfer #500...123 posted successfully<br />
          $5,000 from #100...001 to #200...002
        </div>
        <div class="notification-actions">
          <button class="btn btn-secondary btn-sm">View Details</button>
          <button class="btn btn-ghost btn-sm">Dismiss</button>
        </div>
      </div>
    </div>

    <!-- Error Alert -->
    <div class="notification notification-error">
      <div class="notification-icon">🔴</div>
      <div class="notification-content">
        <div class="notification-header-row">
          <span class="notification-type">Error Alert</span>
          <span class="notification-time">2 hours ago</span>
        </div>
        <div class="notification-message">
          Transfer #500...789 failed: insufficient_funds
        </div>
        <div class="notification-actions">
          <button class="btn btn-primary btn-sm">Retry</button>
          <button class="btn btn-secondary btn-sm">View Details</button>
          <button class="btn btn-ghost btn-sm">Dismiss</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Styles

```css
.notification-center {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
}

.notification-count {
  font-size: var(--text-sm);
  color: var(--gray-600);
  margin-left: var(--space-2);
}

.notification-updated {
  font-size: var(--text-xs);
  color: var(--gray-500);
  margin-right: var(--space-3);
}

.notifications-list {
  max-height: 600px;
  overflow-y: auto;
}

.notification {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-100);
  transition: var(--transition-colors);
}

.notification:last-child {
  border-bottom: none;
}

.notification:hover {
  background-color: var(--gray-50);
}

.notification-unread {
  background-color: var(--primary-50);
  border-left: 3px solid var(--primary-500);
}

.notification-icon {
  font-size: var(--text-2xl);
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.notification-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notification-type {
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.notification-time {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

.notification-message {
  font-size: var(--text-sm);
  color: var(--gray-700);
  line-height: 1.5;
}

.notification-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-1);
}
```

### Implementation

```javascript
// Poll for notifications every 10-30 seconds
async function pollNotifications() {
  const notifications = [];

  // Check for expiring pending transfers
  const pending = await GET('/api/v1/transfers?flags=pending&limit=100');
  const now = Date.now();

  pending.data.forEach(transfer => {
    const timeout = transfer.timestamp + transfer.timeout;
    const timeLeft = timeout - now;

    if (timeLeft < 3600000 && timeLeft > 0) { // <1 hour
      notifications.push({
        type: 'warning',
        title: 'System Alert',
        message: `Pending transfer #${transfer.id} expiring soon`,
        time: new Date(transfer.timestamp).toISOString(),
        action: { label: 'Review Now', link: `/transfers/${transfer.id}` }
      });
    }
  });

  // Store in state and re-render
  updateNotificationState(notifications);
}

// Start polling
setInterval(pollNotifications, 10000); // Every 10 seconds
```

---

## 7.3 Recent Activity Stream

**Purpose:** Polling-based activity feed with color-coded events

```html
<div class="activity-stream">
  <div class="activity-header">
    <h3>🔄 RECENT ACTIVITY</h3>
    <div class="activity-header-actions">
      <span class="activity-updated">Last updated: 5 seconds ago</span>
      <button class="btn btn-ghost btn-sm">
        <RefreshIcon />
        Refresh
      </button>
      <button class="btn btn-ghost btn-sm">
        <FilterIcon />
        Filter
      </button>
    </div>
  </div>

  <div class="activity-list">
    <!-- Activity Item 1 -->
    <div class="activity-item activity-success">
      <div class="activity-icon">🟢</div>
      <div class="activity-content">
        <div class="activity-time">Just now</div>
        <div class="activity-title">Transfer #500...123 posted</div>
        <div class="activity-details">
          100...001 → 200...002
          <span class="activity-amount">$5,000</span>
        </div>
      </div>
      <button class="btn btn-secondary btn-sm">View Details</button>
    </div>

    <!-- Activity Item 2 -->
    <div class="activity-item activity-info">
      <div class="activity-icon">🔵</div>
      <div class="activity-content">
        <div class="activity-time">3 seconds ago</div>
        <div class="activity-title">Account #100...999 created</div>
        <div class="activity-details">
          Ledger: 1 | Code: 100 | Flags: [history]
        </div>
      </div>
      <button class="btn btn-secondary btn-sm">View Account</button>
    </div>

    <!-- Activity Item 3 -->
    <div class="activity-item activity-warning">
      <div class="activity-icon">🟡</div>
      <div class="activity-content">
        <div class="activity-time">8 seconds ago</div>
        <div class="activity-title">Pending Transfer #500...124 created</div>
        <div class="activity-details">
          Timeout: 3600s (1 hour)
          <span class="activity-amount">$10,000</span>
        </div>
      </div>
      <div class="activity-quick-actions">
        <button class="btn btn-success btn-xs">⚡Complete</button>
        <button class="btn btn-destructive btn-xs">❌Void</button>
      </div>
    </div>
  </div>

  <button class="btn btn-ghost btn-block">
    Load More (50 older)
  </button>
</div>
```

### Styles

```css
.activity-stream {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}

.activity-header h3 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.activity-updated {
  font-size: var(--text-xs);
  color: var(--gray-500);
  margin-right: var(--space-2);
}

.activity-list {
  max-height: 600px;
  overflow-y: auto;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-100);
  transition: var(--transition-colors);
}

.activity-item:hover {
  background-color: var(--gray-50);
}

.activity-icon {
  font-size: var(--text-xl);
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
}

.activity-time {
  font-size: var(--text-xs);
  color: var(--gray-500);
  margin-bottom: var(--space-1);
}

.activity-title {
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.activity-details {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.activity-amount {
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-left: var(--space-2);
}

.activity-quick-actions {
  display: flex;
  gap: var(--space-2);
}
```

### Implementation

```javascript
// Poll for activity every 10-30 seconds
async function pollActivity() {
  // Fetch recent transfers
  const transfers = await GET('/api/v1/transfers?limit=50&reversed=true');

  // Fetch recent accounts
  const accounts = await GET('/api/v1/accounts?limit=50&reversed=true');

  // Merge and sort by timestamp
  const activities = [
    ...transfers.data.map(t => ({
      type: 'transfer',
      timestamp: t.timestamp,
      data: t
    })),
    ...accounts.data.map(a => ({
      type: 'account',
      timestamp: a.timestamp,
      data: a
    }))
  ].sort((a, b) => b.timestamp - a.timestamp);

  return activities.slice(0, 100);
}

setInterval(pollActivity, 10000);
```

---

## 7.4 Account Balance Card

**Purpose:** Clear breakdown of account balances with visual indicators

```html
<div class="balance-card">
  <div class="balance-grid">
    <!-- Credits Posted -->
    <div class="balance-cell balance-cell-credit">
      <div class="balance-label">CREDITS POSTED</div>
      <div class="balance-value">$125,000</div>
      <div class="balance-count">523 txns</div>
    </div>

    <!-- Credits Pending -->
    <div class="balance-cell balance-cell-credit-pending">
      <div class="balance-label">CREDITS PENDING</div>
      <div class="balance-value">$5,000</div>
      <div class="balance-count">12 pending</div>
    </div>

    <!-- Debits Posted -->
    <div class="balance-cell balance-cell-debit">
      <div class="balance-label">DEBITS POSTED</div>
      <div class="balance-value">$75,000</div>
      <div class="balance-count">412 txns</div>
    </div>

    <!-- Debits Pending -->
    <div class="balance-cell balance-cell-debit-pending">
      <div class="balance-label">DEBITS PENDING</div>
      <div class="balance-value">$2,000</div>
      <div class="balance-count">5 pending</div>
    </div>
  </div>

  <div class="balance-summary">
    <div class="balance-net">
      <div class="balance-net-label">NET BALANCE</div>
      <div class="balance-net-value">$48,000</div>
      <div class="balance-net-note">(credits - debits, excl. pending)</div>
    </div>

    <div class="balance-chart">
      <div class="balance-bar">
        <div class="balance-bar-fill balance-bar-credit" style="width: 63%"></div>
      </div>
      <div class="balance-bar-legend">
        <span>Credits 63%</span>
        <span>Debits 37%</span>
      </div>
    </div>
  </div>
</div>
```

### Styles

```css
.balance-card {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.balance-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--gray-200);
}

.balance-cell {
  padding: var(--space-4);
  border-right: 1px solid var(--gray-200);
  text-align: center;
}

.balance-cell:last-child {
  border-right: none;
}

.balance-cell-credit {
  background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
}

.balance-cell-credit-pending {
  background: linear-gradient(135deg, var(--success-100) 0%, var(--success-50) 100%);
}

.balance-cell-debit {
  background: linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%);
}

.balance-cell-debit-pending {
  background: linear-gradient(135deg, var(--gray-100) 0%, var(--gray-50) 100%);
}

.balance-label {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  margin-bottom: var(--space-2);
}

.balance-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  font-family: var(--font-mono);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.balance-count {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.balance-summary {
  padding: var(--space-4);
}

.balance-net {
  text-align: center;
  margin-bottom: var(--space-4);
}

.balance-net-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-600);
  text-transform: uppercase;
  margin-bottom: var(--space-2);
}

.balance-net-value {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  font-family: var(--font-mono);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.balance-net-note {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

.balance-bar {
  height: var(--space-8);
  background-color: var(--gray-200);
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: var(--space-2);
}

.balance-bar-fill {
  height: 100%;
  transition: width 0.3s ease;
}

.balance-bar-credit {
  background: linear-gradient(90deg, var(--success-500) 0%, var(--success-600) 100%);
}

.balance-bar-legend {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
  color: var(--gray-600);
}
```

### APIs Used

```javascript
// Get account with balance details
GET /api/v1/accounts/:id/balances

// Response includes:
{
  "credits_posted": "12500000",    // $125,000 (divide by 100 for USD)
  "credits_pending": "500000",     // $5,000
  "debits_posted": "7500000",      // $75,000
  "debits_pending": "200000"       // $2,000
}
```

**Important Note:**
- TigerBeetle is currency-agnostic
- Dashboard handles currency formatting based on per-ledger settings
- Use `Intl.NumberFormat` for client-side formatting

---

## 7.5 Account Flags Display

**Purpose:** Visual representation of account flags with icon + tooltip pattern

```html
<div class="flags-display">
  <span class="flag-icon" data-tooltip="history: Balance snapshots enabled">
    📊
  </span>
  <span class="flag-icon" data-tooltip="debits_must_not_exceed_credits: Overdraft protection active">
    🔒
  </span>
</div>

<!-- Tooltip Component -->
<div class="tooltip" role="tooltip">
  <div class="tooltip-title">📊 history</div>
  <div class="tooltip-content">Balance snapshots enabled</div>
</div>
```

### Styles

```css
.flags-display {
  display: inline-flex;
  gap: var(--space-2);
}

.flag-icon {
  font-size: var(--text-base);
  cursor: help;
  position: relative;
}

.flag-icon:hover {
  transform: scale(1.1);
}

.tooltip {
  position: absolute;
  background-color: var(--gray-900);
  color: white;
  padding: var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  max-width: 300px;
  z-index: var(--z-tooltip);
  box-shadow: var(--shadow-lg);
  pointer-events: none;
}

.tooltip-title {
  font-weight: var(--font-semibold);
  margin-bottom: var(--space-1);
}

.tooltip-content {
  color: var(--gray-300);
}
```

### Flag Icons Reference

```javascript
const FLAG_ICONS = {
  'history': '📊',
  'debits_must_not_exceed_credits': '🔒',
  'credits_must_not_exceed_debits': '🔓',
  'imported': '📥',
  'linked': '🔗',
  'closed': '🔴'
};

const FLAG_DESCRIPTIONS = {
  'history': 'Balance snapshots enabled',
  'debits_must_not_exceed_credits': 'Overdraft protection active',
  'credits_must_not_exceed_debits': 'Credit limit protection active',
  'imported': 'Imported from external system',
  'linked': 'Linked to another account/transfer',
  'closed': 'Account is closed'
};
```

---

## 7.6 Expandable Table Rows

**Purpose:** Click-to-expand inline details without leaving the table view

```html
<!-- Collapsed Row -->
<tr class="table-row table-row-collapsible">
  <td class="table-cell">
    <button class="expand-button" aria-expanded="false">
      <ChevronRightIcon />
    </button>
  </td>
  <td class="table-cell">100...001</td>
  <td class="table-cell">$50,000</td>
  <td class="table-cell">
    <div class="sparkline">📈</div>
  </td>
  <td class="table-cell">
    <span class="flag-icon">📊</span>
    <span class="flag-icon">🔒</span>
  </td>
  <td class="table-cell">
    <button class="btn-icon btn-ghost">
      <MoreVerticalIcon />
    </button>
  </td>
</tr>

<!-- Expanded Row Detail -->
<tr class="table-row-expanded" hidden>
  <td colspan="6" class="table-cell-expanded">
    <div class="expanded-content">
      <h4>ACCOUNT DETAILS</h4>

      <div class="expanded-section">
        <h5>Balances:</h5>
        <ul>
          <li>• Credits Posted: $125,000  • Credits Pending: $5,000</li>
          <li>• Debits Posted:  $75,000   • Debits Pending: $2,000</li>
        </ul>
      </div>

      <div class="expanded-section">
        <h5>Flags:</h5>
        <ul>
          <li>📊 history - Balance snapshots enabled</li>
          <li>🔒 debits_must_not_exceed_credits - Overdraft protection</li>
        </ul>
      </div>

      <div class="expanded-section">
        <h5>Recent Transfers (Last 5):</h5>
        <table class="mini-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>500...123</td>
              <td>+$5,000</td>
              <td><span class="badge badge-success">Posted</span></td>
              <td>2 mins ago</td>
            </tr>
            <tr>
              <td>500...124</td>
              <td>-$1,000</td>
              <td><span class="badge badge-success">Posted</span></td>
              <td>1 hour ago</td>
            </tr>
            <tr>
              <td>500...125</td>
              <td>+$2,500</td>
              <td><span class="badge badge-warning">Pending</span></td>
              <td>2 hours ago</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="expanded-actions">
        <button class="btn btn-secondary btn-sm">View Full Details</button>
        <button class="btn btn-secondary btn-sm">View All Transfers</button>
        <button class="btn btn-destructive btn-sm">Close Account</button>
      </div>
    </div>
  </td>
</tr>
```

### Styles

```css
.expand-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-1);
  color: var(--gray-600);
  transition: var(--transition-all);
}

.expand-button:hover {
  color: var(--primary-600);
}

.expand-button[aria-expanded="true"] svg {
  transform: rotate(90deg);
}

.table-row-expanded {
  background-color: var(--gray-50);
}

.table-cell-expanded {
  padding: var(--space-6);
}

.expanded-content {
  max-width: 800px;
}

.expanded-content h4 {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-4);
}

.expanded-section {
  margin-bottom: var(--space-4);
}

.expanded-section h5 {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  margin-bottom: var(--space-2);
}

.expanded-section ul {
  list-style: none;
  padding: 0;
}

.expanded-section ul li {
  padding: var(--space-1) 0;
  color: var(--gray-600);
}

.mini-table {
  width: 100%;
  font-size: var(--text-sm);
  margin-top: var(--space-2);
}

.mini-table th {
  text-align: left;
  padding: var(--space-2);
  background-color: var(--gray-100);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
}

.mini-table td {
  padding: var(--space-2);
  border-top: 1px solid var(--gray-200);
}

.expanded-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--gray-200);
}
```

### JavaScript

```javascript
// Toggle expand/collapse
function toggleRow(rowElement) {
  const button = rowElement.querySelector('.expand-button');
  const expandedRow = rowElement.nextElementSibling;
  const isExpanded = button.getAttribute('aria-expanded') === 'true';

  if (isExpanded) {
    button.setAttribute('aria-expanded', 'false');
    expandedRow.hidden = true;
  } else {
    button.setAttribute('aria-expanded', 'true');
    expandedRow.hidden = false;

    // Fetch recent transfers if not already loaded
    const accountId = rowElement.dataset.accountId;
    loadRecentTransfers(accountId);
  }
}

async function loadRecentTransfers(accountId) {
  const transfers = await GET(`/api/v1/accounts/${accountId}/transfers?limit=5`);
  // Render transfers in mini-table
  renderMiniTable(transfers.data);
}
```

---

## 7.7 Advanced Filter Builder

**Purpose:** Visual query builder with AND conditions

```html
<div class="filter-builder">
  <div class="filter-header">
    <h3>Filter Accounts</h3>
    <button class="btn btn-primary btn-sm">Apply</button>
  </div>

  <div class="filter-conditions">
    <div class="filter-label">WHERE</div>

    <!-- Condition 1 -->
    <div class="filter-condition">
      <select class="filter-field">
        <option value="ledger">Ledger</option>
        <option value="code">Code</option>
        <option value="credits_posted">Credits Posted</option>
        <option value="debits_posted">Debits Posted</option>
        <option value="flags">Flags</option>
      </select>

      <select class="filter-operator">
        <option value="equals">equals</option>
        <option value="gt">></option>
        <option value="lt"><</option>
        <option value="gte">>=</option>
        <option value="lte"><=</option>
        <option value="contains">contains</option>
      </select>

      <input type="text" class="filter-value" placeholder="Value..." />

      <button class="btn-icon btn-ghost" aria-label="Remove condition">
        <XIcon />
      </button>
    </div>

    <div class="filter-label">AND</div>

    <!-- Condition 2 -->
    <div class="filter-condition">
      <select class="filter-field">
        <option value="credits_posted" selected>Credits Posted</option>
      </select>

      <select class="filter-operator">
        <option value="gt" selected>></option>
      </select>

      <input type="text" class="filter-value" value="10000" />

      <button class="btn-icon btn-ghost" aria-label="Remove condition">
        <XIcon />
      </button>
    </div>

    <div class="filter-label">AND</div>

    <!-- Condition 3 -->
    <div class="filter-condition">
      <select class="filter-field">
        <option value="flags" selected>Flags</option>
      </select>

      <select class="filter-operator">
        <option value="contains" selected>contains</option>
      </select>

      <input type="text" class="filter-value" value="history" />

      <button class="btn-icon btn-ghost" aria-label="Remove condition">
        <XIcon />
      </button>
    </div>

    <button class="btn btn-secondary btn-sm">
      <PlusIcon />
      Add Condition
    </button>
  </div>

  <div class="filter-preview">
    <hr />
    <div class="filter-preview-text">
      Preview: <strong>234 accounts</strong> match
    </div>
  </div>

  <div class="filter-actions">
    <button class="btn btn-secondary">Save as View</button>
    <button class="btn btn-primary">Apply Filter</button>
    <button class="btn btn-ghost">Clear</button>
  </div>
</div>
```

### Styles

```css
.filter-builder {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
}

.filter-conditions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.filter-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.filter-condition {
  display: flex;
  gap: var(--space-2);
  align-items: center;
  padding: var(--space-3);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
}

.filter-field,
.filter-operator {
  min-width: 150px;
}

.filter-value {
  flex: 1;
}

.filter-preview {
  margin: var(--space-4) 0;
  padding: var(--space-3) 0;
}

.filter-preview-text {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.filter-preview-text strong {
  color: var(--primary-600);
  font-weight: var(--font-semibold);
}

.filter-actions {
  display: flex;
  gap: var(--space-2);
}
```

### Implementation

```javascript
// Build query from filter conditions
function buildQuery(conditions) {
  const params = new URLSearchParams();

  conditions.forEach(condition => {
    const { field, operator, value } = condition;

    // Map operators to API params
    if (operator === 'equals') {
      params.append(field, value);
    } else if (operator === 'gt') {
      params.append(`${field}_min`, value);
    } else if (operator === 'lt') {
      params.append(`${field}_max`, value);
    }
    // etc...
  });

  return params.toString();
}

// Preview results
async function previewFilter(conditions) {
  const query = buildQuery(conditions);
  const result = await GET(`/api/v1/accounts?${query}&limit=1`);

  // Show count from meta
  return result.meta.total;
}
```

---

## 7.8 Batch Upload Interface

**Purpose:** CSV/JSON upload with validation and atomic operations

```html
<div class="batch-upload">
  <div class="batch-header">
    <h2>Batch Create Accounts</h2>
  </div>

  <!-- Upload Method Selection -->
  <div class="batch-method">
    <div class="batch-method-label">Upload Method:</div>
    <div class="batch-method-options">
      <label class="radio-label">
        <input type="radio" name="method" value="manual" />
        Manual Entry
      </label>
      <label class="radio-label">
        <input type="radio" name="method" value="csv" checked />
        CSV Upload
      </label>
      <label class="radio-label">
        <input type="radio" name="method" value="json" />
        JSON Upload
      </label>
    </div>
  </div>

  <!-- File Upload -->
  <div class="batch-upload-area">
    <input type="file" id="batch-file" accept=".csv,.json" hidden />
    <label for="batch-file" class="batch-upload-label">
      <div class="batch-upload-icon">📁</div>
      <div class="batch-upload-text">
        <div class="batch-upload-title">Choose File</div>
        <div class="batch-upload-hint">accounts.csv</div>
      </div>
    </label>
  </div>

  <!-- Preview Table -->
  <div class="batch-preview">
    <div class="batch-preview-header">
      <h3>Preview (first 5 rows):</h3>
    </div>
    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Ledger</th>
          <th>Code</th>
          <th>Flags</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1000...001</td>
          <td>1</td>
          <td>100</td>
          <td>history</td>
        </tr>
        <tr>
          <td>1000...002</td>
          <td>1</td>
          <td>200</td>
          <td></td>
        </tr>
        <tr>
          <td>1000...003</td>
          <td>2</td>
          <td>100</td>
          <td>debits_must_not_exceed</td>
        </tr>
        <tr>
          <td colspan="4" class="table-cell-muted">...</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Batch Info -->
  <div class="batch-info">
    <div class="batch-info-row">
      <span>Total:</span>
      <strong>950 accounts</strong>
    </div>
    <div class="batch-info-row batch-info-success">
      <span>Max allowed:</span>
      <strong>1,000 per batch ✓</strong>
    </div>
  </div>

  <!-- Warnings -->
  <div class="alert alert-warning">
    <AlertTriangleIcon class="alert-icon" />
    <div class="alert-content">
      <strong>⚠️ Important: This is an atomic operation</strong>
      <div>
        All 950 accounts will be created together, or none will.
        If any account fails validation, the entire batch rolls back.
      </div>
    </div>
  </div>

  <div class="alert alert-info">
    <InfoIcon class="alert-icon" />
    <div class="alert-content">
      <strong>ℹ️ Note: For >1,000 items, split into multiple batches</strong>
      <div>
        (each batch is atomic, but batches are independent)
      </div>
    </div>
  </div>

  <!-- Validation Results -->
  <div class="batch-validation">
    <h4>Validation Results:</h4>
    <ul class="validation-list">
      <li class="validation-success">✓ All IDs unique</li>
      <li class="validation-success">✓ All ledgers valid</li>
      <li class="validation-success">✓ All codes valid</li>
      <li class="validation-success">✓ No duplicate IDs with existing accounts</li>
    </ul>
  </div>

  <!-- Actions -->
  <div class="batch-actions">
    <button class="btn btn-secondary">Cancel</button>
    <button class="btn btn-primary btn-lg">
      <PlayIcon />
      Create 950 Accounts
    </button>
  </div>
</div>
```

### Styles

```css
.batch-upload {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  max-width: 800px;
  margin: 0 auto;
}

.batch-header h2 {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-4);
}

.batch-method {
  margin-bottom: var(--space-4);
}

.batch-method-label {
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  margin-bottom: var(--space-2);
}

.batch-method-options {
  display: flex;
  gap: var(--space-4);
}

.batch-upload-area {
  margin: var(--space-6) 0;
}

.batch-upload-label {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 2px dashed var(--gray-300);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: var(--transition-all);
}

.batch-upload-label:hover {
  border-color: var(--primary-500);
  background-color: var(--primary-50);
}

.batch-upload-icon {
  font-size: var(--text-4xl);
}

.batch-upload-title {
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.batch-upload-hint {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.batch-info {
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin: var(--space-4) 0;
}

.batch-info-row {
  display: flex;
  justify-content: space-between;
  padding: var(--space-2) 0;
}

.batch-info-success strong {
  color: var(--success-600);
}

.validation-list {
  list-style: none;
  padding: 0;
}

.validation-list li {
  padding: var(--space-2) 0;
}

.validation-success {
  color: var(--success-600);
}

.batch-actions {
  display: flex;
  gap: var(--space-2);
  justify-content: flex-end;
  margin-top: var(--space-6);
}
```

### APIs Used

```javascript
// Parse CSV file
function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => resolve(results.data),
      error: (error) => reject(error)
    });
  });
}

// Validate and create batch
async function createBatch(accounts) {
  // Validate locally first
  const validation = validateAccounts(accounts);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  // Split into batches of 1000
  const batches = [];
  for (let i = 0; i < accounts.length; i += 1000) {
    batches.push(accounts.slice(i, i + 1000));
  }

  // Create each batch (atomic per batch)
  const results = [];
  for (const batch of batches) {
    const result = await POST('/api/v1/accounts', batch);
    results.push(result);
  }

  return results;
}
```

---

## 7.9 Mobile Swipe Actions

**Purpose:** Touch-optimized swipe gestures for quick actions on mobile

```html
<!-- Mobile Table Row (Normal State) -->
<div class="mobile-row">
  <div class="mobile-row-content">
    <div class="mobile-row-title">Transfer #500...123</div>
    <div class="mobile-row-subtitle">$5,000</div>
    <div class="mobile-row-meta">Status: Pending</div>
  </div>
</div>

<!-- Mobile Row (Swiped Left - Actions Revealed) -->
<div class="mobile-row mobile-row-swiped">
  <div class="mobile-row-content">
    <div class="mobile-row-title">Transfer #500...</div>
    <div class="mobile-row-subtitle">$5,000</div>
    <div class="mobile-row-meta">Status: Pend</div>
  </div>

  <div class="mobile-row-actions">
    <button class="mobile-action mobile-action-success">
      <CheckIcon />
      Complete
    </button>
    <button class="mobile-action mobile-action-destructive">
      <XIcon />
      Void
    </button>
  </div>
</div>
```

### Styles

```css
.mobile-row {
  position: relative;
  background-color: white;
  border-bottom: 1px solid var(--gray-200);
  overflow: hidden;
  touch-action: pan-y; /* Allow vertical scroll, block horizontal */
}

.mobile-row-content {
  padding: var(--space-4);
  transition: transform 0.2s ease;
}

.mobile-row-swiped .mobile-row-content {
  transform: translateX(-140px); /* Reveal actions */
}

.mobile-row-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.mobile-row-subtitle {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.mobile-row-meta {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.mobile-row-actions {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  display: flex;
  width: 140px;
}

.mobile-action {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  border: none;
  color: white;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  cursor: pointer;
  min-height: 44px; /* Touch target */
}

.mobile-action svg {
  width: var(--space-5);
  height: var(--space-5);
}

.mobile-action-success {
  background-color: var(--success-600);
}

.mobile-action-success:active {
  background-color: var(--success-700);
}

.mobile-action-destructive {
  background-color: var(--error-600);
}

.mobile-action-destructive:active {
  background-color: var(--error-700);
}
```

### JavaScript

```javascript
// Touch event handling
let touchStartX = 0;
let touchCurrentX = 0;
let isSwiping = false;

function handleTouchStart(e) {
  touchStartX = e.touches[0].clientX;
  isSwiping = true;
}

function handleTouchMove(e) {
  if (!isSwiping) return;

  touchCurrentX = e.touches[0].clientX;
  const deltaX = touchStartX - touchCurrentX;

  // Only allow left swipe (positive delta)
  if (deltaX > 0) {
    const row = e.currentTarget;
    const content = row.querySelector('.mobile-row-content');
    const maxSwipe = 140; // Width of actions
    const swipeDistance = Math.min(deltaX, maxSwipe);

    content.style.transform = `translateX(-${swipeDistance}px)`;
  }
}

function handleTouchEnd(e) {
  if (!isSwiping) return;

  const deltaX = touchStartX - touchCurrentX;
  const row = e.currentTarget;

  // Threshold: if swiped more than 70px, snap to open
  if (deltaX > 70) {
    row.classList.add('mobile-row-swiped');

    // Haptic feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  } else {
    row.classList.remove('mobile-row-swiped');
  }

  isSwiping = false;
}

// Attach to mobile rows
document.querySelectorAll('.mobile-row').forEach(row => {
  row.addEventListener('touchstart', handleTouchStart);
  row.addEventListener('touchmove', handleTouchMove);
  row.addEventListener('touchend', handleTouchEnd);
});
```

---

## Summary

Part 3 is now **COMPLETE** with all sections finished:

✅ **Section 1:** Create Transfer (Multi-Step Modal) ⚠️ **DEPRECATED**
✅ **Section 2:** Multi-Transfer Forms (Multi-Debit, Multi-Credit, Multi-Debit-Credit)
✅ **Section 3:** Utility Pages (ID Generator, Export Data, System Health)
✅ **Section 4:** All Confirmation Dialogs
✅ **Section 5:** Toast Notifications
✅ **Section 6:** Loading & Empty States
✅ **Section 7:** Advanced Features (9 new components added)

**Total Components in Part 3:** 26 components (including 9 advanced features)
---

> **Navigation**: [← Previous](08-UTILITY-PAGES.md) | [Index](00-DESIGN-INDEX.md) | [Next →](10-TRANSFER-DETAIL.md)
