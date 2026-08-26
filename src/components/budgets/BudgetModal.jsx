import React, { useState } from 'react';
import { X, Target, Trash2 } from 'lucide-react';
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
      color: '#6366f1',
    });
    setAllocated('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0D]/50 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#E8E2DA] dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2DA] dark:border-white/8">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5F0EA] dark:bg-white/8 text-[#0F0E0D] dark:text-[#FBF9F6]">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="label-xs mb-0.5">Budget Planner</p>
              <h3 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">Monthly Category Budgets</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-white/8 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Budgets List */}
        <div className="p-6 max-h-64 overflow-y-auto space-y-4">
          <h4 className="label-xs">
            Active Category Budgets
          </h4>
          <div className="space-y-2">
            {budgets.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBF9F6] dark:bg-white/5 border border-[#E8E2DA] dark:border-white/8"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">{b.category}</p>
                  <p className="text-[11px] text-[#9B9289]">
                    Limit: {formatCurrency(b.allocated, currency)} / {b.period}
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
        </div>

        {/* Add New Budget */}
        <form onSubmit={handleAdd} className="p-6 bg-[#F5F0EA] dark:bg-white/5 border-t border-[#E8E2DA] dark:border-white/8 space-y-3">
          <h4 className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            Set New Category Limit
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2.5 bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={allocated}
              onChange={(e) => setAllocated(e.target.value)}
              placeholder={`Limit (${symbol})`}
              min="1"
              required
              className="px-3 py-2.5 bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6]"
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full py-2.5 text-xs"
          >
            Add Category Budget
          </button>
        </form>
      </div>
    </div>
  );
};
