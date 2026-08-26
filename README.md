# FinFlow — Full-Stack MySQL Financial Intelligence & Management Suite

FinFlow is a high-performance, full-stack financial analytics and expense management platform built for modern tech teams, freelancers, and businesses. Powered by **React 19 + Express.js + MySQL Database + JWT Authentication**, it delivers real-time visibility into revenue streams, operating burn rates, budget allocations, and cash flow trends.

![FinFlow Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Core Features

### 🔐 Full-Stack MySQL & User Authentication
- **Real MySQL Database Persistence**: All user accounts, transactions, and budgets are securely stored in MySQL tables (`users`, `transactions`, `budgets`).
- **User Isolation & Security**: Each user registers with bcrypt-hashed passwords and receives a secure JWT token.
- **Zero Fake Data for Real Accounts**: New accounts start with clean, private ledgers ready for real-world personal or business tracking.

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

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Backend**: [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/)
- **Database**: [MySQL](https://www.mysql.com/) (Compatible with XAMPP, WAMP, Docker, or MySQL Workbench)
- **Authentication**: JWT (JSON Web Tokens) + `bcryptjs`
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts & Data Viz**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🗄️ Database Architecture (MySQL)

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

### 1. Start MySQL (e.g. XAMPP)
Start the **MySQL** module in **XAMPP Control Panel** (or your local MySQL service).

### 2. Configure Environment (`.env`)
Create or edit `.env` in the root folder:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=finflow_db
DB_PORT=3306
JWT_SECRET=finflow_enterprise_jwt_secret_2026
```

### 3. Install & Start Full-Stack App
```bash
npm install --legacy-peer-deps
npm run dev
```

* Backend API runs on: `http://localhost:5000`
* Frontend App runs on: `http://localhost:5173`

---

## 📄 License
MIT License. Free for personal and commercial usage.
