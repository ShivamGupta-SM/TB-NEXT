# Pages: Account Details & Forms

> **Navigation**: [← Previous](04-PAGES-DASHBOARD-ACCOUNTS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](06-PAGES-TRANSFERS.md)

---

## Contents

- Account Detail Panel
- Create Account Modal

---

# TigerBeetle Dashboard - Ultimate UI Specification (Part 2)
## Remaining Pages, Modals, Dialogs & States

> **Continuation of:** DASHBOARD_DESIGN_ULTIMATE.md
>
> **This file covers:** Pages 3-13, All Modals/Dialogs, States, API Mapping

---

## Table of Contents

1. [Remaining Pages (3-13)](#1-remaining-pages)
2. [All Modals & Dialogs](#2-all-modals--dialogs)
3. [States & Interactions](#3-states--interactions)
4. [Complete API Mapping](#4-complete-api-mapping)
5. [Responsive Design](#5-responsive-design)
6. [Accessibility Guidelines](#6-accessibility-guidelines)

---

# 1. Remaining Pages

## 4.3 Account Detail Panel (Slide-out)

### Purpose
Quick view of account details without leaving the accounts list page.

### Trigger
Click any account row in the table.

### Layout
```html
<!-- Panel Backdrop -->
<div class="panel-backdrop" onclick="closePanel()"></div>

<!-- Slide-out Panel -->
<div class="panel panel-right">
  <!-- Panel Header -->
  <div class="panel-header">
    <div>
      <h2 class="panel-title">Account Details</h2>
      <p class="panel-subtitle">#1000000000000001</p>
    </div>
    <button class="btn-icon btn-ghost" onclick="closePanel()">
      <XIcon />
    </button>
  </div>

  <!-- Panel Content -->
  <div class="panel-content">

    <!-- Basic Info Section -->
    <div class="panel-section">
      <h3 class="panel-section-title">Basic Information</h3>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Ledger</span>
          <span class="info-value">
            <span class="badge badge-outline">1</span>
            USD
          </span>
        </div>
        <div class="info-item">
          <span class="info-label">Code</span>
          <span class="info-value">
            <span class="badge badge-outline">100</span>
            Asset
          </span>
        </div>
        <div class="info-item">
          <span class="info-label">Created</span>
          <span class="info-value">Jan 15, 2024 14:30</span>
        </div>
        <div class="info-item">
          <span class="info-label">Status</span>
          <span class="info-value">
            <span class="badge badge-success">Active</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Balances Section -->
    <div class="panel-section">
      <h3 class="panel-section-title">Balances</h3>

      <!-- Net Balance Card -->
      <div class="balance-card balance-card-positive">
        <div class="balance-card-label">Net Balance</div>
        <div class="balance-card-value">$48,000</div>
      </div>

      <!-- Balance Breakdown -->
      <div class="balance-breakdown">
        <div class="balance-row">
          <div class="balance-row-label">
            <span class="balance-icon balance-icon-credit">+</span>
            Credits Posted
          </div>
          <div class="balance-row-value">$125,000</div>
        </div>
        <div class="balance-row">
          <div class="balance-row-label">
            <span class="balance-icon balance-icon-credit-pending">~</span>
            Credits Pending
          </div>
          <div class="balance-row-value text-warning">$5,000</div>
        </div>
        <div class="balance-row">
          <div class="balance-row-label">
            <span class="balance-icon balance-icon-debit">−</span>
            Debits Posted
          </div>
          <div class="balance-row-value">$75,000</div>
        </div>
        <div class="balance-row">
          <div class="balance-row-label">
            <span class="balance-icon balance-icon-debit-pending">~</span>
            Debits Pending
          </div>
          <div class="balance-row-value text-warning">$2,000</div>
        </div>
      </div>

      <!-- Balance Visualization -->
      <div class="balance-chart">
        <div class="balance-chart-bar">
          <div class="balance-chart-segment balance-chart-credit"
               style="width: 62.5%;"
               title="Credits: $125,000">
          </div>
          <div class="balance-chart-segment balance-chart-debit"
               style="width: 37.5%;"
               title="Debits: $75,000">
          </div>
        </div>
        <div class="balance-chart-legend">
          <div class="balance-chart-legend-item">
            <span class="balance-chart-legend-color balance-chart-legend-credit"></span>
            Credits: $125K
          </div>
          <div class="balance-chart-legend-item">
            <span class="balance-chart-legend-color balance-chart-legend-debit"></span>
            Debits: $75K
          </div>
        </div>
      </div>
    </div>

    <!-- Flags Section -->
    <div class="panel-section">
      <h3 class="panel-section-title">Flags</h3>
      <div class="flags-list">
        <div class="flag-item">
          <span class="flag-icon">📊</span>
          <div class="flag-content">
            <div class="flag-name">history</div>
            <div class="flag-description">Balance snapshots enabled</div>
          </div>
        </div>
        <div class="flag-item">
          <span class="flag-icon">🔒</span>
          <div class="flag-content">
            <div class="flag-name">debits_must_not_exceed_credits</div>
            <div class="flag-description">Overdraft protection enabled</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Transfers Section -->
    <div class="panel-section">
      <div class="panel-section-header">
        <h3 class="panel-section-title">Recent Transfers</h3>
        <button class="btn btn-ghost btn-sm">
          View All →
        </button>
      </div>

      <div class="transfer-list">
        <div class="transfer-item">
          <div class="transfer-item-icon transfer-item-icon-out">
            <ArrowUpRightIcon />
          </div>
          <div class="transfer-item-content">
            <div class="transfer-item-title">
              To #200...002
            </div>
            <div class="transfer-item-meta">
              2 hours ago • Posted
            </div>
          </div>
          <div class="transfer-item-amount transfer-item-amount-debit">
            −$5,000
          </div>
        </div>

        <div class="transfer-item">
          <div class="transfer-item-icon transfer-item-icon-in">
            <ArrowDownLeftIcon />
          </div>
          <div class="transfer-item-content">
            <div class="transfer-item-title">
              From #100...001
            </div>
            <div class="transfer-item-meta">
              5 hours ago • Posted
            </div>
          </div>
          <div class="transfer-item-amount transfer-item-amount-credit">
            +$10,000
          </div>
        </div>

        <!-- More transfer items -->
      </div>
    </div>

    <!-- User Data Section (if exists) -->
    <div class="panel-section">
      <h3 class="panel-section-title">User Data</h3>
      <div class="user-data-list">
        <div class="user-data-item">
          <span class="user-data-label">user_data_128</span>
          <code class="user-data-value">0x1234567890abcdef...</code>
          <button class="btn-icon btn-ghost btn-xs" title="Copy">
            <CopyIcon />
          </button>
        </div>
        <div class="user-data-item">
          <span class="user-data-label">user_data_64</span>
          <code class="user-data-value">0xabcdef1234567890</code>
          <button class="btn-icon btn-ghost btn-xs" title="Copy">
            <CopyIcon />
          </button>
        </div>
        <div class="user-data-item">
          <span class="user-data-label">user_data_32</span>
          <code class="user-data-value">0x98765432</code>
          <button class="btn-icon btn-ghost btn-xs" title="Copy">
            <CopyIcon />
          </button>
        </div>
      </div>
    </div>

    <!-- Raw JSON Section -->
    <div class="panel-section">
      <div class="panel-section-header">
        <h3 class="panel-section-title">Raw JSON</h3>
        <button class="btn btn-ghost btn-sm" onclick="copyJSON()">
          <CopyIcon />
          Copy
        </button>
      </div>
      <pre class="code-block"><code class="language-json">{
  "id": "1000000000000001",
  "ledger": 1,
  "code": 100,
  "flags": ["history", "debits_must_not_exceed_credits"],
  "debits_pending": "200000000",
  "debits_posted": "7500000000",
  "credits_pending": "500000000",
  "credits_posted": "12500000000",
  "timestamp": "1705329000000000000"
}</code></pre>
    </div>

  </div>

  <!-- Panel Footer Actions -->
  <div class="panel-footer">
    <button class="btn btn-secondary btn-sm">
      <DownloadIcon />
      Export
    </button>
    <button class="btn btn-secondary btn-sm">
      <HistoryIcon />
      View Balances
    </button>
    <button class="btn btn-destructive btn-sm">
      <XCircleIcon />
      Close Account
    </button>
  </div>
</div>
```

### Styles
```css
.panel-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.3);
  z-index: var(--z-overlay);
  animation: fadeIn var(--duration-base) var(--ease-out);
}

.panel {
  position: fixed;
  top: 0;
  bottom: 0;
  width: 480px;
  max-width: 90vw;
  background-color: white;
  box-shadow: var(--shadow-2xl);
  z-index: var(--z-modal);
  display: flex;
  flex-direction: column;
}

.panel-right {
  right: 0;
  animation: slideInRight var(--duration-medium) var(--ease-spring);
}

.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: var(--space-6);
  border-bottom: 1px solid var(--gray-200);
  background-color: white;
  position: sticky;
  top: 0;
  z-index: 1;
}

.panel-title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.panel-subtitle {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-6);
}

.panel-section {
  margin-bottom: var(--space-8);
}

.panel-section:last-child {
  margin-bottom: 0;
}

.panel-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.panel-section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-4);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.info-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.info-value {
  font-size: var(--text-sm);
  color: var(--gray-900);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.balance-card {
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-4);
  text-align: center;
}

.balance-card-positive {
  background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
  border: 1px solid var(--success-200);
}

.balance-card-negative {
  background: linear-gradient(135deg, var(--error-50) 0%, var(--error-100) 100%);
  border: 1px solid var(--error-200);
}

.balance-card-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  margin-bottom: var(--space-2);
}

.balance-card-value {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  font-family: var(--font-mono);
  color: var(--gray-900);
}

.balance-breakdown {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.balance-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3);
  background-color: var(--gray-50);
  border-radius: var(--radius-md);
}

.balance-row-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--gray-700);
}

.balance-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-6);
  height: var(--space-6);
  border-radius: var(--radius-full);
  font-weight: var(--font-bold);
  font-size: var(--text-sm);
}

.balance-icon-credit {
  background-color: var(--success-100);
  color: var(--success-700);
}

.balance-icon-credit-pending {
  background-color: var(--warning-100);
  color: var(--warning-700);
}

.balance-icon-debit {
  background-color: var(--error-100);
  color: var(--error-700);
}

.balance-icon-debit-pending {
  background-color: var(--warning-100);
  color: var(--warning-700);
}

.balance-row-value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.balance-chart {
  margin-top: var(--space-4);
}

.balance-chart-bar {
  display: flex;
  height: 40px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-3);
  box-shadow: var(--shadow-sm);
}

.balance-chart-segment {
  transition: width var(--duration-medium) var(--ease-out);
  cursor: help;
}

.balance-chart-credit {
  background: linear-gradient(90deg, var(--success-400) 0%, var(--success-500) 100%);
}

.balance-chart-debit {
  background: linear-gradient(90deg, var(--error-400) 0%, var(--error-500) 100%);
}

.balance-chart-legend {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
}

.balance-chart-legend-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.balance-chart-legend-color {
  width: var(--space-3);
  height: var(--space-3);
  border-radius: var(--radius-sm);
}

.balance-chart-legend-credit {
  background-color: var(--success-500);
}

.balance-chart-legend-debit {
  background-color: var(--error-500);
}

.flags-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.flag-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: var(--gray-50);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
}

.flag-icon {
  font-size: var(--text-2xl);
  line-height: 1;
}

.flag-content {
  flex: 1;
}

.flag-name {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.flag-description {
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.transfer-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.transfer-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-all);
}

.transfer-item:hover {
  background-color: var(--gray-50);
  border-color: var(--gray-300);
  box-shadow: var(--shadow-sm);
}

.transfer-item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-10);
  height: var(--space-10);
  border-radius: var(--radius-full);
}

.transfer-item-icon-out {
  background-color: var(--error-100);
  color: var(--error-600);
}

.transfer-item-icon-in {
  background-color: var(--success-100);
  color: var(--success-600);
}

.transfer-item-icon svg {
  width: var(--space-5);
  height: var(--space-5);
}

.transfer-item-content {
  flex: 1;
}

.transfer-item-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.transfer-item-meta {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

.transfer-item-amount {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
}

.transfer-item-amount-debit {
  color: var(--error-600);
}

.transfer-item-amount-credit {
  color: var(--success-600);
}

.user-data-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.user-data-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  background-color: var(--gray-50);
  border-radius: var(--radius-md);
}

.user-data-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  min-width: 120px;
}

.user-data-value {
  flex: 1;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--gray-900);
  background-color: var(--gray-100);
  padding: var(--space-2);
  border-radius: var(--radius-sm);
  overflow-x: auto;
}

.code-block {
  background-color: var(--gray-900);
  color: var(--gray-100);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: var(--leading-relaxed);
}

.panel-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}
```

### APIs Used
```javascript
// Get account details
GET /accounts/:id

// Get recent transfers (limit 10)
GET /accounts/:id/transfers?limit=10&sort=-timestamp

// Get balance history (if history flag enabled)
GET /accounts/:id/balances
```

---

## 4.4 Create Account Modal

### Purpose
Create a new account with validation and preview.

### Trigger
- Click "Create Account" button
- Press ⌘⇧A (keyboard shortcut)
- From command palette

### Layout
```html
<!-- Modal Backdrop -->
<div class="modal-backdrop"></div>

<!-- Modal -->
<div class="modal" role="dialog" aria-labelledby="modal-title">
  <div class="modal-content" style="max-width: 600px;">

    <!-- Header -->
    <div class="modal-header">
      <h2 id="modal-title" class="modal-title">Create Account</h2>
      <button class="btn-icon btn-ghost" aria-label="Close">
        <XIcon />
      </button>
    </div>

    <!-- Body with Form -->
    <form class="modal-body" onsubmit="handleSubmit(event)">

      <!-- Account ID (Optional) -->
      <div class="input-group">
        <label for="account-id" class="input-label">
          Account ID
          <span class="input-hint-inline">(optional)</span>
        </label>
        <div class="input-wrapper">
          <input
            id="account-id"
            type="text"
            class="input"
            placeholder="Leave empty to auto-generate"
            pattern="[0-9]{1,19}"
            maxlength="19"
          />
          <button
            type="button"
            class="input-addon-right-btn"
            onclick="generateID()"
            title="Generate ID">
            <RefreshIcon />
          </button>
        </div>
        <span class="input-hint">
          19-digit unique identifier. Leave empty for auto-generation.
        </span>
      </div>

      <!-- Ledger (Required) -->
      <div class="input-group">
        <label for="ledger" class="input-label">
          Ledger
          <span class="input-required">*</span>
        </label>
        <select id="ledger" class="select" required>
          <option value="">Select ledger...</option>
          <option value="1">Ledger 1 (USD)</option>
          <option value="2">Ledger 2 (EUR)</option>
          <option value="3">Ledger 3 (GBP)</option>
        </select>
        <span class="input-hint">
          Cannot be zero. Ledger groups related accounts.
---

> **Navigation**: [← Previous](04-PAGES-DASHBOARD-ACCOUNTS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](06-PAGES-TRANSFERS.md)
