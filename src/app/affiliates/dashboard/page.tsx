"use client";

import { useState, useEffect } from 'react';
import { useAffiliate } from '@/contexts/AffiliateContext';
import { useToast } from '@/contexts/ToastContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function AffiliateDashboard() {
  const { affiliate } = useAffiliate();
  const { showToast } = useToast();
  const [affiliateLink, setAffiliateLink] = useState('');

  useEffect(() => {
    if (affiliate) {
      const link = `${window.location.origin}/store?ref=${affiliate.id}`;
      setAffiliateLink(link);
    }
  }, [affiliate]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(affiliateLink);
    showToast('Affiliate link copied to clipboard!', 'success');
  };

  if (!affiliate) {
    return (
      <>
        <Header />
        <main className="flex-grow py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Affiliate Dashboard</h1>
              <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">
                You need to be logged in as an affiliate to view this page.
              </p>
              <div className="mt-8">
                <Button 
                  variant="cta" 
                  size="lg"
                  onClick={() => window.location.href = '/affiliates/register'}
                >
                  Register as Affiliate
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Affiliate Dashboard</h1>
            <p className="mt-2 text-subtle-light dark:text-subtle-dark">
              Welcome back, {affiliate.name}!
            </p>
          </div>

          {affiliate.status === 'pending' ? (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-yellow-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-yellow-800 dark:text-yellow-200">Application Pending</h3>
                  <p className="mt-2 text-yellow-700 dark:text-yellow-300">
                    Your affiliate application is currently under review. You will receive an email notification once your application is approved.
                    In the meantime, you can generate and share your affiliate link, but you won't be able to earn commissions until your application is approved.
                  </p>
                </div>
              </div>
            </div>
          ) : affiliate.status === 'approved' ? (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-green-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-green-800 dark:text-green-200">Account Approved</h3>
                  <p className="mt-2 text-green-700 dark:text-green-300">
                    Your affiliate account has been approved! You can now start earning commissions by promoting our products.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-red-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-red-800 dark:text-red-200">Application Rejected</h3>
                  <p className="mt-2 text-red-700 dark:text-red-300">
                    Unfortunately, your affiliate application has been rejected. Please contact support for more information.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6">
                <h2 className="text-xl font-bold text-content-light dark:text-content-dark">Your Affiliate Link</h2>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Share this link with your audience to earn commissions
                </p>
                
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={affiliateLink}
                    readOnly
                    className="flex-grow px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark shadow-sm"
                  />
                  <Button
                    onClick={copyToClipboard}
                    variant="cta"
                  >
                    Copy Link
                  </Button>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium text-content-light dark:text-content-dark">Tips for Success</h3>
                  <ul className="mt-2 space-y-2 text-subtle-light dark:text-subtle-dark">
                    <li className="flex items-start">
                      <span className="flex-shrink-0 mr-2 text-cta">•</span>
                      <span>Share your link on social media platforms</span>
                    </li>
                    <li className="flex items-start">
                      <span className="flex-shrink-0 mr-2 text-cta">•</span>
                      <span>Create content showcasing our products</span>
                    </li>
                    <li className="flex items-start">
                      <span className="flex-shrink-0 mr-2 text-cta">•</span>
                      <span>Engage with your audience authentically</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6">
                <h2 className="text-xl font-bold text-content-light dark:text-content-dark">Performance Overview</h2>
                
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-background-light dark:bg-background-dark rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{affiliate.clicks}</div>
                    <div className="mt-1 text-sm text-subtle-light dark:text-subtle-dark">Total Clicks</div>
                  </div>
                  
                  <div className="bg-background-light dark:bg-background-dark rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{affiliate.conversions}</div>
                    <div className="mt-1 text-sm text-subtle-light dark:text-subtle-dark">Conversions</div>
                  </div>
                  
                  <div className="bg-background-light dark:bg-background-dark rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">${affiliate.earnings.toFixed(2)}</div>
                    <div className="mt-1 text-sm text-subtle-light dark:text-subtle-dark">Earnings</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6 sticky top-8">
                <h2 className="text-xl font-bold text-content-light dark:text-content-dark">Affiliate Program Details</h2>
                
                <div className="mt-4 space-y-4">
                  <div>
                    <h3 className="font-medium text-content-light dark:text-content-dark">Commission Rate</h3>
                    <p className="mt-1 text-subtle-light dark:text-subtle-dark">10% on all sales generated through your affiliate link</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-content-light dark:text-content-dark">Cookie Duration</h3>
                    <p className="mt-1 text-subtle-light dark:text-subtle-dark">30 days - customers will be attributed to you for 30 days after clicking your link</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-content-light dark:text-content-dark">Payment Schedule</h3>
                    <p className="mt-1 text-subtle-light dark:text-subtle-dark">Payments are processed monthly on the 15th for earnings over $50</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-content-light dark:text-content-dark">Payment Methods</h3>
                    <p className="mt-1 text-subtle-light dark:text-subtle-dark">PayPal, Bank Transfer</p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => window.location.href = '/support'}
                  >
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}