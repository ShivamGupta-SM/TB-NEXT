# Pages: Transfers & Pending

> **Navigation**: [← Previous](05-PAGES-ACCOUNT-DETAILS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](07-MULTI-TRANSFER-FORMS.md)

---

## Contents

- All Transfers
- Pending Transfers

---

        </span>
      </div>

      <!-- Code (Required) -->
      <div class="input-group">
        <label for="code" class="input-label">
          Code
          <span class="input-required">*</span>
        </label>
        <select id="code" class="select" required>
          <option value="">Select code...</option>
          <option value="100">100 - Asset</option>
          <option value="200">200 - Liability</option>
          <option value="300">300 - Equity</option>
          <option value="400">400 - Revenue</option>
          <option value="500">500 - Expense</option>
        </select>
        <span class="input-hint">
          Cannot be zero. Code categorizes the account type.
        </span>
      </div>

      <!-- Flags (Optional) -->
      <div class="input-group">
        <label class="input-label">Flags (optional)</label>
        <div class="checkbox-group">
          <label class="checkbox-label">
            <input type="checkbox" class="checkbox" name="flags" value="linked" />
            <span class="checkbox-text">
              <strong>linked</strong>
              <span class="text-xs text-gray-500 block">
                Allow atomic transfers with other accounts
              </span>
            </span>
          </label>

          <label class="checkbox-label">
            <input type="checkbox" class="checkbox" name="flags" value="history" />
            <span class="checkbox-text">
              <strong>history</strong>
              <span class="text-xs text-gray-500 block">
                Track balance snapshots for historical queries
              </span>
            </span>
          </label>

          <label class="checkbox-label">
            <input type="checkbox" class="checkbox" name="flags" value="debits_must_not_exceed_credits" />
            <span class="checkbox-text">
              <strong>debits_must_not_exceed_credits</strong>
              <span class="text-xs text-gray-500 block">
                Prevent overdrafts (debits cannot exceed credits)
              </span>
            </span>
          </label>

          <label class="checkbox-label">
            <input type="checkbox" class="checkbox" name="flags" value="credits_must_not_exceed_debits" />
            <span class="checkbox-text">
              <strong>credits_must_not_exceed_debits</strong>
              <span class="text-xs text-gray-500 block">
                Credit limit (credits cannot exceed debits)
              </span>
            </span>
          </label>
        </div>
      </div>

      <!-- Advanced Options (Collapsible) -->
      <div class="collapsible-section">
        <button
          type="button"
          class="collapsible-trigger"
          onclick="toggleAdvanced()">
          <ChevronRightIcon class="collapsible-icon" />
          Advanced Options
        </button>

        <div class="collapsible-content">
          <!-- User Data 128 -->
          <div class="input-group">
            <label for="user-data-128" class="input-label">
              User Data 128
              <span class="input-hint-inline">(optional)</span>
            </label>
            <input
              id="user-data-128"
              type="text"
              class="input input-mono"
              placeholder="0x..."
              pattern="0x[0-9a-fA-F]{32}"
            />
            <span class="input-hint">
              128-bit hex value (32 hex characters)
            </span>
          </div>

          <!-- User Data 64 -->
          <div class="input-group">
            <label for="user-data-64" class="input-label">
              User Data 64
              <span class="input-hint-inline">(optional)</span>
            </label>
            <input
              id="user-data-64"
              type="text"
              class="input input-mono"
              placeholder="0x..."
              pattern="0x[0-9a-fA-F]{16}"
            />
            <span class="input-hint">
              64-bit hex value (16 hex characters)
            </span>
          </div>

          <!-- User Data 32 -->
          <div class="input-group">
            <label for="user-data-32" class="input-label">
              User Data 32
              <span class="input-hint-inline">(optional)</span>
            </label>
            <input
              id="user-data-32"
              type="text"
              class="input input-mono"
              placeholder="0x..."
              pattern="0x[0-9a-fA-F]{8}"
            />
            <span class="input-hint">
              32-bit hex value (8 hex characters)
            </span>
          </div>
        </div>
      </div>

      <!-- JSON Preview -->
      <div class="input-group">
        <label class="input-label">Preview</label>
        <pre class="code-preview"><code id="json-preview">{
  "ledger": 1,
  "code": 100,
  "flags": []
}</code></pre>
      </div>

    </form>

    <!-- Footer -->
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">
        Cancel
      </button>
      <button type="submit" class="btn btn-primary" form="account-form">
        <PlusIcon />
        Create Account
      </button>
    </div>

  </div>
