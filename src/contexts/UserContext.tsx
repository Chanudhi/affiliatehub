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
    } else {
      // Check if there's a current affiliate in localStorage
      const currentAffiliate = localStorage.getItem('currentAffiliate');
      if (currentAffiliate) {
        try {
          const affiliate = JSON.parse(currentAffiliate);
          // Create a user object from the affiliate data
          const affiliateUser: User = {
            id: affiliate.id,
            email: affiliate.email,
            name: affiliate.name,
            role: 'affiliate',
            status: affiliate.status,
            affiliateId: affiliate.id,
            website: affiliate.website,
            stats: {
              totalEarnings: affiliate.earnings || 0,
              pendingCommission: 0, // This would need to be calculated
              conversionRate: affiliate.conversions && affiliate.clicks 
                ? Math.round((affiliate.conversions / affiliate.clicks) * 100) 
                : 0,
              totalClicks: affiliate.clicks || 0,
              totalOrders: affiliate.conversions || 0
            }
          };
          setUser(affiliateUser);
        } catch (error) {
          console.error('Error parsing current affiliate:', error);
          localStorage.removeItem('currentAffiliate');
        }
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check mock users first
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return true;
    }
    
    // Check affiliates in localStorage
    const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
    const foundAffiliate = affiliates.find((a: any) => a.email === email);
    
    if (foundAffiliate) {
      // For demo purposes, we'll accept any password for affiliates
      // In a real app, you'd have proper password validation
      const affiliateUser: User = {
        id: foundAffiliate.id,
        email: foundAffiliate.email,
        name: foundAffiliate.name,
        role: 'affiliate',
        status: foundAffiliate.status,
        affiliateId: foundAffiliate.id,
        website: foundAffiliate.website,
        stats: {
          totalEarnings: foundAffiliate.earnings || 0,
          pendingCommission: 0,
          conversionRate: foundAffiliate.conversions && foundAffiliate.clicks 
            ? Math.round((foundAffiliate.conversions / foundAffiliate.clicks) * 100) 
            : 0,
          totalClicks: foundAffiliate.clicks || 0,
          totalOrders: foundAffiliate.conversions || 0
        }
      };
      
      setUser(affiliateUser);
      localStorage.setItem('user', JSON.stringify(affiliateUser));
      localStorage.setItem('currentAffiliate', JSON.stringify(foundAffiliate));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('currentAffiliate');
  };

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
    const existingAffiliate = affiliates.find((a: any) => a.email === userData.email);
    
    if (existingUser || existingAffiliate) {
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
    
    if (userData.role === 'affiliate') {
      // Add to affiliates in localStorage
      const newAffiliate = {
        id: newUser.affiliateId,
        name: newUser.name,
        email: newUser.email,
        website: newUser.website,
        paymentInfo: newUser.paymentInfo?.paypal || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
        clicks: 0,
        conversions: 0,
        earnings: 0
      };
      
      affiliates.push(newAffiliate);
      localStorage.setItem('affiliates', JSON.stringify(affiliates));
    }
    
    mockUsers.push(newUser);
    setIsLoading(false);
    return true;
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser as User);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // If this is an affiliate, also update in affiliates list
      if (user.role === 'affiliate' && user.affiliateId) {
        const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
        const affiliateIndex = affiliates.findIndex((a: any) => a.id === user.affiliateId);
        
        if (affiliateIndex !== -1) {
          affiliates[affiliateIndex] = {
            ...affiliates[affiliateIndex],
            ...updates
          };
          localStorage.setItem('affiliates', JSON.stringify(affiliates));
          
          // Also update currentAffiliate
          localStorage.setItem('currentAffiliate', JSON.stringify(affiliates[affiliateIndex]));
        }
      }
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