# Utility Pages & Tools

> **Navigation**: [← Previous](07-MULTI-TRANSFER-FORMS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](09-ADVANCED-FEATURES.md)

---

## Contents

- ID Generator
- Export Data
- System Health

---

}

.multi-debit-add-hint {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  background-color: var(--info-50);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--info-700);
}

.multi-debit-add-hint svg {
  width: var(--space-4);
  height: var(--space-4);
  color: var(--info-600);
}

.multi-transfer-summary {
  padding: var(--space-6);
  background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
  border: 1px solid var(--success-200);
  border-radius: var(--radius-xl);
  margin: var(--space-6) 0;
}

.multi-transfer-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--success-200);
}

.multi-transfer-summary-row:last-child {
  border-bottom: none;
  padding-top: var(--space-4);
  margin-top: var(--space-2);
}

.multi-transfer-summary-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--success-800);
}

.multi-transfer-summary-value {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--success-900);
}

.multi-transfer-summary-value-large {
  font-size: var(--text-2xl);
}
```

### APIs Used

```javascript
// Create multi-debit transfer
POST /multi-transfers/multi-debit
// Body:
{
  "credit_account_id": "2000000000000001",
  "debit_transfers": [
    {
      "debit_account_id": "1000000000000001",
      "amount": "150000000"
    },
    {
      "debit_account_id": "1000000000000002",
      "amount": "150000000"
    }
  ],
  "ledger": 1,
  "code": 1
}
```

---

## 4.9 Multi-Credit Transfer

### Purpose
Create a transfer where one account (debit) pays to multiple accounts (credits).

### Use Case
- Payroll: Company pays multiple employees
- Dividend distribution: One account distributes to multiple shareholders
- Bill splitting reversed: One person splits payment to multiple vendors

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Multi-Credit Transfer</h1>
      <p class="page-description">One account → Multiple accounts</p>
    </div>
  </div>

  <!-- Form Card -->
  <div class="card" style="max-width: 900px; margin: 0 auto;">
    <form class="card-body">

      <!-- Visual Diagram -->
      <div class="multi-transfer-diagram">
        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">
            Debit Account (Source)
          </div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account multi-transfer-diagram-account-primary">
              A
            </div>
          </div>
        </div>

        <div class="multi-transfer-diagram-arrow">
          <ArrowRightIcon />
          <div class="multi-transfer-diagram-arrow-label">Transfer</div>
        </div>

        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">
            Credit Accounts (Destinations)
          </div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account">B</div>
            <div class="multi-transfer-diagram-account">C</div>
            <div class="multi-transfer-diagram-account">D</div>
          </div>
        </div>
      </div>

      <!-- Source (Debit) Account -->
      <div class="input-group">
        <label class="input-label">
          Source Account (Debit)
          <span class="input-required">*</span>
        </label>
        <p class="input-description">
          The single account that will send funds to all destination accounts.
        </p>

        <!-- Selected Source -->
        <div class="selected-account-card">
          <div class="selected-account-header">
            <div class="selected-account-id">#1000000000000001</div>
            <button type="button" class="btn btn-ghost btn-xs">Change</button>
          </div>
          <div class="selected-account-details">
            <div class="selected-account-detail">
              <span class="selected-account-label">Balance</span>
              <span class="selected-account-value">$100,000.00</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Available</span>
              <span class="selected-account-value text-success-600">$100,000.00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Credit Recipients -->
      <div class="input-group">
        <label class="input-label">
          Destination Accounts (Credits)
          <span class="input-required">*</span>
        </label>
        <p class="input-description">
          Add multiple accounts that will each receive funds from the source account.
        </p>

        <!-- Credit Rows -->
        <div class="multi-credit-rows">
          <!-- Credit Row 1 -->
          <div class="multi-credit-row">
            <div class="multi-credit-row-number">1</div>
            <div class="multi-credit-row-content">
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Account ID</label>
                <div class="input-wrapper">
                  <input
                    type="text"
                    class="input"
                    placeholder="Enter account ID"
                    required
                  />
                </div>
                <div class="multi-credit-row-account-preview">
                  Ledger 1 • Code 100 • Balance: $25,000
                </div>
              </div>
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input
                    type="text"
                    class="input input-with-addon-left"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
            </div>
            <button type="button" class="btn-icon btn-ghost btn-destructive">
              <XIcon />
            </button>
          </div>

          <!-- Credit Row 2 -->
          <div class="multi-credit-row">
            <div class="multi-credit-row-number">2</div>
            <div class="multi-credit-row-content">
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Account ID</label>
                <div class="input-wrapper">
                  <input
                    type="text"
                    class="input"
                    placeholder="Enter account ID"
                    required
                  />
                </div>
              </div>
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input
                    type="text"
                    class="input input-with-addon-left"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
            </div>
            <button type="button" class="btn-icon btn-ghost btn-destructive">
              <XIcon />
            </button>
          </div>
        </div>

        <!-- Add Credit Button -->
        <button type="button" class="btn btn-secondary btn-sm" onclick="addCredit()">
          <PlusIcon />
          Add Destination Account
        </button>

        <div class="multi-credit-add-hint">
          <InfoIcon />
          <span>You can add up to 100 destination accounts in a single transfer</span>
        </div>
      </div>

      <!-- Transfer Settings -->
      <div class="input-group">
        <label class="input-label">Transfer Settings</label>
        <div class="input-grid">
          <div class="input-group">
            <label class="input-label">Ledger <span class="input-required">*</span></label>
            <select class="select" required>
              <option value="1">Ledger 1 (USD)</option>
            </select>
          </div>
          <div class="input-group">
            <label class="input-label">Code <span class="input-required">*</span></label>
            <select class="select" required>
              <option value="1">Code 1 (Transfer)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="multi-transfer-summary">
        <div class="multi-transfer-summary-row">
          <span class="multi-transfer-summary-label">Destination Accounts</span>
          <span class="multi-transfer-summary-value">2</span>
        </div>
        <div class="multi-transfer-summary-row">
          <span class="multi-transfer-summary-label">Total Amount</span>
          <span class="multi-transfer-summary-value multi-transfer-summary-value-large">
            $3,000.00
          </span>
        </div>
      </div>

      <!-- Actions -->
      <div class="form-actions">
        <button type="button" class="btn btn-secondary">
          Cancel
        </button>
        <button type="submit" class="btn btn-primary">
          <CheckIcon />
          Create Multi-Credit Transfer
        </button>
      </div>

    </form>
  </div>
</div>
```

