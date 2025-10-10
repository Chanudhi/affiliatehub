// Utility functions for affiliate operations

/**
 * Generate a unique affiliate ID
 * @returns A unique affiliate ID in the format AFF-XXXXXX
 */
export const generateAffiliateId = (): string => {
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

/**
 * Store affiliate referral in localStorage with expiration
 * @param affiliateId The affiliate ID to store
 * @param days The number of days until expiration (default: 30)
 */
export const storeAffiliateReferral = (affiliateId: string, days: number = 30): void => {
  const expiration = Date.now() + (days * 24 * 60 * 60 * 1000);
  
  localStorage.setItem('affiliate_ref', JSON.stringify({
    id: affiliateId,
    expires: expiration
  }));
};

/**
 * Get affiliate referral from localStorage if still valid
 * @returns The affiliate ID if valid, null otherwise
 */
export const getAffiliateReferral = (): string | null => {
  const storedReferral = localStorage.getItem('affiliate_ref');
  
  if (storedReferral) {
    try {
      const refData = JSON.parse(storedReferral);
      // Check if referral is still valid
      if (refData.expires > Date.now()) {
        return refData.id;
      } else {
        // Remove expired referral
        localStorage.removeItem('affiliate_ref');
      }
    } catch (e) {
      console.error('Error parsing affiliate_ref:', e);
      localStorage.removeItem('affiliate_ref');
    }
  }
  
  return null;
};

/**
 * Calculate commission based on order total
 * @param total The order total
 * @param rate The commission rate (default: 0.10 for 10%)
 * @returns The calculated commission
 */
export const calculateCommission = (total: number, rate: number = 0.10): number => {
  return parseFloat((total * rate).toFixed(2));
};

/**
 * Check if an affiliate referral is still valid
 * @param referralData The referral data from localStorage
 * @returns True if valid, false otherwise
 */
export const isReferralValid = (referralData: { expires: number }): boolean => {
  return referralData.expires > Date.now();
};

