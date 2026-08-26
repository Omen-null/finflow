import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export const CategoryDonutChart = () => {
  const { categoryBreakdown, currency } = useFinance();

  const totalExpense = categoryBreakdown.reduce((acc, curr) => acc + curr.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percent = totalExpense > 0 ? Math.round((data.value / totalExpense) * 100) : 0;
      return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-semibold text-slate-800 dark:text-slate-200">{data.name}</p>
          <p className="text-indigo-600 dark:text-indigo-400 font-bold">
            {formatCurrency(data.value, currency)} ({percent}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Expense by Category
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Real-time breakdown of current expenditure
        </p>
      </div>

      <div className="h-52 relative">
        {categoryBreakdown.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No expense records logged yet.
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={200} debounce={50}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-slate-400">Total Spent</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                {formatCurrency(totalExpense, currency)}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Category Legend List */}
      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
        {categoryBreakdown.slice(0, 4).map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-slate-600 dark:text-slate-400 truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