### APIs Used

```javascript
// Create multi-credit transfer
POST /multi-transfers/multi-credit
// Body:
{
  "debit_account_id": "1000000000000001",
  "credit_transfers": [
    {
      "credit_account_id": "2000000000000001",
      "amount": "150000000"
    },
    {
      "credit_account_id": "2000000000000002",
      "amount": "150000000"
    }
  ],
  "ledger": 1,
  "code": 1
}
```

---

## 4.10 Multi-Debit-Credit Transfer

### Purpose
Create a transfer with multiple debit accounts AND multiple credit accounts in a single atomic operation.

### Use Case
- Complex settlements: Multiple payers to multiple payees
- Batch processing: Reconciliation across multiple accounts
- Split transfers: Shared expenses with shared beneficiaries

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Multi-Debit-Credit Transfer</h1>
      <p class="page-description">Multiple accounts → Multiple accounts</p>
    </div>
  </div>

  <!-- Form Card -->
  <div class="card" style="max-width: 1000px; margin: 0 auto;">
    <form class="card-body">

      <!-- Visual Diagram -->
      <div class="multi-transfer-diagram multi-transfer-diagram-complex">
        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">Debit Accounts</div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account">A</div>
            <div class="multi-transfer-diagram-account">B</div>
            <div class="multi-transfer-diagram-account">C</div>
          </div>
          <div class="multi-transfer-diagram-total">Total: $5,000</div>
        </div>

        <div class="multi-transfer-diagram-arrow">
          <ArrowRightIcon />
          <div class="multi-transfer-diagram-arrow-label">Balanced Transfer</div>
        </div>

        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">Credit Accounts</div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account">X</div>
            <div class="multi-transfer-diagram-account">Y</div>
            <div class="multi-transfer-diagram-account">Z</div>
          </div>
          <div class="multi-transfer-diagram-total">Total: $5,000</div>
        </div>
      </div>

      <!-- Important Notice -->
      <div class="alert alert-info">
        <InfoIcon class="alert-icon" />
        <div class="alert-content">
          <strong>Balance Requirement:</strong> Total debits must equal total credits for the transfer to succeed.
        </div>
      </div>

      <!-- Debit Accounts Section -->
      <div class="input-group">
        <label class="input-label">
          Debit Accounts (Sources)
          <span class="input-required">*</span>
        </label>
        <p class="input-description">
          Add accounts that will send funds.
        </p>

        <div class="multi-debit-rows">
          <div class="multi-debit-row">
            <div class="multi-debit-row-number">1</div>
            <div class="multi-debit-row-content">
              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Account ID</label>
                <input type="text" class="input" placeholder="Enter account ID" required />
              </div>
              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input type="text" class="input input-with-addon-left" placeholder="0.00" required />
                </div>
              </div>
            </div>
            <button type="button" class="btn-icon btn-ghost btn-destructive">
              <XIcon />
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-secondary btn-sm">
          <PlusIcon />
          Add Debit Account
        </button>
      </div>

      <!-- Credit Accounts Section -->
      <div class="input-group">
        <label class="input-label">
          Credit Accounts (Destinations)
          <span class="input-required">*</span>
        </label>
        <p class="input-description">
          Add accounts that will receive funds.
        </p>

        <div class="multi-credit-rows">
          <div class="multi-credit-row">
            <div class="multi-credit-row-number">1</div>
            <div class="multi-credit-row-content">
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Account ID</label>
                <input type="text" class="input" placeholder="Enter account ID" required />
              </div>
              <div class="multi-credit-row-field">
                <label class="multi-credit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input type="text" class="input input-with-addon-left" placeholder="0.00" required />
                </div>
              </div>
            </div>
            <button type="button" class="btn-icon btn-ghost btn-destructive">
              <XIcon />
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-secondary btn-sm">
          <PlusIcon />
          Add Credit Account
        </button>
      </div>

      <!-- Transfer Settings -->
      <div class="input-group">
        <label class="input-label">Transfer Settings</label>
        <div class="input-grid">
          <div class="input-group">
            <label class="input-label">Ledger <span class="input-required">*</span></label>
            <select class="select" required>
              <option value="1">Ledger 1 (USD)</option>
            </select>
          </div>
          <div class="input-group">
            <label class="input-label">Code <span class="input-required">*</span></label>
            <select class="select" required>
              <option value="1">Code 1 (Transfer)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Balance Check Summary -->
      <div class="balance-check-summary">
        <div class="balance-check-row">
          <div class="balance-check-label">Total Debits</div>
          <div class="balance-check-value balance-check-debit">$5,000.00</div>
        </div>
        <div class="balance-check-row">
          <div class="balance-check-label">Total Credits</div>
          <div class="balance-check-value balance-check-credit">$5,000.00</div>
        </div>
        <div class="balance-check-row balance-check-result">
          <div class="balance-check-label">Balance Status</div>
          <div class="balance-check-value">
            <span class="badge badge-success">
              <CheckIcon />
              Balanced
            </span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="form-actions">
        <button type="button" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary">
          <CheckIcon />
          Create Multi-Debit-Credit Transfer
        </button>
      </div>

    </form>
  </div>
