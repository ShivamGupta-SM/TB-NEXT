# Transfer Detail Panel

> **Navigation**: [← Previous](09-ADVANCED-FEATURES.md) | [Index](00-DESIGN-INDEX.md) | [Next →](11-API-MAPPING.md)

---

## Contents

- Transfer Detail
- Transfer Actions

---

# TigerBeetle Dashboard - Ultimate UI Specification (Part 4)
## Final Pages, API Mapping, Responsive Design & Accessibility

> **Continuation of:** DASHBOARD_DESIGN_ULTIMATE_PART3.md
>
> **This file covers:** Transfer Detail Panel, Complete API Mapping, Responsive Design, Accessibility, Implementation Guide

---

## Table of Contents

1. [Transfer Detail Panel](#1-transfer-detail-panel)
2. [Complete API Mapping](#2-complete-api-mapping)
3. [Responsive Design](#3-responsive-design)
4. [Accessibility Guidelines](#4-accessibility-guidelines)
5. [Implementation Guide](#5-implementation-guide)

---

# 1. Transfer Detail Panel

## 4.11 Transfer Detail Panel (Slide-out)

### Purpose
Quick view of transfer details including status, accounts, flags, and history without leaving the transfers list page.

### Trigger
Click any transfer row in the table.

### Layout

```html
<!-- Panel Backdrop -->
<div class="panel-backdrop" onclick="closePanel()"></div>

<!-- Slide-out Panel -->
<div class="panel panel-right">
  <!-- Panel Header -->
  <div class="panel-header">
    <div>
      <h2 class="panel-title">Transfer Details</h2>
      <p class="panel-subtitle">#5000000000000123</p>
    </div>
    <button class="btn-icon btn-ghost" onclick="closePanel()">
      <XIcon />
    </button>
  </div>

  <!-- Panel Content -->
  <div class="panel-content">

    <!-- Status Badge -->
    <div class="panel-section">
      <div class="transfer-status-card transfer-status-card-posted">
        <div class="transfer-status-icon">
          <CheckCircleIcon />
        </div>
        <div class="transfer-status-content">
          <div class="transfer-status-label">Status</div>
          <div class="transfer-status-value">Posted</div>
          <div class="transfer-status-time">Completed 2 hours ago</div>
        </div>
      </div>
    </div>

    <!-- Transfer Flow -->
    <div class="panel-section">
      <h3 class="panel-section-title">Transfer Flow</h3>

      <div class="transfer-flow-diagram">
        <!-- From Account -->
        <div class="flow-account">
          <div class="flow-account-label">From (Debit)</div>
          <button class="flow-account-card" onclick="openAccount('100...001')">
            <div class="flow-account-id">#100...001</div>
            <div class="flow-account-meta">
              <span class="badge badge-outline">Ledger 1</span>
              <span class="badge badge-outline">Code 100</span>
            </div>
            <div class="flow-account-balance">
              Balance after: $45,000
            </div>
          </button>
        </div>

        <!-- Arrow -->
        <div class="flow-arrow">
          <ArrowRightIcon />
        </div>

        <!-- To Account -->
        <div class="flow-account">
          <div class="flow-account-label">To (Credit)</div>
          <button class="flow-account-card" onclick="openAccount('200...002')">
            <div class="flow-account-id">#200...002</div>
            <div class="flow-account-meta">
              <span class="badge badge-outline">Ledger 1</span>
              <span class="badge badge-outline">Code 200</span>
            </div>
            <div class="flow-account-balance">
              Balance after: $55,000
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Amount -->
    <div class="panel-section">
      <h3 class="panel-section-title">Amount</h3>
      <div class="amount-display">
        <div class="amount-value">$5,000.00</div>
        <div class="amount-breakdown">
          <div class="amount-breakdown-row">
            <span class="amount-breakdown-label">Debit</span>
            <span class="amount-breakdown-value amount-debit">-$5,000.00</span>
          </div>
          <div class="amount-breakdown-row">
            <span class="amount-breakdown-label">Credit</span>
            <span class="amount-breakdown-value amount-credit">+$5,000.00</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Transfer Details -->
    <div class="panel-section">
      <h3 class="panel-section-title">Details</h3>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Transfer ID</span>
          <span class="info-value">
            <code class="code-inline">#5000000000000123</code>
            <button class="btn-icon btn-ghost btn-xs" onclick="copyID()">
              <CopyIcon />
            </button>
          </span>
        </div>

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
            <span class="badge badge-outline">1</span>
            Transfer
          </span>
        </div>

        <div class="info-item">
          <span class="info-label">Created</span>
          <span class="info-value">Jan 15, 2024 14:30:00</span>
        </div>

        <div class="info-item">
          <span class="info-label">Timestamp</span>
          <span class="info-value">
            <code class="code-inline">1705329000000000000</code>
          </span>
        </div>
      </div>
    </div>

    <!-- Flags (if any) -->
    <div class="panel-section">
      <h3 class="panel-section-title">Flags</h3>
      <div class="flags-list">
        <div class="flag-item">
          <span class="flag-icon">⏱️</span>
          <div class="flag-content">
            <div class="flag-name">pending</div>
            <div class="flag-description">Two-phase commit transfer (now posted)</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pending Transfer Actions (if pending) -->
    <div class="panel-section panel-section-highlight" style="display: none;" id="pending-actions">
      <h3 class="panel-section-title">Pending Transfer Actions</h3>

      <div class="timeout-warning">
        <ClockIcon />
        <div>
          <strong>Timeout in 45 minutes</strong>
          <p class="text-xs text-gray-600">This transfer will automatically void if not completed before timeout</p>
        </div>
      </div>

      <div class="pending-actions-buttons">
        <button class="btn btn-success btn-block">
          <CheckIcon />
          Complete Transfer
        </button>
        <button class="btn btn-destructive btn-block">
          <XIcon />
          Void Transfer
        </button>
      </div>
    </div>

    <!-- Linked Transfers (if linked flag) -->
    <div class="panel-section" style="display: none;" id="linked-transfers">
      <h3 class="panel-section-title">Linked Transfers</h3>
      <div class="linked-transfers-list">
        <div class="linked-transfer-item">
          <div class="linked-transfer-icon">
            <LinkIcon />
          </div>
          <div class="linked-transfer-content">
            <div class="linked-transfer-id">#5000000000000124</div>
            <div class="linked-transfer-description">$3,000 from #100...003 → #200...004</div>
          </div>
          <button class="btn btn-ghost btn-sm">
            View
          </button>
        </div>
      </div>
    </div>

    <!-- User Data (if exists) -->
    <div class="panel-section">
      <h3 class="panel-section-title">User Data</h3>
      <div class="user-data-list">
        <div class="user-data-item">
          <span class="user-data-label">user_data_128</span>
          <code class="user-data-value">0x0000000000000000</code>
          <button class="btn-icon btn-ghost btn-xs">
            <CopyIcon />
          </button>
        </div>
        <div class="user-data-item">
          <span class="user-data-label">user_data_64</span>
          <code class="user-data-value">0x0000000000000000</code>
          <button class="btn-icon btn-ghost btn-xs">
            <CopyIcon />
          </button>
        </div>
        <div class="user-data-item">
          <span class="user-data-label">user_data_32</span>
          <code class="user-data-value">0x00000000</code>
          <button class="btn-icon btn-ghost btn-xs">
            <CopyIcon />
          </button>
        </div>
      </div>
    </div>

    <!-- Raw JSON -->
    <div class="panel-section">
      <div class="panel-section-header">
        <h3 class="panel-section-title">Raw JSON</h3>
        <button class="btn btn-ghost btn-sm" onclick="copyJSON()">
          <CopyIcon />
          Copy
        </button>
      </div>
      <pre class="code-block"><code class="language-json">{
  "id": "5000000000000123",
  "debit_account_id": "1000000000000001",
  "credit_account_id": "2000000000000002",
  "amount": "500000000",
  "ledger": 1,
  "code": 1,
  "flags": [],
  "timestamp": "1705329000000000000"
}</code></pre>
    </div>

  </div>

  <!-- Panel Footer -->
  <div class="panel-footer">
    <button class="btn btn-secondary btn-sm">
      <DownloadIcon />
      Export
    </button>
    <button class="btn btn-secondary btn-sm">
      <ExternalLinkIcon />
      View in New Tab
    </button>
  </div>
</div>
```

### Styles

```css
.transfer-status-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  border: 1px solid;
}

.transfer-status-card-posted {
  background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
  border-color: var(--success-200);
}

.transfer-status-card-pending {
  background: linear-gradient(135deg, var(--warning-50) 0%, var(--warning-100) 100%);
  border-color: var(--warning-200);
}

.transfer-status-card-voided {
  background: linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%);
  border-color: var(--gray-200);
}

.transfer-status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-12);
  height: var(--space-12);
  background-color: white;
  border-radius: var(--radius-full);
}

.transfer-status-card-posted .transfer-status-icon {
  color: var(--success-600);
}

.transfer-status-card-pending .transfer-status-icon {
  color: var(--warning-600);
}

.transfer-status-card-voided .transfer-status-icon {
  color: var(--gray-500);
}

.transfer-status-icon svg {
  width: var(--space-6);
  height: var(--space-6);
}

.transfer-status-content {
  flex: 1;
}

.transfer-status-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.transfer-status-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-top: var(--space-1);
}

.transfer-status-time {
  font-size: var(--text-sm);
  color: var(--gray-600);
  margin-top: var(--space-1);
}

.transfer-flow-diagram {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.flow-account {
  flex: 1;
}

.flow-account-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  margin-bottom: var(--space-2);
}

.flow-account-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: var(--transition-all);
  width: 100%;
  text-align: left;
}

.flow-account-card:hover {
  background-color: var(--gray-100);
  border-color: var(--primary-300);
  box-shadow: var(--shadow-sm);
}

.flow-account-id {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.flow-account-meta {
  display: flex;
  gap: var(--space-2);
}

.flow-account-balance {
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.flow-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray-400);
  flex-shrink: 0;
}

.flow-arrow svg {
  width: var(--space-6);
  height: var(--space-6);
}

.amount-display {
  text-align: center;
  padding: var(--space-6);
  background: linear-gradient(135deg, var(--primary-50) 0%, var(--primary-100) 100%);
  border: 1px solid var(--primary-200);
  border-radius: var(--radius-xl);
}

.amount-value {
  font-family: var(--font-mono);
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-4);
}

.amount-breakdown {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
}

.amount-breakdown-row {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.amount-breakdown-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  text-transform: uppercase;
}

.amount-breakdown-value {
  font-family: var(--font-mono);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
}

.amount-debit {
  color: var(--error-600);
}

.amount-credit {
  color: var(--success-600);
}

.code-inline {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  background-color: var(--gray-100);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--gray-900);
}

.panel-section-highlight {
  background-color: var(--warning-50);
  border: 1px solid var(--warning-200);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
}

.timeout-warning {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: white;
  border-radius: var(--radius-md);
  margin-bottom: var(--space-4);
}

.timeout-warning svg {
  width: var(--space-5);
  height: var(--space-5);
  color: var(--warning-600);
  flex-shrink: 0;
  margin-top: 2px;
}

.pending-actions-buttons {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.btn-block {
  width: 100%;
}

.linked-transfers-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.linked-transfer-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
}

.linked-transfer-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-8);
  height: var(--space-8);
  background-color: var(--primary-100);
  border-radius: var(--radius-md);
  color: var(--primary-600);
}

.linked-transfer-icon svg {
  width: var(--space-4);
  height: var(--space-4);
}

.linked-transfer-content {
  flex: 1;
}

.linked-transfer-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.linked-transfer-description {
  font-size: var(--text-xs);
  color: var(--gray-600);
}
```

### APIs Used

```javascript
// Get transfer details
GET /transfers/:id

// Response:
{
  "success": true,
  "data": {
    "id": "5000000000000123",
    "debit_account_id": "1000000000000001",
    "credit_account_id": "2000000000000002",
    "amount": "500000000",
    "ledger": 1,
    "code": 1,
    "flags": [],
    "timestamp": "1705329000000000000"
---

> **Navigation**: [← Previous](09-ADVANCED-FEATURES.md) | [Index](00-DESIGN-INDEX.md) | [Next →](11-API-MAPPING.md)
