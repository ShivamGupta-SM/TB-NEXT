# Complete API Mapping (22 endpoints)

> **Navigation**: [← Previous](10-TRANSFER-DETAIL.md) | [Index](00-DESIGN-INDEX.md) | [Next →](12-RESPONSIVE-DESIGN.md)

---

## Contents

- Accounts API
- Transfers API
- Utilities API

---

  }
}

// Get account balances (for the flow diagram)
GET /accounts/:id

// Complete pending transfer (if applicable)
POST /transfers/:id/post

// Void pending transfer (if applicable)
POST /transfers/:id/void
```

---

# 2. Complete API Mapping

## 2.1 All API Endpoints Reference

### Accounts Endpoints

| Endpoint | Method | Purpose | Used In Pages | Request Example | Response |
|----------|--------|---------|---------------|-----------------|----------|
| `/api/v1/accounts` | POST | Create account(s) | Create Account Modal | `[{ledger:1, code:100}]` | `{success:true, data:{...}}` |
| `/api/v1/accounts` | GET | List accounts with filters | All Accounts Page | `?ledger=1&limit=50` | `{success:true, data:[...], meta:{...}}` |
| `/api/v1/accounts/:id` | GET | Get single account | Account Detail Panel | - | `{success:true, data:{...}}` |
| `/api/v1/accounts/:id/balances` | GET | Get balance history | Account Detail Panel | `?limit=10` | `{success:true, data:[...]}` |
| `/api/v1/accounts/:id/transfers` | GET | Get account transfers | Account Detail Panel | `?limit=10` | `{success:true, data:[...]}` |

### Transfers Endpoints

| Endpoint | Method | Purpose | Used In Pages | Request Example | Response |
|----------|--------|---------|---------------|-----------------|----------|
| `/api/v1/transfers` | POST | Create transfer(s) | Create Transfer Modal | `[{debit_account_id, credit_account_id, amount, ledger, code}]` | `{success:true, data:{...}}` |
| `/api/v1/transfers` | GET | List transfers with filters | All Transfers Page | `?flags=pending&limit=50` | `{success:true, data:[...], meta:{...}}` |
| `/api/v1/transfers/:id` | GET | Get single transfer | Transfer Detail Panel | - | `{success:true, data:{...}}` |
| `/api/v1/transfers/:id/post` | POST | Complete pending transfer | Pending Transfers, Transfer Detail | `{amount?: "optional"}` | `{success:true, data:{post_transfer_id}}` |
| `/api/v1/transfers/:id/void` | POST | Void pending transfer | Pending Transfers, Transfer Detail | `{}` | `{success:true}` |

### Multi-Transfer Endpoints

| Endpoint | Method | Purpose | Used In Pages | Request Example | Response |
|----------|--------|---------|---------------|-----------------|----------|
| `/api/v1/multi-transfers/multi-debit` | POST | Multi-debit transfer | Multi-Debit Form | `{credit_account_id, debit_transfers:[...], ledger, code}` | `{success:true, data:{transfer_ids:[...]}}` |
| `/api/v1/multi-transfers/multi-credit` | POST | Multi-credit transfer | Multi-Credit Form | `{debit_account_id, credit_transfers:[...], ledger, code}` | `{success:true, data:{transfer_ids:[...]}}` |
| `/api/v1/multi-transfers/multi-debit-credit` | POST | Multi-debit-credit | Multi-Debit-Credit Form | `{debit_transfers:[...], credit_transfers:[...], ledger, code}` | `{success:true, data:{transfer_ids:[...]}}` |

### Utility Endpoints

| Endpoint | Method | Purpose | Used In Pages | Request Example | Response |
|----------|--------|---------|---------------|-----------------|----------|
| `/api/v1/ids/new` | GET | Generate IDs | ID Generator, Create modals | `?count=3` | `{success:true, data:{ids:[...]}}` |
| `/api/v1/health` | GET | System health check | System Health Page | - | `{tigerbeetle:{...}, api_server:{...}}` |
| `/api/v1/accounts?format=json` | GET | Export accounts (JSON) | Export Data Page | `?ledger=1&format=json` | JSON file download |
| `/api/v1/accounts?format=csv` | GET | Export accounts (CSV) | Export Data Page | `?format=csv` | CSV file download |
| `/api/v1/transfers?format=json` | GET | Export transfers (JSON) | Export Data Page | `?format=json&limit=1000000` | JSON file download |
| `/api/v1/transfers?format=csv` | GET | Export transfers (CSV) | Export Data Page | `?format=csv` | CSV file download |

### Query Parameters Reference

**Common Query Parameters:**
- `ledger` - Filter by ledger number (integer)
- `code` - Filter by code number (integer)
- `limit` - Results per page (default: 50, max: 1000)
- `offset` - Pagination offset (default: 0)
- `sort` - Sort field(s), comma-separated. Prefix with `-` for descending (e.g., `-timestamp,ledger`)
- `format` - Export format: `json` or `csv`

**Transfer-Specific Parameters:**
- `flags` - Filter by flags: `pending`, `posted`, `voided`, `linked`
- `debit_account_id` - Filter transfers debiting this account
- `credit_account_id` - Filter transfers crediting this account

**Account-Specific Parameters:**
- `flags` - Filter by account flags: `linked`, `history`, etc.

### Error Response Format

All endpoints return errors in this standardized format:

```json
{
  "success": false,
  "error": "Validation error",
  "error_code": "VALIDATION_ERROR",
  "error_category": "validation",
  "details": {
    "errors": [
      {
        "field": "ledger",
        "message": "Ledger must be greater than 0",
        "value": 0,
        "received": "number",
        "expected": "positive integer",
        "example": 1
      }
    ],
    "batch": {
      "total": 3,
      "failed": 1,
      "failed_at_index": 1
    },
    "help": {
      "message": "Batch operations are atomic. If one item fails, the entire batch is rejected.",
      "suggestion": "Fix the invalid item at index 1 and retry the entire batch."
    }
  },
  "meta": {
    "request_id": "req_abc123",
    "timestamp": "2024-01-15T14:30:00Z"
  }
}
```

### Error Codes Reference

| Error Code | Category | HTTP Status | Description | Common Causes |
|------------|----------|-------------|-------------|---------------|
| `VALIDATION_ERROR` | validation | 400 | Request validation failed | Invalid field values, missing required fields |
| `INVALID_SORT_FIELD` | validation | 400 | Sort field not allowed | Sorting by non-existent or restricted field |
| `ACCOUNT_NOT_FOUND` | not_found | 404 | Account does not exist | Invalid account ID |
| `TRANSFER_NOT_FOUND` | not_found | 404 | Transfer does not exist | Invalid transfer ID |
| `INSUFFICIENT_FUNDS` | business_logic | 400 | Account has insufficient balance | Overdraft protection flag enabled |
| `UNAUTHORIZED` | authentication | 401 | Missing or invalid auth token | No Bearer token in Authorization header |
| `FORBIDDEN` | authorization | 403 | Not authorized for this action | Insufficient permissions |
| `RATE_LIMIT_EXCEEDED` | rate_limit | 429 | Too many requests | Exceeded API rate limit |
| `INTERNAL_SERVER_ERROR` | server_error | 500 | Unexpected server error | Server-side issue |
| `SERVICE_UNAVAILABLE` | server_error | 503 | TigerBeetle unavailable | Database connection issue |

---

# 3. Responsive Design

## 3.1 Breakpoints

```css
/* Mobile First Approach */
:root {
  --breakpoint-xs: 375px;   /* Small phones */
  --breakpoint-sm: 640px;   /* Large phones */
  --breakpoint-md: 768px;   /* Tablets */
  --breakpoint-lg: 1024px;  /* Small laptops */
  --breakpoint-xl: 1280px;  /* Desktops */
  --breakpoint-2xl: 1536px; /* Large desktops */
}

