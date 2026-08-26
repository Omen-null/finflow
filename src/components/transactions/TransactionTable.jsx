import React, { useState, useMemo } from 'react';
import {
  ArrowUpDown,
  ArrowUpRight,
  ArrowDownLeft,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Receipt,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';

export const TransactionTable = ({
  filteredTransactions,
  onEditTransaction,
  limit,
  showPagination = true,
}) => {
  const { deleteTransaction, currency } = useFinance();
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = limit || 8;

  // Sorting
  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'amount') {
        aVal = Number(a.amount);
        bVal = Number(b.amount);
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredTransactions, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedTransactions.slice(start, start + itemsPerPage);
  }, [sortedTransactions, currentPage, itemsPerPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="lustre-card overflow-hidden">
      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          {/* Table Header */}
          <thead className="bg-[#F5F0EA] dark:bg-white/5 border-b border-[#E8E2DA] dark:border-white/8 text-[#9B9289] uppercase font-extrabold text-[10px] tracking-wider">
            <tr>
              <th
                onClick={() => handleSort('title')}
                className="py-3.5 px-4 cursor-pointer hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Transaction / Vendor</span>
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th
                onClick={() => handleSort('category')}
                className="py-3.5 px-4 cursor-pointer hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Category</span>
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th
                onClick={() => handleSort('date')}
                className="py-3.5 px-4 cursor-pointer hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Date</span>
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th className="py-3.5 px-4">Payment Method</th>
              <th
                onClick={() => handleSort('amount')}
                className="py-3.5 px-4 text-right cursor-pointer hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-colors"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Amount</span>
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th className="py-3.5 px-4 text-center">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-[#E8E2DA]/60 dark:divide-white/6 font-medium">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-[#9B9289]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Receipt className="w-8 h-8 text-[#9B9289]/40" />
                    <p className="text-sm font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">No transactions recorded yet</p>
                    <p className="text-xs text-[#9B9289]">Add your first transaction using the button above.</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((t) => {
                const isIncome = t.amount > 0;
                return (
                  <tr
                    key={t.id}
                    className="hover:bg-[#F5F0EA]/60 dark:hover:bg-white/4 transition-colors group"
                  >
                    {/* Title & icon */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isIncome
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {isIncome ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">{t.title}</p>
                          {t.notes && (
                            <p className="text-[11px] text-[#9B9289] line-clamp-1 max-w-xs">
                              {t.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold bg-[#F5F0EA] dark:bg-white/8 text-[#3A3630] dark:text-[#9B9289]">
                        {t.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-[#9B9289] whitespace-nowrap text-xs font-semibold">
                      {formatDate(t.date)}
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 px-4 text-[#9B9289] whitespace-nowrap">
                      <span className="text-xs font-medium">
                        {t.paymentMethod || 'Credit Card'}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span
                        className={`font-extrabold text-sm ${
                          isIncome
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-[#0F0E0D] dark:text-[#FBF9F6]'
                        }`}
                      >
                        {formatCurrency(t.amount, currency)}
                      </span>
                    </td>

                    {/* Action buttons */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 opacity-90 group-hover:opacity-100">
                        <button
                          onClick={() => onEditTransaction(t)}
                          className="p-1.5 rounded-xl text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] hover:bg-[#F5F0EA] dark:hover:bg-white/8 transition-colors"
                          title="Edit transaction"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="p-1.5 rounded-xl text-[#9B9289] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          title="Delete transaction"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {showPagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-[#F5F0EA] dark:bg-white/5 border-t border-[#E8E2DA] dark:border-white/8 text-xs font-bold text-[#9B9289]">
          <span>
            Page <span className="text-[#0F0E0D] dark:text-[#FBF9F6]">{currentPage}</span> of{' '}
            <span className="text-[#0F0E0D] dark:text-[#FBF9F6]">{totalPages}</span> ({sortedTransactions.length} entries)
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-xl border border-[#E8E2DA] dark:border-white/10 disabled:opacity-40 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-xl border border-[#E8E2DA] dark:border-white/10 disabled:opacity-40 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
