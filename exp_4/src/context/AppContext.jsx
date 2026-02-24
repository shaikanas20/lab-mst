import { createContext, useContext, useReducer } from 'react';

// Create the context
const AppContext = createContext();

// Initial state
const initialState = {
  theme: 'light',
  user: {
    name: 'Admin',
    email: 'admin@techfest.com',
    role: 'organizer'
  },
  rsvps: [
    { id: 1, name: 'John Doe', uid: '24bcs001', email: 'john@example.com', department: 'Computer Science', contact: '1234567890' },
    { id: 2, name: 'Jane Smith', uid: '24bcs002', email: 'jane@example.com', department: 'Information Technology', contact: '9876543210' },
    { id: 3, name: 'Bob Johnson', uid: '24bcs003', email: 'bob@example.com', department: 'Computer Science', contact: '5555555555' },
    { id: 4, name: 'Alice Brown', uid: '24bcs004', email: 'alice@example.com', department: 'Electronics', contact: '4444444444' },
    { id: 5, name: 'Charlie Wilson', uid: '24bcs005', email: 'charlie@example.com', department: 'Information Technology', contact: '3333333333' },
  ]
};

// Reducer function
export function appReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'ADD_RSVP':
      return { ...state, rsvps: [...state.rsvps, action.payload] };
    case 'REMOVE_RSVP':
      return { ...state, rsvps: state.rsvps.filter(rsvp => rsvp.id !== action.payload) };
    case 'UPDATE_RSVP':
      return {
        ...state,
        rsvps: state.rsvps.map(rsvp =>
          rsvp.id === action.payload.id ? { ...rsvp, ...action.payload } : rsvp
        )
      };
    case 'CLEAR_RSVP':
      return { ...state, rsvps: [] };
    default:
      return state;
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use context
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
