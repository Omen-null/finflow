import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [currency, setCurrency] = useState(() => localStorage.getItem('finflow_currency') || 'USD');
  const [toast, setToast] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dbInfo, setDbInfo] = useState({
    connected: false,
    database: '',
    host: '',
    port: 3306,
  });

  const checkDbStatus = async () => {
    try {
      const status = await api.getSystemStatus();
      setDbInfo(status);
      return status;
    } catch (err) {
      setDbInfo({
        connected: false,
        database: 'finflow_db',
        error: err.message,
      });
      return null;
    }
  };

  useEffect(() => {
    checkDbStatus();
    const interval = setInterval(checkDbStatus, 20000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Fetch real user data from MySQL database
  const refreshData = async () => {
    if (!isAuthenticated) {
      setTransactions([]);
      setBudgets([]);
      return;
    }

    setLoadingData(true);
    checkDbStatus();
    try {
      const [txRes, budgetRes] = await Promise.all([api.getTransactions(), api.getBudgets()]);
      setTransactions(txRes.transactions || []);
      setBudgets(budgetRes.budgets || []);
    } catch (err) {
      console.warn('[Database] Sync message:', err.message);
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

  // Sync to local cache for offline resilience
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      localStorage.setItem(`finflow_tx_${user.id}`, JSON.stringify(transactions));
      localStorage.setItem(`finflow_bg_${user.id}`, JSON.stringify(budgets));
    }
  }, [transactions, budgets, isAuthenticated, user?.id]);

  useEffect(() => {
    localStorage.setItem('finflow_currency', currency);
  }, [currency]);

  // Transaction CRUD directly into MySQL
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

    try {
      const res = await api.createTransaction(newTx);
      if (res.transaction) {
        setTransactions((prev) => prev.map((t) => (t.id === tempId ? res.transaction : t)));
      }
      showToast(`Saved "${newTx.title}" directly to MySQL Database.`, 'success');
    } catch (err) {
      showToast(`Saved locally (${err.message})`, 'info');
    }
  };

  const updateTransaction = async (id, updatedFields) => {
    const amount = updatedFields.type === 'expense'
      ? -Math.abs(Number(updatedFields.amount))
      : Math.abs(Number(updatedFields.amount));

    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updatedFields, amount } : tx))
    );

    try {
      await api.updateTransaction(id, updatedFields);
      showToast('Transaction updated in MySQL.', 'info');
    } catch (err) {
      showToast('Updated locally.', 'info');
    }
  };

  const deleteTransaction = async (id) => {
    const tx = transactions.find((t) => t.id === id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));

    try {
      await api.deleteTransaction(id);
      showToast(`Deleted "${tx ? tx.title : 'entry'}" from MySQL.`, 'warning');
    } catch (err) {
      showToast('Deleted locally.', 'warning');
    }
  };

  // Budget CRUD directly into MySQL
  const addBudget = async (newBudget) => {
    const tempId = `b_${Date.now()}`;
    const optimisticBudget = {
      ...newBudget,
      id: tempId,
      allocated: Number(newBudget.allocated),
    };

    setBudgets((prev) => [...prev, optimisticBudget]);

    try {
      const res = await api.createBudget(newBudget);
      if (res.budget) {
        setBudgets((prev) => prev.map((b) => (b.id === tempId ? res.budget : b)));
      }
      showToast(`Budget limit for ${newBudget.category} saved to MySQL.`, 'success');
    } catch (err) {
      showToast('Budget saved locally.', 'info');
    }
  };

  const deleteBudget = async (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));

    try {
      await api.deleteBudget(id);
      showToast('Budget limit removed from MySQL.', 'warning');
    } catch (err) {
      showToast('Budget removed.', 'warning');
    }
  };

  // Computed Financial Summary from real MySQL records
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

  // Dynamic Category Breakdown from real records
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
