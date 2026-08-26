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
        <div className="bg-[#0F0E0D] text-[#FBF9F6] border border-white/10 p-2.5 rounded-2xl shadow-2xl text-xs space-y-1">
          <p className="font-extrabold text-sm">{data.name}</p>
          <p className="text-[#C4FB6D] font-extrabold">
            {formatCurrency(data.value, currency)} ({percent}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="lustre-card p-5 flex flex-col justify-between">
      <div>
        <p className="label-xs mb-0.5">Spending Breakdown</p>
        <h2 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
          Expense by Category
        </h2>
      </div>

      <div className="h-52 relative">
        {categoryBreakdown.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-[#6B645C] dark:text-[#A39B92] font-semibold">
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
              <span className="text-[10px] uppercase font-extrabold text-[#6B645C] dark:text-[#A39B92]">Total Spent</span>
              <span className="text-sm font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
                {formatCurrency(totalExpense, currency)}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Category Legend List */}
      <div className="grid grid-cols-2 gap-2.5 mt-4 pt-3 border-t border-[#E8E2DA] dark:border-white/10 text-xs">
        {categoryBreakdown.slice(0, 4).map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-[#0F0E0D] dark:text-[#FBF9F6] font-bold text-xs truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
