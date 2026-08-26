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
        connected: false,
        database: 's40_pg2',
        host: 'db.noctiscloud.com',
        error: err.message,
      });
      return null;
    }
  };

  // Fetch real user data directly from MySQL database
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
      console.warn('[MySQL Fetch]', err.message);
      showToast(err.message, 'warning');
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

  // Transaction CRUD directly into MySQL
  const addTransaction = async (newTx) => {
    try {
      const res = await api.createTransaction(newTx);
      if (res && res.transaction) {
        setTransactions((prev) => [res.transaction, ...prev]);
        showToast(`Saved "${newTx.title}" directly to MySQL!`, 'success');
      }
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
      throw err;
    }
  };

  const updateTransaction = async (id, updatedFields) => {
    try {
      const res = await api.updateTransaction(id, updatedFields);
      if (res && res.transaction) {
        setTransactions((prev) => prev.map((t) => (t.id === id ? res.transaction : t)));
        showToast('Transaction updated in MySQL.', 'info');
      }
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const tx = transactions.find((t) => t.id === id);
      await api.deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      showToast(`Deleted "${tx ? tx.title : 'record'}" from MySQL.`, 'warning');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
      throw err;
    }
  };

  // Budget CRUD directly into MySQL
  const addBudget = async (newBudget) => {
    try {
      const res = await api.createBudget(newBudget);
      if (res && res.budget) {
        setBudgets((prev) => [...prev, res.budget]);
        showToast(`Budget for ${newBudget.category} saved in MySQL!`, 'success');
      }
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
      throw err;
    }
  };

  const deleteBudget = async (id) => {
    try {
      await api.deleteBudget(id);
      setBudgets((prev) => prev.filter((b) => b.id !== id));
      showToast('Budget target removed from MySQL.', 'warning');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'warning');
      throw err;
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
