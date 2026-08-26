import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Plus, AlertCircle, CheckCircle, Trash2, Target } from 'lucide-react';

export const BudgetsView = ({ onOpenBudgetModal }) => {
  const { budgets, transactions, deleteBudget, currency } = useFinance();

  const getCategorySpending = (categoryName) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === categoryName)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  const totalBudgeted = budgets.reduce((acc, b) => acc + Number(b.allocated || 0), 0);
  const totalSpentAcrossBudgets = budgets.reduce((acc, b) => acc + getCategorySpending(b.category), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight">
            Budgets & Spending Limits
          </h1>
          <p className="text-xs text-[#9B9289] mt-1 font-medium">
            Manage spending limits for departments and expense categories backed by MySQL.
          </p>
        </div>
        <button
          onClick={onOpenBudgetModal}
          className="btn-primary text-xs px-4 py-2.5 shadow-sidebar-link self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span>New Budget Limit</span>
        </button>
      </div>

      {/* Summary Banner */}
      <div className="bg-[#0F0E0D] text-[#FBF9F6] rounded-3xl p-6 shadow-hero border border-black dark:border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <span className="label-xs text-[#9B9289] dark:text-[#A39B92]">Total Budget Pool</span>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1">{formatCurrency(totalBudgeted, currency)}</p>
          </div>
          <div>
            <span className="label-xs text-[#9B9289] dark:text-[#A39B92]">Total Spent to Date</span>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1">
              {formatCurrency(totalSpentAcrossBudgets, currency)}
            </p>
          </div>
          <div>
            <span className="label-xs text-[#9B9289] dark:text-[#A39B92]">Budget Allocation</span>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-[#C4FB6D]">
              {totalBudgeted > 0
                ? `${Math.round((totalSpentAcrossBudgets / totalBudgeted) * 100)}% Used`
                : '100% On Track'}
            </p>
          </div>
        </div>
      </div>

      {/* Budget Cards Grid */}
      {budgets.length === 0 ? (
        <div className="lustre-card p-12 text-center">
          <div className="w-14 h-14 rounded-3xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center mx-auto mb-3.5 shadow-sm">
            <Target className="w-7 h-7" strokeWidth={2.2} />
          </div>
          <h3 className="text-sm font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">No budget limits created yet</h3>
          <p className="text-xs text-[#9B9289] dark:text-[#A39B92] mt-1 font-medium">Add category spending targets to track real-time thresholds in MySQL.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {budgets.map((budget) => {
            const spent = getCategorySpending(budget.category);
            const allocated = Number(budget.allocated || 1);
            const percent = Math.min(Math.round((spent / allocated) * 100), 100);
            const isOver = spent > allocated;
            const isNear = percent >= 80 && !isOver;

            return (
              <div
                key={budget.id}
                className="lustre-card p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
                      {budget.category}
                    </span>
                    <button
                      onClick={() => deleteBudget(budget.id)}
                      className="p-1.5 text-[#9B9289] hover:text-rose-500 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Delete budget"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-baseline justify-between text-xs text-[#9B9289] dark:text-[#A39B92] mb-2 font-semibold">
                    <span>
                      Spent:{' '}
                      <strong className={isOver ? 'text-rose-500' : 'text-[#0F0E0D] dark:text-[#FBF9F6]'}>
                        {formatCurrency(spent, currency)}
                      </strong>
                    </span>
                    <span>Limit: {formatCurrency(allocated, currency)}</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-[#F5F0EA] dark:bg-[#252525] h-2.5 rounded-full overflow-hidden border border-transparent dark:border-white/5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver ? 'bg-rose-500' : isNear ? 'bg-amber-500' : 'bg-[#0F0E0D] dark:bg-[#FBF9F6]'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {/* Status footer */}
                <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#E8E2DA]/60 dark:border-white/10 font-semibold">
                  <span className="text-[#9B9289] dark:text-[#A39B92]">{budget.period || 'Monthly'}</span>
                  {isOver ? (
                    <span className="inline-flex items-center gap-1 text-rose-500 font-extrabold text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5" /> Exceeded by {formatCurrency(spent - allocated, currency)}
                    </span>
                  ) : isNear ? (
                    <span className="inline-flex items-center gap-1 text-amber-500 font-extrabold text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5" /> Warning (80%+)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-extrabold text-[11px]">
                      <CheckCircle className="w-3.5 h-3.5" /> On Target
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
