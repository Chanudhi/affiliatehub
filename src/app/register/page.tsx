"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    password: "",
    confirmPassword: "",
    paypal: ""
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { register, user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'affiliate' as const,
      website: formData.website || undefined,
      paymentInfo: {
        paypal: formData.paypal || undefined
      }
    };

    const success = await register(userData);
    if (success) {
      setSuccess(true);
    } else {
      setError('Email already exists or registration failed');
    }
  };

  if (success) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow py-16 bg-white">
          <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-cta/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-cta text-2xl">check_circle</span>
            </div>
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-4">
              Application Submitted!
            </h1>
            <p className="text-subtle-light dark:text-subtle-dark mb-6">
              Thank you for applying to become an affiliate. Your application is now pending approval. 
              You'll receive an email notification once your application has been reviewed.
            </p>
            <Link 
              href="/login" 
              className="inline-block px-6 py-3 bg-cta text-white rounded-lg hover:bg-cta-hover transition-colors"
            >
              Continue to Login
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8]">
                Join Our Affiliate Program
              </h1>
              <p className="mt-2 text-[#6b7280] dark:text-[#9ca3af]">
                Start earning commissions by promoting our products
              </p>
            </div>
            
            <div className="bg-white dark:bg-[#101c22] rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151] p-6 sm:p-8">
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="website" className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-1">
                      Website or Social Media
                    </label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                      placeholder="https://yourwebsite.com or @yourhandle"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                      placeholder="••••••••"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark px-3 py-2 focus:border-cta focus:ring-cta text-content-light dark:text-content-dark"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label htmlFor="paypal" className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                      PayPal Email (for payouts)
                    </label>
                    <input
                      type="email"
                      id="paypal"
                      name="paypal"
                      value={formData.paypal}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark px-3 py-2 focus:border-cta focus:ring-cta text-content-light dark:text-content-dark"
                      placeholder="paypal@email.com"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded">
                      {error}
                    </div>
                  )}
                  
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-cta text-white font-bold py-3 px-6 rounded-lg hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Creating Account...
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </div>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-[#6b7280] dark:text-[#9ca3af]">
                  Already have an account?{" "}
                  <Link href="/login" className="text-[#1193d4] hover:underline">
                    Sign in
                  </Link>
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