import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { getCurrencySymbol } from '../../utils/formatters';
import { VendorIcon } from '../common/VendorIcon';

export const QuickTransfer = () => {
  const { addTransaction, currency } = useFinance();
  const [selectedRecipient, setSelectedRecipient] = useState('AWS Services');
  const [amount, setAmount] = useState('150');
  const [loading, setLoading] = useState(false);

  const symbol = getCurrencySymbol(currency).trim();

  const recipients = [
    { name: 'AWS Services', icon: 'aws', category: 'Infrastructure' },
    { name: 'GitHub Seat', icon: 'github', category: 'Software & SaaS' },
    { name: 'Figma Team', icon: 'figma', category: 'Software & SaaS' },
    { name: 'Upwork Dev', icon: 'upwork', category: 'Contractors' },
  ];

  const handleSend = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setLoading(true);
    try {
      const recipient = recipients.find((r) => r.name === selectedRecipient);
      await addTransaction({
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
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lustre-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="label-xs mb-0.5">Record Expense</p>
          <h2 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">Quick Vendor Dispatch</h2>
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9B9289] dark:text-[#A39B92] bg-[#F5F0EA] dark:bg-[#222222] px-2.5 py-0.5 rounded-full border border-[#E8E2DA] dark:border-white/10">
          Instant
        </span>
      </div>

      {/* Recipient Avatars with Real Brand Logos */}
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
                  ? 'bg-[#F5F0EA] dark:bg-[#282828] border border-[#E8E2DA] dark:border-white/20 text-[#0F0E0D] dark:text-[#FBF9F6] shadow-sm'
                  : 'hover:bg-[#F5F0EA]/70 dark:hover:bg-[#202020] text-[#3A3630] dark:text-[#A39B92]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-extrabold shadow-sm border border-[#E8E2DA]/60 dark:border-white/10 ${
                  isSelected
                    ? 'bg-white dark:bg-[#181818] text-[#0F0E0D] dark:text-[#FBF9F6]'
                    : 'bg-white/80 dark:bg-[#222222] text-[#3A3630] dark:text-[#A39B92]'
                }`}
              >
                <VendorIcon name={r.icon} className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-extrabold whitespace-nowrap">{r.name}</span>
            </button>
          );
        })}
      </div>

      {/* Transfer Input Form with Dynamic Currency Indicator */}
      <form onSubmit={handleSend} className="space-y-3">
        <div className="relative flex items-center">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#F5F0EA] dark:bg-[#242424] text-[#0F0E0D] dark:text-[#FBF9F6] border border-[#E8E2DA] dark:border-white/10">
              {symbol}
            </span>
          </div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            min="1"
            step="any"
            required
            className="w-full pl-16 pr-24 py-2.5 bg-[#FBF9F6] dark:bg-[#181818] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute inset-y-1.5 right-1.5 px-3.5 bg-[#0F0E0D] dark:bg-[#FBF9F6] hover:bg-[#2a2824] dark:hover:bg-[#EDE8E1] disabled:opacity-50 text-[#FBF9F6] dark:text-[#0F0E0D] rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sidebar-link transition-all"
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send</span>
                <Send className="w-3 h-3" strokeWidth={2.5} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
