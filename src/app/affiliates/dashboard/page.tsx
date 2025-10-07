"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AffiliateDashboard() {
  const { user } = useUser();
  const [affiliate, setAffiliate] = useState<any>(null);
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState({
    clicks: 0,
    conversions: 0,
    earnings: 0,
    pendingEarnings: 0,
    paidEarnings: 0
  });
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in and is an affiliate
    if (!user) {
      router.push('/login');
      return;
    }
    
    if (user.role !== 'affiliate') {
      router.push('/');
      return;
    }
    
    // Get affiliate data from localStorage
    const currentAffiliate = JSON.parse(localStorage.getItem('currentAffiliate') || 'null');
    if (!currentAffiliate) {
      router.push('/affiliates/register');
      return;
    }
    
    setAffiliate(currentAffiliate);
    
    // Generate referral link
    const domain = typeof window !== 'undefined' ? window.location.origin : 'https://yourdomain.com';
    setReferralLink(`${domain}/store/product/1?ref=${currentAffiliate.id}`);
    
    // Set stats from user data
    if (user.stats) {
      const totalEarnings = user.stats.totalEarnings;
      setStats({
        clicks: user.stats.totalClicks,
        conversions: user.stats.totalOrders,
        earnings: totalEarnings,
        pendingEarnings: totalEarnings * 0.3, // 30% pending
        paidEarnings: totalEarnings * 0.7 // 70% paid
      });
    }
    
    // Load additional stats from localStorage
    loadStats(currentAffiliate.id);
  }, [user, router]);

  const loadStats = (affiliateId: string) => {
    // Simulate API call delay
    setTimeout(() => {
      // Get orders from localStorage
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      
      // Filter orders for this affiliate
      const affiliateOrders = orders.filter((order: any) => order.affiliateId === affiliateId);
      
      // Calculate stats
      const conversions = affiliateOrders.length;
      const totalEarnings = affiliateOrders.reduce((sum: number, order: any) => sum + (order.commission || 0), 0);
      
      // For demo purposes, we'll generate some mock clicks
      const clicks = conversions * 10 || user?.stats?.totalClicks || 15; // Just for demo
      
      setStats({
        clicks,
        conversions,
        earnings: totalEarnings,
        pendingEarnings: totalEarnings * 0.3, // 30% pending
        paidEarnings: totalEarnings * 0.7 // 70% paid
      });
    }, 500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!user || !affiliate) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-content-light dark:text-content-dark">Loading dashboard...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Show message if affiliate is not approved
  if (affiliate.status !== 'approved') {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-lg bg-white dark:bg-background-dark shadow-sm border border-border-light dark:border-border-dark p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30">
              <svg className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-content-light dark:text-content-dark">
              Account Pending Approval
            </h3>
            <p className="mt-2 text-subtle-light dark:text-subtle-dark">
              {affiliate.status === 'pending' 
                ? 'Your affiliate account is currently pending approval. Please wait for an admin to review your application.' 
                : 'Your affiliate account has been rejected. Please contact support for more information.'}
            </p>
            <div className="mt-6">
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Affiliate Dashboard</h1>
            <p className="text-subtle-light dark:text-subtle-dark mt-2">
              Welcome back, {affiliate.name}!
            </p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-background-dark p-6 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
              <div className="flex items-center">
                <div className="rounded-lg bg-primary/10 p-3">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Total Clicks</h3>
                  <p className="text-2xl font-bold text-content-light dark:text-content-dark">{stats.clicks}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-background-dark p-6 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
              <div className="flex items-center">
                <div className="rounded-lg bg-cta/10 p-3">
                  <svg className="h-6 w-6 text-cta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Conversions</h3>
                  <p className="text-2xl font-bold text-content-light dark:text-content-dark">{stats.conversions}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-background-dark p-6 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
              <div className="flex items-center">
                <div className="rounded-lg bg-green-500/10 p-3">
                  <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Total Earnings</h3>
                  <p className="text-2xl font-bold text-content-light dark:text-content-dark">${stats.earnings.toFixed(2)}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-background-dark p-6 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
              <div className="flex items-center">
                <div className="rounded-lg bg-blue-500/10 p-3">
                  <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Pending</h3>
                  <p className="text-2xl font-bold text-content-light dark:text-content-dark">${stats.pendingEarnings.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Referral Link */}
          <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 mb-8">
            <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-4">Your Referral Link</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-grow">
                <input
                  className="w-full px-4 py-3 text-content-light dark:text-content-dark bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  readOnly
                  type="text"
                  value={referralLink}
                />
              </div>
              <button
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                onClick={copyToClipboard}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
            <p className="mt-3 text-sm text-subtle-light dark:text-subtle-dark">
              Share this link with your audience to start earning commissions.
            </p>
          </div>
          
          {/* Chart Placeholder */}
          <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6">
            <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-4">Performance Overview</h2>
            <div className="h-80 flex items-center justify-center bg-background-light/50 dark:bg-background-dark/50 rounded-lg">
              <div className="text-center">
                <svg className="h-16 w-16 mx-auto text-subtle-light dark:text-subtle-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="mt-4 text-subtle-light dark:text-subtle-dark">
                  Performance charts would appear here
                </p>
                <p className="text-xs text-subtle-light/70 dark:text-subtle-dark/70 mt-2">
                  (Chart.js or Recharts integration would go here)
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}