# FinFlow — Modern SaaS Financial Intelligence & Management Suite

FinFlow is a high-performance financial analytics and expense management platform built for modern tech teams, freelancers, and businesses. It delivers real-time visibility into revenue streams, operating burn rates, budget allocations, and cash flow trends.

![FinFlow Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Core Features

### 📊 Real-Time Financial Analytics
- **KPI Performance Cards**: Live tracking of Net Balance, Monthly Inflows, Recurring Burn, and Target Savings Rate.
- **Interactive Cash Flow Trends**: Recharts-powered Area and Bar charts displaying Gross Revenue vs Operating Costs.
- **Category Expense Breakdown**: Dynamic donut visualization with proportional expenditure calculations.

### 💳 Complete Transactions Ledger (CRUD)
- **Live Search & Multi-Filters**: Instant text search across vendors/notes with type, category, and date-range filters.
- **Sorting & Pagination**: Column sorting by Date, Title, Category, and Amount.
- **Transaction Modal**: Add and edit entries with client-side form validation and custom feedback toasts.
- **Data Export**: One-click CSV ledger export for spreadsheet audits.

### 🎯 Budget Targets & Spending Limits
- **Category Quotas**: Visual budget progress bars with automatic alert thresholds (Warning at 80%+, Exceeded at 100%+).
- **Custom Goals**: Add, update, and remove department spending limits with instant recalculation.

### 🎨 Human-Centered UX
- **Theme Support**: Seamless Dark Mode and Light Mode switching with persistent state.
- **Multi-Currency Engine**: Instant toggle between USD ($), EUR (€), and GBP (£).
- **Zero Configuration Data**: LocalStorage synchronization with built-in demo reset.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts & Data Viz**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API + Custom Persistent Hooks

---

## 📂 Project Architecture

```text
src/
├── components/
│   ├── analytics/        # Performance trends & vendor cost centers
│   ├── budgets/          # Budget limit modals & quota progress
│   ├── common/           # Toast notifications, badges, shared UI
│   ├── dashboard/        # KPI StatCards, Area charts, Donut charts, Quick transfer
│   ├── layout/           # Responsive sidebar navigation & top navbar
│   ├── settings/         # Preferences modal (theme, currency, demo reset)
│   └── transactions/     # Data grid table, filters toolbar, add/edit modal
├── context/
│   ├── FinanceContext.jsx  # Primary CRUD & analytical calculation engine
│   └── ThemeContext.jsx    # Dark/Light theme switching & persistence
├── data/
│   └── mockData.js         # Realistic initial business records & categories
├── utils/
│   └── formatters.js       # Currency formatting, date parsing, CSV export
├── App.jsx                 # Main layout & router container
├── index.css               # Design tokens & custom scrollbars
└── main.jsx                # Application root entry point
```

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/finflow.git
cd finflow
npm install --legacy-peer-deps
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```

---

## 📄 License
MIT License. Free for personal and commercial usage.