/* Usage */
@media (min-width: 640px) {
  /* Styles for small devices and up */
}

@media (min-width: 768px) {
  /* Styles for tablets and up */
}

@media (min-width: 1024px) {
  /* Styles for laptops and up */
}
```

## 3.2 Responsive Layout Patterns

### App Shell

```css
/* Mobile (< 768px): Stacked layout with hamburger menu */
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.app-sidebar {
  display: none; /* Hidden on mobile */
}

.app-header {
  height: 56px; /* Shorter on mobile */
}

.mobile-menu-toggle {
  display: block;
}

/* Tablet (>= 768px): Sidebar slides in as overlay */
@media (min-width: 768px) {
  .app-sidebar {
    position: fixed;
    left: 0;
    top: 0;
    width: 240px;
    height: 100vh;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .app-sidebar.open {
    transform: translateX(0);
  }
}

/* Desktop (>= 1024px): Persistent sidebar */
@media (min-width: 1024px) {
  .app-shell {
    flex-direction: row;
  }

  .app-sidebar {
    position: static;
    transform: translateX(0);
    width: 260px;
  }

  .mobile-menu-toggle {
    display: none;
  }

  .app-header {
    height: 64px;
  }
}
```

### Tables

```css
/* Mobile: Card-based layout */
.table-container {
  overflow-x: auto;
}

.table-row {
  display: flex;
  flex-direction: column;
  padding: var(--space-4);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-2);
}

