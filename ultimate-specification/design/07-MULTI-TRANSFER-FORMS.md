# Multi-Transfer Forms (Deprecated Simple, Use Best)

> **Navigation**: [← Previous](06-PAGES-TRANSFERS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](08-UTILITY-PAGES.md)

---

## Contents

- Multi-Step Wizard (deprecated)
- Multi-Debit
- Multi-Credit
- Multi-Debit-Credit

---

# TigerBeetle Dashboard - Ultimate UI Specification (Part 3)
## Remaining Pages & Forms

> **Continuation of:** DASHBOARD_DESIGN_ULTIMATE_PART2.md
>
> **This file covers:** Create Transfer, Multi-Transfer Forms, Utilities, Modals

---

## Table of Contents

1. [Create Transfer (Multi-Step)](#1-create-transfer-multi-step) **⚠️ DEPRECATED - See BEST file for simple form**
2. [Multi-Transfer Forms](#2-multi-transfer-forms)
3. [Utility Pages](#3-utility-pages)
4. [All Confirmation Dialogs](#4-all-confirmation-dialogs)
5. [Toast Notifications](#5-toast-notifications)
6. [Loading & Empty States](#6-loading--empty-states)
7. [Advanced Features](#7-advanced-features) **✨ NEW - 9 components added**
   - Transfer Templates
   - Notification Center
   - Recent Activity Stream
   - Account Balance Card
   - Account Flags Display
   - Expandable Table Rows
   - Advanced Filter Builder
   - Batch Upload Interface
   - Mobile Swipe Actions

---

# 1. Create Transfer (Multi-Step)

## 4.7 Create Transfer Modal

### Purpose
Create a new transfer with step-by-step guidance and validation.

> **⚠️ DEPRECATION NOTE:**
> This multi-step wizard approach is **optional**. For production implementation, prefer the **simple single-form approach** shown in DASHBOARD_WIREFRAMES_BEST.md (Section 4.4 - Create Transfer Form).
>
> **Reason:** Simpler UX, faster implementation, aligns with API capabilities. The multi-step wizard adds complexity without significant UX benefit for this use case.

### Trigger
- Click "Create Transfer" button
- Press ⌘⇧T (keyboard shortcut)
- From command palette

### Multi-Step Flow
```
Step 1: Transfer Type Selection
  ↓
Step 2: Account & Amount Details
  ↓
Step 3: Review & Confirm
  ↓
Success / Error
```

---

### Step 1: Transfer Type Selection

```html
<!-- Modal Backdrop -->
<div class="modal-backdrop"></div>

<!-- Modal -->
<div class="modal" role="dialog">
  <div class="modal-content" style="max-width: 700px;">

    <!-- Header -->
    <div class="modal-header">
      <div>
        <h2 class="modal-title">Create Transfer</h2>
        <p class="modal-subtitle">Step 1 of 3: Select Transfer Type</p>
      </div>
      <button class="btn-icon btn-ghost" aria-label="Close">
        <XIcon />
      </button>
    </div>

    <!-- Progress Indicator -->
    <div class="modal-progress">
      <div class="progress-steps">
        <div class="progress-step progress-step-active">
          <div class="progress-step-circle">1</div>
          <div class="progress-step-label">Type</div>
        </div>
        <div class="progress-step-line progress-step-line-inactive"></div>
        <div class="progress-step">
          <div class="progress-step-circle">2</div>
          <div class="progress-step-label">Details</div>
        </div>
        <div class="progress-step-line progress-step-line-inactive"></div>
        <div class="progress-step">
          <div class="progress-step-circle">3</div>
          <div class="progress-step-label">Review</div>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="modal-body">
      <div class="transfer-type-grid">

        <!-- Simple Transfer -->
        <button class="transfer-type-card" onclick="selectType('simple')">
          <div class="transfer-type-icon transfer-type-icon-primary">
            <ZapIcon />
          </div>
          <h3 class="transfer-type-title">Simple Transfer</h3>
          <p class="transfer-type-description">
            Immediate, one-time transfer between two accounts.
            Completes instantly.
          </p>
          <div class="transfer-type-features">
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Instant settlement</span>
            </div>
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Single step</span>
            </div>
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Most common</span>
            </div>
          </div>
          <div class="transfer-type-footer">
            <span class="badge badge-primary">Recommended</span>
          </div>
        </button>

        <!-- Pending Transfer -->
        <button class="transfer-type-card" onclick="selectType('pending')">
          <div class="transfer-type-icon transfer-type-icon-warning">
            <ClockIcon />
          </div>
          <h3 class="transfer-type-title">Pending Transfer</h3>
          <p class="transfer-type-description">
            Two-phase commit. Reserve funds now, complete later.
            Requires manual completion before timeout.
          </p>
          <div class="transfer-type-features">
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Reserve funds</span>
            </div>
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Complete later</span>
            </div>
            <div class="transfer-type-feature">
              <ClockIcon />
              <span>Timeout protection</span>
            </div>
          </div>
          <div class="transfer-type-footer">
            <span class="badge badge-outline">Advanced</span>
          </div>
        </button>

        <!-- Linked Transfer -->
        <button class="transfer-type-card" onclick="selectType('linked')">
          <div class="transfer-type-icon transfer-type-icon-info">
            <LinkIcon />
          </div>
          <h3 class="transfer-type-title">Linked Transfer</h3>
          <p class="transfer-type-description">
            Atomic transfer linked to another pending transfer.
            Both complete together or both fail.
          </p>
          <div class="transfer-type-features">
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Atomic execution</span>
            </div>
            <div class="transfer-type-feature">
              <CheckIcon />
              <span>Multi-party</span>
            </div>
            <div class="transfer-type-feature">
              <AlertCircleIcon />
              <span>Requires pending ID</span>
            </div>
          </div>
          <div class="transfer-type-footer">
            <span class="badge badge-outline">Expert</span>
          </div>
        </button>

      </div>
    </div>

    <!-- Footer -->
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">
        Cancel
      </button>
      <button class="btn btn-primary" disabled>
        Next: Enter Details →
      </button>
    </div>

  </div>
</div>
```

---

### Step 2: Account & Amount Details

```html
<div class="modal" role="dialog">
  <div class="modal-content" style="max-width: 700px;">

    <!-- Header -->
    <div class="modal-header">
      <div>
        <h2 class="modal-title">Create Transfer</h2>
        <p class="modal-subtitle">Step 2 of 3: Enter Transfer Details</p>
      </div>
      <button class="btn-icon btn-ghost" aria-label="Close">
        <XIcon />
      </button>
    </div>

    <!-- Progress Indicator -->
    <div class="modal-progress">
      <div class="progress-steps">
        <div class="progress-step progress-step-complete">
          <div class="progress-step-circle">
            <CheckIcon />
          </div>
          <div class="progress-step-label">Type</div>
        </div>
        <div class="progress-step-line progress-step-line-active"></div>
        <div class="progress-step progress-step-active">
          <div class="progress-step-circle">2</div>
          <div class="progress-step-label">Details</div>
        </div>
        <div class="progress-step-line progress-step-line-inactive"></div>
        <div class="progress-step">
          <div class="progress-step-circle">3</div>
          <div class="progress-step-label">Review</div>
        </div>
      </div>
    </div>

    <!-- Body -->
    <form class="modal-body" id="transfer-form">

      <!-- Type Indicator -->
      <div class="selected-type-indicator">
        <div class="selected-type-icon">
          <ZapIcon />
        </div>
        <div>
          <div class="selected-type-title">Simple Transfer</div>
          <div class="selected-type-description">Immediate settlement</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" onclick="goToStep(1)">
          Change
        </button>
      </div>

      <!-- From Account (Debit) -->
      <div class="input-group">
        <label for="debit-account" class="input-label">
          From Account (Debit)
          <span class="input-required">*</span>
        </label>

        <!-- Account Search/Select Combobox -->
        <div class="account-select-wrapper">
          <div class="input-wrapper">
            <SearchIcon class="input-icon-left" />
            <input
              id="debit-account"
              type="text"
              class="input input-with-icon-left"
              placeholder="Search or enter account ID..."
              autocomplete="off"
              required
            />
            <button
              type="button"
              class="input-addon-right-btn"
              title="Recent accounts">
              <ClockIcon />
            </button>
          </div>

          <!-- Dropdown Results -->
          <div class="account-select-dropdown">
            <div class="account-select-section">
              <div class="account-select-section-title">Recent</div>
              <button
                type="button"
                class="account-select-option"
                onclick="selectAccount('debit', '1000000000000001')">
                <div class="account-select-option-id">#1000000000000001</div>
                <div class="account-select-option-meta">
                  <span class="badge badge-outline">Ledger 1</span>
                  <span class="badge badge-outline">Code 100</span>
                  <span class="account-select-balance">Balance: $50,000</span>
                </div>
              </button>
              <button
                type="button"
                class="account-select-option"
                onclick="selectAccount('debit', '1000000000000002')">
                <div class="account-select-option-id">#1000000000000002</div>
                <div class="account-select-option-meta">
                  <span class="badge badge-outline">Ledger 1</span>
                  <span class="badge badge-outline">Code 100</span>
                  <span class="account-select-balance">Balance: $30,000</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- Selected Account Preview -->
        <div class="selected-account-card" style="display: none;">
          <div class="selected-account-header">
            <div class="selected-account-id">#1000000000000001</div>
            <button
              type="button"
              class="btn btn-ghost btn-xs"
              onclick="clearAccount('debit')">
              Change
            </button>
          </div>
          <div class="selected-account-details">
            <div class="selected-account-detail">
              <span class="selected-account-label">Ledger</span>
              <span class="badge badge-outline">1</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Code</span>
              <span class="badge badge-outline">100</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Available Balance</span>
              <span class="selected-account-balance">$50,000.00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- To Account (Credit) -->
      <div class="input-group">
        <label for="credit-account" class="input-label">
          To Account (Credit)
          <span class="input-required">*</span>
        </label>

        <div class="account-select-wrapper">
          <div class="input-wrapper">
            <SearchIcon class="input-icon-left" />
            <input
              id="credit-account"
              type="text"
              class="input input-with-icon-left"
              placeholder="Search or enter account ID..."
              autocomplete="off"
              required
            />
          </div>
        </div>

        <!-- Selected Account Preview -->
        <div class="selected-account-card" style="display: none;">
          <div class="selected-account-header">
            <div class="selected-account-id">#2000000000000002</div>
            <button
              type="button"
              class="btn btn-ghost btn-xs"
              onclick="clearAccount('credit')">
              Change
            </button>
          </div>
          <div class="selected-account-details">
            <div class="selected-account-detail">
              <span class="selected-account-label">Ledger</span>
              <span class="badge badge-outline">1</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Code</span>
              <span class="badge badge-outline">200</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Current Balance</span>
              <span class="selected-account-balance">$25,000.00</span>
            </div>
          </div>
        </div>

        <!-- Ledger Mismatch Warning -->
        <div class="alert alert-warning" style="display: none;">
          <AlertTriangleIcon class="alert-icon" />
          <div class="alert-content">
            <strong>Ledger Mismatch</strong>
            <div class="text-sm">
              Source account is in Ledger 1, but destination is in Ledger 2.
              Transfers must be within the same ledger.
            </div>
          </div>
        </div>
      </div>

      <!-- Amount -->
      <div class="input-group">
        <label for="amount" class="input-label">
          Amount
          <span class="input-required">*</span>
        </label>

        <div class="amount-input-wrapper">
          <div class="input-wrapper">
            <span class="input-addon-left">$</span>
            <input
              id="amount"
              type="text"
              class="input input-with-addon-left input-amount"
              placeholder="0.00"
              pattern="[0-9,]*\.?[0-9]{0,2}"
              required
              oninput="validateAmount(this)"
            />
          </div>

          <!-- Quick Amount Buttons -->
          <div class="quick-amount-buttons">
            <button type="button" class="btn btn-secondary btn-xs" onclick="setAmount(1000)">
              $1,000
            </button>
            <button type="button" class="btn btn-secondary btn-xs" onclick="setAmount(5000)">
              $5,000
            </button>
            <button type="button" class="btn btn-secondary btn-xs" onclick="setAmount(10000)">
              $10,000
            </button>
            <button type="button" class="btn btn-secondary btn-xs" onclick="setAmountMax()">
              Max: $50,000
            </button>
          </div>
        </div>

        <!-- Amount in cents display -->
        <span class="input-hint">
          Amount in cents: <code class="amount-cents">0</code>
        </span>

        <!-- Balance validation -->
        <div class="balance-validation" style="display: none;">
          <div class="balance-validation-bar">
            <div class="balance-validation-fill" style="width: 20%;"></div>
          </div>
          <div class="balance-validation-text">
            $10,000 of $50,000 available (20%)
          </div>
        </div>

        <!-- Warning for large amount -->
        <div class="alert alert-warning" style="display: none;">
          <AlertTriangleIcon class="alert-icon" />
          <div class="alert-content">
            <strong>Large Transfer</strong>
            <div class="text-sm">
              This amount exceeds 20% of the source account balance.
            </div>
          </div>
        </div>

        <!-- Error for insufficient funds -->
        <div class="alert alert-error" style="display: none;">
          <AlertCircleIcon class="alert-icon" />
          <div class="alert-content">
            <strong>Insufficient Funds</strong>
            <div class="text-sm">
              Available balance: $50,000. You're trying to transfer $60,000.
            </div>
          </div>
        </div>
      </div>

      <!-- Ledger & Code (auto-filled from accounts) -->
      <div class="input-group-row">
        <div class="input-group">
          <label for="ledger" class="input-label">
            Ledger
            <span class="input-required">*</span>
          </label>
          <select id="ledger" class="select" required disabled>
            <option value="1">Ledger 1</option>
          </select>
          <span class="input-hint">
            Auto-filled from selected accounts
          </span>
        </div>

        <div class="input-group">
          <label for="code" class="input-label">
            Code
            <span class="input-required">*</span>
          </label>
          <select id="code" class="select" required>
            <option value="">Select code...</option>
            <option value="1">Code 1</option>
            <option value="2">Code 2</option>
          </select>
        </div>
      </div>

      <!-- Advanced Options (Collapsible) -->
      <div class="collapsible-section">
        <button
          type="button"
          class="collapsible-trigger"
          onclick="toggleAdvanced()"
          aria-expanded="false">
          <ChevronRightIcon class="collapsible-icon" />
          Advanced Options
        </button>

        <div class="collapsible-content">

          <!-- Pending Options (only if pending type selected) -->
          <div class="pending-options">
            <div class="input-group">
              <label for="timeout" class="input-label">
                Timeout (seconds)
              </label>
              <div class="input-wrapper">
                <input
                  id="timeout"
                  type="number"
                  class="input"
                  placeholder="3600"
                  min="1"
                  value="3600"
                />
                <span class="input-addon-right">seconds</span>
              </div>
              <span class="input-hint">
                Transfer will void if not completed within this time.
                Default: 3600s (1 hour)
              </span>

              <!-- Timeout presets -->
              <div class="timeout-presets">
                <button type="button" class="btn btn-ghost btn-xs" onclick="setTimeout(300)">
                  5 min
                </button>
                <button type="button" class="btn btn-ghost btn-xs" onclick="setTimeout(1800)">
                  30 min
                </button>
                <button type="button" class="btn btn-ghost btn-xs" onclick="setTimeout(3600)">
                  1 hour
                </button>
                <button type="button" class="btn btn-ghost btn-xs" onclick="setTimeout(86400)">
                  24 hours
                </button>
              </div>
            </div>
          </div>

          <!-- Linked Transfer Options (only if linked type) -->
          <div class="linked-options" style="display: none;">
            <div class="input-group">
              <label for="pending-id" class="input-label">
                Pending Transfer ID
                <span class="input-required">*</span>
              </label>
              <input
                id="pending-id"
                type="text"
                class="input input-mono"
                placeholder="Enter pending transfer ID to link to..."
              />
              <span class="input-hint">
                This transfer will be atomically linked to the pending transfer
              </span>
            </div>
          </div>

          <!-- Flags -->
          <div class="input-group">
            <label class="input-label">Additional Flags</label>
            <div class="checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" class="checkbox" name="flags" value="balancing_debit" />
                <span class="checkbox-text">
                  <strong>balancing_debit</strong>
                  <span class="text-xs text-gray-500 block">
                    Mark as balancing debit (for accounting)
                  </span>
                </span>
              </label>

              <label class="checkbox-label">
                <input type="checkbox" class="checkbox" name="flags" value="balancing_credit" />
                <span class="checkbox-text">
                  <strong>balancing_credit</strong>
                  <span class="text-xs text-gray-500 block">
                    Mark as balancing credit (for accounting)
                  </span>
                </span>
              </label>
            </div>
          </div>

          <!-- User Data -->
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
            />
          </div>

        </div>
      </div>

    </form>

    <!-- Footer -->
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="goToStep(1)">
        ← Back
      </button>
      <button class="btn btn-primary" onclick="goToStep(3)">
        Next: Review →
      </button>
    </div>

  </div>
</div>
```

---

### Step 3: Review & Confirm

```html
<div class="modal" role="dialog">
  <div class="modal-content" style="max-width: 700px;">

    <!-- Header -->
    <div class="modal-header">
      <div>
        <h2 class="modal-title">Create Transfer</h2>
        <p class="modal-subtitle">Step 3 of 3: Review & Confirm</p>
      </div>
      <button class="btn-icon btn-ghost" aria-label="Close">
        <XIcon />
      </button>
    </div>

    <!-- Progress Indicator -->
    <div class="modal-progress">
      <div class="progress-steps">
        <div class="progress-step progress-step-complete">
          <div class="progress-step-circle">
            <CheckIcon />
          </div>
          <div class="progress-step-label">Type</div>
        </div>
        <div class="progress-step-line progress-step-line-complete"></div>
        <div class="progress-step progress-step-complete">
          <div class="progress-step-circle">
            <CheckIcon />
          </div>
          <div class="progress-step-label">Details</div>
        </div>
        <div class="progress-step-line progress-step-line-active"></div>
        <div class="progress-step progress-step-active">
          <div class="progress-step-circle">3</div>
          <div class="progress-step-label">Review</div>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="modal-body">

      <!-- Transfer Summary Card -->
      <div class="transfer-summary-card">
        <div class="transfer-summary-header">
          <div class="transfer-summary-type">
            <ZapIcon />
            <span>Simple Transfer</span>
          </div>
          <button class="btn btn-ghost btn-xs" onclick="goToStep(2)">
            Edit
          </button>
        </div>

        <!-- Visual Flow -->
        <div class="transfer-flow-visual">
          <div class="transfer-flow-account-card">
            <div class="transfer-flow-label">From (Debit)</div>
            <div class="transfer-flow-account-id">#1000000000000001</div>
            <div class="transfer-flow-account-meta">
              <span class="badge badge-outline">Ledger 1</span>
              <span class="badge badge-outline">Code 100</span>
            </div>
            <div class="transfer-flow-balance">
              <div class="transfer-flow-balance-label">Current Balance</div>
              <div class="transfer-flow-balance-value">$50,000.00</div>
            </div>
            <div class="transfer-flow-balance transfer-flow-balance-after">
              <div class="transfer-flow-balance-label">After Transfer</div>
              <div class="transfer-flow-balance-value transfer-flow-balance-decrease">
                $40,000.00
                <span class="transfer-flow-balance-change">−$10,000</span>
              </div>
            </div>
          </div>

          <div class="transfer-flow-arrow-large">
            <div class="transfer-flow-amount">
              <div class="transfer-flow-amount-value">$10,000.00</div>
              <div class="transfer-flow-amount-label">Transfer Amount</div>
            </div>
            <ArrowRightIcon />
          </div>

          <div class="transfer-flow-account-card">
            <div class="transfer-flow-label">To (Credit)</div>
            <div class="transfer-flow-account-id">#2000000000000002</div>
            <div class="transfer-flow-account-meta">
              <span class="badge badge-outline">Ledger 1</span>
              <span class="badge badge-outline">Code 200</span>
            </div>
            <div class="transfer-flow-balance">
              <div class="transfer-flow-balance-label">Current Balance</div>
              <div class="transfer-flow-balance-value">$25,000.00</div>
            </div>
            <div class="transfer-flow-balance transfer-flow-balance-after">
              <div class="transfer-flow-balance-label">After Transfer</div>
              <div class="transfer-flow-balance-value transfer-flow-balance-increase">
                $35,000.00
                <span class="transfer-flow-balance-change">+$10,000</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Transfer Details Grid -->
        <div class="transfer-details-grid">
          <div class="transfer-detail-item">
            <div class="transfer-detail-label">Ledger</div>
            <div class="transfer-detail-value">
              <span class="badge badge-outline">1</span>
            </div>
          </div>

          <div class="transfer-detail-item">
            <div class="transfer-detail-label">Code</div>
            <div class="transfer-detail-value">
              <span class="badge badge-outline">1</span>
            </div>
          </div>

          <div class="transfer-detail-item">
            <div class="transfer-detail-label">Type</div>
            <div class="transfer-detail-value">
              <span class="badge badge-success">Simple (Immediate)</span>
            </div>
          </div>

          <div class="transfer-detail-item">
            <div class="transfer-detail-label">Settlement</div>
            <div class="transfer-detail-value">
              <CheckCircleIcon class="text-success" />
              Instant
            </div>
          </div>
        </div>

      </div>

      <!-- Important Notice -->
      <div class="alert alert-info">
        <InfoIcon class="alert-icon" />
        <div class="alert-content">
          <strong>Transfer will complete immediately</strong>
          <div class="text-sm">
            This is a simple transfer. Funds will be moved instantly and cannot be reversed.
            Please verify all details before confirming.
          </div>
        </div>
      </div>

      <!-- JSON Preview (Collapsible) -->
      <div class="collapsible-section">
        <button
          type="button"
          class="collapsible-trigger"
          onclick="toggleJSON()"
          aria-expanded="false">
          <ChevronRightIcon class="collapsible-icon" />
          View JSON Request
        </button>

        <div class="collapsible-content">
          <div class="code-block-wrapper">
            <button
              class="code-block-copy"
              onclick="copyJSON()"
              title="Copy JSON">
              <CopyIcon />
            </button>
            <pre class="code-block"><code class="language-json">{
  "debit_account_id": "1000000000000001",
  "credit_account_id": "2000000000000002",
  "amount": "1000000000",
  "ledger": 1,
  "code": 1,
  "flags": []
}</code></pre>
          </div>
        </div>
      </div>

    </div>

    <!-- Footer -->
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="goToStep(2)">
        ← Back
      </button>
      <button class="btn btn-primary btn-lg" onclick="submitTransfer()">
        <CheckIcon />
        Confirm & Create Transfer
      </button>
    </div>

  </div>
</div>
```

---

### Styles for Multi-Step Form

```css
.modal-progress {
  padding: var(--space-6);
  border-bottom: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}

.progress-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.progress-step-circle {
  width: var(--space-10);
  height: var(--space-10);
  border-radius: var(--radius-full);
  background-color: var(--gray-200);
  color: var(--gray-500);
  border: 2px solid var(--gray-300);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-semibold);
  font-size: var(--text-sm);
  transition: var(--transition-all);
}

.progress-step-active .progress-step-circle {
  background-color: var(--primary-600);
  color: white;
  border-color: var(--primary-600);
  box-shadow: var(--shadow-primary);
}

.progress-step-complete .progress-step-circle {
  background-color: var(--success-500);
  color: white;
  border-color: var(--success-500);
}

.progress-step-complete .progress-step-circle svg {
  width: var(--space-5);
  height: var(--space-5);
}

.progress-step-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
}

.progress-step-active .progress-step-label {
  color: var(--primary-700);
  font-weight: var(--font-semibold);
}

.progress-step-complete .progress-step-label {
  color: var(--success-700);
}

.progress-step-line {
  width: 80px;
  height: 2px;
  background-color: var(--gray-300);
  transition: var(--transition-all);
}

.progress-step-line-active {
  background: linear-gradient(90deg, var(--success-500) 0%, var(--primary-600) 100%);
}

.progress-step-line-complete {
  background-color: var(--success-500);
}

.progress-step-line-inactive {
  background-color: var(--gray-300);
}

/* Transfer Type Cards */
.transfer-type-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-4);
}

.transfer-type-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-xl);
  background-color: white;
  cursor: pointer;
  transition: var(--transition-all);
  text-align: left;
}

.transfer-type-card:hover {
  border-color: var(--primary-500);
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.transfer-type-card:focus {
  outline: none;
  border-color: var(--primary-600);
  box-shadow: var(--shadow-primary);
}

.transfer-type-icon {
  width: var(--space-14);
  height: var(--space-14);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-2);
}

.transfer-type-icon svg {
  width: var(--space-7);
  height: var(--space-7);
}

.transfer-type-icon-primary {
  background: linear-gradient(135deg, var(--primary-400) 0%, var(--primary-600) 100%);
  color: white;
}

.transfer-type-icon-warning {
  background: linear-gradient(135deg, var(--warning-400) 0%, var(--warning-600) 100%);
  color: white;
}

.transfer-type-icon-info {
  background: linear-gradient(135deg, var(--info-400) 0%, var(--info-600) 100%);
  color: white;
}

.transfer-type-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  margin-bottom: var(--space-2);
}

.transfer-type-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-4);
}

.transfer-type-features {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.transfer-type-feature {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--gray-700);
}

.transfer-type-feature svg {
  width: var(--space-4);
  height: var(--space-4);
  color: var(--success-600);
}

.transfer-type-footer {
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid var(--gray-200);
}

/* Selected Type Indicator */
.selected-type-indicator {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background-color: var(--primary-50);
  border: 1px solid var(--primary-200);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-6);
}

.selected-type-icon {
  width: var(--space-12);
  height: var(--space-12);
  border-radius: var(--radius-lg);
  background-color: var(--primary-600);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selected-type-icon svg {
  width: var(--space-6);
  height: var(--space-6);
}

.selected-type-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--primary-900);
  margin-bottom: var(--space-1);
}

.selected-type-description {
  font-size: var(--text-sm);
  color: var(--primary-700);
}

/* Account Select Dropdown */
.account-select-wrapper {
  position: relative;
}

.account-select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: var(--space-1);
  background-color: white;
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  max-height: 300px;
  overflow-y: auto;
  z-index: var(--z-dropdown);
  display: none;
}

.account-select-dropdown.show {
  display: block;
  animation: slideInUp var(--duration-fast) var(--ease-out);
}

.account-select-section {
  padding: var(--space-2);
}

.account-select-section-title {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.account-select-option {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  border: none;
  background: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-colors);
  text-align: left;
}

.account-select-option:hover {
  background-color: var(--gray-100);
}

.account-select-option-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-900);
}

.account-select-option-meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.account-select-balance {
  font-size: var(--text-xs);
  color: var(--gray-600);
  margin-left: auto;
}

/* Selected Account Card */
.selected-account-card {
  padding: var(--space-4);
  background-color: var(--success-50);
  border: 1px solid var(--success-200);
  border-radius: var(--radius-lg);
  margin-top: var(--space-2);
}

.selected-account-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}

.selected-account-id {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--success-900);
}

.selected-account-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
}

.selected-account-detail {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.selected-account-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--success-700);
  text-transform: uppercase;
}

.selected-account-balance {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--success-900);
}

/* Amount Input */
.amount-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.input-amount {
  font-family: var(--font-mono);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
}

.quick-amount-buttons {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.amount-cents {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--gray-700);
  background-color: var(--gray-100);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
}

.balance-validation {
  margin-top: var(--space-2);
}

.balance-validation-bar {
  width: 100%;
  height: var(--space-2);
  background-color: var(--gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: var(--space-2);
}

.balance-validation-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--success-500) 0%, var(--success-600) 100%);
  border-radius: var(--radius-full);
  transition: width var(--duration-medium) var(--ease-out);
}

.balance-validation-text {
  font-size: var(--text-xs);
  color: var(--gray-600);
  text-align: center;
}

/* Input Group Row */
.input-group-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

/* Transfer Summary Card */
.transfer-summary-card {
  padding: var(--space-6);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-4);
}

.transfer-summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-6);
}

.transfer-summary-type {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.transfer-summary-type svg {
  width: var(--space-5);
  height: var(--space-5);
  color: var(--primary-600);
}

/* Transfer Flow Visual */
.transfer-flow-visual {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: var(--space-6);
  margin-bottom: var(--space-6);
}

.transfer-flow-account-card {
  padding: var(--space-4);
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.transfer-flow-label {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.transfer-flow-account-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.transfer-flow-account-meta {
  display: flex;
  gap: var(--space-2);
}

.transfer-flow-balance {
  padding-top: var(--space-3);
  border-top: 1px solid var(--gray-200);
}

.transfer-flow-balance-after {
  background-color: var(--gray-50);
  padding: var(--space-2);
  border-radius: var(--radius-sm);
  border-top: none;
}

.transfer-flow-balance-label {
  font-size: var(--text-xs);
  color: var(--gray-600);
  margin-bottom: var(--space-1);
}

.transfer-flow-balance-value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.transfer-flow-balance-decrease {
  color: var(--error-600);
}

.transfer-flow-balance-increase {
  color: var(--success-600);
}

.transfer-flow-balance-change {
  font-size: var(--text-xs);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
}

.transfer-flow-balance-decrease .transfer-flow-balance-change {
  background-color: var(--error-100);
  color: var(--error-700);
}

.transfer-flow-balance-increase .transfer-flow-balance-change {
  background-color: var(--success-100);
  color: var(--success-700);
}

.transfer-flow-arrow-large {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
}

.transfer-flow-amount {
  text-align: center;
  padding: var(--space-3);
  background-color: var(--primary-50);
  border-radius: var(--radius-lg);
}

.transfer-flow-amount-value {
  font-family: var(--font-mono);
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--primary-900);
  margin-bottom: var(--space-1);
}

.transfer-flow-amount-label {
  font-size: var(--text-xs);
  color: var(--primary-700);
}

.transfer-flow-arrow-large svg {
  width: var(--space-8);
  height: var(--space-8);
  color: var(--primary-600);
}

.transfer-details-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}

.transfer-detail-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.transfer-detail-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
  text-transform: uppercase;
}

.transfer-detail-value {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-sm);
  color: var(--gray-900);
}

.transfer-detail-value svg {
  width: var(--space-4);
  height: var(--space-4);
}

.text-success {
  color: var(--success-600);
}

/* Code Block Wrapper */
.code-block-wrapper {
  position: relative;
}

.code-block-copy {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  padding: var(--space-2);
  background-color: var(--gray-700);
  border: none;
  border-radius: var(--radius-sm);
  color: var(--gray-300);
  cursor: pointer;
  transition: var(--transition-all);
  z-index: 1;
}

.code-block-copy:hover {
  background-color: var(--gray-600);
  color: white;
}

.code-block-copy svg {
  width: var(--space-4);
  height: var(--space-4);
}

.timeout-presets {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-top: var(--space-2);
}

.input-addon-right {
  position: absolute;
  right: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  font-size: var(--text-sm);
  color: var(--gray-500);
  pointer-events: none;
}
```

---

### APIs Used

```javascript
// Search accounts (debounced 300ms)
GET /accounts?id[$contains]={searchTerm}&limit=10

// Get account details (for balance check)
GET /accounts/:id

// Create transfer
POST /transfers
// Body:
{
  "debit_account_id": "1000000000000001",
  "credit_account_id": "2000000000000002",
  "amount": "1000000000", // cents
  "ledger": 1,
  "code": 1,
  "flags": ["pending"], // optional
  "timeout": 3600, // optional, only for pending
  "pending_id": "...", // optional, only for linked
  "user_data_128": "0x...", // optional
  "user_data_64": "0x...", // optional
  "user_data_32": "0x..." // optional
}
```

---

# 2. Multi-Transfer Forms

## 4.8 Multi-Debit Transfer

### Purpose
Create a transfer where multiple accounts (debits) pay to one account (credit).

### Use Case
- Split bill: Bob + Carol + Dave pay Alice
- Group contribution to shared account

### Layout

```html
<div class="page">
  <!-- Page Header -->
  <div class="page-header">
    <div>
      <h1 class="page-title">Multi-Debit Transfer</h1>
      <p class="page-description">Multiple accounts → One account</p>
    </div>
  </div>

  <!-- Form Card -->
  <div class="card" style="max-width: 900px; margin: 0 auto;">
    <form class="card-body">

      <!-- Visual Diagram -->
      <div class="multi-transfer-diagram">
        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">
            Debit Accounts (Sources)
          </div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account">A</div>
            <div class="multi-transfer-diagram-account">B</div>
            <div class="multi-transfer-diagram-account">C</div>
          </div>
        </div>

        <div class="multi-transfer-diagram-arrow">
          <ArrowRightIcon />
          <div class="multi-transfer-diagram-arrow-label">Transfer</div>
        </div>

        <div class="multi-transfer-diagram-section">
          <div class="multi-transfer-diagram-label">
            Credit Account (Destination)
          </div>
          <div class="multi-transfer-diagram-accounts">
            <div class="multi-transfer-diagram-account multi-transfer-diagram-account-primary">
              D
            </div>
          </div>
        </div>
      </div>

      <!-- Destination (Credit) Account -->
      <div class="input-group">
        <label class="input-label">
          Destination Account (Credit)
          <span class="input-required">*</span>
        </label>
        <p class="input-description">
          The single account that will receive funds from all source accounts.
        </p>

        <div class="account-select-wrapper">
          <div class="input-wrapper">
            <SearchIcon class="input-icon-left" />
            <input
              type="text"
              class="input input-with-icon-left"
              placeholder="Search or enter account ID..."
              required
            />
          </div>
        </div>

        <!-- Selected Destination -->
        <div class="selected-account-card">
          <div class="selected-account-header">
            <div class="selected-account-id">#2000000000000001</div>
            <button type="button" class="btn btn-ghost btn-xs">Change</button>
          </div>
          <div class="selected-account-details">
            <div class="selected-account-detail">
              <span class="selected-account-label">Ledger</span>
              <span class="badge badge-outline">1</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Code</span>
              <span class="badge badge-outline">200</span>
            </div>
            <div class="selected-account-detail">
              <span class="selected-account-label">Current Balance</span>
              <span class="selected-account-balance">$10,000.00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Source (Debit) Accounts -->
      <div class="input-group">
        <div class="input-label-row">
          <label class="input-label">
            Source Accounts (Debits)
            <span class="input-required">*</span>
          </label>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            onclick="addDebitRow()">
            <PlusIcon />
            Add Account
          </button>
        </div>
        <p class="input-description">
          Multiple accounts that will send funds to the destination.
        </p>

        <!-- Debit Rows Container -->
        <div class="multi-debit-rows">

          <!-- Debit Row 1 -->
          <div class="multi-debit-row">
            <div class="multi-debit-row-number">1.</div>

            <div class="multi-debit-row-content">
              <!-- Account -->
              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Account</label>
                <div class="account-select-wrapper">
                  <input
                    type="text"
                    class="input input-sm"
                    placeholder="Account ID..."
                    required
                  />
                </div>
                <!-- Mini preview -->
                <div class="multi-debit-row-account-preview">
                  #1000000000000001 • Ledger 1 • Available: $5,000
                </div>
              </div>

              <!-- Amount -->
              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input
                    type="text"
                    class="input input-sm input-with-addon-left"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div class="multi-debit-row-balance-check">
                  <CheckCircleIcon />
                  <span>Within available balance</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              class="btn-icon btn-ghost btn-sm"
              onclick="removeDebitRow(1)"
              title="Remove">
              <TrashIcon />
            </button>
          </div>

          <!-- Debit Row 2 -->
          <div class="multi-debit-row">
            <div class="multi-debit-row-number">2.</div>

            <div class="multi-debit-row-content">
              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Account</label>
                <input
                  type="text"
                  class="input input-sm"
                  placeholder="Account ID..."
                  required
                />
                <div class="multi-debit-row-account-preview">
                  #1000000000000002 • Ledger 1 • Available: $3,000
                </div>
              </div>

              <div class="multi-debit-row-field">
                <label class="multi-debit-row-label">Amount</label>
                <div class="input-wrapper">
                  <span class="input-addon-left">$</span>
                  <input
                    type="text"
                    class="input input-sm input-with-addon-left"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div class="multi-debit-row-balance-check">
                  <CheckCircleIcon />
                  <span>Within available balance</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              class="btn-icon btn-ghost btn-sm"
              onclick="removeDebitRow(2)"
              title="Remove">
              <TrashIcon />
            </button>
          </div>

        </div>

        <!-- Add Row Hint -->
        <div class="multi-debit-add-hint">
          <InfoIcon />
          <span>Add 2-10 source accounts. All must be in the same ledger.</span>
        </div>
      </div>

      <!-- Total Summary -->
      <div class="multi-transfer-summary">
        <div class="multi-transfer-summary-row">
          <span class="multi-transfer-summary-label">Total Debits:</span>
          <span class="multi-transfer-summary-value">$3,000.00</span>
        </div>
        <div class="multi-transfer-summary-row">
          <span class="multi-transfer-summary-label">Number of Accounts:</span>
          <span class="multi-transfer-summary-value">2</span>
        </div>
        <div class="multi-transfer-summary-row">
          <span class="multi-transfer-summary-label">Destination will receive:</span>
          <span class="multi-transfer-summary-value multi-transfer-summary-value-large">
            +$3,000.00
          </span>
        </div>
      </div>

      <!-- Ledger & Code -->
      <div class="input-group-row">
        <div class="input-group">
          <label for="ledger" class="input-label">
            Ledger
            <span class="input-required">*</span>
          </label>
          <select id="ledger" class="select" required>
            <option value="1">Ledger 1</option>
          </select>
        </div>

        <div class="input-group">
          <label for="code" class="input-label">
            Code
            <span class="input-required">*</span>
          </label>
          <select id="code" class="select" required>
            <option value="1">Code 1</option>
          </select>
        </div>
      </div>

      <!-- Preview -->
      <div class="collapsible-section">
        <button
          type="button"
          class="collapsible-trigger"
          aria-expanded="false">
          <ChevronRightIcon class="collapsible-icon" />
          Preview JSON Request
        </button>

        <div class="collapsible-content">
          <pre class="code-block"><code class="language-json">{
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
}</code></pre>
        </div>
      </div>

    </form>

    <div class="card-footer">
      <button type="button" class="btn btn-secondary">
        Cancel
      </button>
      <button type="submit" class="btn btn-primary">
        <CheckIcon />
        Create Multi-Debit Transfer
      </button>
    </div>
  </div>
</div>
```

### Styles

```css
.input-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
  margin-bottom: var(--space-3);
}

.input-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
}

.multi-transfer-diagram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  padding: var(--space-8);
  background-color: var(--gray-50);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
}

.multi-transfer-diagram-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.multi-transfer-diagram-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
}

.multi-transfer-diagram-accounts {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.multi-transfer-diagram-account {
  width: var(--space-12);
  height: var(--space-12);
  border-radius: var(--radius-lg);
  background-color: var(--gray-300);
  color: var(--gray-700);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-bold);
  font-size: var(--text-base);
}

.multi-transfer-diagram-account-primary {
  background-color: var(--primary-600);
  color: white;
  width: var(--space-16);
  height: var(--space-16);
  font-size: var(--text-xl);
}

.multi-transfer-diagram-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  color: var(--gray-500);
}

.multi-transfer-diagram-arrow svg {
  width: var(--space-8);
  height: var(--space-8);
}

.multi-transfer-diagram-arrow-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-600);
}

.multi-debit-rows {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.multi-debit-row {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
}

.multi-debit-row-number {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--gray-400);
  min-width: var(--space-6);
}

.multi-debit-row-content {
  flex: 1;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-4);
}

.multi-debit-row-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.multi-debit-row-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-700);
}

.multi-debit-row-account-preview {
  font-size: var(--text-xs);
  color: var(--gray-600);
  font-family: var(--font-mono);
}

.multi-debit-row-balance-check {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  color: var(--success-600);
}

.multi-debit-row-balance-check svg {
  width: var(--space-3);
  height: var(--space-3);
---

> **Navigation**: [← Previous](06-PAGES-TRANSFERS.md) | [Index](00-DESIGN-INDEX.md) | [Next →](08-UTILITY-PAGES.md)
