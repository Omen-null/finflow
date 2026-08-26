import React from 'react';
import { X, Moon, Sun, DollarSign, Database, CheckCircle2, AlertCircle } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useTheme } from '../../context/ThemeContext';
import { FlagIcon } from '../common/FlagIcon';

export const SettingsModal = ({ isOpen, onClose }) => {
  const { currency, setCurrency, dbInfo, checkDbStatus } = useFinance();
  const { theme, toggleTheme } = useTheme();

  if (!isOpen) return null;

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs.' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0D]/50 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-md bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#E8E2DA] dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2DA] dark:border-white/8">
          <div>
            <p className="label-xs mb-0.5">Preferences</p>
            <h3 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">Workspace Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-white/8 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Live MySQL Database Connection Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] flex items-center gap-1.5">
                <Database className="w-4 h-4 text-[#9B9289]" />
                MySQL Database Connection
              </label>
              <button
                type="button"
                onClick={checkDbStatus}
                className="text-[11px] font-bold text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] underline"
              >
                Check Link
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F5F0EA] dark:bg-white/5 border border-[#E8E2DA] dark:border-white/8 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#9B9289]">Status:</span>
                <span className="inline-flex items-center gap-1.5 font-bold">
                  {dbInfo?.connected ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Live & Connected</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                      <span className="text-rose-500">Offline / Disconnected</span>
                    </>
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#9B9289]">Active Database:</span>
                <span className="font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
                  {dbInfo?.database || 'finflow_db'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#9B9289]">Host & Port:</span>
                <span className="font-semibold text-[#3A3630] dark:text-[#FBF9F6]">
                  {dbInfo?.host || 'localhost'}:{dbInfo?.port || 3306}
                </span>
              </div>
            </div>
          </div>

          {/* Currency with Flag Icons */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-[#9B9289]" />
              Accounting Currency
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {currencies.map((cur) => (
                <button
                  key={cur.code}
                  type="button"
                  onClick={() => setCurrency(cur.code)}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-2xl text-xs font-extrabold border transition-all ${
                    currency === cur.code
                      ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] border-transparent shadow-sm'
                      : 'bg-[#FBF9F6] dark:bg-white/6 text-[#3A3630] dark:text-[#9B9289] border-[#E8E2DA] dark:border-white/10 hover:border-[#0F0E0D]'
                  }`}
                >
                  <FlagIcon currency={cur.code} className="w-5 h-3.5" />
                  <span className="leading-tight">{cur.code} ({cur.symbol})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] flex items-center gap-1.5">
              {theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              Interface Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => theme !== 'light' && toggleTheme()}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all ${
                  theme === 'light'
                    ? 'bg-[#0F0E0D] text-[#FBF9F6] border-transparent shadow-sm'
                    : 'bg-[#FBF9F6] dark:bg-white/6 text-[#3A3630] dark:text-[#9B9289] border-[#E8E2DA] dark:border-white/10'
                }`}
              >
                Light Warm Mode
              </button>
              <button
                type="button"
                onClick={() => theme !== 'dark' && toggleTheme()}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all ${
                  theme === 'dark'
                    ? 'bg-[#FBF9F6] text-[#0F0E0D] border-transparent shadow-sm'
                    : 'bg-[#FBF9F6] text-[#3A3630] border-[#E8E2DA]'
                }`}
              >
                Dark Mode
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F5F0EA] dark:bg-white/5 border-t border-[#E8E2DA] dark:border-white/8 flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary text-xs px-5 py-2"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