.table-cell {
  display: flex;
  justify-content: space-between;
  padding: var(--space-2) 0;
}

.table-cell::before {
  content: attr(data-label);
  font-weight: var(--font-medium);
  color: var(--gray-600);
}

/* Tablet & Desktop: Traditional table */
@media (min-width: 768px) {
  .table {
    display: table;
    width: 100%;
  }

  .table-row {
    display: table-row;
    border: none;
    margin: 0;
  }

  .table-cell {
    display: table-cell;
    padding: var(--space-3) var(--space-4);
  }

  .table-cell::before {
    content: none;
  }
}
```

### Modals

```css
/* Mobile: Full-screen modals */
.modal-content {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: 100%;
  height: 100%;
  border-radius: 0;
  margin: 0;
}

/* Tablet & Desktop: Centered modals */
@media (min-width: 768px) {
  .modal-content {
    position: relative;
    inset: auto;
    width: 90%;
    max-width: 600px;
    height: auto;
    max-height: 90vh;
    border-radius: var(--radius-xl);
    margin: var(--space-6) auto;
  }
}
```

### Panels (Slide-outs)

```css
/* Mobile: Full-width panels */
.panel {
  width: 100%;
  max-width: 100%;
}

/* Tablet: 480px width */
@media (min-width: 768px) {
  .panel {
    width: 480px;
    max-width: 90vw;
  }
}

