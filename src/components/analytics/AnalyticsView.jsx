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
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useTheme } from '../../context/ThemeContext';
import { formatCurrency } from '../../utils/formatters';
import { MONTHLY_ANALYTICS } from '../../data/mockData';
import { TrendingUp, ShieldCheck, Zap } from 'lucide-react';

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
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight">
          Financial Intelligence & Analytics
        </h1>
        <p className="text-xs text-[#9B9289] mt-1 font-medium">
          Direct real-time breakdown of recurring overheads, savings, and payment channels.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="lustre-card p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#9B9289] mb-2">
            <span className="label-xs">SAVINGS RATE</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            {summary.savingsRate}%
          </p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
            Healthy capital runway
          </p>
        </div>

        <div className="lustre-card p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#9B9289] mb-2">
            <span className="label-xs">AVG TRANSACTION</span>
            <Zap className="w-4 h-4 text-[#0F0E0D] dark:text-[#FBF9F6]" />
          </div>
          <p className="text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            {formatCurrency(
              summary.transactionCount > 0
                ? (summary.totalIncome + summary.totalExpense) / summary.transactionCount
                : 0,
              currency
            )}
          </p>
          <p className="text-xs text-[#9B9289] mt-1 font-semibold">
            Across {summary.transactionCount} records
          </p>
        </div>

        <div className="lustre-card p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#9B9289] mb-2">
            <span className="label-xs">NET LIQUIDITY</span>
            <ShieldCheck className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
            {formatCurrency(summary.totalBalance, currency)}
          </p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
            MySQL Persisted Ledger
          </p>
        </div>
      </div>

      {/* Bar Chart: Monthly Comparison */}
      <div className="lustre-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-sm font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
              Revenue vs Operating Costs
            </h2>
            <p className="text-xs text-[#9B9289]">Monthly gross cash inflow vs expenses</p>
          </div>
        </div>

        <div className="h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height={260} debounce={50}>
            <BarChart data={MONTHLY_ANALYTICS}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#2A2A2A' : '#E8E2DA'} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#9B9289', fontSize: 11, fontWeight: 700 }} />
              <YAxis tick={{ fill: '#9B9289', fontSize: 11, fontWeight: 700 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#141414' : '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid rgba(0,0,0,0.08)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }} />
              <Bar dataKey="income" name="Revenue" fill="#0F0E0D" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" name="Expenditure" fill="#E8615A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Grid: Top Vendors & Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Vendors */}
        <div className="lustre-card p-5">
          <h3 className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] mb-4">
            Top Cost Centers & Vendors
          </h3>
          <div className="space-y-2.5">
            {topVendors.length === 0 ? (
              <p className="text-xs text-[#9B9289] py-4 text-center">No expense records yet.</p>
            ) : (
              topVendors.map((vendor, idx) => (
                <div
                  key={vendor.title}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F5F0EA] dark:bg-white/4 border border-[#E8E2DA]/60 dark:border-white/6"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] font-extrabold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6]">
                      {vendor.title}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
                    {formatCurrency(vendor.total, currency)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="lustre-card p-5">
          <h3 className="text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] mb-4">
            Payment Method Allocation
          </h3>
          <div className="space-y-3">
            {paymentMethodStats.length === 0 ? (
              <p className="text-xs text-[#9B9289] py-4 text-center">No records available.</p>
            ) : (
              paymentMethodStats.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#3A3630] dark:text-[#FBF9F6]">{item.name}</span>
                    <span className="text-[#9B9289]">
                      {formatCurrency(item.amount, currency)} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-[#F5F0EA] dark:bg-white/8 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#0F0E0D] dark:bg-[#FBF9F6] h-full rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
