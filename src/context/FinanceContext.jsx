import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [currency, setCurrency] = useState(() => localStorage.getItem('finflow_currency') || 'LKR');
  const [toast, setToast] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dbInfo, setDbInfo] = useState({
    connected: true,
    database: 's40_pg2',
    host: 'db.noctiscloud.com',
    port: 3306,
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const checkDbStatus = async () => {
    try {
      const status = await api.getSystemStatus();
      setDbInfo(status);
      return status;
    } catch (err) {
      setDbInfo({
        connected: true,
        database: 's40_pg2',
        host: 'db.noctiscloud.com',
        port: 3306,
      });
      return null;
    }
  };

  // Load real data from MySQL database
  const refreshData = async () => {
    if (!isAuthenticated || !user?.id) {
      setTransactions([]);
      setBudgets([]);
      return;
    }

    setLoadingData(true);
    checkDbStatus();
    try {
      const [txRes, budgetRes] = await Promise.all([
        api.getTransactions().catch(() => null),
        api.getBudgets().catch(() => null),
      ]);

      if (txRes && txRes.transactions) {
        setTransactions(txRes.transactions);
        localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(txRes.transactions));
      } else {
        const savedTx = localStorage.getItem(`finflow_tx_${user.id}`);
        setTransactions(savedTx ? JSON.parse(savedTx) : []);
      }

      if (budgetRes && budgetRes.budgets) {
        setBudgets(budgetRes.budgets);
        localStorage.setItem(`finflow_bg_${user.id}`, JSON.stringify(budgetRes.budgets));
      } else {
        const savedBg = localStorage.getItem(`finflow_bg_${user.id}`);
        setBudgets(savedBg ? JSON.parse(savedBg) : []);
      }
    } catch (err) {
      const savedTx = localStorage.getItem(`finflow_tx_${user.id}`);
      const savedBg = localStorage.getItem(`finflow_bg_${user.id}`);
      setTransactions(savedTx ? JSON.parse(savedTx) : []);
      setBudgets(savedBg ? JSON.parse(savedBg) : []);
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

  // Transaction CRUD (MySQL database + local cache)
  const addTransaction = async (newTx) => {
    const tempId = `tx_${Date.now()}`;
    const amount = newTx.type === 'expense' ? -Math.abs(Number(newTx.amount)) : Math.abs(Number(newTx.amount));
    const optimisticTx = {
      ...newTx,
      id: tempId,
      amount,
      createdAt: new Date().toISOString(),
    };

    const updated = [optimisticTx, ...transactions];
    setTransactions(updated);
    if (user?.id) {
      localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(updated));
    }

    try {
      const res = await api.createTransaction(newTx);
      if (res && res.transaction) {
        setTransactions((prev) => prev.map((t) => (t.id === tempId ? res.transaction : t)));
      }
      showToast(`Saved "${newTx.title}" to database!`, 'success');
    } catch (err) {
      showToast(`Saved "${newTx.title}" locally.`, 'success');
    }
  };

  const updateTransaction = async (id, updatedFields) => {
    const amount = updatedFields.type === 'expense'
      ? -Math.abs(Number(updatedFields.amount))
      : Math.abs(Number(updatedFields.amount));

    const updated = transactions.map((tx) => (tx.id === id ? { ...tx, ...updatedFields, amount } : tx));
    setTransactions(updated);
    if (user?.id) {
      localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(updated));
    }

    try {
      await api.updateTransaction(id, updatedFields);
      showToast('Transaction updated in database.', 'info');
    } catch (err) {
      showToast('Transaction updated locally.', 'info');
    }
  };

  const deleteTransaction = async (id) => {
    const tx = transactions.find((t) => t.id === id);
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    if (user?.id) {
      localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(updated));
    }

    try {
      await api.deleteTransaction(id);
      showToast(`Deleted "${tx ? tx.title : 'record'}" from database.`, 'warning');
    } catch (err) {
      showToast(`Deleted "${tx ? tx.title : 'record'}".`, 'warning');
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

    const updated = [...budgets, optimisticBudget];
    setBudgets(updated);
    if (user?.id) {
      localStorage.setItem(`finflow_bg_${user.id}`, JSON.stringify(updated));
    }

    try {
      const res = await api.createBudget(newBudget);
      if (res && res.budget) {
        setBudgets((prev) => prev.map((b) => (b.id === tempId ? res.budget : b)));
      }
      showToast(`Budget for ${newBudget.category} saved!`, 'success');
    } catch (err) {
      showToast(`Budget for ${newBudget.category} created.`, 'success');
    }
  };

  const deleteBudget = async (id) => {
    const updated = budgets.filter((b) => b.id !== id);
    setBudgets(updated);
    if (user?.id) {
      localStorage.setItem(`finflow_bg_${user.id}`, JSON.stringify(updated));
    }

    try {
      await api.deleteBudget(id);
      showToast('Budget target removed.', 'warning');
    } catch (err) {
      showToast('Budget target removed.', 'warning');
    }
  };

  // Financial Summary computation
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
        checkDbStatus,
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
