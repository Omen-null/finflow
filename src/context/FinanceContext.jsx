import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // Persistent Transactions
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finflow_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // Persistent Budgets
  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('finflow_budgets');
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  // User Settings
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('finflow_currency') || 'USD';
  });

  // Toast System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('finflow_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finflow_budgets', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('finflow_currency', currency);
  }, [currency]);

  // Transaction CRUD
  const addTransaction = (newTx) => {
    const transaction = {
      ...newTx,
      id: `tx-${Date.now().toString().slice(-4)}`,
      amount: newTx.type === 'expense' ? -Math.abs(Number(newTx.amount)) : Math.abs(Number(newTx.amount)),
    };
    setTransactions(prev => [transaction, ...prev]);
    showToast(`Added "${transaction.title}" successfully!`, 'success');
  };

  const updateTransaction = (id, updatedFields) => {
    setTransactions(prev =>
      prev.map(tx => {
        if (tx.id === id) {
          const amount = updatedFields.type === 'expense'
            ? -Math.abs(Number(updatedFields.amount))
            : Math.abs(Number(updatedFields.amount));
          return { ...tx, ...updatedFields, amount };
        }
        return tx;
      })
    );
    showToast('Transaction updated successfully', 'info');
  };

  const deleteTransaction = (id) => {
    const tx = transactions.find(t => t.id === id);
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast(`Deleted "${tx ? tx.title : 'transaction'}"`, 'warning');
  };

  // Budget CRUD
  const addBudget = (newBudget) => {
    const budget = {
      ...newBudget,
      id: `b-${Date.now().toString().slice(-4)}`,
      allocated: Number(newBudget.allocated),
    };
    setBudgets(prev => [...prev, budget]);
    showToast(`Budget for ${budget.category} created`, 'success');
  };

  const deleteBudget = (id) => {
    setBudgets(prev => prev.filter(b => b.id !== id));
    showToast('Budget deleted', 'warning');
  };

  const resetToDefaults = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    localStorage.removeItem('finflow_transactions');
    localStorage.removeItem('finflow_budgets');
    showToast('Reset data to demo sample records', 'info');
  };

  // Computed Financial Intelligence
  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
      if (t.amount > 0) {
        income += t.amount;
      } else {
        expense += Math.abs(t.amount);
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

  // Dynamic Category Breakdown for Charts
  const categoryBreakdown = useMemo(() => {
    const map = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const cat = t.category || 'Other';
        map[cat] = (map[cat] || 0) + Math.abs(t.amount);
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
