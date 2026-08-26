import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [currency, setCurrency] = useState(() => localStorage.getItem('finflow_currency') || 'USD');
  const [toast, setToast] = useState(null);
  const [loadingData, setLoadingData] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Fetch real data from MySQL when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setLoadingData(true);
      Promise.all([api.getTransactions(), api.getBudgets()])
        .then(([txRes, budgetRes]) => {
          setTransactions(txRes.transactions || []);
          setBudgets(budgetRes.budgets || []);
        })
        .catch((err) => {
          console.warn('MySQL API sync notice:', err.message);
          // Fallback to local storage if API is unreachable
          const savedTx = localStorage.getItem(`finflow_tx_${user.id}`);
          const savedBg = localStorage.getItem(`finflow_bg_${user.id}`);
          setTransactions(savedTx ? JSON.parse(savedTx) : []);
          setBudgets(savedBg ? JSON.parse(savedBg) : []);
        })
        .finally(() => {
          setLoadingData(false);
        });
    } else {
      // Guest demo mode
      const saved = localStorage.getItem('finflow_demo_tx');
      setTransactions(saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS);
      const savedBg = localStorage.getItem('finflow_demo_bg');
      setBudgets(savedBg ? JSON.parse(savedBg) : INITIAL_BUDGETS);
    }
  }, [isAuthenticated, user?.id]);

  // Sync to local cache
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(transactions));
      localStorage.setItem(`finflow_bg_${user.id}`, JSON.stringify(budgets));
    } else if (!isAuthenticated) {
      localStorage.setItem('finflow_demo_tx', JSON.stringify(transactions));
      localStorage.setItem('finflow_demo_bg', JSON.stringify(budgets));
    }
  }, [transactions, budgets, isAuthenticated, user?.id]);

  useEffect(() => {
    localStorage.setItem('finflow_currency', currency);
  }, [currency]);

  // Transaction CRUD (MySQL + Optimistic UI)
  const addTransaction = async (newTx) => {
    const tempId = `tx_${Date.now()}`;
    const amount = newTx.type === 'expense' ? -Math.abs(Number(newTx.amount)) : Math.abs(Number(newTx.amount));
    const optimisticTx = {
      ...newTx,
      id: tempId,
      amount,
      createdAt: new Date().toISOString(),
    };

    setTransactions((prev) => [optimisticTx, ...prev]);

    if (isAuthenticated) {
      try {
        const res = await api.createTransaction(newTx);
        if (res.transaction) {
          setTransactions((prev) => prev.map((t) => (t.id === tempId ? res.transaction : t)));
        }
        showToast(`Saved "${newTx.title}" to MySQL Database!`, 'success');
      } catch (err) {
        showToast(`Saved locally (${err.message})`, 'info');
      }
    } else {
      showToast(`Added "${newTx.title}" (Guest Demo)`, 'success');
    }
  };

  const updateTransaction = async (id, updatedFields) => {
    const amount = updatedFields.type === 'expense'
      ? -Math.abs(Number(updatedFields.amount))
      : Math.abs(Number(updatedFields.amount));

    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updatedFields, amount } : tx))
    );

    if (isAuthenticated) {
      try {
        await api.updateTransaction(id, updatedFields);
        showToast('Updated record in MySQL database', 'info');
      } catch (err) {
        showToast('Updated locally', 'info');
      }
    } else {
      showToast('Transaction updated', 'info');
    }
  };

  const deleteTransaction = async (id) => {
    const tx = transactions.find((t) => t.id === id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));

    if (isAuthenticated) {
      try {
        await api.deleteTransaction(id);
        showToast(`Deleted "${tx ? tx.title : 'record'}" from MySQL`, 'warning');
      } catch (err) {
        showToast('Deleted locally', 'warning');
      }
    } else {
      showToast(`Deleted "${tx ? tx.title : 'record'}"`, 'warning');
    }
  };

  // Budget CRUD
  const addBudget = async (newBudget) => {
    const tempId = `b_${Date.now()}`;
    const optimisticBudget = {
      ...newBudget,
      id: tempId,
      allocated: Number(newBudget.allocated),
    };

    setBudgets((prev) => [...prev, optimisticBudget]);

    if (isAuthenticated) {
      try {
        const res = await api.createBudget(newBudget);
        if (res.budget) {
          setBudgets((prev) => prev.map((b) => (b.id === tempId ? res.budget : b)));
        }
        showToast(`Budget for ${newBudget.category} saved to MySQL`, 'success');
      } catch (err) {
        showToast('Budget saved locally', 'info');
      }
    } else {
      showToast(`Budget for ${newBudget.category} created`, 'success');
    }
  };

  const deleteBudget = async (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));

    if (isAuthenticated) {
      try {
        await api.deleteBudget(id);
        showToast('Budget removed from MySQL', 'warning');
      } catch (err) {
        showToast('Budget removed', 'warning');
      }
    } else {
      showToast('Budget deleted', 'warning');
    }
  };

  const resetToDefaults = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    showToast('Reset data to demo sample records', 'info');
  };

  // Computed Summary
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

  // Category breakdown
  const categoryBreakdown = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const cat = t.category || 'Other';
        map[cat] = (map[cat] || 0) + Math.abs(Number(t.amount) || 0);
      });

    const colors = ['#6366f1', '#0ea5e9', '#f59e0b', '#ec4899', '#10b981', '#8b5cf6', '#f43f5e', '#64748b'];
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
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addBudget,
        deleteBudget,
        resetToDefaults,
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
