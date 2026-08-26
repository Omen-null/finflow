import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useTheme } from '../../context/ThemeContext';
import { formatCurrency } from '../../utils/formatters';
import { MONTHLY_ANALYTICS } from '../../data/mockData';
import { TrendingUp, CreditCard, ShieldCheck, Zap } from 'lucide-react';

export const AnalyticsView = () => {
  const { transactions, summary, currency } = useFinance();
  const { theme } = useTheme();

  // Payment method breakdown
  const paymentMethodStats = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const method = t.paymentMethod || 'Other';
      map[method] = (map[method] || 0) + Math.abs(t.amount);
    });

    const total = Object.values(map).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(map).map(([name, amount]) => ({
      name,
      amount,
      percentage: Math.round((amount / total) * 100),
    }));
  }, [transactions]);

  // Top expense vendors
  const topVendors = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.title] = (map[t.title] || 0) + Math.abs(t.amount);
      });

    return Object.entries(map)
      .map(([title, total]) => ({ title, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [transactions]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Financial Intelligence & Trends
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          In-depth breakdown of recurring overheads, margins, and payment channels.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
            <span>SAVINGS & RETENTION RATE</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {summary.savingsRate}%
          </p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Healthy enterprise runway
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
            <span>AVERAGE TRANSACTION TICKET</span>
            <Zap className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {formatCurrency(
              summary.transactionCount > 0
                ? (summary.totalIncome + summary.totalExpense) / summary.transactionCount
                : 0,
              currency
            )}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Across {summary.transactionCount} active records
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
            <span>NET MARGIN RECOVERY</span>
            <ShieldCheck className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {formatCurrency(summary.totalBalance, currency)}
          </p>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-1">
            Positive capital flow
          </p>
        </div>
      </div>

      {/* Bar Chart: Monthly Comparison */}
      <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Revenue vs Operating Costs (Monthly)
            </h2>
            <p className="text-xs text-slate-400">Comparing gross intake vs expenses</p>
          </div>
        </div>

        <div className="h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height={260} debounce={50}>
            <BarChart data={MONTHLY_ANALYTICS}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: theme === 'dark' ? '#94a3b8' : '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: theme === 'dark' ? '#94a3b8' : '#64748b', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid #334155',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="income" name="Revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" name="Expenditure" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Grid: Top Vendors & Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Vendors */}
        <div className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Top Cost Centers & Vendors
          </h3>
          <div className="space-y-3">
            {topVendors.map((vendor, idx) => (
              <div
                key={vendor.title}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {vendor.title}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {formatCurrency(vendor.total, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-[#1e293b] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Payment Method Allocation
          </h3>
          <div className="space-y-3">
            {paymentMethodStats.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">{item.name}</span>
                  <span className="text-slate-500">
                    {formatCurrency(item.amount, currency)} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
