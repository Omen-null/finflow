import React, { useState } from 'react';
import { X, Target, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export const BudgetModal = ({ isOpen, onClose }) => {
  const { budgets, addBudget, deleteBudget, currency } = useFinance();
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [allocated, setAllocated] = useState('');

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Budget Goals & Spending Limits
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Existing Budgets List */}
        <div className="p-6 space-y-4 max-h-64 overflow-y-auto">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Category Budgets
          </h4>
          <div className="space-y-2">
            {budgets.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{b.category}</p>
                  <p className="text-[11px] text-slate-400">
                    Limit: {formatCurrency(b.allocated, currency)} / {b.period}
                  </p>
                </div>
                <button
                  onClick={() => deleteBudget(b.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Add New Budget */}
        <form onSubmit={handleAdd} className="p-6 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Set New Category Limit
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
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
              placeholder="Budget Limit ($)"
              min="1"
              required
              className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all"
          >
            Add Budget Limit
          </button>
        </form>
      </div>
    </div>
  );
};
