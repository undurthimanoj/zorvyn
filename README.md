# FinFlow — Finance Dashboard

A modern, interactive personal finance dashboard built with **React + Vite**. Track income, expenses, spending patterns, and gain financial insights with an intuitive role-based UI.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## ✨ Features

### 📊 Dashboard Overview
- **Summary Cards** — Net Balance, Monthly Income, Monthly Expenses, Savings Rate with trend indicators (↑/↓ vs last month)
- **Balance Trend** — Area chart of income vs expenses over the last 6 months
- **Spending Breakdown** — Donut chart showing expense allocation by category
- **Recent Transactions** — Quick view of the last 5 transactions

### 💳 Transactions
- Full transaction table with **Date, Merchant, Category, Type, Amount**
- **Sortable** columns (click any column header)
- **Filter** by search, category, date (month), and type (income/expense)
- **Paginated** (10 per page)
- **Admin only**: Add, edit, delete transactions
- **Export to CSV** — downloads filtered transactions

### 💡 Insights
- Top spending category hero card
- Monthly income vs expense bar chart (6-month comparison)
- Category spending breakdown with animated progress bars
- Auto-generated observation cards (savings rate, vs-last-month, investment status)

### 🛡 Role-Based UI
Switch roles via the **header dropdown**:
| Role | Access |
|------|--------|
| 👁 **Viewer** | Read-only: can view all data, filter/search, and export |
| 🛡 **Admin** | Full access: can add, edit, and delete transactions |

### 🌙 Dark Mode
Toggle via the moon/sun icon in the header. Preference persists across sessions.

### 💾 Data Persistence
All data (transactions and role) is saved in **localStorage** — data survives page refreshes.

---

## 🏗 Tech Stack

| Concern | Library |
|---------|---------|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| State | React Context + useReducer |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS (custom design system) |
| Data | Mock data (localStorage persisted) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── dashboard/       # SummaryCards, BalanceTrend, SpendingBreakdown, RecentTransactions
│   ├── insights/        # MonthlyComparison, SpendingBars, ObservationCards
│   ├── layout/          # AppShell, Sidebar, Header
│   ├── transactions/    # FilterBar, TransactionTable, TransactionModal
│   └── ui/              # ToastContainer
├── context/             # AppContext (global state & actions)
├── data/                # mockData.js, constants.js
├── pages/               # Dashboard, Transactions, Insights
├── styles/              # global.css (design system)
└── utils/               # helpers.js (formatters, export, aggregation)
```

---

## 🎨 Design Decisions

- **CSS custom properties** for theming — single source of truth for colors, spacing, and typography, making dark mode a one-attribute swap on `<html>`
- **useReducer + Context** selected over Redux for this scale — clean action dispatching without the boilerplate overhead
- **Recharts** for charts — excellent React integration and responsive out of the box
- **Mock data spans 6 months** so charts, trends, and insights are immediately meaningful
- **Role state persisted in localStorage** so the selected role survives page refreshes during demos

---

## 📱 Responsive Design

- **Desktop** (> 900px): Full sidebar + 4-column summary grid
- **Tablet** (640–900px): Sidebar collapses to hamburger menu, 2-column grid
- **Mobile** (< 640px): Single-column layout, touch-friendly controls
