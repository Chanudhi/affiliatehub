"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AffiliateRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    paymentInfo: ""
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [affiliateId, setAffiliateId] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateAffiliateId = () => {
    // Generate a random affiliate ID with format AFF-XXXXXX
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'AFF-';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.paymentInfo) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Simulate API call delay
      await new Promise(res => setTimeout(res, 500));
      
      // Generate affiliate ID
      const affiliateId = generateAffiliateId();
      setAffiliateId(affiliateId);
      
      // Create affiliate profile
      const affiliateProfile = {
        id: affiliateId,
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
        clicks: 0,
        conversions: 0,
        earnings: 0
      };
      
      // Save to localStorage
      const affiliates = JSON.parse(localStorage.getItem('affiliates') || '[]');
      affiliates.push(affiliateProfile);
      localStorage.setItem('affiliates', JSON.stringify(affiliates));
      
      // Store current affiliate in localStorage
      localStorage.setItem('currentAffiliate', JSON.stringify(affiliateProfile));
      
      setSuccess(true);
      
      // Redirect to dashboard after success
      setTimeout(() => {
        router.push('/affiliates/dashboard');
      }, 3000);
    } catch (err) {
      setError('Failed to register. Please try again.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-content-light dark:text-content-dark">
              Become an Affiliate
            </h2>
            <p className="mt-2 text-center text-sm text-subtle-light dark:text-subtle-dark">
              Join our network and start earning today.
            </p>
          </div>
          
          {success ? (
            <div className="rounded-lg bg-green-50 dark:bg-green-900/20 p-6 text-center">
              <div className="rounded-full bg-green-100 dark:bg-green-900/30 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">
                Registration Successful!
              </h3>
              <p className="text-green-700 dark:text-green-300 mb-4">
                Your affiliate ID is: <span className="font-mono font-bold">{affiliateId}</span>
              </p>
              <p className="text-green-700 dark:text-green-300">
                Your application is pending approval. You will be redirected to your dashboard shortly...
              </p>
            </div>
          ) : (
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-center">
                  <p className="text-red-500 dark:text-red-300 font-medium">
                    {error}
                  </p>
                </div>
              )}
              
              <div className="rounded-lg shadow-sm -space-y-px">
                <div>
                  <label className="sr-only" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    className="appearance-none rounded-t-lg relative block w-full px-3 py-3 border border-border-light dark:border-border-dark placeholder-subtle-light dark:placeholder-subtle-dark bg-white dark:bg-background-dark focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm text-content-light dark:text-content-dark"
                    id="name"
                    name="name"
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    type="text"
                    value={formData.name}
                  />
                </div>
                <div>
                  <label className="sr-only" htmlFor="email-address">
                    Email address
                  </label>
                  <input
                    autoComplete="email"
                    className="appearance-none relative block w-full px-3 py-3 border-t-0 border border-border-light dark:border-border-dark placeholder-subtle-light dark:placeholder-subtle-dark bg-white dark:bg-background-dark focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm text-content-light dark:text-content-dark"
                    id="email-address"
                    name="email"
                    onChange={handleChange}
                    placeholder="Email address"
                    required
                    type="email"
                    value={formData.email}
                  />
                </div>
                <div>
                  <label className="sr-only" htmlFor="website">
                    Website/Social Link
                  </label>
                  <input
                    className="appearance-none relative block w-full px-3 py-3 border-t-0 border border-border-light dark:border-border-dark placeholder-subtle-light dark:placeholder-subtle-dark bg-white dark:bg-background-dark focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm text-content-light dark:text-content-dark"
                    id="website"
                    name="website"
                    onChange={handleChange}
                    placeholder="Website or Social Media Link"
                    type="url"
                    value={formData.website}
                  />
                </div>
                <div>
                  <label className="sr-only" htmlFor="payment-info">
                    Payment Info
                  </label>
                  <input
                    className="appearance-none rounded-b-lg relative block w-full px-3 py-3 border-t-0 border border-border-light dark:border-border-dark placeholder-subtle-light dark:placeholder-subtle-dark bg-white dark:bg-background-dark focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm text-content-light dark:text-content-dark"
                    id="payment-info"
                    name="paymentInfo"
                    onChange={handleChange}
                    placeholder="Payment Information (e.g., PayPal email)"
                    required
                    type="text"
                    value={formData.paymentInfo}
                  />
                </div>
              </div>

              <div>
                <button
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors"
                  type="submit"
                >
                  Apply Now
                </button>
              </div>
              
              <div className="text-center text-sm text-subtle-light dark:text-subtle-dark">
                Already have an account?{' '}
                <Link className="font-medium text-primary hover:text-primary/80" href="/login">
                  Sign in
                </Link>
              </div>
            </form>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}