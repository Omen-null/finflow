import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { getCurrencySymbol } from '../../utils/formatters';

export const QuickTransfer = () => {
  const { addTransaction, currency } = useFinance();
  const [selectedRecipient, setSelectedRecipient] = useState('AWS Services');
  const [amount, setAmount] = useState('150');
  const [loading, setLoading] = useState(false);

  const symbol = getCurrencySymbol(currency);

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
    <div className="lustre-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="label-xs mb-0.5">Record Expense</p>
          <h2 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">Quick Vendor Dispatch</h2>
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9B9289] bg-[#F5F0EA] dark:bg-white/6 px-2 py-0.5 rounded-full">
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
              className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                isSelected
                  ? 'bg-[#F5F0EA] dark:bg-white/8 border border-[#E8E2DA] dark:border-white/12 text-[#0F0E0D] dark:text-[#FBF9F6]'
                  : 'hover:bg-[#F5F0EA] dark:hover:bg-white/6 text-[#3A3630] dark:text-[#9B9289]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-extrabold ${
                  isSelected
                    ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sidebar-link'
                    : 'bg-[#EDE8E1] dark:bg-white/10 text-[#3A3630] dark:text-[#9B9289]'
                }`}
              >
                {r.avatar}
              </div>
              <span className="text-[11px] font-bold whitespace-nowrap">{r.name}</span>
            </button>
          );
        })}
      </div>

      {/* Transfer Input Form */}
      <form onSubmit={handleSend} className="space-y-3">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289] font-bold text-xs">
            <span>{symbol.trim()}</span>
          </div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            min="1"
            step="any"
            required
            className="lustre-input pl-10 pr-24 py-2.5"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute inset-y-1.5 right-1.5 px-3.5 bg-[#0F0E0D] dark:bg-[#FBF9F6] hover:bg-[#2a2824] dark:hover:bg-[#EDE8E1] disabled:opacity-50 text-[#FBF9F6] dark:text-[#0F0E0D] rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all"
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
