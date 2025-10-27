# Design System Foundation

> **Navigation**: [Index](00-DESIGN-INDEX.md) | [Next →](02-COMPONENT-LIBRARY.md)

---

## Contents

- Colors
- Typography
- Spacing
- Borders
- Shadows
- Animations
- Z-Index

---

# 1. Design System Foundation

## 1.1 Color Palette

### Light Theme (Default)
```css
/* Base Colors */
--color-white: #FFFFFF;
--color-black: #000000;

/* Grays (Neutral Scale) */
--gray-50:  #F9FAFB;   /* Backgrounds */
--gray-100: #F3F4F6;   /* Subtle backgrounds */
--gray-200: #E5E7EB;   /* Borders */
--gray-300: #D1D5DB;   /* Disabled text */
--gray-400: #9CA3AF;   /* Placeholders */
--gray-500: #6B7280;   /* Secondary text */
--gray-600: #4B5563;   /* Body text */
--gray-700: #374151;   /* Headings */
--gray-800: #1F2937;   /* Strong headings */
--gray-900: #111827;   /* Darkest text */

/* Brand Colors */
--primary-50:  #EFF6FF;   /* Hover backgrounds */
--primary-100: #DBEAFE;
--primary-200: #BFDBFE;
--primary-300: #93C5FD;
--primary-400: #60A5FA;
--primary-500: #3B82F6;   /* Primary action */
--primary-600: #2563EB;   /* Primary hover */
--primary-700: #1D4ED8;   /* Primary active */
--primary-800: #1E40AF;
--primary-900: #1E3A8A;

/* Semantic Colors */
--success-50:  #F0FDF4;
--success-100: #DCFCE7;
--success-500: #22C55E;   /* Success/Posted */
--success-600: #16A34A;   /* Success hover */
--success-700: #15803D;   /* Success active */

--warning-50:  #FFFBEB;
--warning-100: #FEF3C7;
--warning-500: #F59E0B;   /* Warning/Pending */
--warning-600: #D97706;   /* Warning hover */
--warning-700: #B45309;   /* Warning active */

--error-50:  #FEF2F2;
--error-100: #FEE2E2;
--error-500: #EF4444;     /* Error/Danger */
--error-600: #DC2626;     /* Error hover */
--error-700: #B91C1C;     /* Error active */

--info-50:  #EFF6FF;
--info-100: #DBEAFE;
--info-500: #3B82F6;      /* Info/Neutral */
--info-600: #2563EB;
--info-700: #1D4ED8;

/* Financial Status Colors */
--status-posted: var(--success-500);    /* ✅ Posted/Completed */
--status-pending: var(--warning-500);   /* ⏳ Pending */
--status-voided: var(--gray-500);       /* ❌ Voided */
--status-failed: var(--error-500);      /* 🔴 Failed */

/* Balance Colors */
--balance-positive: var(--success-600);  /* Positive balance */
--balance-negative: var(--error-600);    /* Negative balance */
--balance-zero: var(--gray-500);         /* Zero balance */
```

### Dark Theme
```css
/* Base */
--color-white: #0F172A;   /* Inverted */
--color-black: #F8FAFC;

/* Grays (Inverted) */
--gray-50:  #1E293B;
--gray-100: #334155;
--gray-200: #475569;
--gray-300: #64748B;
--gray-400: #94A3B8;
--gray-500: #CBD5E1;
--gray-600: #E2E8F0;
--gray-700: #F1F5F9;
--gray-800: #F8FAFC;
--gray-900: #FFFFFF;

/* Brand & Semantic colors slightly adjusted for dark mode */
/* (same hues, adjusted brightness for readability) */
```

## 1.2 Typography

### Font Families
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
```

### Type Scale (Responsive)
```css
/* Using clamp() for fluid typography */
--text-xs:   0.75rem;   /* 12px - Small labels, captions */
--text-sm:   0.875rem;  /* 14px - Secondary text, buttons */
--text-base: 1rem;      /* 16px - Body text */
--text-lg:   1.125rem;  /* 18px - Large body text */
--text-xl:   1.25rem;   /* 20px - Small headings */
--text-2xl:  1.5rem;    /* 24px - Section headings */
--text-3xl:  1.875rem;  /* 30px - Page headings */
--text-4xl:  2.25rem;   /* 36px - Hero headings */
--text-5xl:  3rem;      /* 48px - Display */
```

### Font Weights
```css
--font-normal:    400;  /* Body text */
--font-medium:    500;  /* Emphasis, buttons */
--font-semibold:  600;  /* Headings, strong emphasis */
--font-bold:      700;  /* Metrics, important numbers */
```

### Line Heights
```css
--leading-none:   1;      /* Tight headings */
--leading-tight:  1.25;   /* Headings */
--leading-snug:   1.375;  /* Dense text */
--leading-normal: 1.5;    /* Body text */
--leading-relaxed: 1.625; /* Comfortable reading */
--leading-loose:  2;      /* Spacious text */
```

### Letter Spacing
```css
--tracking-tighter: -0.05em;
--tracking-tight:   -0.025em;
--tracking-normal:  0;
--tracking-wide:    0.025em;
--tracking-wider:   0.05em;
--tracking-widest:  0.1em;
```

### Usage Examples
```css
/* Page Title */
.page-title {
  font-family: var(--font-sans);
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--gray-900);
}

