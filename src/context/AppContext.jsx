import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  transactions: [],
  quotes: [],
  notifications: [],
  loading: false,
  error: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD_TRANSACTION':
      return { 
        ...state, 
        transactions: [action.payload, ...state.transactions],
        loading: false 
      };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(tx =>
          tx.transactionId === action.payload.transactionId
            ? { ...tx, ...action.payload }
            : tx
        )
      };
    case 'SET_QUOTES':
      return { ...state, quotes: action.payload, loading: false };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications.slice(0, 9)]
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      transactionId: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
    
    // Add notification
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        type: 'info',
        message: `Transaction initiated: ${newTransaction.fromAmount} ${newTransaction.fromCurrency}`,
        timestamp: new Date().toISOString()
      }
    });

    return newTransaction;
  };

  const updateTransaction = (transactionId, updates) => {
    dispatch({ 
      type: 'UPDATE_TRANSACTION', 
      payload: { transactionId, ...updates } 
    });

    // Add notification for status changes
    if (updates.status) {
      const statusMessages = {
        confirmed: 'Transaction confirmed',
        completed: 'Transaction completed successfully',
        failed: 'Transaction failed'
      };
      
      if (statusMessages[updates.status]) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            id: Date.now(),
            type: updates.status === 'failed' ? 'error' : 'success',
            message: statusMessages[updates.status],
            timestamp: new Date().toISOString()
          }
        });
      }
    }
  };

  const setQuotes = (quotes) => {
    dispatch({ type: 'SET_QUOTES', payload: quotes });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    addTransaction,
    updateTransaction,
    setQuotes,
    setLoading,
    setError,
    clearError,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}