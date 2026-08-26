import React, { useState } from 'react';
import { X, Target, Trash2, Plus } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, getCurrencySymbol } from '../../utils/formatters';

export const BudgetModal = ({ isOpen, onClose }) => {
  const { budgets, addBudget, deleteBudget, currency } = useFinance();
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [allocated, setAllocated] = useState('');

  const symbol = getCurrencySymbol(currency).trim();

  if (!isOpen) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!allocated || Number(allocated) <= 0) return;

    addBudget({
      category,
      allocated: Number(allocated),
      period: 'Monthly',
      color: '#0F0E0D',
    });
    setAllocated('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0D]/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#181818] rounded-3xl border border-[#E8E2DA] dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2DA] dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
              <Target className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <p className="label-xs mb-0.5">Budget Allocation</p>
              <h3 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">Category Spending Limits</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Budgets List */}
        <div className="p-6 max-h-60 overflow-y-auto space-y-3">
          <h4 className="label-xs">Active Limits in MySQL</h4>
          {budgets.length === 0 ? (
            <p className="text-xs text-[#9B9289] dark:text-[#A39B92] text-center py-4">No budget limits active. Create one below.</p>
          ) : (
            <div className="space-y-2">
              {budgets.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBF9F6] dark:bg-[#222222] border border-[#E8E2DA] dark:border-white/10"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">{b.category}</p>
                    <p className="text-[11px] text-[#9B9289] dark:text-[#A39B92] font-semibold">
                      Limit: {formatCurrency(b.allocated, currency)} / {b.period || 'Monthly'}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteBudget(b.id)}
                    className="p-1.5 text-[#9B9289] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add New Budget */}
        <form onSubmit={handleAdd} className="p-6 bg-[#F5F0EA] dark:bg-[#1E1E1E] border-t border-[#E8E2DA] dark:border-white/10 space-y-3">
          <h4 className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            Set New Category Limit
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3.5 py-2.5 bg-white dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-white dark:bg-[#141414] text-[#0F0E0D] dark:text-[#FBF9F6]">
                  {c}
                </option>
              ))}
            </select>

            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded-lg bg-[#F5F0EA] dark:bg-[#252525] text-[#0F0E0D] dark:text-[#FBF9F6] border border-[#E8E2DA] dark:border-white/10">
                  {symbol}
                </span>
              </div>
              <input
                type="number"
                value={allocated}
                onChange={(e) => setAllocated(e.target.value)}
                placeholder="0.00"
                min="1"
                step="any"
                required
                className="w-full pl-14 pr-3 py-2.5 bg-white dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-2.5 text-xs font-extrabold shadow-sidebar-link flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            <span>Add Category Limit</span>
          </button>
        </form>
      </div>
    </div>
  );
};