/* Desktop: Larger panels */
@media (min-width: 1024px) {
  .panel {
    width: 600px;
  }
}
```

### Grid Layouts

```css
/* Mobile: Single column */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .grid-2 {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 3-4 columns */
@media (min-width: 1024px) {
  .grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  .grid-4 {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## 3.3 Touch Interactions

### Touch Target Sizes

```css
/* Minimum 44x44px touch targets for mobile */
.btn-sm {
  min-height: 44px; /* Mobile override */
  padding: var(--space-2) var(--space-4);
}

.btn-icon {
  min-width: 44px;
  min-height: 44px;
}

@media (min-width: 1024px) {
  .btn-sm {
    min-height: auto; /* Reset for desktop */
    padding: var(--space-1-5) var(--space-3);
  }

  .btn-icon {
    min-width: var(--space-8);
    min-height: var(--space-8);
  }
}
```

### Touch-Friendly Spacing

```css
/* Mobile: Larger spacing */
.mobile-touch-spacing {
  padding: var(--space-4);
  gap: var(--space-4);
}

/* Desktop: Normal spacing */
@media (min-width: 1024px) {
  .mobile-touch-spacing {
    padding: var(--space-3);
    gap: var(--space-2);
  }
}
```

### Swipe Gestures

```javascript
// Enable swipe to close panels on mobile
let touchStartX = 0;
let touchEndX = 0;

panel.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
});

panel.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX > touchStartX + 50) {
    // Swipe right: close panel
    closePanel();
  }
}
```

## 3.4 Typography Scaling

```css
/* Fluid typography for responsive design */
:root {
  /* Mobile base */
  --text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-sm: clamp(0.875rem, 0.8rem + 0.375vw, 1rem);
  --text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
  --text-lg: clamp(1.125rem, 1rem + 0.625vw, 1.25rem);
  --text-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
  --text-2xl: clamp(1.5rem, 1.3rem + 1vw, 1.875rem);
  --text-3xl: clamp(1.875rem, 1.6rem + 1.375vw, 2.25rem);
  --text-4xl: clamp(2.25rem, 1.9rem + 1.75vw, 3rem);
}
```

## 3.5 Responsive Utility Classes

```css
/* Show/Hide at different breakpoints */
.mobile-only {
  display: block;
}

.tablet-up {
  display: none;
}

.desktop-up {
  display: none;
}

@media (min-width: 768px) {
  .mobile-only {
    display: none;
  }

  .tablet-up {
    display: block;
  }
}

@media (min-width: 1024px) {
  .desktop-up {
    display: block;
  }
}

/* Responsive spacing */
.p-responsive {
  padding: var(--space-4);
}

@media (min-width: 768px) {
  .p-responsive {
    padding: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .p-responsive {
    padding: var(--space-8);
  }
}
```

---

# 4. Accessibility Guidelines

## 4.1 Semantic HTML

### Use Proper HTML Elements

```html
<!-- ✅ Good: Semantic elements -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/accounts">Accounts</a></li>
    <li><a href="/transfers">Transfers</a></li>
  </ul>
</nav>

<main>
  <article>
    <h1>Dashboard</h1>
    <section aria-labelledby="kpi-heading">
      <h2 id="kpi-heading">Key Metrics</h2>
    </section>
  </article>
</main>

<!-- ❌ Bad: Generic divs -->
<div class="nav">
  <div class="link">Accounts</div>
  <div class="link">Transfers</div>
</div>
```

## 4.2 ARIA Labels and Roles

### Buttons

```html
<!-- Icon-only buttons need labels -->
<button class="btn-icon" aria-label="Close modal">
  <XIcon />
</button>

<button class="btn-icon" aria-label="Edit account">
  <EditIcon />
</button>

<!-- Buttons with visible text don't need aria-label -->
<button class="btn btn-primary">
  <PlusIcon />
  Create Account
</button>
```

### Modals and Dialogs

```html
<!-- Modal with proper ARIA -->
<div
  class="modal"
  role="dialog"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
  aria-modal="true">

  <div class="modal-content">
    <h2 id="modal-title">Create Account</h2>
    <p id="modal-description">Fill in the form below to create a new account.</p>

    <form>
      <!-- Form content -->
    </form>
  </div>
</div>

<!-- Confirmation dialogs use alertdialog -->
<div
  class="modal"
  role="alertdialog"
  aria-labelledby="confirm-title"
  aria-describedby="confirm-description">

  <h2 id="confirm-title">Void Transfer?</h2>
  <p id="confirm-description">This action cannot be undone.</p>

  <div class="modal-footer">
    <button class="btn btn-secondary">Cancel</button>
    <button class="btn btn-destructive">Void Transfer</button>
  </div>
</div>
```

### Form Fields

```html
<!-- Proper form field labeling -->
<div class="input-group">
  <label for="ledger" class="input-label">
    Ledger
    <span class="input-required" aria-label="required">*</span>
  </label>
  <select
    id="ledger"
    class="select"
    required
    aria-describedby="ledger-hint"
    aria-invalid="false">
    <option value="">Select ledger...</option>
    <option value="1">Ledger 1</option>
  </select>
  <span id="ledger-hint" class="input-hint">
    Cannot be zero. Ledger groups related accounts.
  </span>
</div>

<!-- Error state -->
<div class="input-group">
  <label for="code" class="input-label">Code</label>
  <input
    id="code"
    type="text"
    class="input input-error"
    aria-invalid="true"
    aria-describedby="code-error" />
  <span id="code-error" class="input-error-message" role="alert">
    <AlertCircleIcon />
    Code must be greater than 0
  </span>
</div>
```

### Live Regions

```html
<!-- Announce dynamic content updates -->
<div
  class="toast toast-success"
  role="alert"
  aria-live="polite"
  aria-atomic="true">
  <div class="toast-content">
    <div class="toast-title">Account Created</div>
    <div class="toast-description">Account #100...001 has been created successfully</div>
  </div>
</div>

<!-- Loading states -->
<div
  class="loading-state"
  role="status"
  aria-live="polite"
  aria-label="Loading accounts">
  <div class="spinner"></div>
  <span>Loading accounts...</span>
</div>
```

### Tables

```html
<!-- Accessible table with caption and scope -->
<table class="table">
  <caption class="sr-only">List of accounts</caption>
  <thead>
    <tr>
      <th scope="col">Account ID</th>
      <th scope="col">Ledger</th>
      <th scope="col">Balance</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Account ID">#100...001</td>
      <td data-label="Ledger">1</td>
      <td data-label="Balance">$50,000</td>
      <td data-label="Actions">
        <button class="btn-icon" aria-label="View account details">
          <EyeIcon />
        </button>
      </td>
    </tr>
  </tbody>
</table>
```

## 4.3 Keyboard Navigation

### Focus Management

```css
/* Visible focus indicator (WCAG 2.4.7) */
*:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Remove default outline but keep for :focus-visible */
*:focus {
  outline: none;
}

/* Skip to main content link */
.skip-to-main {
  position: absolute;
  left: -9999px;
  z-index: 999;
  padding: var(--space-3) var(--space-4);
  background-color: var(--primary-600);
  color: white;
  text-decoration: none;
}

.skip-to-main:focus {
  left: var(--space-4);
  top: var(--space-4);
}
```

### Keyboard Shortcuts

```javascript
// Global keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Command/Ctrl + K: Open command palette
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openCommandPalette();
  }

  // Command/Ctrl + Shift + A: Create account
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'a') {
    e.preventDefault();
    openCreateAccountModal();
  }

  // Command/Ctrl + Shift + T: Create transfer
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 't') {
    e.preventDefault();
    openCreateTransferModal();
  }

  // Escape: Close modal/panel
  if (e.key === 'Escape') {
    closeCurrentModal();
    closeCurrentPanel();
  }
});
```

### Focus Trap in Modals

```javascript
// Trap focus within modal
function trapFocus(modal) {
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  });

  // Focus first element when modal opens
  firstElement.focus();
}
```

### Keyboard-Accessible Dropdowns

```html
<!-- Dropdown with keyboard support -->
<div class="dropdown" role="combobox" aria-expanded="false" aria-haspopup="listbox">
  <button
    class="dropdown-trigger"
    aria-label="Select ledger"
    aria-controls="ledger-listbox">
    Select Ledger
    <ChevronDownIcon />
  </button>

  <ul
    id="ledger-listbox"
    class="dropdown-menu"
    role="listbox"
---

> **Navigation**: [← Previous](10-TRANSFER-DETAIL.md) | [Index](00-DESIGN-INDEX.md) | [Next →](12-RESPONSIVE-DESIGN.md)
