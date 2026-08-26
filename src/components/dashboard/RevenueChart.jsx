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

  const symbol = getCurrencySymbol(currency).trim();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const inc = payload[0]?.value || 0;
      const exp = payload[1]?.value || 0;
      const net = inc - exp;

      return (
        <div className="bg-[#0F0E0D] text-[#FBF9F6] border border-white/10 p-3 rounded-2xl shadow-2xl text-xs space-y-1.5 min-w-[170px]">
          <p className="font-extrabold text-sm border-b border-white/10 pb-1.5 mb-1.5">{label} 2026</p>
          <div className="flex items-center justify-between gap-4 text-emerald-400 font-bold">
            <span>Income:</span>
            <span>{symbol}{inc.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-rose-400 font-bold">
            <span>Expenses:</span>
            <span>{symbol}{exp.toLocaleString()}</span>
          </div>
          <div className="pt-1.5 border-t border-white/10 flex items-center justify-between gap-4 text-[#C4FB6D] font-extrabold">
            <span>Net Profit:</span>
            <span>{symbol}{net.toLocaleString()}</span>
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

        <div className="inline-flex bg-[#F5F0EA] dark:bg-[#202020] p-1 rounded-xl text-xs font-extrabold self-start sm:self-auto border border-[#E8E2DA] dark:border-white/10">
          {['1M', '3M', '6M', '1Y'].map((tab) => (
            <button
              key={tab}
              onClick={() => setTimeframe(tab)}
              className={`px-3 py-1 rounded-lg transition-all ${
                timeframe === tab
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sm'
                  : 'text-[#6B645C] dark:text-[#A39B92] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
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
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#2A2A2A' : '#E8E2DA'} vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme === 'dark' ? '#A39B92' : '#6B645C', fontSize: 11, fontWeight: 700 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme === 'dark' ? '#A39B92' : '#6B645C', fontSize: 11, fontWeight: 700 }}
              tickFormatter={(v) => `${symbol}${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingBottom: '12px' }}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#10b981"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#incomeGrad)"
            />
            <Area
              type="monotone"
              dataKey="expense"
              name="Expenses"
              stroke="#f43f5e"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#expenseGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