</div>
```

### Styles

```css
.multi-transfer-diagram-complex {
  gap: var(--space-8);
}

.multi-transfer-diagram-total {
  margin-top: var(--space-3);
  padding: var(--space-2) var(--space-3);
  background-color: var(--gray-100);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  text-align: center;
  color: var(--gray-900);
}

.balance-check-summary {
  padding: var(--space-6);
  background: linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-xl);
  margin: var(--space-6) 0;
}

.balance-check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--gray-200);
}

.balance-check-row:last-child {
  border-bottom: none;
  padding-top: var(--space-4);
  margin-top: var(--space-2);
}

.balance-check-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
}

.balance-check-value {
  font-family: var(--font-mono);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
}

.balance-check-debit {
  color: var(--error-600);
}

.balance-check-credit {
  color: var(--success-600);
}

.balance-check-result {
  background-color: white;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  margin-top: var(--space-3);
}
```

### APIs Used

```javascript
// Create multi-debit-credit transfer
POST /multi-transfers/multi-debit-credit
// Body:
{
  "debit_transfers": [
    {
      "debit_account_id": "1000000000000001",
      "amount": "200000000"
    },
    {
      "debit_account_id": "1000000000000002",
      "amount": "300000000"
    }
  ],
  "credit_transfers": [
    {
      "credit_account_id": "2000000000000001",
      "amount": "300000000"
    },
    {
      "credit_account_id": "2000000000000002",
      "amount": "200000000"
    }
  ],
  "ledger": 1,
  "code": 1
}
```

---

# 3. Utility Pages

## 3.1 ID Generator Page (`/utilities/id-generator`)

### Purpose
Generate unique 128-bit IDs for accounts and transfers with visual formatting and batch generation.

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">ID Generator</h1>
      <p class="page-description">Generate unique 128-bit IDs for accounts and transfers</p>
    </div>
  </div>

  <!-- Generator Card -->
  <div class="card" style="max-width: 700px; margin: 0 auto;">
    <div class="card-header">
      <h2 class="card-title">Generate IDs</h2>
    </div>
    <div class="card-body">

      <!-- Quantity Selection -->
      <div class="input-group">
        <label class="input-label">Number of IDs to Generate</label>
        <div class="quantity-selector">
          <button type="button" class="quantity-btn" onclick="changeQuantity(-1)">
            <MinusIcon />
          </button>
          <input type="number" class="quantity-input" value="1" min="1" max="100" />
          <button type="button" class="quantity-btn" onclick="changeQuantity(1)">
            <PlusIcon />
          </button>
        </div>
        <span class="input-hint">Generate up to 100 IDs at once</span>
      </div>

      <!-- Generate Button -->
      <button type="button" class="btn btn-primary btn-lg" style="width: 100%;" onclick="generateIDs()">
        <RefreshIcon />
        Generate IDs
      </button>

    </div>
  </div>

  <!-- Generated IDs Card -->
  <div class="card" style="max-width: 700px; margin: var(--space-6) auto 0;">
    <div class="card-header">
      <h2 class="card-title">Generated IDs</h2>
      <button class="btn btn-secondary btn-sm" onclick="copyAllIDs()">
        <CopyIcon />
        Copy All
      </button>
    </div>
    <div class="card-body">

      <!-- ID List -->
      <div class="id-list">
        <div class="id-item">
          <span class="id-number">1.</span>
          <code class="id-value">1234567890123456789</code>
          <button class="btn-icon btn-ghost btn-sm" onclick="copyID(this)">
            <CopyIcon />
          </button>
        </div>

        <div class="id-item">
          <span class="id-number">2.</span>
          <code class="id-value">9876543210987654321</code>
          <button class="btn-icon btn-ghost btn-sm" onclick="copyID(this)">
            <CopyIcon />
          </button>
        </div>

        <div class="id-item">
          <span class="id-number">3.</span>
          <code class="id-value">5555555555555555555</code>
          <button class="btn-icon btn-ghost btn-sm" onclick="copyID(this)">
            <CopyIcon />
          </button>
        </div>
      </div>

    </div>
  </div>

  <!-- Info Card -->
  <div class="card" style="max-width: 700px; margin: var(--space-6) auto 0;">
    <div class="card-body">
      <h3 class="text-base font-semibold mb-3">About TigerBeetle IDs</h3>
      <ul class="info-list">
        <li>
          <CheckIcon />
          <span><strong>128-bit unsigned integers</strong> (up to 19 decimal digits)</span>
        </li>
        <li>
          <CheckIcon />
          <span><strong>Guaranteed unique</strong> across the entire database</span>
        </li>
        <li>
          <CheckIcon />
          <span><strong>Client-generated</strong> to enable idempotency</span>
        </li>
        <li>
          <CheckIcon />
          <span><strong>No specific format required</strong> - any valid 128-bit number works</span>
        </li>
        <li>
          <InfoIcon />
          <span>IDs can be generated using timestamps, UUIDs converted to integers, or sequential counters</span>
        </li>
      </ul>
    </div>
  </div>
</div>
```

