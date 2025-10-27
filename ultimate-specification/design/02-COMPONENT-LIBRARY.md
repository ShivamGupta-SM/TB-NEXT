# Complete Component Library (15 components)

> **Navigation**: [← Previous](01-DESIGN-SYSTEM.md) | [Index](00-DESIGN-INDEX.md) | [Next →](03-LAYOUT-NAVIGATION.md)

---

## Contents

- Button
- Input
- Select
- Checkbox
- Radio
- Toggle
- Badge
- Card
- Table
- Modal
- Tooltip
- Spinner
- Skeleton
- Alert
- Progress

---

# 2. Complete Component Library

## 2.1 Button Component

### Variants

#### Primary Button
```html
<!-- Default -->
<button class="btn btn-primary">
  Create Account
</button>

<!-- With Icon -->
<button class="btn btn-primary">
  <PlusIcon />
  Create Account
</button>

<!-- Loading State -->
<button class="btn btn-primary" disabled>
  <Spinner />
  Creating...
</button>
```

**Styles:**
```css
.btn {
  /* Base */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  /* Typography */
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-wide);
  white-space: nowrap;

  /* Spacing */
  padding: var(--space-2-5) var(--space-4);

  /* Borders */
  border: 1px solid transparent;
  border-radius: var(--radius-base);

  /* Interaction */
  cursor: pointer;
  user-select: none;
  transition: var(--transition-all);

  /* Focus */
  outline: none;
  outline-offset: 2px;
}

.btn-primary {
  background-color: var(--primary-600);
  color: white;
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: var(--primary-700);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.btn-primary:active {
  background-color: var(--primary-800);
  box-shadow: var(--shadow-sm);
  transform: translateY(0);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

.btn-primary:disabled {
  background-color: var(--gray-300);
  color: var(--gray-500);
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
```

#### Secondary Button
```css
.btn-secondary {
  background-color: white;
  color: var(--gray-700);
  border-color: var(--gray-300);
  box-shadow: var(--shadow-xs);
}

.btn-secondary:hover {
  background-color: var(--gray-50);
  border-color: var(--gray-400);
  box-shadow: var(--shadow-sm);
}
```

#### Ghost Button
```css
.btn-ghost {
  background-color: transparent;
  color: var(--gray-700);
  box-shadow: none;
}

.btn-ghost:hover {
  background-color: var(--gray-100);
}
```

#### Destructive Button
```css
.btn-destructive {
  background-color: var(--error-600);
  color: white;
}

.btn-destructive:hover {
  background-color: var(--error-700);
}
```

### Sizes
```css
.btn-xs {
  padding: var(--space-1) var(--space-2);
  font-size: var(--text-xs);
}

.btn-sm {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
}

.btn-base {
  padding: var(--space-2-5) var(--space-4);
  font-size: var(--text-sm);
}

.btn-lg {
  padding: var(--space-3) var(--space-5);
  font-size: var(--text-base);
}

.btn-xl {
  padding: var(--space-4) var(--space-6);
  font-size: var(--text-lg);
}
```

### Icon Button
```css
.btn-icon {
  padding: var(--space-2);
  width: var(--space-10);
  height: var(--space-10);
}
```

## 2.2 Input Component

### Text Input
```html
<div class="input-group">
  <label for="account-id" class="input-label">
    Account ID
    <span class="input-required">*</span>
  </label>
  <input
    id="account-id"
    type="text"
    class="input"
    placeholder="1000000000000001"
    required
  />
  <span class="input-hint">Leave empty to auto-generate</span>
</div>
```

**Styles:**
```css
.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.input-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
}

.input-required {
  color: var(--error-500);
}

.input {
  /* Base */
  width: 100%;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--gray-900);

  /* Spacing */
  padding: var(--space-2-5) var(--space-3-5);

  /* Borders */
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-base);
  background-color: white;

  /* Interaction */
  transition: var(--transition-all);
  outline: none;
}

.input::placeholder {
  color: var(--gray-400);
}

.input:hover {
  border-color: var(--gray-400);
}

.input:focus {
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-50);
}

.input:disabled {
  background-color: var(--gray-50);
  color: var(--gray-500);
  cursor: not-allowed;
}

.input-hint {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

/* Error State */
.input-error {
  border-color: var(--error-500);
}

.input-error:focus {
  border-color: var(--error-500);
  box-shadow: 0 0 0 3px var(--error-50);
}

.input-error-message {
  font-size: var(--text-xs);
  color: var(--error-600);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}
```

