import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const Toast = () => {
  const { toast } = useFinance();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" />,
    warning: <AlertCircle className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />,
    info:    <Info className="w-4.5 h-4.5 text-[#9B9289] flex-shrink-0" />,
    error:   <AlertCircle className="w-4.5 h-4.5 text-rose-500 flex-shrink-0" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-2xl shadow-card-hover text-[#0F0E0D] dark:text-[#FBF9F6] max-w-sm">
        {icons[toast.type] || icons.info}
        <p className="text-xs font-bold pr-2 leading-relaxed">{toast.message}</p>
      </div>
    </div>
  );
};
