import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { MONTHLY_ANALYTICS } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';
import { useTheme } from '../../context/ThemeContext';
import { getCurrencySymbol } from '../../utils/formatters';

export const RevenueChart = () => {
  const { currency } = useFinance();
  const { theme } = useTheme();
  const [timeframe, setTimeframe] = useState('6M');

  const symbol = getCurrencySymbol(currency);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/8 p-3 rounded-2xl shadow-card text-xs space-y-1.5">
          <p className="font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">{label} 2026</p>
          <div className="flex items-center justify-between gap-4 text-emerald-600 dark:text-emerald-400">
            <span>Income:</span>
            <span className="font-semibold">{symbol}{payload[0]?.value?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-rose-500">
            <span>Expenses:</span>
            <span className="font-semibold">{symbol}{payload[1]?.value?.toLocaleString()}</span>
          </div>
          <div className="pt-1 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 text-indigo-500 font-semibold">
            <span>Net Profit:</span>
            <span>{symbol}{(payload[0]?.value - payload[1]?.value)?.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="lustre-card p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <p className="label-xs mb-0.5">Monthly Performance</p>
          <h2 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            Cash Flow Analytics
          </h2>
        </div>

        <div className="inline-flex bg-[#F5F0EA] dark:bg-white/6 p-1 rounded-xl text-xs font-extrabold self-start sm:self-auto">
          {['1M', '3M', '6M', '1Y'].map((tab) => (
            <button
              key={tab}
              onClick={() => setTimeframe(tab)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                timeframe === tab
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sm'
                  : 'text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height={260} debounce={50}>
          <AreaChart data={MONTHLY_ANALYTICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme === 'dark' ? '#94a3b8' : '#64748b', fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme === 'dark' ? '#94a3b8' : '#64748b', fontSize: 12 }}
              tickFormatter={(v) => `${symbol}${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', paddingBottom: '12px' }}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#incomeGrad)"
            />
            <Area
              type="monotone"
              dataKey="expense"
              name="Expenses"
              stroke="#f43f5e"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#expenseGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