### Styles

```css
.quantity-selector {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  max-width: 200px;
}

.quantity-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-10);
  height: var(--space-10);
  background-color: var(--gray-100);
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-all);
}

.quantity-btn:hover {
  background-color: var(--gray-200);
  border-color: var(--gray-400);
}

.quantity-btn svg {
  width: var(--space-5);
  height: var(--space-5);
  color: var(--gray-700);
}

.quantity-input {
  flex: 1;
  text-align: center;
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  padding: var(--space-2);
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-md);
}

.id-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.id-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  transition: var(--transition-colors);
}

.id-item:hover {
  background-color: var(--gray-100);
}

.id-number {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  min-width: var(--space-6);
}

.id-value {
  flex: 1;
  font-family: var(--font-mono);
  font-size: var(--text-base);
  color: var(--gray-900);
  background-color: var(--gray-100);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-list li {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--gray-700);
}

.info-list svg {
  width: var(--space-5);
  height: var(--space-5);
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--success-600);
}
```

### APIs Used

```javascript
// Generate IDs
GET /ids/new?count=3

// Response:
{
  "success": true,
  "data": {
    "ids": [
      "1234567890123456789",
      "9876543210987654321",
      "5555555555555555555"
    ]
  }
}
```

---

## 3.2 Export Data Page (`/utilities/export`)

