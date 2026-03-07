import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

// Context Provider — manages theme and user profile (global app concerns)
export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState({
    name: 'Admin',
    email: 'admin@techfest.com',
    role: 'organizer'
  });

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider value={{ theme, user, toggleTheme, updateUser }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to consume context
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
