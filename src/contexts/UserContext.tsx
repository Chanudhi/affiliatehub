"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'affiliate' | 'admin' | 'customer';
  status: 'pending' | 'approved' | 'rejected';
  affiliateId?: string;
  website?: string;
  paymentInfo?: {
    paypal?: string;
    bankAccount?: string;
  };
  stats?: {
    totalEarnings: number;
    pendingCommission: number;
    conversionRate: number;
    totalClicks: number;
    totalOrders: number;
  };
}

interface UserContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  updateUser: (updates: Partial<User>) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Mock users for demo purposes
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@affiliatehub.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    status: 'approved'
  },
  {
    id: '2',
    email: 'affiliate@example.com',
    password: 'affiliate123',
    name: 'John Doe',
    role: 'affiliate',
    status: 'approved',
    affiliateId: 'AFF123',
    website: 'https://johndoe.com',
    paymentInfo: {
      paypal: 'john@example.com'
    },
    stats: {
      totalEarnings: 1250.00,
      pendingCommission: 350.00,
      conversionRate: 15,
      totalClicks: 1250,
      totalOrders: 45
    }
  }
];

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      setIsLoading(false);
      return false;
    }
    
    // Create new user
    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      email: userData.email!,
      name: userData.name!,
      role: userData.role || 'affiliate',
      status: userData.role === 'affiliate' ? 'pending' : 'approved',
      website: userData.website,
      paymentInfo: userData.paymentInfo,
      password: userData.password,
      affiliateId: userData.role === 'affiliate' ? `AFF${Date.now()}` : undefined,
      stats: userData.role === 'affiliate' ? {
        totalEarnings: 0,
        pendingCommission: 0,
        conversionRate: 0,
        totalClicks: 0,
        totalOrders: 0
      } : undefined
    };
    
    mockUsers.push(newUser);
    
    // Auto-login if not affiliate (or if affiliate is auto-approved)
    if (userData.role !== 'affiliate') {
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    }
    
    setIsLoading(false);
    return true;
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      login,
      logout,
      register,
      updateUser,
      isLoading
    }}>
      {children}
    </UserContext.Provider>
  );
};