### Purpose
Export accounts and transfers data in multiple formats (JSON, CSV) with filtering options.

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Export Data</h1>
      <p class="page-description">Download accounts and transfers in multiple formats</p>
    </div>
  </div>

  <!-- Export Card -->
  <div class="card" style="max-width: 800px; margin: 0 auto;">
    <div class="card-body">

      <!-- Data Type Selection -->
      <div class="input-group">
        <label class="input-label">What would you like to export?</label>
        <div class="radio-group">
          <label class="radio-card">
            <input type="radio" name="export-type" value="accounts" class="radio-card-input" checked />
            <div class="radio-card-content">
              <BuildingIcon class="radio-card-icon" />
              <div class="radio-card-title">Accounts</div>
              <div class="radio-card-description">Export account data including balances and flags</div>
            </div>
          </label>

          <label class="radio-card">
            <input type="radio" name="export-type" value="transfers" class="radio-card-input" />
            <div class="radio-card-content">
              <ArrowRightLeftIcon class="radio-card-icon" />
              <div class="radio-card-title">Transfers</div>
              <div class="radio-card-description">Export transfer history with full details</div>
            </div>
          </label>
        </div>
      </div>

      <!-- Format Selection -->
      <div class="input-group">
        <label class="input-label">Export Format</label>
        <div class="format-buttons">
          <button type="button" class="format-btn format-btn-active" data-format="json">
            <FileJsonIcon />
            <div class="format-btn-label">JSON</div>
            <div class="format-btn-description">Structured data</div>
          </button>

          <button type="button" class="format-btn" data-format="csv">
            <FileSpreadsheetIcon />
            <div class="format-btn-label">CSV</div>
            <div class="format-btn-description">Excel compatible</div>
          </button>
        </div>
      </div>

      <!-- Filters (Accounts) -->
      <div class="export-filters" id="accounts-filters">
        <label class="input-label">Filters (Optional)</label>
        <div class="input-grid">
          <div class="input-group">
            <label class="input-label">Ledger</label>
            <select class="select">
              <option value="">All Ledgers</option>
              <option value="1">Ledger 1</option>
              <option value="2">Ledger 2</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Code</label>
            <select class="select">
              <option value="">All Codes</option>
              <option value="100">100 - Asset</option>
              <option value="200">200 - Liability</option>
            </select>
          </div>
        </div>

        <div class="checkbox-group">
          <label class="checkbox-label">
            <input type="checkbox" class="checkbox" />
            <span class="checkbox-text">Only include accounts with non-zero balances</span>
          </label>
        </div>
      </div>

      <!-- Export Summary -->
      <div class="export-summary">
        <div class="export-summary-row">
          <span class="export-summary-label">Estimated Records</span>
          <span class="export-summary-value">125,430 accounts</span>
        </div>
        <div class="export-summary-row">
          <span class="export-summary-label">Estimated File Size</span>
          <span class="export-summary-value">~5.2 MB</span>
        </div>
      </div>

      <!-- Warning -->
      <div class="alert alert-warning">
        <AlertTriangleIcon class="alert-icon" />
        <div class="alert-content">
          <strong>Large Export Warning:</strong> This export contains over 100,000 records.
          The download may take several minutes. Consider applying filters to reduce the dataset size.
        </div>
      </div>

      <!-- Export Button -->
      <button type="button" class="btn btn-primary btn-lg" style="width: 100%;">
        <DownloadIcon />
        Export Data
      </button>

    </div>
  </div>

  <!-- Export History -->
  <div class="card" style="max-width: 800px; margin: var(--space-6) auto 0;">
    <div class="card-header">
      <h2 class="card-title">Recent Exports</h2>
    </div>
    <div class="card-body">
      <div class="export-history-list">
        <div class="export-history-item">
          <div class="export-history-icon">
            <FileJsonIcon />
          </div>
          <div class="export-history-content">
            <div class="export-history-title">accounts-2024-01-15.json</div>
            <div class="export-history-meta">125,430 records • 5.2 MB • Jan 15, 2024 10:30 AM</div>
          </div>
          <button class="btn btn-secondary btn-sm">
            <DownloadIcon />
            Re-download
          </button>
        </div>

        <div class="export-history-item">
          <div class="export-history-icon">
            <FileSpreadsheetIcon />
          </div>
          <div class="export-history-content">
            <div class="export-history-title">transfers-2024-01-14.csv</div>
            <div class="export-history-meta">567,890 records • 18.4 MB • Jan 14, 2024 3:15 PM</div>
          </div>
          <button class="btn btn-secondary btn-sm">
            <DownloadIcon />
            Re-download
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Styles

```css
.radio-card {
  display: block;
  cursor: pointer;
}

.radio-card-input {
  position: absolute;
  opacity: 0;
}

.radio-card-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-6);
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-lg);
  background-color: white;
  transition: var(--transition-all);
}

.radio-card-input:checked + .radio-card-content {
  border-color: var(--primary-500);
  background-color: var(--primary-50);
}

.radio-card-icon {
  width: var(--space-12);
  height: var(--space-12);
  color: var(--gray-400);
  margin-bottom: var(--space-3);
}

.radio-card-input:checked + .radio-card-content .radio-card-icon {
  color: var(--primary-600);
}

.radio-card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.radio-card-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.format-buttons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.format-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-4);
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-lg);
  background-color: white;
  cursor: pointer;
  transition: var(--transition-all);
}

.format-btn:hover {
  border-color: var(--gray-300);
  background-color: var(--gray-50);
}

.format-btn-active {
  border-color: var(--primary-500);
  background-color: var(--primary-50);
}

.format-btn svg {
  width: var(--space-10);
  height: var(--space-10);
  color: var(--gray-400);
  margin-bottom: var(--space-2);
}

.format-btn-active svg {
  color: var(--primary-600);
}

.format-btn-label {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.format-btn-description {
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.export-summary {
  padding: var(--space-4);
  background-color: var(--gray-50);
  border-radius: var(--radius-lg);
  border: 1px solid var(--gray-200);
}

.export-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) 0;
}

.export-summary-label {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.export-summary-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.export-history-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.export-history-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background-color: var(--gray-50);
  border-radius: var(--radius-lg);
  border: 1px solid var(--gray-200);
}

.export-history-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-12);
  height: var(--space-12);
  background-color: var(--primary-100);
  border-radius: var(--radius-md);
  color: var(--primary-600);
}

.export-history-icon svg {
  width: var(--space-6);
  height: var(--space-6);
}

.export-history-content {
  flex: 1;
}

.export-history-title {
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-1);
}

.export-history-meta {
  font-size: var(--text-xs);
  color: var(--gray-600);
}
```

