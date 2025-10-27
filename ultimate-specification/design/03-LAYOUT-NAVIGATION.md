# Layout & Navigation

> **Navigation**: [← Previous](02-COMPONENT-LIBRARY.md) | [Index](00-DESIGN-INDEX.md) | [Next →](04-PAGES-DASHBOARD-ACCOUNTS.md)

---

## Contents

- App Shell
- Top Bar
- Sidebar
- Command Palette
- Breadcrumbs

---

# 3. Layout & Navigation

## 3.1 App Shell Layout

```html
<div class="app-shell">
  <!-- Top Bar -->
  <header class="top-bar">
    <!-- Top bar content -->
  </header>

  <!-- Sidebar -->
  <aside class="sidebar">
    <!-- Sidebar content -->
  </aside>

  <!-- Main Content -->
  <main class="main-content">
    <!-- Page content -->
  </main>
</div>
```

```css
.app-shell {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: 64px 1fr;
  grid-template-areas:
    "sidebar topbar"
    "sidebar main";
  min-height: 100vh;
  background-color: var(--gray-50);
}

.top-bar {
  grid-area: topbar;
  background-color: white;
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  padding: 0 var(--space-6);
  gap: var(--space-4);
  z-index: var(--z-sticky);
}

.sidebar {
  grid-area: sidebar;
  background-color: white;
  border-right: 1px solid var(--gray-200);
  overflow-y: auto;
  z-index: var(--z-fixed);
}

.main-content {
  grid-area: main;
  padding: var(--space-6);
  overflow-y: auto;
}

/* Responsive */
@media (max-width: 768px) {
  .app-shell {
    grid-template-columns: 1fr;
    grid-template-rows: 64px 1fr;
    grid-template-areas:
      "topbar"
      "main";
  }

  .sidebar {
    position: fixed;
    left: -240px;
    top: 64px;
    bottom: 0;
    width: 240px;
    transition: transform var(--duration-medium) var(--ease-out);
    z-index: var(--z-modal);
  }

  .sidebar.open {
    transform: translateX(240px);
  }
}
```

## 3.2 Top Navigation Bar

```html
<header class="top-bar">
  <!-- Logo -->
  <div class="top-bar-logo">
    <TigerBeetleLogo />
    <span>TigerBeetle</span>
  </div>

  <!-- Global Search (⌘K trigger) -->
  <button class="search-trigger">
    <SearchIcon />
    <span>Search...</span>
    <kbd class="kbd">⌘K</kbd>
  </button>

  <!-- Right side -->
  <div class="top-bar-right">
    <!-- Notifications -->
    <button class="btn-icon btn-ghost" aria-label="Notifications">
      <BellIcon />
      <span class="notification-badge">3</span>
    </button>

    <!-- User menu -->
    <button class="user-menu-trigger">
      <Avatar src="/user.jpg" alt="Admin" />
      <span>Admin</span>
      <ChevronDownIcon />
    </button>
  </div>
</header>
```

```css
.top-bar-logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-weight: var(--font-semibold);
  color: var(--gray-900);
}

.search-trigger {
  flex: 1;
  max-width: 400px;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-all);
}

.search-trigger:hover {
  background-color: var(--gray-100);
  border-color: var(--gray-300);
}

.search-trigger span {
  flex: 1;
  text-align: left;
  font-size: var(--text-sm);
  color: var(--gray-500);
}

.kbd {
  padding: var(--space-1) var(--space-2);
  background-color: white;
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--gray-600);
  box-shadow: var(--shadow-xs);
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-left: auto;
}

.notification-badge {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--space-5);
  height: var(--space-5);
  padding: 0 var(--space-1);
  background-color: var(--error-500);
  color: white;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  border: 2px solid white;
}

.user-menu-trigger {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-colors);
}

.user-menu-trigger:hover {
  background-color: var(--gray-100);
}
```

## 3.3 Sidebar Navigation

