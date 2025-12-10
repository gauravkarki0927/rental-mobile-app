import React, { createContext, useContext, useState } from 'react';
import { mockUsers } from '../data/mockData';
import { AuthContextType, User } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async (email: string, password: string) => {
    // Mock login - in real app, validate against backend
    const foundUser = Object.values(mockUsers).find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      setIsLoggedIn(true);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (username: string, email: string, phone: string, password: string) => {
    // Mock register
    const newUser: User = {
      id: 'user' + Date.now(),
      username,
      email,
      phone,
      address: '',
    };
    setUser(newUser);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