### APIs Used

```javascript
// Export accounts
GET /accounts?format=json
GET /accounts?format=csv&ledger=1&code=100

// Export transfers
GET /transfers?format=json&limit=1000000
GET /transfers?format=csv
```

---

## 3.3 System Health Page (`/health`)

### Purpose
Real-time monitoring of TigerBeetle database and API server health with connection diagnostics.

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">System Health</h1>
      <p class="page-description">Monitor TigerBeetle and API server status</p>
    </div>
    <div class="page-actions">
      <span class="text-sm text-gray-500">Auto-refresh: 5s</span>
      <div class="toggle-label">
        <input type="checkbox" class="toggle-input" checked />
        <span class="toggle-switch"></span>
      </div>
    </div>
  </div>

  <!-- Overall Status -->
  <div class="status-banner status-banner-success">
    <div class="status-banner-icon">
      <CheckCircleIcon />
    </div>
    <div class="status-banner-content">
      <h2 class="status-banner-title">All Systems Operational</h2>
      <p class="status-banner-description">TigerBeetle and API server are running normally</p>
    </div>
  </div>

  <!-- Health Cards Grid -->
  <div class="health-cards-grid">

    <!-- TigerBeetle Card -->
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">TigerBeetle Database</h2>
        <span class="badge badge-success">Connected</span>
      </div>
      <div class="card-body">
        <div class="health-metrics">
          <div class="health-metric">
            <div class="health-metric-label">Response Time</div>
            <div class="health-metric-value">
              12ms
              <span class="health-metric-trend health-metric-trend-good">
                <TrendingDownIcon />
                -2ms
              </span>
            </div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Total Accounts</div>
            <div class="health-metric-value">125,430</div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Total Transfers</div>
            <div class="health-metric-value">567,890</div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Uptime</div>
            <div class="health-metric-value">15d 4h 32m</div>
          </div>
        </div>

        <!-- Connection Test -->
        <button class="btn btn-secondary btn-sm" style="width: 100%; margin-top: var(--space-4);">
          <ActivityIcon />
          Test Connection
        </button>
      </div>
    </div>

    <!-- API Server Card -->
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">API Server</h2>
        <span class="badge badge-success">Healthy</span>
      </div>
      <div class="card-body">
        <div class="health-metrics">
          <div class="health-metric">
            <div class="health-metric-label">Response Time</div>
            <div class="health-metric-value">
              8ms
              <span class="health-metric-trend health-metric-trend-good">
                <TrendingDownIcon />
                -1ms
              </span>
            </div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Requests/min</div>
            <div class="health-metric-value">1,234</div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Error Rate</div>
            <div class="health-metric-value">
              0.02%
              <span class="health-metric-trend health-metric-trend-good">
                <TrendingDownIcon />
                -0.01%
              </span>
            </div>
          </div>

          <div class="health-metric">
            <div class="health-metric-label">Uptime</div>
            <div class="health-metric-value">15d 4h 32m</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Response Time Chart -->
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">Response Time (Last 60 seconds)</h2>
    </div>
    <div class="card-body">
      <div class="response-time-chart">
        <!-- Simple sparkline visualization -->
        <svg viewBox="0 0 600 100" class="sparkline">
          <polyline
            fill="none"
            stroke="var(--primary-500)"
            stroke-width="2"
            points="0,50 10,48 20,52 30,49 40,51 50,50 60,48 70,52 80,49 90,51 100,50"
          />
        </svg>
        <div class="chart-legend">
          <div class="chart-legend-item">
            <div class="chart-legend-color" style="background-color: var(--primary-500);"></div>
            <span>TigerBeetle (avg: 12ms)</span>
          </div>
          <div class="chart-legend-item">
            <div class="chart-legend-color" style="background-color: var(--success-500);"></div>
            <span>API Server (avg: 8ms)</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Recent Events -->
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">Recent Events</h2>
    </div>
    <div class="card-body">
      <div class="events-list">
        <div class="event-item event-item-success">
          <div class="event-icon">
            <CheckCircleIcon />
          </div>
          <div class="event-content">
            <div class="event-title">Connection Established</div>
            <div class="event-time">2 minutes ago</div>
          </div>
        </div>

        <div class="event-item event-item-info">
          <div class="event-icon">
            <InfoIcon />
          </div>
          <div class="event-content">
            <div class="event-title">Health check completed</div>
            <div class="event-time">5 minutes ago</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Styles

