// Unit tests for affiliate utility functions

import { 
  generateAffiliateId, 
  storeAffiliateReferral, 
  getAffiliateReferral, 
  calculateCommission,
  isReferralValid
} from './affiliateUtils';

describe('Affiliate Utility Functions', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('generateAffiliateId', () => {
    it('should generate an affiliate ID with AFF- prefix', () => {
      const id = generateAffiliateId();
      expect(id).toMatch(/^AFF-[A-Z0-9]{6}$/);
    });

    it('should generate unique IDs', () => {
      const id1 = generateAffiliateId();
      const id2 = generateAffiliateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe('calculateCommission', () => {
    it('should calculate 10% commission by default', () => {
      const total = 100;
      const commission = calculateCommission(total);
      expect(commission).toBe(10);
    });

    it('should calculate commission with custom rate', () => {
      const total = 100;
      const rate = 0.15; // 15%
      const commission = calculateCommission(total, rate);
      expect(commission).toBe(15);
    });

    it('should round commission to 2 decimal places', () => {
      const total = 99.99;
      const commission = calculateCommission(total);
      expect(commission).toBe(10);
    });
  });

  describe('storeAffiliateReferral and getAffiliateReferral', () => {
    it('should store and retrieve affiliate referral', () => {
      const affiliateId = 'AFF-ABC123';
      storeAffiliateReferral(affiliateId);
      
      const retrievedId = getAffiliateReferral();
      expect(retrievedId).toBe(affiliateId);
    });

    it('should return null for expired referral', () => {
      const affiliateId = 'AFF-ABC123';
      // Store with 0 days to expire immediately
      storeAffiliateReferral(affiliateId, 0);
      
      const retrievedId = getAffiliateReferral();
      expect(retrievedId).toBeNull();
    });
  });

  describe('isReferralValid', () => {
    it('should return true for valid referral', () => {
      const referralData = { expires: Date.now() + 86400000 }; // 1 day in future
      expect(isReferralValid(referralData)).toBe(true);
    });

    it('should return false for expired referral', () => {
      const referralData = { expires: Date.now() - 86400000 }; // 1 day in past
      expect(isReferralValid(referralData)).toBe(false);
    });
  });
});