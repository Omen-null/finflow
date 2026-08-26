import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({ title, value, change, isPositive, icon: Icon, featured = false, subtitle }) => {
  if (featured) {
    // Dark "hero" card — like Lustre's Total Revenue card
    return (
      <div className="lustre-card-featured p-5 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute bottom-0 right-0 w-36 h-36 opacity-15">
          <svg viewBox="0 0 144 144" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M144 0C144 79.5294 79.5294 144 0 144V0H144Z" fill="white" />
          </svg>
        </div>

        <div className="flex items-start justify-between mb-6 relative z-10">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 shadow-sm">
            <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
          </div>
          {change && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                isPositive
                  ? 'bg-emerald-500/20 text-[#C4FB6D] border border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              }`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {change}
            </span>
          )}
        </div>

        <div className="relative z-10">
          <p className="label-xs text-white/70 mb-2 font-extrabold tracking-wider">{title}</p>
          <p className="text-3xl font-extrabold text-white tracking-tight leading-none">{value}</p>
          {subtitle && <p className="text-xs text-white/80 font-medium mt-2.5">{subtitle}</p>}
        </div>
      </div>
    );
  }

  // Standard high-contrast card
  return (
    <div className="lustre-card p-5">
      <div className="flex items-start justify-between mb-5">
        <div className="w-10 h-10 rounded-2xl bg-[#F5F0EA] dark:bg-[#222222] border border-[#E8E2DA]/60 dark:border-white/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#0F0E0D] dark:text-[#FBF9F6]" strokeWidth={2.2} />
        </div>
        {change && (
          <span className={isPositive ? 'badge-positive' : 'badge-negative'}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </span>
        )}
      </div>

      <p className="label-xs mb-2 font-extrabold">{title}</p>
      <p className="text-[26px] font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight leading-none">
        {value}
      </p>
      {subtitle && <p className="text-[11px] text-[#6B645C] dark:text-[#A39B92] font-semibold mt-2">{subtitle}</p>}
    </div>
  );
};