```css
.status-banner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
}

.status-banner-success {
  background: linear-gradient(135deg, var(--success-50) 0%, var(--success-100) 100%);
  border: 1px solid var(--success-200);
}

.status-banner-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-16);
  height: var(--space-16);
  background-color: white;
  border-radius: var(--radius-full);
  color: var(--success-600);
}

.status-banner-icon svg {
  width: var(--space-10);
  height: var(--space-10);
}

.status-banner-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--success-900);
  margin-bottom: var(--space-1);
}

.status-banner-description {
  font-size: var(--text-base);
  color: var(--success-700);
}

.health-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
  margin-bottom: var(--space-6);
}

@media (max-width: 768px) {
  .health-cards-grid {
    grid-template-columns: 1fr;
  }
}

.health-metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.health-metric {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.health-metric-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.health-metric-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.health-metric-trend {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
}

.health-metric-trend svg {
  width: var(--space-3);
  height: var(--space-3);
}

.health-metric-trend-good {
  background-color: var(--success-100);
  color: var(--success-700);
}

.health-metric-trend-bad {
  background-color: var(--error-100);
  color: var(--error-700);
}

.response-time-chart {
  padding: var(--space-4);
}

.sparkline {
  width: 100%;
  height: 100px;
}

.chart-legend {
  display: flex;
  gap: var(--space-6);
  margin-top: var(--space-4);
  justify-content: center;
}

.chart-legend-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--gray-700);
}

.chart-legend-color {
  width: var(--space-3);
  height: var(--space-3);
  border-radius: var(--radius-sm);
}

.events-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.event-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
}

.event-item-success {
  background-color: var(--success-50);
  border-color: var(--success-200);
}

.event-item-info {
  background-color: var(--info-50);
  border-color: var(--info-200);
}

.event-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-8);
  height: var(--space-8);
}

.event-item-success .event-icon {
  color: var(--success-600);
}

.event-item-info .event-icon {
  color: var(--info-600);
}

.event-icon svg {
  width: var(--space-5);
  height: var(--space-5);
}

.event-content {
  flex: 1;
}

.event-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-900);
}

.event-time {
  font-size: var(--text-xs);
  color: var(--gray-600);
}
```

### APIs Used

```javascript
// Health check (polled every 5 seconds)
GET /health

// Response:
{
  "tigerbeetle": {
    "status": "connected",
    "response_time_ms": 12,
    "accounts_count": 125430,
    "transfers_count": 567890
  },
  "api_server": {
    "status": "healthy",
    "response_time_ms": 8,
    "requests_per_minute": 1234,
    "error_rate": 0.0002
  }
}
```

---

# 4. All Confirmation Dialogs

## 4.1 Delete/Void Confirmation Dialog

```html
<!-- Backdrop -->
<div class="modal-backdrop"></div>

<!-- Confirmation Modal -->
<div class="modal confirmation-modal" role="alertdialog">
  <div class="modal-content" style="max-width: 500px;">

    <!-- Icon Header -->
    <div class="confirmation-header confirmation-header-destructive">
      <div class="confirmation-icon">
        <AlertTriangleIcon />
      </div>
    </div>

    <!-- Content -->
    <div class="modal-body text-center">
      <h2 class="confirmation-title">Void Pending Transfer?</h2>
      <p class="confirmation-description">
        Are you sure you want to void transfer <strong>#500...123</strong>?
        This action cannot be undone and will release the reserved funds.
      </p>

      <!-- Details -->
      <div class="confirmation-details">
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">Transfer ID</span>
          <span class="confirmation-detail-value">#500...123</span>
        </div>
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">Amount</span>
          <span class="confirmation-detail-value">$10,000.00</span>
        </div>
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">Timeout</span>
          <span class="confirmation-detail-value">45 minutes remaining</span>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">
        Cancel
      </button>
      <button class="btn btn-destructive">
        <XIcon />
        Void Transfer
      </button>
    </div>

  </div>
</div>
```

### Styles

```css
.confirmation-modal .modal-content {
  text-align: center;
}

.confirmation-header {
  padding: var(--space-6) var(--space-6) 0;
  display: flex;
  justify-content: center;
}

.confirmation-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-16);
  height: var(--space-16);
  border-radius: var(--radius-full);
}

.confirmation-header-destructive .confirmation-icon {
  background-color: var(--error-100);
  color: var(--error-600);
}

.confirmation-header-success .confirmation-icon {
  background-color: var(--success-100);
  color: var(--success-600);
}

.confirmation-icon svg {
  width: var(--space-8);
  height: var(--space-8);
}

.confirmation-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  margin-bottom: var(--space-2);
}

.confirmation-description {
  font-size: var(--text-base);
  color: var(--gray-600);
  line-height: var(--leading-relaxed);
}

.confirmation-details {
  margin-top: var(--space-6);
  padding: var(--space-4);
  background-color: var(--gray-50);
  border-radius: var(--radius-lg);
  text-align: left;
}

.confirmation-detail-row {
  display: flex;
  justify-content: space-between;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--gray-200);
}

.confirmation-detail-row:last-child {
  border-bottom: none;
}

.confirmation-detail-label {
  font-size: var(--text-sm);
  color: var(--gray-600);
}

.confirmation-detail-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}
```

