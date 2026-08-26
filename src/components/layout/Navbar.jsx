import React, { useState } from 'react';
import {
  Menu,
  Sun,
  Moon,
  Plus,
  Download,
  LogOut,
  Search,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { exportToCSV } from '../../utils/formatters';
import { CurrencyDropdown } from '../common/CurrencyDropdown';

// FinFlow wordmark for mobile topbar
const MobileLogo = () => (
  <div className="flex items-center gap-2.5">
    <div className="w-8 h-8 rounded-xl bg-[#0F0E0D] dark:bg-[#FBF9F6] flex items-center justify-center flex-shrink-0">
      <TrendingUp className="w-4 h-4 text-[#FBF9F6] dark:text-[#0F0E0D]" strokeWidth={2.5} />
    </div>
    <span className="text-[15px] font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight">
      FinFlow
    </span>
  </div>
);

const TAB_LABELS = {
  dashboard:    'Dashboard Overview',
  transactions: 'Transactions',
  analytics:    'Analytics',
  budgets:      'Budgets',
};

export const Navbar = ({ setIsMobileOpen, openAddModal, activeTab, openProfile }) => {
  const { theme, toggleTheme } = useTheme();
  const { transactions } = useFinance();
  const { user, isAuthenticated, logout } = useAuth();

  const handleExport = () => {
    exportToCSV(transactions, `finflow_export_${new Date().toISOString().slice(0, 10)}.csv`);
  };

  const pageLabel = TAB_LABELS[activeTab] || 'Overview';

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#F5F0EA]/90 dark:bg-[#111111]/90 backdrop-blur-md border-b border-[#E8E2DA] dark:border-white/10 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Left: hamburger (mobile) + page title (desktop) */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl text-[#9B9289] hover:bg-[#EDE8E1] dark:hover:bg-[#252525] transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile logo (hidden on desktop) */}
        <div className="lg:hidden">
          <MobileLogo />
        </div>

        {/* Desktop page breadcrumb */}
        <div className="hidden lg:block">
          <h1 className="text-[15px] font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight">
            {pageLabel}
          </h1>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Currency selector with Flag */}
        <div className="hidden sm:block">
          <CurrencyDropdown />
        </div>

        {/* Export CSV */}
        <button
          onClick={handleExport}
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#3A3630] dark:text-[#FBF9F6] bg-white dark:bg-[#181818] border border-[#E8E2DA] dark:border-white/10 rounded-xl hover:bg-[#F5F0EA] dark:hover:bg-[#252525] shadow-card transition-all"
          title="Export to CSV"
        >
          <Download className="w-3.5 h-3.5 text-[#9B9289]" />
          <span>Export</span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-[#9B9289] hover:bg-white dark:hover:bg-[#252525] border border-transparent hover:border-[#E8E2DA] dark:hover:border-white/10 transition-all shadow-sm"
          title="Toggle Theme"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-[#9B9289]" />
          )}
        </button>

        {/* User avatar or profile opener */}
        {isAuthenticated && (
          <div className="flex items-center gap-1.5 bg-white dark:bg-[#181818] border border-[#E8E2DA] dark:border-white/10 rounded-xl pl-1.5 pr-1.5 py-1 shadow-card">
            <button
              type="button"
              onClick={openProfile}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              title="Edit Profile"
            >
              <div className="w-6 h-6 rounded-lg bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] text-[10px] font-extrabold flex items-center justify-center flex-shrink-0 overflow-hidden">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{user?.name?.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <span className="text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6] max-w-[80px] truncate hidden sm:block">
                {user?.name?.split(' ')[0]}
              </span>
            </button>
            <button
              onClick={logout}
              className="p-1 rounded-lg text-[#9B9289] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors ml-0.5"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Add Transaction CTA */}
        <button
          onClick={openAddModal}
          className="btn-primary text-xs px-3.5 py-2 shadow-sidebar-link"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span className="hidden sm:inline">Add Transaction</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
};
