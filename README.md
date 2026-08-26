# FinFlow — Full-Stack Financial Intelligence & Analytics Suite

![FinFlow Banner](https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png)

<div align="center">

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT Auth](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**A modern, high-performance financial analytics and expense management platform with real-time MySQL persistence, multi-currency support, dark mode, and interactive data visualizations.**

</div>

---

## 🌟 Key Features

### 🔐 Full-Stack MySQL & User Authentication
- **Secure Authentication:** Register and login with bcrypt password hashing and JWT authorization.
- **Isolated User Ledgers:** Dedicated records per user for transactions, category budgets, and financial metrics.
- **Automated DB Migration:** Creates MySQL tables (`users`, `transactions`, `budgets`) automatically on server boot.

### 📊 Real-Time Financial Intelligence & Analytics
- **Executive KPI Cards:** Real-time tracking of Total Balance, Monthly Inflow, Monthly Burn, and Savings Retention Rate.
- **Interactive Revenue & Expense Charts:** Toggle between rounded bar charts and smooth gradient area charts powered by Recharts.
- **Category Donut Breakdown:** Visual expense distribution across Infrastructure, Software & SaaS, Consulting, Marketing, and Operations.
- **Cost Center Velocity & Payment Channels:** Overhead breakdown by vendor (AWS, Stripe, Figma, etc.) and settlement split analysis.

### 💳 Complete Transactions Ledger (CRUD)
- **Instant Search & Multi-Level Filters:** Filter by keyword, category, transaction type (income/expense), and date ranges.
- **Sorting & Pagination:** Instant column sorting with responsive pagination controls.
- **Modal Workflows:** Add, edit, or delete transactions with form validation and instant feedback.
- **CSV Data Export:** One-click spreadsheet export for auditing and reports.

### 🎯 Dynamic Budget Tracking & Quick Vendor Dispatch
- **Threshold Alerts:** Category progress bars with automatic status indicators (Warning at 80%+, Exceeded at 100%+).
- **Quick Vendor Transfer:** Fast dispatch simulator with brand logo integration (AWS, GitHub, Figma, Upwork, etc.).
- **Global Currency Engine:** Instant toggle between LKR (Rs.), USD ($), EUR (€), and GBP (£) with high-res flag icons.
- **Ultra-High Contrast Dark Mode:** Sleek dark/light theme toggle with persistent user preference.

---

## 🏗️ Technology Architecture

```
finflow/
├── server/                    # Express.js Backend API
│   ├── config/                # MySQL Connection Pool & Auto-migration
│   ├── controllers/           # Auth, Transactions, Budgets, Analytics
│   ├── middleware/            # JWT Authorization Middleware
│   ├── routes/                # REST API Endpoints (/api/auth, /api/transactions, etc.)
│   └── server.js              # Express Entry Point & Database Bootstrap
├── src/                       # React 19 Frontend (Vite)
│   ├── components/
│   │   ├── analytics/         # AnalyticsView & Recharts visualizations
│   │   ├── auth/              # AuthPage (Login / Register Modal)
│   │   ├── budgets/           # BudgetsView & BudgetModal
│   │   ├── common/            # CurrencyDropdown, FlagIcon, VendorIcon, Toast
│   │   ├── dashboard/         # StatCard, RevenueChart, Donut, QuickTransfer
│   │   ├── layout/            # Navbar & Sidebar navigation
│   │   └── transactions/      # TransactionTable, Modal, & Filters
│   ├── context/               # AuthContext, FinanceContext, ThemeContext
│   ├── utils/                 # Currency formatters & date helpers
│   └── App.jsx                # Main Application Shell
├── index.html                 # App Entry Point
├── package.json               # Full-Stack Dependencies & Scripts
├── tailwind.config.js         # Tailwind Styling & Color Tokens
└── vite.config.js             # Vite Build Configuration
```

---

## 🗄️ MySQL Database Schema

```sql
CREATE DATABASE IF NOT EXISTS `finflow_db`;
USE `finflow_db`;

-- Users Table
CREATE TABLE `users` (
  `id` VARCHAR(64) PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Transactions Table
CREATE TABLE `transactions` (
  `id` VARCHAR(64) PRIMARY KEY,
  `userId` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(12, 2) NOT NULL,
  `type` ENUM('income', 'expense') NOT NULL,
  `date` DATE NOT NULL,
  `status` VARCHAR(50) DEFAULT 'completed',
  `paymentMethod` VARCHAR(100) DEFAULT 'Credit Card',
  `notes` TEXT,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

-- Budgets Table
CREATE TABLE `budgets` (
  `id` VARCHAR(64) PRIMARY KEY,
  `userId` VARCHAR(64) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `allocated` DECIMAL(12, 2) NOT NULL,
  `period` VARCHAR(50) DEFAULT 'Monthly',
  `color` VARCHAR(30) DEFAULT '#6366f1',
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **MySQL Server** (via XAMPP, WAMP, Docker, or native MySQL instance running on port `3306`)

### 2. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/finflow.git
cd finflow
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials:
```env
PORT=2525
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=finflow_db
JWT_SECRET=your_jwt_secret_key_here
```

### 4. Install Dependencies & Run
```bash
# Install dependencies
npm install

# Start both Backend API and Vite Frontend concurrently
npm run dev
```

- **Frontend App:** `http://localhost:5173`
- **Backend API:** `http://localhost:2525`

---

## 📜 License
Distributed under the **MIT License**. Free for personal and commercial usage.
