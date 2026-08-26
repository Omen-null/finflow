import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { FlagIcon } from './FlagIcon';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$', country: 'United States' },
  { code: 'EUR', name: 'Euro', symbol: '€', country: 'European Union' },
  { code: 'GBP', name: 'British Pound', symbol: '£', country: 'United Kingdom' },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs.', country: 'Sri Lanka' },
];

export const CurrencyDropdown = ({ compact = false }) => {
  const { currency, setCurrency } = useFinance();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-bold text-[#0F0E0D] dark:text-[#FBF9F6] shadow-card hover:bg-[#F5F0EA] dark:hover:bg-white/8 transition-all"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <FlagIcon currency={activeCurrency.code} className="w-4.5 h-3.5 shadow-sm" />
        <span>{activeCurrency.code}</span>
        <span className="text-[#9B9289] font-semibold">({activeCurrency.symbol})</span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#9B9289] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-52 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 shadow-2xl z-50 p-1.5 animate-slide-up space-y-0.5">
          <p className="label-xs px-2.5 py-1.5 text-[9px]">Select Currency</p>
          {CURRENCIES.map((item) => {
            const isSelected = item.code === currency;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setCurrency(item.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sm'
                    : 'text-[#3A3630] dark:text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-white/6 hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FlagIcon currency={item.code} className="w-5 h-3.5 shadow-sm" />
                  <div className="text-left">
                    <span className="block leading-tight">{item.code}</span>
                    <span className={`text-[10px] block font-medium leading-tight ${isSelected ? 'opacity-80' : 'text-[#9B9289]'}`}>
                      {item.name}
                    </span>
                  </div>
                </div>
                <span className="font-extrabold">{item.symbol}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
