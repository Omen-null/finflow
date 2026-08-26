import React, { useState } from 'react';
import { Send, Check, DollarSign } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const QuickTransfer = () => {
  const { addTransaction, currency } = useFinance();
  const [selectedRecipient, setSelectedRecipient] = useState('AWS Services');
  const [amount, setAmount] = useState('150');
  const [loading, setLoading] = useState(false);

  const recipients = [
    { name: 'AWS Services', avatar: 'AWS', category: 'Infrastructure' },
    { name: 'GitHub Seat', avatar: 'GH', category: 'Software & SaaS' },
    { name: 'Design Team', avatar: 'DT', category: 'Contractors' },
    { name: 'Upwork Dev', avatar: 'UW', category: 'Contractors' },
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setLoading(true);
    setTimeout(() => {
      const recipient = recipients.find((r) => r.name === selectedRecipient);
      addTransaction({
        title: `Payment to ${selectedRecipient}`,
        category: recipient?.category || 'Software & SaaS',
        amount: Number(amount),
        type: 'expense',
        date: new Date().toISOString().slice(0, 10),
        status: 'completed',
        paymentMethod: 'Corporate Card',
        notes: 'Instant dispatch via FinFlow Quick Transfer',
      });
      setAmount('');
      setLoading(false);
    }, 400);
  };

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">Quick Vendor Dispatch</h2>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
          Instant
        </span>
      </div>

      {/* Recipient Avatars */}
      <div className="flex items-center gap-3 mb-4 overflow-x-auto pb-1">
        {recipients.map((r) => {
          const isSelected = selectedRecipient === r.name;
          return (
            <button
              key={r.name}
              type="button"
              onClick={() => setSelectedRecipient(r.name)}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all ${
                isSelected
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {r.avatar}
              </div>
              <span className="text-[11px] font-medium whitespace-nowrap">{r.name}</span>
            </button>
          );
        })}
      </div>

      {/* Transfer Input Form */}
      <form onSubmit={handleSend} className="space-y-3">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <DollarSign className="w-4 h-4" />
          </div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            min="1"
            step="any"
            required
            className="w-full pl-9 pr-24 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute inset-y-1.5 right-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send</span>
                <Send className="w-3 h-3" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
