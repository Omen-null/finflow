import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { AlertTriangle } from 'lucide-react';

export const BudgetProgressList = ({ onOpenBudgetModal }) => {
  const { budgets, transactions, currency } = useFinance();

  // Calculate actual spending per category
  const getCategorySpending = (categoryName) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === categoryName)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  return (
    <div className="lustre-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="label-xs mb-0.5">Spending Targets</p>
          <h2 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            Budget Allocations
          </h2>
        </div>
        <button
          onClick={onOpenBudgetModal}
          className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] bg-[#F5F0EA] dark:bg-[#222222] px-2.5 py-1 rounded-xl hover:bg-[#EDE8E1] dark:hover:bg-[#282828] transition-colors border border-[#E8E2DA] dark:border-white/10"
        >
          Manage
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
                  <span className="text-[#0F0E0D] dark:text-[#FBF9F6] font-extrabold">{budget.category}</span>
                  {isOverBudget && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-rose-500 font-extrabold">
                      <AlertTriangle className="w-3 h-3" /> Over
                    </span>
                  )}
                </div>
                <span className="text-[#6B645C] dark:text-[#A39B92] font-semibold">
                  <span className={isOverBudget ? 'text-rose-500 font-extrabold' : 'text-[#0F0E0D] dark:text-[#FBF9F6] font-extrabold'}>
                    {formatCurrency(spent, currency)}
                  </span>{' '}
                  / {formatCurrency(budget.allocated, currency)}
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full bg-[#F5F0EA] dark:bg-[#252525] h-2 rounded-full overflow-hidden border border-transparent dark:border-white/5">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOverBudget
                      ? 'bg-rose-500'
                      : percent > 80
                      ? 'bg-amber-500'
                      : 'bg-[#0F0E0D] dark:bg-[#FBF9F6]'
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
