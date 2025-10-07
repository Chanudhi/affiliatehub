"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Affiliate {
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

export default function UserManagement() {
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call to fetch affiliates
    const fetchAffiliates = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const storedAffiliates = localStorage.getItem('affiliates');
      if (storedAffiliates) {
        try {
          setAffiliates(JSON.parse(storedAffiliates));
        } catch (e) {
          console.error('Error parsing affiliates:', e);
        }
      }
      setLoading(false);
    };

    fetchAffiliates();
  }, []);

  const updateAffiliateStatus = async (affiliateId: string, newStatus: 'pending' | 'approved' | 'rejected') => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setAffiliates(prev => prev.map(affiliate => 
      affiliate.id === affiliateId ? { ...affiliate, status: newStatus } : affiliate
    ));
    
    // Update in localStorage as well
    const storedAffiliates = localStorage.getItem('affiliates');
    if (storedAffiliates) {
      try {
        const affiliatesArray = JSON.parse(storedAffiliates);
        const updatedAffiliates = affiliatesArray.map((affiliate: Affiliate) => 
          affiliate.id === affiliateId ? { ...affiliate, status: newStatus } : affiliate
        );
        localStorage.setItem('affiliates', JSON.stringify(updatedAffiliates));
      } catch (e) {
        console.error('Error updating affiliates in localStorage:', e);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredAffiliates = filter === 'all' 
    ? affiliates 
    : affiliates.filter(affiliate => affiliate.status === filter);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">User Management</h1>
                <p className="text-subtle-light dark:text-subtle-dark mt-2">
                  Manage affiliate accounts and their statuses
                </p>
              </div>
              <Link 
                href="/affiliates/register"
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors inline-flex items-center"
              >
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add New Affiliate
              </Link>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark hover:bg-border-light dark:hover:bg-border-dark'
                }`}
                onClick={() => setFilter('all')}
              >
                All ({affiliates.length})
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark hover:bg-border-light dark:hover:bg-border-dark'
                }`}
                onClick={() => setFilter('pending')}
              >
                Pending ({affiliates.filter(a => a.status === 'pending').length})
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'approved'
                    ? 'bg-green-500 text-white'
                    : 'bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark hover:bg-border-light dark:hover:bg-border-dark'
                }`}
                onClick={() => setFilter('approved')}
              >
                Approved ({affiliates.filter(a => a.status === 'approved').length})
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'rejected'
                    ? 'bg-red-500 text-white'
                    : 'bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark hover:bg-border-light dark:hover:bg-border-dark'
                }`}
                onClick={() => setFilter('rejected')}
              >
                Rejected ({affiliates.filter(a => a.status === 'rejected').length})
              </button>
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
                  <thead className="bg-background-light/50 dark:bg-background-dark/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Affiliate
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Website
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Stats
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Joined
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-background-dark divide-y divide-border-light dark:divide-border-dark">
                    {filteredAffiliates.length === 0 ? (
                      <tr>
                        <td className="px-6 py-4 text-center text-subtle-light dark:text-subtle-dark" colSpan={7}>
                          No affiliates found
                        </td>
                      </tr>
                    ) : (
                      filteredAffiliates.map((affiliate) => (
                        <tr key={affiliate.id} className="hover:bg-background-light/50 dark:hover:bg-background-dark/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-content-light dark:text-content-dark">
                              {affiliate.name}
                            </div>
                            <div className="text-sm text-subtle-light dark:text-subtle-dark">
                              {affiliate.id}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            {affiliate.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            {affiliate.website || '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            <div>Clicks: {affiliate.clicks}</div>
                            <div>Conversions: {affiliate.conversions}</div>
                            <div>Earnings: ${affiliate.earnings.toFixed(2)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              affiliate.status === 'approved' ? 'bg-green-100 text-green-800' :
                              affiliate.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {affiliate.status.charAt(0).toUpperCase() + affiliate.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-subtle-light dark:text-subtle-dark">
                            {formatDate(affiliate.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <select
                              className="bg-white dark:bg-background-dark border border-border-light dark:border-border-dark rounded-md px-2 py-1 text-content-light dark:text-content-dark"
                              onChange={(e) => updateAffiliateStatus(affiliate.id, e.target.value as any)}
                              value={affiliate.status}
                            >
                              <option value="pending">Pending</option>
                              <option value="approved">Approved</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}