/* Body Text */
.body-text {
  font-family: var(--font-sans);
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
  color: var(--gray-700);
}

/* Monospace Numbers (IDs, Amounts) */
.mono-text {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  line-height: var(--leading-normal);
  color: var(--gray-800);
}

/* Button Text */
.button-text {
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-wide);
}
```

## 1.3 Spacing Scale (8px Grid)

```css
--space-0:   0;
--space-px:  1px;
--space-0-5: 0.125rem;  /* 2px */
--space-1:   0.25rem;   /* 4px */
--space-1-5: 0.375rem;  /* 6px */
--space-2:   0.5rem;    /* 8px */
--space-2-5: 0.625rem;  /* 10px */
--space-3:   0.75rem;   /* 12px */
--space-3-5: 0.875rem;  /* 14px */
--space-4:   1rem;      /* 16px */
--space-5:   1.25rem;   /* 20px */
--space-6:   1.5rem;    /* 24px */
--space-7:   1.75rem;   /* 28px */
--space-8:   2rem;      /* 32px */
--space-9:   2.25rem;   /* 36px */
--space-10:  2.5rem;    /* 40px */
--space-11:  2.75rem;   /* 44px */
--space-12:  3rem;      /* 48px */
--space-14:  3.5rem;    /* 56px */
--space-16:  4rem;      /* 64px */
--space-20:  5rem;      /* 80px */
--space-24:  6rem;      /* 96px */
--space-28:  7rem;      /* 112px */
--space-32:  8rem;      /* 128px */
```

## 1.4 Border Radius

```css
--radius-none: 0;
--radius-sm:   0.125rem;  /* 2px */
--radius-base: 0.25rem;   /* 4px - Buttons, inputs */
--radius-md:   0.375rem;  /* 6px - Cards */
--radius-lg:   0.5rem;    /* 8px - Modals */
--radius-xl:   0.75rem;   /* 12px - Large cards */
--radius-2xl:  1rem;      /* 16px - Feature sections */
--radius-3xl:  1.5rem;    /* 24px */
--radius-full: 9999px;    /* Fully rounded - Pills, avatars */
```

## 1.5 Shadows (Elevation)

```css
/* Subtle shadows for layers */
--shadow-xs:  0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-sm:  0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);

/* Inner shadow */
--shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);

/* Colored shadows for status */
--shadow-success: 0 4px 12px 0 rgb(34 197 94 / 0.2);
--shadow-warning: 0 4px 12px 0 rgb(245 158 11 / 0.2);
--shadow-error:   0 4px 12px 0 rgb(239 68 68 / 0.2);
--shadow-primary: 0 4px 12px 0 rgb(59 130 246 / 0.2);
```

## 1.6 Transitions & Animations

### Timing Functions
```css
--ease-linear:     cubic-bezier(0, 0, 1, 1);
--ease-in:         cubic-bezier(0.4, 0, 1, 1);
--ease-out:        cubic-bezier(0, 0, 0.2, 1);
--ease-in-out:     cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:     cubic-bezier(0.34, 1.56, 0.64, 1);  /* Bouncy */
--ease-smooth:     cubic-bezier(0.25, 0.1, 0.25, 1);   /* Smooth */
```

### Durations
```css
--duration-instant: 0ms;       /* No transition */
--duration-fast:    150ms;     /* Micro-interactions (hover, focus) */
--duration-base:    200ms;     /* Standard transitions */
--duration-medium:  300ms;     /* Modals, panels */
--duration-slow:    500ms;     /* Page transitions */
--duration-slower:  700ms;     /* Complex animations */
```

### Standard Transition
```css
--transition-all:    all var(--duration-base) var(--ease-in-out);
--transition-colors: color, background-color, border-color var(--duration-fast) var(--ease-out);
--transition-opacity: opacity var(--duration-base) var(--ease-in-out);
--transition-transform: transform var(--duration-base) var(--ease-spring);
--transition-shadow: box-shadow var(--duration-base) var(--ease-out);
```

### Keyframe Animations
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slideInRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

@keyframes slideInLeft {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

@keyframes slideInUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

## 1.7 Z-Index Scale

```css
--z-0:       0;
--z-10:      10;
--z-20:      20;
--z-30:      30;
--z-40:      40;
--z-50:      50;

/* Specific layers */
--z-base:       var(--z-0);      /* Default */
--z-dropdown:   var(--z-10);     /* Dropdowns */
--z-sticky:     var(--z-20);     /* Sticky headers */
--z-fixed:      var(--z-30);     /* Fixed elements */
--z-overlay:    var(--z-40);     /* Modal backdrops */
--z-modal:      var(--z-50);     /* Modals, dialogs */
--z-popover:    var(--z-50);     /* Tooltips, popovers */
--z-toast:      60;              /* Toast notifications */
--z-max:        9999;            /* Maximum (use sparingly) */
```

---

> **Navigation**: [Index](00-DESIGN-INDEX.md) | [Next →](02-COMPONENT-LIBRARY.md)
