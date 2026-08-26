import React, { useState, useEffect } from 'react';
import { X, Calendar, AlignLeft, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PAYMENT_METHODS } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';
import { getCurrencySymbol } from '../../utils/formatters';

export const TransactionModal = ({ isOpen, onClose, transactionToEdit }) => {
  const { addTransaction, updateTransaction, currency } = useFinance();

  const symbol = getCurrencySymbol(currency).trim();

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: CATEGORIES[0],
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: PAYMENT_METHODS[0],
    notes: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transactionToEdit) {
      const rawDate = transactionToEdit.date || new Date().toISOString().slice(0, 10);
      const safeDate = rawDate.includes('T') ? rawDate.split('T')[0] : rawDate.slice(0, 10);

      setFormData({
        title: transactionToEdit.title || '',
        amount: Math.abs(Number(transactionToEdit.amount) || 0).toString(),
        type: transactionToEdit.type || 'expense',
        category: transactionToEdit.category || CATEGORIES[0],
        date: safeDate,
        paymentMethod: transactionToEdit.paymentMethod || PAYMENT_METHODS[0],
        notes: transactionToEdit.notes || '',
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        type: 'expense',
        category: CATEGORIES[0],
        date: new Date().toISOString().slice(0, 10),
        paymentMethod: PAYMENT_METHODS[0],
        notes: '',
      });
    }
    setErrors({});
  }, [transactionToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title / Vendor is required';
    if (!formData.amount || Number(formData.amount) <= 0) errs.amount = 'Valid positive amount is required';
    if (!formData.date) errs.date = 'Date is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (transactionToEdit) {
      updateTransaction(transactionToEdit.id, formData);
    } else {
      addTransaction(formData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0D]/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#181818] rounded-3xl border border-[#E8E2DA] dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2DA] dark:border-white/10">
          <div>
            <p className="label-xs mb-0.5">Ledger Entry</p>
            <h3 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
              {transactionToEdit ? 'Edit Transaction' : 'Record Transaction'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type Toggle (Income / Expense) */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F5F0EA] dark:bg-[#222222] rounded-2xl border border-transparent dark:border-white/5">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'expense' })}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                formData.type === 'expense'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Expense (-)</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'income' })}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                formData.type === 'income'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
              }`}
            >
              <ArrowDownLeft className="w-4 h-4" />
              <span>Income (+)</span>
            </button>
          </div>

          {/* Title & Amount Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Vendor / Description
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. AWS Cloud Hosting"
                className={`w-full px-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 ${
                  errors.title ? 'border-rose-500' : 'border-[#E8E2DA] dark:border-white/10'
                }`}
              />
              {errors.title && <p className="text-[11px] text-rose-500 mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Amount ({currency})
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#F5F0EA] dark:bg-[#252525] text-[#0F0E0D] dark:text-[#FBF9F6] border border-[#E8E2DA] dark:border-white/10">
                    {symbol}
                  </span>
                </div>
                <input
                  type="number"
                  step="any"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  className={`w-full pl-16 pr-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border rounded-xl text-xs font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 ${
                    errors.amount ? 'border-rose-500' : 'border-[#E8E2DA] dark:border-white/10'
                  }`}
                />
              </div>
              {errors.amount && <p className="text-[11px] text-rose-500 mt-1">{errors.amount}</p>}
            </div>
          </div>

          {/* Category & Payment Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-white dark:bg-[#141414] text-[#0F0E0D] dark:text-[#FBF9F6]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Payment Channel
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 cursor-pointer"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method} className="bg-white dark:bg-[#141414] text-[#0F0E0D] dark:text-[#FBF9F6]">
                    {method}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Transaction Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Optional Notes
              </label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Invoice # or description"
                className="w-full px-3.5 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
              />
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8E2DA] dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="btn-ghost text-xs px-4 py-2.5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs px-5 py-2.5 shadow-sidebar-link"
            >
              {transactionToEdit ? 'Save Changes' : 'Record Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