```html
<aside class="sidebar">
  <nav class="sidebar-nav">
    <!-- Dashboard -->
    <a href="/" class="sidebar-link sidebar-link-active">
      <HomeIcon />
      <span>Dashboard</span>
    </a>

    <!-- Accounts Section -->
    <div class="sidebar-section">
      <h3 class="sidebar-section-title">Accounts</h3>
      <a href="/accounts" class="sidebar-link">
        <BuildingIcon />
        <span>All Accounts</span>
      </a>
      <a href="/accounts/create" class="sidebar-link">
        <PlusIcon />
        <span>Create Account</span>
      </a>
    </div>

    <!-- Transfers Section -->
    <div class="sidebar-section">
      <h3 class="sidebar-section-title">Transfers</h3>
      <a href="/transfers" class="sidebar-link">
        <ArrowRightLeftIcon />
        <span>All Transfers</span>
      </a>
      <a href="/transfers/create" class="sidebar-link">
        <PlusIcon />
        <span>Create Transfer</span>
      </a>
      <a href="/transfers/pending" class="sidebar-link">
        <ClockIcon />
        <span>Pending</span>
        <span class="badge badge-warning badge-count">234</span>
      </a>
    </div>

    <!-- Multi-Transfers -->
    <div class="sidebar-section">
      <h3 class="sidebar-section-title">Multi-Transfers</h3>
      <a href="/multi-transfers/multi-debit" class="sidebar-link">
        <span>Multi-Debit</span>
      </a>
      <a href="/multi-transfers/multi-credit" class="sidebar-link">
        <span>Multi-Credit</span>
      </a>
      <a href="/multi-transfers/multi-debit-credit" class="sidebar-link">
        <span>Multi-Debit-Credit</span>
      </a>
    </div>

    <!-- Utilities -->
    <div class="sidebar-section">
      <h3 class="sidebar-section-title">Utilities</h3>
      <a href="/utilities/id-generator" class="sidebar-link">
        <HashIcon />
        <span>ID Generator</span>
      </a>
      <a href="/utilities/export" class="sidebar-link">
        <DownloadIcon />
        <span>Export Data</span>
      </a>
      <a href="/health" class="sidebar-link">
        <ActivityIcon />
        <span>System Health</span>
      </a>
    </div>
  </nav>
</aside>
```

```css
.sidebar-nav {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-top: var(--space-4);
}

.sidebar-section-title {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2-5) var(--space-3);
  font-size: var(--text-sm);
  color: var(--gray-700);
  border-radius: var(--radius-md);
  transition: var(--transition-colors);
  text-decoration: none;
}

.sidebar-link:hover {
  background-color: var(--gray-100);
  color: var(--gray-900);
}

.sidebar-link-active {
  background-color: var(--primary-50);
  color: var(--primary-700);
  font-weight: var(--font-medium);
}

.sidebar-link svg {
  width: var(--space-5);
  height: var(--space-5);
}

.sidebar-link .badge {
  margin-left: auto;
}
```

## 3.4 Command Palette (⌘K)

```html
<!-- Backdrop -->
<div class="command-palette-backdrop"></div>

<!-- Command Palette -->
<div class="command-palette">
  <div class="command-palette-container">
    <!-- Search Input -->
    <div class="command-palette-header">
      <SearchIcon />
      <input
        type="text"
        class="command-palette-input"
        placeholder="Search accounts, transfers, or commands..."
        autofocus
      />
    </div>

    <!-- Results -->
    <div class="command-palette-results">
      <!-- Quick Actions -->
      <div class="command-palette-group">
        <div class="command-palette-group-title">Quick Actions</div>
        <button class="command-palette-item">
          <PlusIcon />
          <span>Create Account</span>
          <kbd class="kbd">⌘⇧A</kbd>
        </button>
        <button class="command-palette-item">
          <ArrowRightLeftIcon />
          <span>Create Transfer</span>
          <kbd class="kbd">⌘⇧T</kbd>
        </button>
      </div>

      <!-- Navigation -->
      <div class="command-palette-group">
        <div class="command-palette-group-title">Navigation</div>
        <button class="command-palette-item">
          <HomeIcon />
          <span>Dashboard</span>
          <kbd class="kbd">⌘1</kbd>
        </button>
        <button class="command-palette-item">
          <BuildingIcon />
          <span>Accounts</span>
          <kbd class="kbd">⌘2</kbd>
        </button>
      </div>

      <!-- Search Results -->
      <div class="command-palette-group">
        <div class="command-palette-group-title">Search Results</div>
        <button class="command-palette-item">
          <FileIcon />
          <div class="command-palette-item-content">
            <div>Account #1000000000000001</div>
            <div class="command-palette-item-meta">
              Ledger 1 • Balance: $50,000
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Footer -->
    <div class="command-palette-footer">
      <div class="command-palette-footer-shortcuts">
        <span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> Navigate</span>
        <span><kbd class="kbd">↵</kbd> Select</span>
        <span><kbd class="kbd">Esc</kbd> Close</span>
      </div>
    </div>
  </div>
</div>
```

