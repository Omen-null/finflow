import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { StatCard } from './components/dashboard/StatCard';
import { RevenueChart } from './components/dashboard/RevenueChart';
import { CategoryDonutChart } from './components/dashboard/CategoryDonutChart';
import { BudgetProgressList } from './components/dashboard/BudgetProgressList';
import { QuickTransfer } from './components/dashboard/QuickTransfer';
import { TransactionTable } from './components/transactions/TransactionTable';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { TransactionModal } from './components/transactions/TransactionModal';
import { BudgetModal } from './components/budgets/BudgetModal';
import { BudgetsView } from './components/budgets/BudgetsView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SettingsModal } from './components/settings/SettingsModal';
import { AuthPage } from './components/auth/AuthPage';
import { Toast } from './components/common/Toast';
import { useFinance } from './context/FinanceContext';
import { useAuth } from './context/AuthContext';
import { formatCurrency } from './utils/formatters';
import {
  Wallet,
  ArrowDownRight,
  ArrowUpRight,
  PiggyBank,
  Plus,
  ArrowRight,
  Receipt,
  RotateCw,
} from 'lucide-react';

function App() {
  const { transactions, summary, currency, loadingData, refreshData } = useFinance();
  const { user, isAuthenticated, loading: authLoading } = useAuth();

  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Modals
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Filters State for Transactions Tab
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('all');

  const handleOpenAddTx = () => {
    setEditingTx(null);
    setIsTxModalOpen(true);
  };

  const handleOpenEditTx = (tx) => {
    setEditingTx(tx);
    setIsTxModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSelectedDateRange('all');
  };

  // Filtered transactions for tables
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      // Search
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        tx.title.toLowerCase().includes(query) ||
        (tx.notes && tx.notes.toLowerCase().includes(query)) ||
        tx.category.toLowerCase().includes(query);

      // Category
      const matchesCategory = selectedCategory === 'all' || tx.category === selectedCategory;

      // Type
      const matchesType = selectedType === 'all' || tx.type === selectedType;

      // Date
      let matchesDate = true;
      if (selectedDateRange !== 'all') {
        const txDate = new Date(tx.date);
        const now = new Date();
        const diffDays = Math.abs((now - txDate) / (1000 * 60 * 60 * 24));

        if (selectedDateRange === 'last7') matchesDate = diffDays <= 7;
        else if (selectedDateRange === 'last30') matchesDate = diffDays <= 30;
        else if (selectedDateRange === 'thisMonth') {
          matchesDate =
            txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
        }
      }

      return matchesSearch && matchesCategory && matchesType && matchesDate;
    });
  }, [transactions, searchQuery, selectedCategory, selectedType, selectedDateRange]);

  // If checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] flex items-center justify-center text-slate-500 text-xs font-semibold">
        Connecting to MySQL Database...
      </div>
    );
  }

  // If user is not logged in, show direct AuthPage (No fake demo data)
  if (!isAuthenticated) {
    return (
      <>
        <AuthPage />
        <Toast />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 flex flex-col lg:flex-row font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        openSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Layout Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Navbar */}
        <Navbar
          setIsMobileOpen={setIsMobileOpen}
          openAddModal={handleOpenAddTx}
          openSettings={() => setIsSettingsOpen(true)}
        />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              {/* Header Greeting */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Welcome back, {user?.name || 'User'}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Live MySQL Ledger and Financial Intelligence Workspace.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={refreshData}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                    title="Refresh MySQL Records"
                  >
                    <RotateCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
                  </button>
                  <button
                    onClick={handleOpenAddTx}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Transaction</span>
                  </button>
                </div>
              </div>

              {/* KPI Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Net Available Balance"
                  value={formatCurrency(summary.totalBalance, currency)}
                  change={transactions.length > 0 ? '+100%' : '0%'}
                  isPositive={summary.totalBalance >= 0}
                  icon={Wallet}
                  color="indigo"
                  subtitle="current balance"
                />
                <StatCard
                  title="Total Revenue / Inflow"
                  value={formatCurrency(summary.totalIncome, currency)}
                  change={transactions.length > 0 ? `${summary.transactionCount} txs` : '0 txs'}
                  isPositive={true}
                  icon={ArrowDownRight}
                  color="emerald"
                  subtitle="gross collections"
                />
                <StatCard
                  title="Total Expenses / Burn"
                  value={formatCurrency(summary.totalExpense, currency)}
                  change={summary.totalExpense > 0 ? 'Recorded' : 'None'}
                  isPositive={false}
                  icon={ArrowUpRight}
                  color="rose"
                  subtitle="recorded overhead"
                />
                <StatCard
                  title="Savings Rate"
                  value={`${summary.savingsRate}%`}
                  change={summary.savingsRate > 0 ? 'Positive' : '0%'}
                  isPositive={true}
                  icon={PiggyBank}
                  color="amber"
                  subtitle="reserve margin"
                />
              </div>

              {/* Charts Section: Area & Donut */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <RevenueChart />
                </div>
                <div>
                  <CategoryDonutChart />
                </div>
              </div>

              {/* Operational Row: Quick Transfer & Budgets */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <QuickTransfer />
                <BudgetProgressList onOpenBudgetModal={() => setIsBudgetModalOpen(true)} />
              </div>

              {/* Recent Transactions Table Preview */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      Recent Activity
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Live MySQL financial ledger records
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <TransactionTable
                  filteredTransactions={transactions}
                  onEditTransaction={handleOpenEditTx}
                  limit={5}
                  showPagination={false}
                />
              </div>
            </div>
          )}

          {/* TAB 2: TRANSACTIONS MANAGEMENT */}
          {activeTab === 'transactions' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Transactions Ledger
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Live records from MySQL database table.
                  </p>
                </div>
                <button
                  onClick={handleOpenAddTx}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Transaction</span>
                </button>
              </div>

              {/* Filter Toolbar */}
              <TransactionFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                selectedDateRange={selectedDateRange}
                setSelectedDateRange={setSelectedDateRange}
                onResetFilters={handleResetFilters}
              />

              {/* Data Table */}
              <TransactionTable
                filteredTransactions={filteredTransactions}
                onEditTransaction={handleOpenEditTx}
                showPagination={true}
              />
            </div>
          )}

          {/* TAB 3: ANALYTICS & TRENDS */}
          {activeTab === 'analytics' && (
            <div className="animate-fade-in">
              <AnalyticsView />
            </div>
          )}

          {/* TAB 4: BUDGETS & GOALS */}
          {activeTab === 'budgets' && (
            <div className="animate-fade-in">
              <BudgetsView onOpenBudgetModal={() => setIsBudgetModalOpen(true)} />
            </div>
          )}
        </main>
      </div>

      {/* Modals & Portals */}
      <TransactionModal
        isOpen={isTxModalOpen}
        onClose={() => setIsTxModalOpen(false)}
        transactionToEdit={editingTx}
      />

      <BudgetModal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Global Toast Alerts */}
      <Toast />
    </div>
  );
}

export default App;