### Input with Icon
```html
<div class="input-wrapper">
  <SearchIcon class="input-icon-left" />
  <input
    type="text"
    class="input input-with-icon-left"
    placeholder="Search accounts..."
  />
</div>
```

```css
.input-wrapper {
  position: relative;
}

.input-icon-left {
  position: absolute;
  left: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-400);
  width: var(--space-5);
  height: var(--space-5);
  pointer-events: none;
}

.input-with-icon-left {
  padding-left: var(--space-10);
}

.input-icon-right {
  position: absolute;
  right: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-400);
  width: var(--space-5);
  height: var(--space-5);
}

.input-with-icon-right {
  padding-right: var(--space-10);
}
```

### Number Input (Currency)
```html
<div class="input-group">
  <label class="input-label">Amount</label>
  <div class="input-wrapper">
    <span class="input-addon-left">$</span>
    <input
      type="text"
      class="input input-with-addon-left"
      placeholder="0.00"
      pattern="[0-9,]*\.?[0-9]{0,2}"
    />
  </div>
</div>
```

```css
.input-addon-left {
  position: absolute;
  left: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-500);
  font-weight: var(--font-medium);
  pointer-events: none;
}

.input-with-addon-left {
  padding-left: var(--space-7);
}
```

## 2.3 Select / Dropdown

```html
<div class="input-group">
  <label class="input-label">Ledger</label>
  <div class="select-wrapper">
    <select class="select">
      <option value="">Select ledger...</option>
      <option value="1">Ledger 1 (USD)</option>
      <option value="2">Ledger 2 (EUR)</option>
      <option value="3">Ledger 3 (GBP)</option>
    </select>
    <ChevronDownIcon class="select-icon" />
  </div>
</div>
```

```css
.select-wrapper {
  position: relative;
}

.select {
  width: 100%;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--gray-900);
  padding: var(--space-2-5) var(--space-10) var(--space-2-5) var(--space-3-5);
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-base);
  background-color: white;
  cursor: pointer;
  appearance: none;
  transition: var(--transition-all);
  outline: none;
}

.select:hover {
  border-color: var(--gray-400);
}

.select:focus {
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-50);
}

.select-icon {
  position: absolute;
  right: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  width: var(--space-5);
  height: var(--space-5);
  color: var(--gray-400);
  pointer-events: none;
}
```

## 2.4 Checkbox

```html
<label class="checkbox-label">
  <input type="checkbox" class="checkbox" />
  <span class="checkbox-text">Track balance history</span>
</label>
```

```css
.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  user-select: none;
}

.checkbox {
  appearance: none;
  width: var(--space-5);
  height: var(--space-5);
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-sm);
  background-color: white;
  cursor: pointer;
  position: relative;
  transition: var(--transition-all);
}

.checkbox:hover {
  border-color: var(--primary-500);
}

.checkbox:checked {
  background-color: var(--primary-600);
  border-color: var(--primary-600);
}

.checkbox:checked::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 6px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

.checkbox-text {
  font-size: var(--text-sm);
  color: var(--gray-700);
}
```

## 2.5 Radio Button

```html
<div class="radio-group">
  <label class="radio-label">
    <input type="radio" name="transfer-type" value="simple" class="radio" checked />
    <span class="radio-text">Simple (immediate)</span>
  </label>
  <label class="radio-label">
    <input type="radio" name="transfer-type" value="pending" class="radio" />
    <span class="radio-text">Pending (two-phase)</span>
  </label>
</div>
```

```css
.radio-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.radio-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  user-select: none;
}

.radio {
  appearance: none;
  width: var(--space-5);
  height: var(--space-5);
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-full);
  background-color: white;
  cursor: pointer;
  position: relative;
  transition: var(--transition-all);
}

.radio:hover {
  border-color: var(--primary-500);
}

.radio:checked {
  border-color: var(--primary-600);
}

.radio:checked::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background-color: var(--primary-600);
}

.radio:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}
```

## 2.6 Toggle Switch

```html
<label class="toggle-label">
  <input type="checkbox" class="toggle-input" />
  <span class="toggle-switch"></span>
  <span class="toggle-text">Enable auto-refresh</span>
</label>
```

```css
.toggle-label {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  cursor: pointer;
  user-select: none;
}

.toggle-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  background-color: var(--gray-300);
  border-radius: var(--radius-full);
  transition: var(--transition-all);
}

.toggle-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: var(--radius-full);
  transition: transform var(--duration-base) var(--ease-spring);
  box-shadow: var(--shadow-sm);
}

.toggle-input:checked + .toggle-switch {
  background-color: var(--primary-600);
}

.toggle-input:checked + .toggle-switch::after {
  transform: translateX(20px);
}

.toggle-input:focus-visible + .toggle-switch {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

.toggle-text {
  font-size: var(--text-sm);
  color: var(--gray-700);
}
```

