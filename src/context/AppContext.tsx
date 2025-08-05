import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, Theme } from '../types';

interface AppState {
  user: User | null;
  theme: Theme;
  isLoggedIn: boolean;
}

type AppAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_THEME'; payload: boolean };

const initialState: AppState = {
  user: null,
  theme: { isDark: false },
  isLoggedIn: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isLoggedIn: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isLoggedIn: false,
      };
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: { isDark: !state.theme.isDark },
      };
    case 'SET_THEME':
      return {
        ...state,
        theme: { isDark: action.payload },
      };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  login: (user: User) => void;
  logout: () => void;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Carregar tema do localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      const isDark = savedTheme === 'dark';
      dispatch({ type: 'SET_THEME', payload: isDark });
    }
  }, []);

  // Aplicar tema ao body
  useEffect(() => {
    if (state.theme.isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', state.theme.isDark ? 'dark' : 'light');
  }, [state.theme.isDark]);

  const login = (user: User) => {
    dispatch({ type: 'LOGIN', payload: user });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const setTheme = (isDark: boolean) => {
    dispatch({ type: 'SET_THEME', payload: isDark });
  };

  return (
    <AppContext.Provider value={{ state, login, logout, toggleTheme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
} 