```css
.command-palette-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.3);
  backdrop-filter: blur(4px);
  z-index: var(--z-overlay);
  animation: fadeIn var(--duration-fast) var(--ease-out);
}

.command-palette {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  padding: var(--space-16) var(--space-6);
  display: flex;
  justify-content: center;
  animation: fadeIn var(--duration-fast) var(--ease-out);
}

.command-palette-container {
  width: 100%;
  max-width: 640px;
  background-color: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-2xl);
  display: flex;
  flex-direction: column;
  max-height: 500px;
  animation: slideInUp var(--duration-medium) var(--ease-spring);
}

.command-palette-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
}

.command-palette-header svg {
  width: var(--space-5);
  height: var(--space-5);
  color: var(--gray-400);
}

.command-palette-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: var(--text-base);
  color: var(--gray-900);
}

.command-palette-input::placeholder {
  color: var(--gray-400);
}

.command-palette-results {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-2);
}

.command-palette-group {
  margin-bottom: var(--space-2);
}

.command-palette-group-title {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
}

.command-palette-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-colors);
  border: none;
  background: none;
  text-align: left;
}

.command-palette-item:hover,
.command-palette-item:focus {
  background-color: var(--gray-100);
}

.command-palette-item svg {
  width: var(--space-5);
  height: var(--space-5);
  color: var(--gray-500);
}

.command-palette-item-content {
  flex: 1;
}

.command-palette-item-meta {
  font-size: var(--text-xs);
  color: var(--gray-500);
  margin-top: var(--space-1);
}

.command-palette-item .kbd {
  margin-left: auto;
}

.command-palette-footer {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--gray-200);
  background-color: var(--gray-50);
}

.command-palette-footer-shortcuts {
  display: flex;
  gap: var(--space-4);
  font-size: var(--text-xs);
  color: var(--gray-600);
}

.command-palette-footer-shortcuts .kbd {
  margin: 0 var(--space-1);
}
```

## 3.5 Breadcrumbs

```html
<nav class="breadcrumbs" aria-label="Breadcrumb">
  <ol class="breadcrumb-list">
    <li class="breadcrumb-item">
      <a href="/" class="breadcrumb-link">Home</a>
    </li>
    <ChevronRightIcon class="breadcrumb-separator" />
    <li class="breadcrumb-item">
      <a href="/accounts" class="breadcrumb-link">Accounts</a>
    </li>
    <ChevronRightIcon class="breadcrumb-separator" />
    <li class="breadcrumb-item breadcrumb-current" aria-current="page">
      Account #100...001
    </li>
  </ol>
</nav>
```

```css
.breadcrumbs {
  padding: var(--space-4) 0;
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  list-style: none;
  padding: 0;
  margin: 0;
}

.breadcrumb-item {
  font-size: var(--text-sm);
}

.breadcrumb-link {
  color: var(--gray-600);
  text-decoration: none;
  transition: var(--transition-colors);
}

.breadcrumb-link:hover {
  color: var(--primary-600);
}

.breadcrumb-current {
  color: var(--gray-900);
  font-weight: var(--font-medium);
}

.breadcrumb-separator {
  width: var(--space-4);
  height: var(--space-4);
  color: var(--gray-400);
}
```

---

> **Navigation**: [← Previous](02-COMPONENT-LIBRARY.md) | [Index](00-DESIGN-INDEX.md) | [Next →](04-PAGES-DASHBOARD-ACCOUNTS.md)