---

## 4.2 Post/Complete Confirmation Dialog

```html
<div class="modal confirmation-modal" role="alertdialog">
  <div class="modal-content" style="max-width: 500px;">

    <div class="confirmation-header confirmation-header-success">
      <div class="confirmation-icon">
        <CheckCircleIcon />
      </div>
    </div>

    <div class="modal-body text-center">
      <h2 class="confirmation-title">Complete Pending Transfer?</h2>
      <p class="confirmation-description">
        This will finalize transfer <strong>#500...123</strong> and move funds from the source to destination account.
      </p>

      <div class="confirmation-details">
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">From</span>
          <span class="confirmation-detail-value">#100...001</span>
        </div>
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">To</span>
          <span class="confirmation-detail-value">#200...002</span>
        </div>
        <div class="confirmation-detail-row">
          <span class="confirmation-detail-label">Amount</span>
          <span class="confirmation-detail-value">$10,000.00</span>
        </div>
      </div>
    </div>

    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">
        Cancel
      </button>
      <button class="btn btn-success">
        <CheckIcon />
        Complete Transfer
      </button>
    </div>

  </div>
</div>
```

---

# 5. Toast Notifications

## 5.1 Toast Container & Positioning

```html
<!-- Toast Container (fixed position) -->
<div class="toast-container toast-container-top-right">
  <!-- Toasts appear here -->
</div>
```

```css
.toast-container {
  position: fixed;
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 400px;
  padding: var(--space-4);
}

.toast-container-top-right {
  top: 0;
  right: 0;
}

.toast-container-top-left {
  top: 0;
  left: 0;
}

.toast-container-bottom-right {
  bottom: 0;
  right: 0;
}

.toast-container-bottom-left {
  bottom: 0;
  left: 0;
}
```

## 5.2 Toast Variants

```html
<!-- Success Toast -->
<div class="toast toast-success" role="alert">
  <div class="toast-icon">
    <CheckCircleIcon />
  </div>
  <div class="toast-content">
    <div class="toast-title">Account Created</div>
    <div class="toast-description">Account #100...001 has been created successfully</div>
  </div>
  <button class="toast-close" aria-label="Close">
    <XIcon />
  </button>
</div>

<!-- Error Toast -->
<div class="toast toast-error" role="alert">
  <div class="toast-icon">
    <XCircleIcon />
  </div>
  <div class="toast-content">
    <div class="toast-title">Transfer Failed</div>
    <div class="toast-description">Insufficient funds in source account</div>
  </div>
  <button class="toast-close" aria-label="Close">
    <XIcon />
  </button>
</div>

<!-- Warning Toast -->
<div class="toast toast-warning" role="alert">
  <div class="toast-icon">
    <AlertTriangleIcon />
  </div>
  <div class="toast-content">
    <div class="toast-title">Transfer Expiring Soon</div>
    <div class="toast-description">Pending transfer #500...123 expires in 5 minutes</div>
  </div>
  <button class="toast-close" aria-label="Close">
    <XIcon />
  </button>
</div>

<!-- Info Toast -->
<div class="toast toast-info" role="alert">
  <div class="toast-icon">
    <InfoIcon />
  </div>
  <div class="toast-content">
    <div class="toast-title">System Maintenance</div>
    <div class="toast-description">Scheduled maintenance tonight at 2:00 AM</div>
  </div>
  <button class="toast-close" aria-label="Close">
    <XIcon />
  </button>
</div>
```

### Styles

```css
.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  border: 1px solid transparent;
  animation: slideInRight var(--duration-medium) var(--ease-spring);
  min-width: 320px;
}

.toast-success {
  border-color: var(--success-200);
}

.toast-error {
  border-color: var(--error-200);
}

.toast-warning {
  border-color: var(--warning-200);
}

.toast-info {
  border-color: var(--info-200);
}

.toast-icon {
  flex-shrink: 0;
  width: var(--space-5);
  height: var(--space-5);
}

.toast-success .toast-icon {
  color: var(--success-600);
}

.toast-error .toast-icon {
  color: var(--error-600);
}

.toast-warning .toast-icon {
  color: var(--warning-600);
}

---

> **Navigation**: [← Previous](07-MULTI-TRANSFER-FORMS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](09-ADVANCED-FEATURES.md)
