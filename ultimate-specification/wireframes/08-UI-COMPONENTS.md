# UI Components (8)

> **Navigation**: [← Previous](07-UTILITIES.md) | [Index](00-INDEX.md) | [Next →](09-ADVANCED-LIBRARY.md)

---

## 7. UI COMPONENTS (Generic/Reusable)

### 7.1 Data Table (Generic)

**Source:** Standardized pattern from all files
**Why Best:** Reusable table component with sorting, filtering, pagination

```
┌──────────────────────────────────────────────────────────────┐
│ [Title]                                      [Action Button] │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│☐│ Column 1 ↕ │ Column 2 │ Column 3 ↕ │ Column 4 │ Actions  │
├──────────────────────────────────────────────────────────────┤
│☐│ Value 1    │ Value 2  │ Value 3    │ Value 4  │ [⋮]      │
│☐│ Value 1    │ Value 2  │ Value 3    │ Value 4  │ [⋮]      │
├──────────────────────────────────────────────────────────────┤
│ Showing 1-50 of 1,234        [← Prev] [1] [2] [3] [Next →]  │
└──────────────────────────────────────────────────────────────┘
```

**Features:**
- Sortable columns (↕ arrow)
- Row selection checkboxes
- Actions menu (⋮)
- Pagination
- Virtualized scrolling for large datasets

---

### 7.2 Pagination

**Source:** Standardized across all list views
**Why Best:** Shows context with ellipsis for long ranges

```
┌─────────────────────────────────────────────────────────┐
│ Showing 51-100 of 1,234,567 results                     │
│                                                         │
│ [← Previous] [1] [2] [3] ... [50] [51] ... [Next →]    │
└─────────────────────────────────────────────────────────┘
```

**Variants:**

**Simple (< 10 pages):**
```
[← Prev] [1] [2] [3] [4] [5] [Next →]
```

**With Jump:**
```
[← Prev] [1] ... [48] [49] [50] [51] [52] ... [12347] [Next →]

Jump to page: [____] [Go]
```

---

### 7.3 Modal/Dialog

**Source:** Standardized pattern
**Why Best:** Consistent modal structure

```
┌──────────────────────────────────────────┐
│ [Title]                          [✕]    │
├──────────────────────────────────────────┤
│                                          │
│ [Content area]                           │
│                                          │
│                                          │
│                                          │
│                                          │
│                  [Cancel] [Primary CTA]  │
└──────────────────────────────────────────┘

Backdrop: Semi-transparent dark overlay
Close: Click [✕], press Esc, or click outside
Focus trap: Tab cycles within modal
```

---

### 7.4 Form Input Fields

**Source:** Standardized across all forms
**Why Best:** Consistent styling with inline validation

```
Label *
[_____________________________________]
Helper text or validation error

States:
1. Default:     [_____________________]
2. Focus:       [_____________________] (blue border)
3. Error:       [_____________________] (red border)
                ⚠️ Error message here
4. Success:     [_____________________] (green border)
                ✓ Looks good
5. Disabled:    [_____________________] (gray, not clickable)
```

**Dropdown:**
```
Label *
[Selected Value          ▼]

Dropdown open:
[Selected Value          ▼]
┌─────────────────────────┐
│ Option 1                │
│ Option 2 (selected) ✓   │
│ Option 3                │
│ Option 4                │
└─────────────────────────┘
```

**Checkbox:**
```
☐ Unchecked label
☑ Checked label
```

---

### 7.5 Buttons & Actions

**Source:** Standardized
**Why Best:** Clear hierarchy with size and color variants

**Primary:**
```
[Create Account]  (Filled, blue, bold)
```

**Secondary:**
```
[Cancel]  (Outline, gray)
```

**Danger:**
```
[Delete]  (Filled, red)
```

**Icon Button:**
```
[📋]  [⋮]  [×]
```

**Loading State:**
```
[⏳ Creating...]  (Disabled with spinner)
```

---

### 7.6 Status Indicators

**Source:** Standardized across all components
**Why Best:** Color-coded with icons

```
🟢 Success / Healthy / Posted
🟡 Warning / Pending
🔴 Error / Critical / Voided
🔵 Info / Linked
⚪ Neutral / Inactive
```

**With Text:**
```
✅ Posted
⏳ Pending
❌ Voided
🔗 Linked
🟢 Healthy
🟡 Warning
🔴 Critical
```

---

### 7.7 Loading States

**Source:** Best practices from modern dashboards
**Why Best:** Skeleton screens prevent layout shift

**Skeleton Table:**
```
┌──────────────────────────────────────┐
│ ▢▢▢▢▢ │ ▢▢▢▢ │ ▢▢▢▢▢ │ ▢▢▢      │
│ ▢▢▢▢▢ │ ▢▢▢▢ │ ▢▢▢▢▢ │ ▢▢▢      │
│ ▢▢▢▢▢ │ ▢▢▢▢ │ ▢▢▢▢▢ │ ▢▢▢      │
└──────────────────────────────────────┘
```

**Spinner:**
```
┌─────────────────────┐
│                     │
│    ⏳ Loading...    │
│                     │
└─────────────────────┘
```

**Progress Bar:**
```
[████████████░░░░░░░░░░]  60%
```

---

### 7.8 Empty States

**Source:** Best UX practices
**Why Best:** Actionable with clear next steps

```
┌─────────────────────────────────────┐
│                                     │
│         📭                          │
│    No accounts yet                  │
│                                     │
│  Get started by creating your      │
│  first account                     │
│                                     │
│  [+ Create Account]                │
│                                     │
└─────────────────────────────────────┘
```

**With Filters Applied:**
```
┌─────────────────────────────────────┐
│         🔍                          │
│  No results found                  │
│                                     │
│  Try adjusting your filters or     │
│  search terms                      │
│                                     │
│  Active: Ledger=1, Balance>$1M     │
│  [Clear Filters]                   │
└─────────────────────────────────────┘
```

---

---

> **Navigation**: [← Previous](07-UTILITIES.md) | [Index](00-INDEX.md) | [Next →](09-ADVANCED-LIBRARY.md)
