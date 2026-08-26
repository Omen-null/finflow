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
  openProfile,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { dbInfo } = useFinance();

  const navItems = [
    { id: 'dashboard',    label: 'Overview',      icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions',  icon: ReceiptText },
    { id: 'analytics',    label: 'Analytics',     icon: PieChart },
    { id: 'budgets',      label: 'Budgets',        icon: Target },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FBF9F6] dark:bg-[#141414] border-r border-[#E8E2DA] dark:border-white/10 select-none">
      {/* Brand logo */}
      <div className="p-6 pb-5 flex items-center justify-between">
        <FinFlowLogo />
        {/* Mobile close button */}
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-[#252525] transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <p className="label-xs px-3 mb-2">Main Menu</p>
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
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl font-extrabold text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sidebar-link'
                  : 'text-[#3A3630] dark:text-[#A39B92] hover:bg-[#EDE8E1] dark:hover:bg-[#222222] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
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
            className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl font-bold text-sm text-[#3A3630] dark:text-[#A39B92] hover:bg-[#EDE8E1] dark:hover:bg-[#222222] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-all duration-150"
          >
            <Settings className="w-4.5 h-4.5 text-[#9B9289]" strokeWidth={2} />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Database status pill - dynamically showing .env database */}
      <div className="px-3 pb-3">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#F5F0EA] dark:bg-[#202020] border border-[#E8E2DA] dark:border-white/10">
          <span className="w-2 h-2 rounded-full flex-shrink-0 bg-emerald-500 shadow-sm shadow-emerald-500/50 animate-pulse" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-[#0F0E0D] dark:text-[#FBF9F6] truncate">
              MySQL Connected
            </p>
            <p className="text-[10px] text-[#9B9289] dark:text-[#A39B92] truncate">
              {dbInfo?.database || 's40_pg2'} • {dbInfo?.host || 'db.noctiscloud.com'}
            </p>
          </div>
          <Database className="w-3.5 h-3.5 text-[#9B9289] flex-shrink-0" />
        </div>
      </div>

      {/* User card (clickable to edit profile) */}
      <div className="p-3 border-t border-[#E8E2DA] dark:border-white/10">
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <button
              type="button"
              onClick={() => { openProfile?.(); setIsMobileOpen(false); }}
              className="w-9 h-9 rounded-2xl bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] font-extrabold text-xs flex items-center justify-center flex-shrink-0 overflow-hidden hover:scale-105 transition-transform"
              title="Edit Profile"
            >
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span>{user.name.slice(0, 2).toUpperCase()}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => { openProfile?.(); setIsMobileOpen(false); }}
              className="flex-1 min-w-0 text-left hover:opacity-80 transition-opacity"
            >
              <p className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] truncate leading-tight">
                {user.name}
              </p>
              <p className="text-[11px] text-[#9B9289] dark:text-[#A39B92] truncate leading-tight">
                {user.email}
              </p>
            </button>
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
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-[#111111] border-r border-[#E8E2DA] dark:border-white/8 flex flex-col lg:hidden transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};