</div>
```

### Validation States
```html
<!-- Error State -->
<div class="input-group">
  <label for="ledger" class="input-label">
    Ledger
    <span class="input-required">*</span>
  </label>
  <select id="ledger" class="select input-error" required>
    <option value="">Select ledger...</option>
  </select>
  <span class="input-error-message">
    <AlertCircleIcon />
    Ledger is required and cannot be zero
  </span>
</div>

<!-- Success State (after validation) -->
<div class="input-group input-group-success">
  <label for="code" class="input-label">
    Code
    <span class="input-required">*</span>
  </label>
  <select id="code" class="select input-success" required>
    <option value="100" selected>100 - Asset</option>
  </select>
  <span class="input-success-message">
    <CheckCircleIcon />
    Valid account code
  </span>
</div>
```

### Styles
```css
.input-hint-inline {
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  color: var(--gray-500);
  margin-left: var(--space-1);
}

.input-addon-right-btn {
  position: absolute;
  right: var(--space-1);
  top: 50%;
  transform: translateY(-50%);
  padding: var(--space-2);
  background-color: var(--gray-100);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--gray-600);
  cursor: pointer;
  transition: var(--transition-all);
}

.input-addon-right-btn:hover {
  background-color: var(--gray-200);
  color: var(--gray-900);
}

