import React from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

export const TransactionFilters = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedType,
  setSelectedType,
  selectedDateRange,
  setSelectedDateRange,
  onResetFilters,
}) => {
  const hasActiveFilters =
    searchQuery || selectedCategory !== 'all' || selectedType !== 'all' || selectedDateRange !== 'all';

  return (
    <div className="lustre-card p-4 space-y-3">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by vendor, title, or notes..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FBF9F6] dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] placeholder-[#9B9289] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 transition-all"
          />
        </div>

        {/* Filters Group (Mobile-friendly grid / wrap) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-[#FBF9F6] dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 text-xs font-extrabold text-[#3A3630] dark:text-[#FBF9F6] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 cursor-pointer shadow-sm"
          >
            <option value="all" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">All Types</option>
            <option value="income" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">Income (+)</option>
            <option value="expense" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">Expense (-)</option>
          </select>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#FBF9F6] dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 text-xs font-extrabold text-[#3A3630] dark:text-[#FBF9F6] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 cursor-pointer shadow-sm truncate"
          >
            <option value="all" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">
                {cat}
              </option>
            ))}
          </select>

          {/* Date Filter */}
          <select
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e.target.value)}
            className="col-span-2 sm:col-span-1 bg-[#FBF9F6] dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 text-xs font-extrabold text-[#3A3630] dark:text-[#FBF9F6] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 cursor-pointer shadow-sm"
          >
            <option value="all" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">All Time</option>
            <option value="last7" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">Last 7 Days</option>
            <option value="last30" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">Last 30 Days</option>
            <option value="thisMonth" className="bg-white dark:bg-[#1A1A1A] text-[#0F0E0D] dark:text-[#FBF9F6]">This Month</option>
          </select>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-extrabold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
