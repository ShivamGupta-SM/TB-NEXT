# Responsive Design Patterns

> **Navigation**: [← Previous](11-API-MAPPING.md) | [Index](00-DESIGN-INDEX.md) | [Next →](13-ACCESSIBILITY.md)

---

## Contents

- Breakpoints
- Mobile Patterns
- Tablet Patterns

---

    hidden>
    <li role="option" tabindex="0" aria-selected="false">
      Ledger 1
    </li>
    <li role="option" tabindex="0" aria-selected="false">
      Ledger 2
    </li>
  </ul>
</div>
```

```javascript
// Keyboard navigation for dropdown
dropdown.addEventListener('keydown', (e) => {
  const options = dropdown.querySelectorAll('[role="option"]');
  const currentIndex = Array.from(options).indexOf(document.activeElement);

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      const nextIndex = Math.min(currentIndex + 1, options.length - 1);
      options[nextIndex].focus();
      break;

    case 'ArrowUp':
      e.preventDefault();
      const prevIndex = Math.max(currentIndex - 1, 0);
      options[prevIndex].focus();
      break;

    case 'Enter':
    case ' ':
      e.preventDefault();
      selectOption(options[currentIndex]);
      break;

    case 'Escape':
      closeDropdown();
      break;
  }
});
```

## 4.4 Color Contrast (WCAG AA)

```css
/* Ensure 4.5:1 contrast for normal text, 3:1 for large text */

/* ✅ Good: Sufficient contrast */
.text-on-white {
  color: var(--gray-900); /* #111827 on #FFFFFF = 16.3:1 */
}

.text-muted {
  color: var(--gray-600); /* #4B5563 on #FFFFFF = 7.5:1 */
}

/* ⚠️ Warning: Borderline - only use for large text */
.text-light {
  color: var(--gray-500); /* #6B7280 on #FFFFFF = 4.6:1 */
  font-size: var(--text-lg);
}

/* ❌ Bad: Insufficient contrast */
.text-too-light {
  color: var(--gray-400); /* #9CA3AF on #FFFFFF = 2.8:1 - fails WCAG AA */
}
```

### Button Color Contrast

```css
/* Primary button: ensure text contrast */
.btn-primary {
  background-color: var(--primary-600); /* #2563EB */
  color: white; /* 8.6:1 contrast - passes */
}

/* Secondary button */
.btn-secondary {
  background-color: white;
  color: var(--gray-900); /* 16.3:1 - passes */
  border: 1px solid var(--gray-300);
}

/* Destructive button */
.btn-destructive {
  background-color: var(--error-600); /* #DC2626 */
  color: white; /* 5.9:1 - passes */
}
```

## 4.5 Screen Reader Support

### Screen Reader Only Text

```css
/* Hide visually but keep for screen readers */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Focusable for keyboard users */
.sr-only-focusable:focus {
  position: static;
  width: auto;
  height: auto;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
```

### Example Usage

```html
<!-- Loading indicator -->
<div class="spinner" role="status">
  <span class="sr-only">Loading...</span>
</div>

<!-- Icon button with screen reader text -->
<button class="btn-icon">
  <EyeIcon aria-hidden="true" />
  <span class="sr-only">View account details</span>
</button>

<!-- Table with screen reader caption -->
<table>
  <caption class="sr-only">List of all accounts with balances and actions</caption>
  <!-- ... -->
</table>
```

### Announce Dynamic Changes

```html
<!-- Status messages -->
<div
  role="status"
  aria-live="polite"
  aria-atomic="true"
  class="sr-only">
  <!-- Content updated via JavaScript -->
  Account created successfully
</div>

<!-- Errors (use assertive for important updates) -->
<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true">
  Transfer failed: Insufficient funds
</div>
```

## 4.6 Reduced Motion

```css
/* Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .modal {
    animation: none;
  }

  .toast {
    animation: none;
  }
}
```

---

# 5. Implementation Guide

## 5.1 Recommended Tech Stack

### Frontend Framework
**Option 1: React + TypeScript** (Recommended)
- Component-based architecture
- Strong typing with TypeScript
- Large ecosystem
- Examples: Create React App, Vite, Next.js

**Option 2: Vue 3 + TypeScript**
- Progressive framework
- Excellent documentation
- Composition API for cleaner code

**Option 3: Svelte + TypeScript**
- Compiled framework (smaller bundle)
- Reactive by default
- Simpler syntax

### Styling Approach
**Option 1: Tailwind CSS** (Recommended for rapid development)
- Utility-first CSS
- Built-in responsive design
- Easy customization
- Use the design tokens from Part 1 as Tailwind config

**Option 2: CSS Modules**
- Scoped styles
- Works with all frameworks
- Use the CSS from this spec directly

**Option 3: Styled Components / Emotion**
- CSS-in-JS
- Dynamic styling
- Component-scoped

### State Management
- **Simple apps:** React Context / Vue Composition API
- **Complex apps:** Zustand, Redux Toolkit, Pinia (Vue)

### HTTP Client
- **Axios** - Feature-rich, interceptors for auth
- **Fetch API** - Native, lightweight

### Form Handling
- **React Hook Form** (React) - Performant, minimal re-renders
- **VeeValidate** (Vue) - Vue-specific validation
- **Zod** - TypeScript-first schema validation

### Tables
- **TanStack Table** - Headless, framework-agnostic
- **AG Grid** - Enterprise-grade (if needed)

### Charts
- **Chart.js** - Simple, responsive
- **Recharts** (React) - Composable charts
- **Apache ECharts** - Advanced visualizations

## 5.2 Project Structure

```
tigerbeetle-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── Button.module.css
│   │   ├── Input/
│   │   ├── Table/
│   │   ├── Modal/
│   │   └── ...
│   ├── pages/               # Page components
│   │   ├── Dashboard/
│   │   │   └── DashboardPage.tsx
│   │   ├── Accounts/
│   │   │   ├── AllAccountsPage.tsx
│   │   │   ├── AccountDetailPanel.tsx
│   │   │   └── CreateAccountModal.tsx
│   │   ├── Transfers/
│   │   └── ...
│   ├── layouts/             # Layout components
│   │   ├── AppShell.tsx
│   │   ├── Sidebar.tsx
│   │   └── TopBar.tsx
│   ├── services/            # API services
│   │   ├── api.ts           # Axios instance & interceptors
│   │   ├── accounts.ts      # Account API calls
│   │   ├── transfers.ts     # Transfer API calls
│   │   └── types.ts         # API types
│   ├── hooks/               # Custom React hooks
│   │   ├── useAccounts.ts
│   │   ├── useTransfers.ts
│   │   └── useToast.ts
│   ├── utils/               # Utility functions
│   │   ├── formatters.ts    # Format money, dates, etc.
│   │   ├── validators.ts    # Validation helpers
│   │   └── constants.ts     # App constants
│   ├── styles/              # Global styles
│   │   ├── globals.css      # Design system tokens
│   │   └── reset.css        # CSS reset
│   ├── App.tsx              # Root component
│   └── main.tsx             # Entry point
├── tests/
│   ├── unit/
│   └── integration/
---

> **Navigation**: [← Previous](11-API-MAPPING.md) | [Index](00-DESIGN-INDEX.md) | [Next →](13-ACCESSIBILITY.md)