## 2.7 Badge

```html
<!-- Status badges -->
<span class="badge badge-success">Posted</span>
<span class="badge badge-warning">Pending</span>
<span class="badge badge-error">Failed</span>
<span class="badge badge-gray">Voided</span>

<!-- Count badge -->
<span class="badge badge-primary badge-count">234</span>

<!-- Flag badges -->
<span class="badge badge-outline">history</span>
```

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  line-height: var(--leading-none);
  border-radius: var(--radius-full);
  white-space: nowrap;
}

.badge-success {
  background-color: var(--success-50);
  color: var(--success-700);
}

.badge-warning {
  background-color: var(--warning-50);
  color: var(--warning-700);
}

.badge-error {
  background-color: var(--error-50);
  color: var(--error-700);
}

.badge-gray {
  background-color: var(--gray-100);
  color: var(--gray-700);
}

.badge-primary {
  background-color: var(--primary-50);
  color: var(--primary-700);
}

.badge-outline {
  background-color: transparent;
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
}

.badge-count {
  min-width: var(--space-6);
  justify-content: center;
  padding: var(--space-1) var(--space-1-5);
  font-weight: var(--font-semibold);
}
```

## 2.8 Card

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Account Details</h3>
    <button class="btn-icon btn-ghost">
      <MoreVerticalIcon />
    </button>
  </div>
  <div class="card-body">
    <p>Card content goes here...</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-secondary">Cancel</button>
    <button class="btn btn-primary">Save</button>
  </div>
</div>
```

```css
.card {
  background-color: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--gray-200);
}

.card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.card-body {
  padding: var(--space-6);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}
```

## 2.9 Table

```html
<div class="table-container">
  <table class="table">
    <thead class="table-header">
      <tr>
        <th class="table-header-cell">
          <input type="checkbox" class="checkbox" />
        </th>
        <th class="table-header-cell table-sortable">
          ID
          <ChevronUpIcon class="table-sort-icon" />
        </th>
        <th class="table-header-cell">Ledger</th>
        <th class="table-header-cell">Balance</th>
        <th class="table-header-cell">Actions</th>
      </tr>
    </thead>
    <tbody class="table-body">
      <tr class="table-row">
        <td class="table-cell">
          <input type="checkbox" class="checkbox" />
        </td>
        <td class="table-cell table-cell-mono">
          100...001
        </td>
        <td class="table-cell">
          <span class="badge badge-outline">1</span>
        </td>
        <td class="table-cell table-cell-mono">
          $50,000
        </td>
        <td class="table-cell">
          <button class="btn-icon btn-ghost btn-sm">
            <MoreHorizontalIcon />
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.table-container {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.table-header {
  background-color: var(--gray-50);
  border-bottom: 1px solid var(--gray-200);
}

.table-header-cell {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  white-space: nowrap;
}

.table-sortable {
  cursor: pointer;
  user-select: none;
  transition: var(--transition-colors);
}

.table-sortable:hover {
  color: var(--gray-900);
  background-color: var(--gray-100);
}

.table-sort-icon {
  display: inline-block;
  width: var(--space-4);
  height: var(--space-4);
  margin-left: var(--space-1);
  vertical-align: middle;
}

.table-body {
}

.table-row {
  border-bottom: 1px solid var(--gray-200);
  transition: var(--transition-colors);
}

.table-row:hover {
  background-color: var(--gray-50);
}

.table-row:last-child {
  border-bottom: none;
}

.table-cell {
  padding: var(--space-3) var(--space-4);
  color: var(--gray-700);
}

.table-cell-mono {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--gray-900);
}
```

## 2.10 Modal / Dialog

```html
<!-- Backdrop -->
<div class="modal-backdrop"></div>

<!-- Modal -->
<div class="modal" role="dialog" aria-modal="true">
  <div class="modal-content">
    <div class="modal-header">
      <h2 class="modal-title">Create Account</h2>
      <button class="btn-icon btn-ghost" aria-label="Close">
        <XIcon />
      </button>
    </div>
    <div class="modal-body">
      <!-- Form content -->
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary">Cancel</button>
      <button class="btn btn-primary">Create</button>
    </div>
  </div>
</div>
```

