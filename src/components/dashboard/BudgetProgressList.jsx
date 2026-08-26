import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Target, AlertTriangle } from 'lucide-react';

export const BudgetProgressList = ({ onOpenBudgetModal }) => {
  const { budgets, transactions, currency } = useFinance();

  // Calculate actual spending per category
  const getCategorySpending = (categoryName) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === categoryName)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Budget Allocations
          </h2>
        </div>
        <button
          onClick={onOpenBudgetModal}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Manage Goals
        </button>
      </div>

      <div className="space-y-4">
        {budgets.slice(0, 4).map((budget) => {
          const spent = getCategorySpending(budget.category);
          const percent = Math.min(Math.round((spent / budget.allocated) * 100), 100);
          const isOverBudget = spent > budget.allocated;

          return (
            <div key={budget.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{budget.category}</span>
                  {isOverBudget && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-rose-500 font-bold">
                      <AlertTriangle className="w-3 h-3" /> Over limit
                    </span>
                  )}
                </div>
                <span className="text-slate-500 dark:text-slate-400">
                  <span className={isOverBudget ? 'text-rose-500 font-bold' : 'text-slate-700 dark:text-slate-300'}>
                    {formatCurrency(spent, currency)}
                  </span>{' '}
                  / {formatCurrency(budget.allocated, currency)}
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOverBudget
                      ? 'bg-rose-500'
                      : percent > 80
                      ? 'bg-amber-500'
                      : 'bg-indigo-500'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
