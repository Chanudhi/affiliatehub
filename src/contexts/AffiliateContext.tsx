"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Affiliate {
  id: string;
  name: string;
  email: string;
  website?: string;
  paymentInfo: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  clicks: number;
  conversions: number;
  earnings: number;
}

interface AffiliateContextType {
  affiliate: Affiliate | null;
  referralId: string | null;
  registerAffiliate: (affiliateData: Omit<Affiliate, 'id' | 'status' | 'createdAt' | 'clicks' | 'conversions' | 'earnings'>) => Promise<string>;
  trackReferral: (affiliateId: string) => void;
  getAffiliateById: (id: string) => Affiliate | null;
  updateAffiliateStats: (affiliateId: string, stats: Partial<Pick<Affiliate, 'clicks' | 'conversions' | 'earnings'>>) => void;
  isLoading: boolean;
}

const AffiliateContext = createContext<AffiliateContextType | null>(null);

export const useAffiliate = () => {
  const context = useContext(AffiliateContext);
  if (!context) {
    throw new Error('useAffiliate must be used within an AffiliateProvider');
  }
  return context;
};

export const AffiliateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [affiliate, setAffiliate] = useState<Affiliate | null>(null);
  const [referralId, setReferralId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for referral in URL on app load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    
    if (ref) {
      trackReferral(ref);
    }
    
    // Check for saved affiliate session
    const savedAffiliate = localStorage.getItem('currentAffiliate');
    if (savedAffiliate) {
      try {
        const parsedAffiliate = JSON.parse(savedAffiliate);
        setAffiliate(parsedAffiliate);
      } catch (error) {
        console.error('Error parsing saved affiliate:', error);
        localStorage.removeItem('currentAffiliate');
      }
    }
    
    setIsLoading(false);
  }, []);

  const generateAffiliateId = (): string => {
    // Try to use crypto.randomUUID if available, otherwise fallback to Math.random
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return `AFF-${crypto.randomUUID().substring(0, 6).toUpperCase()}`;
    } else {
      // Fallback method
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = '';
      for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return `AFF-${result}`;
    }
  };

  const registerAffiliate = async (affiliateData: Omit<Affiliate, 'id' | 'status' | 'createdAt' | 'clicks' | 'conversions' | 'earnings'>): Promise<string> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate affiliate ID
    const affiliateId = generateAffiliateId();
    
    // Create new affiliate
    const newAffiliate: Affiliate = {
      id: affiliateId,
      ...affiliateData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      clicks: 0,
      conversions: 0,
      earnings: 0
    };
    
    // Save to localStorage
    const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
    affiliates.push(newAffiliate);
    localStorage.setItem('affiliates', JSON.stringify(affiliates));
    
    // Set as current affiliate
    localStorage.setItem('currentAffiliate', JSON.stringify(newAffiliate));
    setAffiliate(newAffiliate);
    
    setIsLoading(false);
    return affiliateId;
  };

  const trackReferral = (affiliateId: string) => {
    // Store referral ID in localStorage with expiration (30 days by default)
    const attributionWindow = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds
    const expiration = Date.now() + attributionWindow;
    
    localStorage.setItem('affiliate_ref', JSON.stringify({
      id: affiliateId,
      expires: expiration
    }));
    
    setReferralId(affiliateId);
  };

  const getAffiliateById = (id: string): Affiliate | null => {
    const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
    return affiliates.find((a: Affiliate) => a.id === id) || null;
  };

  const updateAffiliateStats = (affiliateId: string, stats: Partial<Pick<Affiliate, 'clicks' | 'conversions' | 'earnings'>>) => {
    const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
    const affiliateIndex = affiliates.findIndex((a: Affiliate) => a.id === affiliateId);
    
    if (affiliateIndex !== -1) {
      affiliates[affiliateIndex] = {
        ...affiliates[affiliateIndex],
        ...stats
      };
      
      localStorage.setItem('affiliates', JSON.stringify(affiliates));
      
      // Update current affiliate if it's the same one
      if (affiliate && affiliate.id === affiliateId) {
        setAffiliate({
          ...affiliate,
          ...stats
        });
      }
    }
  };

  return (
    <AffiliateContext.Provider value={{
      affiliate,
      referralId,
      registerAffiliate,
      trackReferral,
      getAffiliateById,
      updateAffiliateStats,
      isLoading
    }}>
      {children}
    </AffiliateContext.Provider>
  );
};