.input-addon-right-btn svg {
  width: var(--space-4);
  height: var(--space-4);
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.checkbox-label .checkbox-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.collapsible-section {
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.collapsible-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background-color: var(--gray-50);
  border: none;
  cursor: pointer;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
  transition: var(--transition-colors);
}

.collapsible-trigger:hover {
  background-color: var(--gray-100);
}

.collapsible-icon {
  width: var(--space-4);
  height: var(--space-4);
  transition: transform var(--duration-base) var(--ease-out);
}

.collapsible-trigger[aria-expanded="true"] .collapsible-icon {
  transform: rotate(90deg);
}

.collapsible-content {
  padding: var(--space-4);
  display: none;
}

.collapsible-content.open {
  display: block;
}

.code-preview {
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: var(--leading-relaxed);
  color: var(--gray-900);
  overflow-x: auto;
}

.input-mono {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.input-success {
  border-color: var(--success-500);
}

.input-success:focus {
  border-color: var(--success-500);
  box-shadow: 0 0 0 3px var(--success-50);
}

.input-success-message {
  font-size: var(--text-xs);
  color: var(--success-600);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.input-success-message svg {
  width: var(--space-4);
  height: var(--space-4);
}
```

### APIs Used
```javascript
// Generate new ID
GET /ids/new

// Create account
POST /accounts
// Body:
{
  "id": "1234567890123456789", // optional
  "ledger": 1,
  "code": 100,
  "flags": ["history"],
  "user_data_128": "0x...", // optional
  "user_data_64": "0x...",  // optional
  "user_data_32": "0x..."   // optional
}
```

### Interaction Flow
1. User opens modal
2. Form validates in real-time (on blur)
3. JSON preview updates as user types
4. On submit:
   - Show loading state on button
   - If ID is empty, generate one automatically
   - Send POST request
   - On success: Show success toast, close modal, redirect to account detail
   - On error: Show error message inline

---

## 4.5 All Transfers Page (`/transfers`)

### Purpose
Browse, search, filter all transfers with ability to complete/void pending ones.

### Layout
```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Transfers</h1>
      <p class="page-description">567,890 total transfers</p>
    </div>
    <div class="page-actions">
      <button class="btn btn-secondary">
        <DownloadIcon />
        Export
      </button>
      <button class="btn btn-primary">
        <PlusIcon />
        Create Transfer
      </button>
    </div>
  </div>

  <!-- Quick Filters Tabs -->
  <div class="filter-tabs">
    <button class="filter-tab filter-tab-active">
      All
      <span class="filter-tab-count">567,890</span>
    </button>
    <button class="filter-tab">
      <span class="status-dot status-dot-success"></span>
      Posted
      <span class="filter-tab-count">567,000</span>
    </button>
    <button class="filter-tab">
      <span class="status-dot status-dot-warning"></span>
      Pending
      <span class="filter-tab-count badge badge-warning">234</span>
    </button>
    <button class="filter-tab">
      <span class="status-dot status-dot-gray"></span>
      Voided
      <span class="filter-tab-count">656</span>
    </button>
  </div>

  <!-- Filters Bar -->
  <div class="card filters-card">
    <div class="filters-bar">
      <div class="filter-search">
        <SearchIcon />
        <input
          type="text"
          class="input input-with-icon-left"
          placeholder="Search by transfer ID..."
        />
      </div>

      <div class="filter-group">
        <select class="select">
          <option value="">All Ledgers</option>
          <option value="1">Ledger 1</option>
        </select>

        <select class="select">
          <option value="">All Codes</option>
          <option value="1">Code 1</option>
        </select>

        <div class="input-wrapper">
          <span class="input-addon-left">$</span>
          <input
            type="text"
            class="input input-with-addon-left"
            placeholder="Min amount"
            style="width: 120px;"
          />
        </div>

        <div class="input-wrapper">
          <span class="input-addon-left">$</span>
          <input
            type="text"
            class="input input-with-addon-left"
            placeholder="Max amount"
            style="width: 120px;"
          />
        </div>

        <button class="btn btn-secondary">Reset</button>
      </div>
    </div>
  </div>

  <!-- Table Card -->
  <div class="card">
    <div class="table-container">
      <table class="table">
        <thead class="table-header">
          <tr>
            <th class="table-header-cell" style="width: 48px;">
              <input type="checkbox" class="checkbox" />
            </th>
            <th class="table-header-cell table-sortable">
              Transfer ID
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell">From → To</th>
            <th class="table-header-cell table-sortable">
              Amount
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell">Ledger</th>
            <th class="table-header-cell">Code</th>
            <th class="table-header-cell">Status</th>
            <th class="table-header-cell table-sortable">
              Timestamp
              <ChevronUpIcon class="table-sort-icon" />
            </th>
            <th class="table-header-cell" style="width: 120px;">Actions</th>
          </tr>
        </thead>
        <tbody class="table-body">

          <!-- Posted Transfer Row -->
          <tr class="table-row">
            <td class="table-cell">
              <input type="checkbox" class="checkbox" />
            </td>
            <td class="table-cell table-cell-mono">
              <button class="table-link">500...001</button>
            </td>
            <td class="table-cell">
              <div class="transfer-route">
                <button class="account-link">100...001</button>
                <ArrowRightIcon class="transfer-route-arrow" />
                <button class="account-link">200...002</button>
              </div>
            </td>
            <td class="table-cell table-cell-mono table-cell-amount">
              $5,000.00
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-success">Posted</span>
            </td>
            <td class="table-cell text-gray-600">
              2m ago
            </td>
            <td class="table-cell">
              <button class="btn-icon btn-ghost btn-sm" title="View details">
                <EyeIcon />
              </button>
            </td>
          </tr>

          <!-- Pending Transfer Row -->
          <tr class="table-row table-row-pending">
            <td class="table-cell">
              <input type="checkbox" class="checkbox" />
            </td>
            <td class="table-cell table-cell-mono">
              <button class="table-link">500...002</button>
            </td>
            <td class="table-cell">
              <div class="transfer-route">
                <button class="account-link">100...001</button>
                <ArrowRightIcon class="transfer-route-arrow" />
                <button class="account-link">200...002</button>
              </div>
            </td>
            <td class="table-cell table-cell-mono table-cell-amount">
              $10,000.00
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-warning">
                <ClockIcon />
                Pending
              </span>
            </td>
            <td class="table-cell">
              <div class="timeout-indicator timeout-indicator-warning">
                <ClockIcon />
                <span>45m left</span>
              </div>
            </td>
            <td class="table-cell">
              <div class="action-buttons">
                <button
                  class="btn-icon btn-ghost btn-sm btn-success"
                  title="Complete transfer">
                  <CheckIcon />
                </button>
                <button
                  class="btn-icon btn-ghost btn-sm btn-destructive"
                  title="Void transfer">
                  <XIcon />
                </button>
              </div>
            </td>
          </tr>

          <!-- Voided Transfer Row -->
          <tr class="table-row table-row-voided">
            <td class="table-cell">
              <input type="checkbox" class="checkbox" disabled />
            </td>
            <td class="table-cell table-cell-mono text-gray-500">
              500...003
            </td>
            <td class="table-cell">
              <div class="transfer-route text-gray-500">
                <span class="account-link-disabled">100...001</span>
                <ArrowRightIcon class="transfer-route-arrow" />
                <span class="account-link-disabled">200...002</span>
              </div>
            </td>
            <td class="table-cell table-cell-mono text-gray-500">
              $2,500.00
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-outline">1</span>
            </td>
            <td class="table-cell">
              <span class="badge badge-gray">Voided</span>
            </td>
            <td class="table-cell text-gray-500">
              10m ago
            </td>
            <td class="table-cell">
              <button class="btn-icon btn-ghost btn-sm" title="View details">
                <EyeIcon />
              </button>
            </td>
          </tr>

        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="table-pagination">
      <div class="pagination-info">
        Showing 1-50 of 567,890
      </div>
      <div class="pagination-controls">
        <select class="select select-sm">
          <option value="50" selected>50 per page</option>
          <option value="100">100 per page</option>
        </select>
        <div class="pagination-buttons">
          <button class="btn btn-secondary btn-sm" disabled>
            <ChevronLeftIcon />
          </button>
          <button class="btn btn-secondary btn-sm btn-active">1</button>
          <button class="btn btn-secondary btn-sm">2</button>
          <button class="btn btn-secondary btn-sm">3</button>
          <span>...</span>
          <button class="btn btn-secondary btn-sm">11,358</button>
          <button class="btn btn-secondary btn-sm">
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Styles
```css
.filter-tabs {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  overflow-x: auto;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
  cursor: pointer;
  transition: var(--transition-all);
  white-space: nowrap;
}

.filter-tab:hover {
  background-color: var(--gray-50);
  border-color: var(--gray-300);
}

.filter-tab-active {
  background-color: var(--primary-50);
  border-color: var(--primary-200);
  color: var(--primary-700);
}

.filter-tab-count {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

.filter-tab-active .filter-tab-count {
  color: var(--primary-600);
}

.status-dot {
  width: var(--space-2);
  height: var(--space-2);
  border-radius: var(--radius-full);
}

.status-dot-success {
  background-color: var(--success-500);
}

.status-dot-warning {
  background-color: var(--warning-500);
}

.status-dot-gray {
  background-color: var(--gray-400);
}

.transfer-route {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.account-link {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--primary-600);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  text-decoration: none;
  transition: var(--transition-colors);
}

.account-link:hover {
  color: var(--primary-700);
  text-decoration: underline;
}

.account-link-disabled {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--gray-400);
}

.transfer-route-arrow {
  width: var(--space-4);
  height: var(--space-4);
  color: var(--gray-400);
}

.table-cell-amount {
  font-weight: var(--font-semibold);
}

.table-row-pending {
  background-color: var(--warning-50);
}

.table-row-voided {
  opacity: 0.6;
}

.timeout-indicator {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
}

.timeout-indicator svg {
  width: var(--space-3);
  height: var(--space-3);
}

.timeout-indicator-warning {
  background-color: var(--warning-100);
  color: var(--warning-700);
}

.timeout-indicator-danger {
  background-color: var(--error-100);
  color: var(--error-700);
}

.action-buttons {
  display: flex;
  gap: var(--space-1);
}

.btn-success {
  color: var(--success-600);
}

.btn-success:hover {
  background-color: var(--success-50);
  color: var(--success-700);
}

.btn-destructive {
  color: var(--error-600);
}

.btn-destructive:hover {
  background-color: var(--error-50);
  color: var(--error-700);
}
```

### APIs Used
```javascript
// Main query
GET /transfers?status=posted&limit=50&offset=0

// Filter by status
GET /transfers?flags=pending&limit=50

// Complete pending transfer
POST /transfers/:id/post

// Void pending transfer
POST /transfers/:id/void
```

---

## 4.6 Pending Transfers Page (`/transfers/pending`)

### Purpose
Focused view for managing pending transfers with timeout tracking and batch actions.

### Layout
```html
<div class="page">
  <!-- Page Header with Alert -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Pending Transfers</h1>
      <p class="page-description">
        234 pending transfers
        <span class="badge badge-error">12 expiring soon</span>
      </p>
    </div>
    <div class="page-actions">
      <button class="btn btn-secondary">
        <RefreshIcon />
        Refresh
      </button>
    </div>
  </div>

  <!-- Alert Banner (if critical) -->
  <div class="alert alert-warning">
    <AlertTriangleIcon class="alert-icon" />
    <div class="alert-content">
      <strong>12 transfers expiring in less than 1 hour</strong>
      <div class="text-sm">These transfers will timeout and void automatically if not completed.</div>
    </div>
    <button class="btn btn-warning btn-sm">
      Review Now
    </button>
  </div>

  <!-- Filter Options -->
  <div class="card">
    <div class="filters-bar">
      <div class="filter-group">
        <button class="filter-chip filter-chip-active">
          All Pending
          <span class="filter-chip-count">234</span>
        </button>
        <button class="filter-chip">
          <span class="status-dot status-dot-error"></span>
          Expiring Soon (&lt;1h)
          <span class="filter-chip-count">12</span>
        </button>
        <button class="filter-chip">
          <span class="status-dot status-dot-warning"></span>
          Expiring Today
          <span class="filter-chip-count">45</span>
        </button>
      </div>

      <div class="filter-group ml-auto">
        <select class="select select-sm">
          <option value="timeout_asc">Expiring Soonest First</option>
          <option value="timeout_desc">Expiring Latest First</option>
          <option value="amount_desc">Highest Amount First</option>
          <option value="created_desc">Newest First</option>
        </select>
      </div>
    </div>
  </div>

  <!-- Bulk Actions Bar (sticky when scrolling) -->
  <div class="bulk-actions-bar" style="display: none;">
    <div class="bulk-actions-content">
      <div class="bulk-actions-left">
        <input type="checkbox" class="checkbox" id="select-all" />
        <label for="select-all">
          <span class="font-medium">5 selected</span>
          <span class="text-gray-500">• Total: $45,000</span>
        </label>
      </div>
      <div class="bulk-actions-right">
        <button class="btn btn-success btn-sm">
          <CheckIcon />
          Complete Selected (5)
        </button>
        <button class="btn btn-destructive btn-sm">
          <XIcon />
          Void Selected (5)
        </button>
        <button class="btn btn-ghost btn-sm">
          Cancel
        </button>
      </div>
    </div>
  </div>

  <!-- Pending Transfers List -->
  <div class="pending-transfers-grid">

    <!-- Critical - Expiring Soon -->
    <div class="pending-transfer-card pending-transfer-card-critical">
      <div class="pending-transfer-header">
        <input type="checkbox" class="checkbox" />
        <div class="pending-transfer-id">
          <button class="table-link">#500...123</button>
        </div>
        <div class="timeout-badge timeout-badge-critical">
          <ClockIcon />
          <span class="timeout-value">15m</span>
          left
        </div>
      </div>

      <div class="pending-transfer-body">
        <div class="transfer-flow">
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">From</div>
            <button class="account-link">#100...001</button>
            <div class="transfer-flow-balance">Balance: $50,000</div>
          </div>
          <div class="transfer-flow-arrow">
            <ArrowRightIcon />
          </div>
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">To</div>
            <button class="account-link">#200...002</button>
            <div class="transfer-flow-balance">Balance: $25,000</div>
          </div>
        </div>

        <div class="transfer-amount-large">
          $10,000.00
        </div>

        <div class="transfer-meta-grid">
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Ledger</span>
            <span class="badge badge-outline">1</span>
          </div>
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Code</span>
            <span class="badge badge-outline">1</span>
          </div>
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Created</span>
            <span>45m ago</span>
          </div>
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Timeout</span>
            <span>1h (3600s)</span>
          </div>
        </div>

        <!-- Progress Bar for Timeout -->
        <div class="timeout-progress">
          <div class="timeout-progress-bar">
            <div class="timeout-progress-fill timeout-progress-fill-critical"
                 style="width: 75%;"></div>
          </div>
          <div class="timeout-progress-label">
            75% of timeout elapsed
          </div>
        </div>
      </div>

      <div class="pending-transfer-footer">
        <button class="btn btn-success btn-sm flex-1">
          <CheckIcon />
          Complete
        </button>
        <button class="btn btn-destructive btn-sm flex-1">
          <XIcon />
          Void
        </button>
        <button class="btn-icon btn-ghost btn-sm">
          <MoreVerticalIcon />
        </button>
      </div>
    </div>

    <!-- Warning - Expiring in a few hours -->
    <div class="pending-transfer-card pending-transfer-card-warning">
      <div class="pending-transfer-header">
        <input type="checkbox" class="checkbox" />
        <div class="pending-transfer-id">
          <button class="table-link">#500...124</button>
        </div>
        <div class="timeout-badge timeout-badge-warning">
          <ClockIcon />
          <span class="timeout-value">2h 30m</span>
          left
        </div>
      </div>

      <div class="pending-transfer-body">
        <div class="transfer-flow">
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">From</div>
            <button class="account-link">#100...003</button>
            <div class="transfer-flow-balance">Balance: $30,000</div>
          </div>
          <div class="transfer-flow-arrow">
            <ArrowRightIcon />
          </div>
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">To</div>
            <button class="account-link">#200...004</button>
            <div class="transfer-flow-balance">Balance: $15,000</div>
          </div>
        </div>

        <div class="transfer-amount-large">
          $5,000.00
        </div>

        <div class="transfer-meta-grid">
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Created</span>
            <span>1h 30m ago</span>
          </div>
          <div class="transfer-meta-item">
            <span class="transfer-meta-label">Timeout</span>
            <span>4h (14400s)</span>
          </div>
        </div>

        <div class="timeout-progress">
          <div class="timeout-progress-bar">
            <div class="timeout-progress-fill timeout-progress-fill-warning"
                 style="width: 37.5%;"></div>
          </div>
          <div class="timeout-progress-label">
            37.5% of timeout elapsed
          </div>
        </div>
      </div>

      <div class="pending-transfer-footer">
        <button class="btn btn-success btn-sm flex-1">
          <CheckIcon />
          Complete
        </button>
        <button class="btn btn-destructive btn-sm flex-1">
          <XIcon />
          Void
        </button>
        <button class="btn-icon btn-ghost btn-sm">
          <MoreVerticalIcon />
        </button>
      </div>
    </div>

    <!-- OK - Plenty of time left -->
    <div class="pending-transfer-card">
      <div class="pending-transfer-header">
        <input type="checkbox" class="checkbox" />
        <div class="pending-transfer-id">
          <button class="table-link">#500...125</button>
        </div>
        <div class="timeout-badge timeout-badge-ok">
          <ClockIcon />
          <span class="timeout-value">23h 15m</span>
          left
        </div>
      </div>

      <div class="pending-transfer-body">
        <div class="transfer-flow">
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">From</div>
            <button class="account-link">#100...005</button>
          </div>
          <div class="transfer-flow-arrow">
            <ArrowRightIcon />
          </div>
          <div class="transfer-flow-account">
            <div class="transfer-flow-label">To</div>
            <button class="account-link">#200...006</button>
          </div>
        </div>

        <div class="transfer-amount-large">
          $7,500.00
        </div>

        <div class="timeout-progress">
          <div class="timeout-progress-bar">
            <div class="timeout-progress-fill timeout-progress-fill-ok"
                 style="width: 3.5%;"></div>
          </div>
          <div class="timeout-progress-label">
            3.5% of timeout elapsed
          </div>
        </div>
      </div>

      <div class="pending-transfer-footer">
        <button class="btn btn-success btn-sm flex-1">
          <CheckIcon />
          Complete
        </button>
        <button class="btn btn-destructive btn-sm flex-1">
          <XIcon />
          Void
        </button>
      </div>
    </div>

  </div>

  <!-- Empty State (if no pending) -->
  <div class="empty-state" style="display: none;">
    <div class="empty-state-icon">
      <CheckCircleIcon />
    </div>
    <h3 class="empty-state-title">All Caught Up!</h3>
    <p class="empty-state-description">
      No pending transfers at the moment.
    </p>
    <button class="btn btn-primary">
      <PlusIcon />
      Create Transfer
    </button>
  </div>

</div>
```

### Styles
```css
.filter-chip {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background-color: var(--gray-100);
  border: none;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
  cursor: pointer;
  transition: var(--transition-all);
}

.filter-chip:hover {
  background-color: var(--gray-200);
}

.filter-chip-active {
  background-color: var(--primary-600);
  color: white;
}

.filter-chip-count {
  font-size: var(--text-xs);
  padding: var(--space-0-5) var(--space-1-5);
  background-color: white;
  border-radius: var(--radius-full);
  color: var(--gray-900);
}

.filter-chip-active .filter-chip-count {
  background-color: var(--primary-700);
  color: white;
}

.bulk-actions-bar {
  position: sticky;
  top: 64px;
  z-index: var(--z-sticky);
  background-color: var(--primary-600);
  color: white;
  box-shadow: var(--shadow-lg);
  margin: 0 calc(var(--space-6) * -1);
  padding: 0 var(--space-6);
  animation: slideInUp var(--duration-base) var(--ease-out);
}

.bulk-actions-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) 0;
}

.bulk-actions-left {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.bulk-actions-left .checkbox {
  border-color: white;
}

.bulk-actions-left label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: white;
  cursor: pointer;
}

.bulk-actions-right {
  display: flex;
  gap: var(--space-2);
}

.pending-transfers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-4);
}

.pending-transfer-card {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: var(--transition-all);
}

.pending-transfer-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.pending-transfer-card-critical {
  border-color: var(--error-300);
  background-color: var(--error-50);
}

.pending-transfer-card-warning {
  border-color: var(--warning-300);
  background-color: var(--warning-50);
}

.pending-transfer-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
}

.pending-transfer-id {
  flex: 1;
}

.timeout-badge {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1-5) var(--space-3);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  white-space: nowrap;
}

.timeout-badge svg {
  width: var(--space-3);
  height: var(--space-3);
}

.timeout-value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.timeout-badge-critical {
  background-color: var(--error-100);
  color: var(--error-700);
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.timeout-badge-warning {
  background-color: var(--warning-100);
  color: var(--warning-700);
}

.timeout-badge-ok {
  background-color: var(--success-100);
  color: var(--success-700);
}

.pending-transfer-body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.transfer-flow {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.transfer-flow-account {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.transfer-flow-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  text-transform: uppercase;
}

.transfer-flow-balance {
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.transfer-flow-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-8);
  height: var(--space-8);
  background-color: var(--primary-50);
  border-radius: var(--radius-full);
  color: var(--primary-600);
}

.transfer-flow-arrow svg {
  width: var(--space-5);
  height: var(--space-5);
}

.transfer-amount-large {
  font-family: var(--font-mono);
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  text-align: center;
  padding: var(--space-4) 0;
}

.transfer-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.transfer-meta-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.transfer-meta-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  text-transform: uppercase;
}

.timeout-progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.timeout-progress-bar {
  width: 100%;
  height: var(--space-2);
  background-color: var(--gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.timeout-progress-fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width var(--duration-medium) var(--ease-out);
}

.timeout-progress-fill-critical {
  background: linear-gradient(90deg, var(--error-500) 0%, var(--error-600) 100%);
}

.timeout-progress-fill-warning {
  background: linear-gradient(90deg, var(--warning-500) 0%, var(--warning-600) 100%);
}

.timeout-progress-fill-ok {
  background: linear-gradient(90deg, var(--success-500) 0%, var(--success-600) 100%);
}

.timeout-progress-label {
  font-size: var(--text-xs);
  color: var(--gray-600);
  text-align: center;
}

.pending-transfer-footer {
  display: flex;
  gap: var(--space-2);
  padding: var(--space-4);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}

.flex-1 {
  flex: 1;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-16) var(--space-6);
  text-align: center;
}

.empty-state-icon {
  width: var(--space-20);
  height: var(--space-20);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--success-50);
  border-radius: var(--radius-full);
  color: var(--success-600);
  margin-bottom: var(--space-6);
}

.empty-state-icon svg {
  width: var(--space-12);
  height: var(--space-12);
}

.empty-state-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-2);
}

.empty-state-description {
  font-size: var(--text-base);
  color: var(--gray-600);
  margin-bottom: var(--space-6);
  max-width: 400px;
}
```

### APIs Used
```javascript
// Get all pending transfers
GET /transfers?flags=pending&sort=timeout&limit=100

// Complete single transfer
POST /transfers/:id/post

// Void single transfer
POST /transfers/:id/void

// Batch complete
POST /transfers/batch-completion
// Body: { transfer_ids: ["500...123", "500...124"] }

// Auto-refresh every 30 seconds to update timeouts
```

### Real-time Updates
```javascript
// Update timeout countdown every second
setInterval(() => {
  document.querySelectorAll('.timeout-value').forEach(el => {
    // Calculate time left and update display
    // Change badge color based on urgency
  });
}, 1000);

// Refresh data every 30 seconds
setInterval(() => {
  fetch('/transfers?flags=pending')
    .then(response => response.json())
    .then(data => updatePendingTransfers(data));
}, 30000);
```

---

I'll continue with more pages in the next section. Should I keep going with:
- Create Transfer (multi-step modal)
- Multi-Debit/Credit/Debit-Credit forms
- System Health page
- ID Generator
---

> **Navigation**: [← Previous](05-PAGES-ACCOUNT-DETAILS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](07-MULTI-TRANSFER-FORMS.md)
