import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { clientDb } from '../services/storage';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [currency, setCurrency] = useState(() => localStorage.getItem('finflow_currency') || 'LKR');
  const [toast, setToast] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dbInfo, setDbInfo] = useState(() => clientDb.getDatabaseInfo());

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Load user data directly from client persistent database
  const refreshData = async () => {
    if (!isAuthenticated || !user?.id) {
      setTransactions([]);
      setBudgets([]);
      return;
    }

    setLoadingData(true);
    try {
      const [txList, bgList] = await Promise.all([
        clientDb.getTransactions(user.id),
        clientDb.getBudgets(user.id),
      ]);
      setTransactions(txList || []);
      setBudgets(bgList || []);
      setDbInfo(clientDb.getDatabaseInfo());
    } catch (err) {
      console.warn('[Storage]', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    localStorage.setItem('finflow_currency', currency);
  }, [currency]);

  // Transaction CRUD (100% Client Persistent Database)
  const addTransaction = async (newTx) => {
    if (!user?.id) return;
    try {
      const savedTx = await clientDb.createTransaction(user.id, newTx);
      setTransactions((prev) => [savedTx, ...prev]);
      showToast(`Saved "${newTx.title}" to local ledger.`, 'success');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
    }
  };

  const updateTransaction = async (id, updatedFields) => {
    if (!user?.id) return;
    try {
      const updated = await clientDb.updateTransaction(user.id, id, updatedFields);
      setTransactions((prev) => prev.map((t) => (t.id === id ? updated : t)));
      showToast('Transaction updated in local ledger.', 'info');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
    }
  };

  const deleteTransaction = async (id) => {
    if (!user?.id) return;
    try {
      const tx = transactions.find((t) => t.id === id);
      await clientDb.deleteTransaction(user.id, id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      showToast(`Deleted "${tx ? tx.title : 'record'}".`, 'warning');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
    }
  };

  // Budget CRUD
  const addBudget = async (newBudget) => {
    if (!user?.id) return;
    try {
      const saved = await clientDb.createBudget(user.id, newBudget);
      setBudgets((prev) => [...prev, saved]);
      showToast(`Budget for ${newBudget.category} created.`, 'success');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
    }
  };

  const deleteBudget = async (id) => {
    if (!user?.id) return;
    try {
      await clientDb.deleteBudget(user.id, id);
      setBudgets((prev) => prev.filter((b) => b.id !== id));
      showToast('Budget target removed.', 'warning');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
    }
  };

  // Computed Financial Summary
  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (amt > 0) {
        income += amt;
      } else {
        expense += Math.abs(amt);
      }
    });

    const netBalance = income - expense;
    const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

    return {
      totalBalance: netBalance,
      totalIncome: income,
      totalExpense: expense,
      savingsRate,
      transactionCount: transactions.length,
    };
  }, [transactions]);

  // Dynamic Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const cat = t.category || 'Other';
        map[cat] = (map[cat] || 0) + Math.abs(Number(t.amount) || 0);
      });

    const colors = ['#0F0E0D', '#3A3630', '#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6'];
    return Object.keys(map).map((cat, idx) => ({
      name: cat,
      value: Math.round(map[cat] * 100) / 100,
      color: colors[idx % colors.length],
    }));
  }, [transactions]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budgets,
        currency,
        setCurrency,
        toast,
        showToast,
        loadingData,
        refreshData,
        dbInfo,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addBudget,
        deleteBudget,
        summary,
        categoryBreakdown,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within FinanceProvider');
  return context;
};
