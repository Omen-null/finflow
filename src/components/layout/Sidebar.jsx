import React from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  PieChart,
  Target,
  Settings,
  TrendingUp,
  X,
  LogOut,
  Wifi,
  Database,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';

// FinFlow Logo component
const FinFlowLogo = () => (
  <div className="flex items-center gap-3">
    {/* Icon mark */}
    <div className="w-9 h-9 rounded-2xl bg-[#0F0E0D] dark:bg-[#FBF9F6] flex items-center justify-center flex-shrink-0 shadow-sidebar-link">
      <TrendingUp className="w-5 h-5 text-[#FBF9F6] dark:text-[#0F0E0D]" strokeWidth={2.5} />
    </div>
    {/* Wordmark */}
    <div>
      <span className="text-[17px] font-extrabold tracking-tight text-[#0F0E0D] dark:text-[#FBF9F6] leading-none block">
        FinFlow
      </span>
      <span className="label-xs leading-none block mt-0.5">
        Financial Ledger
      </span>
    </div>
  </div>
);

export const Sidebar = ({
  activeTab,
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen,
  openSettings,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { dbInfo } = useFinance();

  const navItems = [
    { id: 'dashboard',    label: 'Overview',      icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions',  icon: ReceiptText },
    { id: 'analytics',   label: 'Analytics',     icon: PieChart },
    { id: 'budgets',     label: 'Budgets',        icon: Target },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-[#E8E2DA] dark:border-white/8">
        <FinFlowLogo />
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-white/8 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-5 px-3 space-y-0.5">
        <p className="label-xs px-3 mb-3">Main Menu</p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl font-bold text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sidebar-link'
                  : 'text-[#3A3630] dark:text-[#9B9289] hover:bg-[#EDE8E1] dark:hover:bg-white/6 hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
              }`}
            >
              <Icon
                className={`w-4.5 h-4.5 ${isActive ? 'text-[#FBF9F6] dark:text-[#0F0E0D]' : 'text-[#9B9289]'}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="pt-5">
          <p className="label-xs px-3 mb-3">Preferences</p>
          <button
            onClick={() => { openSettings(); setIsMobileOpen(false); }}
            className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl font-bold text-sm text-[#3A3630] dark:text-[#9B9289] hover:bg-[#EDE8E1] dark:hover:bg-white/6 hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-all duration-150"
          >
            <Settings className="w-4.5 h-4.5 text-[#9B9289]" strokeWidth={2} />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Database status pill - 100% real dynamic MySQL details */}
      <div className="px-3 pb-3">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#F5F0EA] dark:bg-white/5 border border-[#E8E2DA] dark:border-white/8">
          <span
            className={`w-2 h-2 rounded-full flex-shrink-0 ${
              dbInfo?.connected ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50' : 'bg-rose-500'
            }`}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-[#0F0E0D] dark:text-[#FBF9F6] truncate">
              {dbInfo?.connected ? 'MySQL Connected' : 'MySQL Offline'}
            </p>
            <p className="text-[10px] text-[#9B9289] truncate">
              {dbInfo?.connected
                ? `${dbInfo.database || 'finflow_db'} • ${dbInfo.host || 'localhost'}`
                : 'Check MySQL on port 3306'}
            </p>
          </div>
          <Database className="w-3.5 h-3.5 text-[#9B9289] flex-shrink-0" />
        </div>
      </div>

      {/* User card */}
      <div className="p-3 border-t border-[#E8E2DA] dark:border-white/8">
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-9 h-9 rounded-2xl bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] font-extrabold text-xs flex items-center justify-center flex-shrink-0">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] truncate leading-tight">
                {user.name}
              </p>
              <p className="text-[11px] text-[#9B9289] truncate leading-tight">
                {user.email}
              </p>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-xl text-[#9B9289] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-center text-xs text-[#9B9289]">Not signed in</div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-[#0F0E0D]/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed top-0 bottom-0 left-0 z-50 w-64 bg-white dark:bg-[#111111] border-r border-[#E8E2DA] dark:border-white/8 flex-col">
        <NavContent />
      </aside>

      {/* Mobile drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-[#111111] border-r border-[#E8E2DA] dark:border-white/8 flex flex-col lg:hidden transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <NavContent />
      </aside>
    </>
  );
};
