import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Target, Plus, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';

export const BudgetsView = ({ onOpenBudgetModal }) => {
  const { budgets, transactions, deleteBudget, currency } = useFinance();

  const getCategorySpending = (categoryName) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === categoryName)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  const totalBudgeted = budgets.reduce((acc, b) => acc + b.allocated, 0);
  const totalSpentAcrossBudgets = budgets.reduce((acc, b) => acc + getCategorySpending(b.category), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Budgets & Spending Targets
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Set and manage department & category expenditure limits.
          </p>
        </div>
        <button
          onClick={onOpenBudgetModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Budget Limit</span>
        </button>
      </div>

      {/* Summary Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-800 text-white rounded-2xl p-6 shadow-lg shadow-indigo-600/10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">
              Total Budget Pool
            </span>
            <p className="text-3xl font-extrabold mt-1">{formatCurrency(totalBudgeted, currency)}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">
              Total Spent to Date
            </span>
            <p className="text-3xl font-extrabold mt-1">
              {formatCurrency(totalSpentAcrossBudgets, currency)}
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">
              Budget Health
            </span>
            <p className="text-3xl font-extrabold mt-1">
              {totalBudgeted > 0
                ? `${Math.round((totalSpentAcrossBudgets / totalBudgeted) * 100)}% Used`
                : '100%'}
            </p>
          </div>
        </div>
      </div>

      {/* Budget Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {budgets.map((budget) => {
          const spent = getCategorySpending(budget.category);
          const percent = Math.min(Math.round((spent / budget.allocated) * 100), 100);
          const isOver = spent > budget.allocated;
          const isNear = percent >= 80 && !isOver;

          return (
            <div
              key={budget.id}
              className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {budget.category}
                  </span>
                  <button
                    onClick={() => deleteBudget(budget.id)}
                    className="p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-baseline justify-between text-xs text-slate-500 mb-2">
                  <span>Spent: <strong className={isOver ? 'text-rose-500' : 'text-slate-800 dark:text-slate-200'}>{formatCurrency(spent, currency)}</strong></span>
                  <span>Limit: {formatCurrency(budget.allocated, currency)}</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOver ? 'bg-rose-500' : isNear ? 'bg-amber-500' : 'bg-indigo-600'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* Status footer */}
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-400 font-medium">{budget.period} Period</span>
                {isOver ? (
                  <span className="inline-flex items-center gap-1 text-rose-500 font-bold">
                    <AlertCircle className="w-3.5 h-3.5" /> Exceeded by {formatCurrency(spent - budget.allocated, currency)}
                  </span>
                ) : isNear ? (
                  <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                    <AlertCircle className="w-3.5 h-3.5" /> Warning (80%+)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
                    <CheckCircle className="w-3.5 h-3.5" /> On Target
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
