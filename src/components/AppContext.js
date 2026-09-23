import React, { createContext, useState, useContext } from 'react';

// 1. Initialize the context
const AppContext = createContext();

// 2. Create a provider component
export function AppProvider({ children }) {
  const [globalValue, setGlobalValue] = useState({});

  return (
    <AppContext.Provider value={{ globalValue, setGlobalValue }}>
      {children}
    </AppContext.Provider>
  );
}

// 3. Create a custom hook for easy access
export function useGlobalContext() {
  return useContext(AppContext);
}