```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.5);
  z-index: var(--z-overlay);
  animation: fadeIn var(--duration-base) var(--ease-out);
}

.modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  animation: fadeIn var(--duration-base) var(--ease-out);
}

.modal-content {
  background-color: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-2xl);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: scaleIn var(--duration-medium) var(--ease-spring);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-6);
  border-bottom: 1px solid var(--gray-200);
}

.modal-title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.modal-body {
  padding: var(--space-6);
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}
```

## 2.11 Tooltip

```html
<button class="btn-icon btn-ghost" aria-describedby="tooltip-1">
  <InfoIcon />
</button>

<div class="tooltip" role="tooltip" id="tooltip-1">
  This is additional information
  <span class="tooltip-arrow"></span>
</div>
```

```css
.tooltip {
  position: absolute;
  z-index: var(--z-popover);
  padding: var(--space-2) var(--space-3);
  background-color: var(--gray-900);
  color: white;
  font-size: var(--text-xs);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-width: 250px;
  opacity: 0;
  pointer-events: none;
  transition: var(--transition-opacity);
}

.tooltip.show {
  opacity: 1;
  pointer-events: auto;
}

.tooltip-arrow {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: var(--gray-900);
  transform: rotate(45deg);
}

/* Arrow positions */
.tooltip-top .tooltip-arrow {
  bottom: -4px;
  left: 50%;
  margin-left: -4px;
}

.tooltip-bottom .tooltip-arrow {
  top: -4px;
  left: 50%;
  margin-left: -4px;
}
```

## 2.12 Loading Spinner

```html
<div class="spinner"></div>

<!-- With text -->
<div class="spinner-container">
  <div class="spinner"></div>
  <span>Loading...</span>
</div>
```

```css
.spinner {
  width: var(--space-5);
  height: var(--space-5);
  border: 2px solid var(--gray-200);
  border-top-color: var(--primary-600);
  border-radius: var(--radius-full);
  animation: spin var(--duration-slower) linear infinite;
}

.spinner-container {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--gray-600);
}
```

## 2.13 Skeleton Loader

```html
<div class="skeleton skeleton-text"></div>
<div class="skeleton skeleton-title"></div>
<div class="skeleton skeleton-rect" style="height: 200px;"></div>
<div class="skeleton skeleton-circle"></div>
```

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--gray-200) 0%,
    var(--gray-100) 50%,
    var(--gray-200) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-base);
}

.skeleton-text {
  height: var(--space-4);
  width: 100%;
  margin-bottom: var(--space-2);
}

.skeleton-title {
  height: var(--space-6);
  width: 60%;
  margin-bottom: var(--space-4);
}

.skeleton-rect {
  width: 100%;
}

.skeleton-circle {
  width: var(--space-12);
  height: var(--space-12);
  border-radius: var(--radius-full);
}
```

## 2.14 Alert / Toast Notification

```html
<div class="alert alert-success">
  <CheckCircleIcon class="alert-icon" />
  <div class="alert-content">
    <strong>Success!</strong> Account created successfully.
  </div>
  <button class="btn-icon btn-ghost btn-sm" aria-label="Close">
    <XIcon />
  </button>
</div>
```

```css
.alert {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  border: 1px solid transparent;
  box-shadow: var(--shadow-md);
}

.alert-icon {
  flex-shrink: 0;
  width: var(--space-5);
  height: var(--space-5);
}

.alert-content {
  flex: 1;
  font-size: var(--text-sm);
}

.alert-success {
  background-color: var(--success-50);
  border-color: var(--success-200);
  color: var(--success-800);
}

.alert-success .alert-icon {
  color: var(--success-600);
}

.alert-warning {
  background-color: var(--warning-50);
  border-color: var(--warning-200);
  color: var(--warning-800);
}

.alert-error {
  background-color: var(--error-50);
  border-color: var(--error-200);
  color: var(--error-800);
}

.alert-info {
  background-color: var(--info-50);
  border-color: var(--info-200);
  color: var(--info-800);
}
```

## 2.15 Progress Bar

```html
<div class="progress-bar">
  <div class="progress-fill" style="width: 65%;"></div>
</div>
```

```css
.progress-bar {
  width: 100%;
  height: var(--space-2);
  background-color: var(--gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: var(--primary-600);
  border-radius: var(--radius-full);
  transition: width var(--duration-medium) var(--ease-out);
}
```

---

> **Navigation**: [← Previous](01-DESIGN-SYSTEM.md) | [Index](00-DESIGN-INDEX.md) | [Next →](03-LAYOUT-NAVIGATION.md)
