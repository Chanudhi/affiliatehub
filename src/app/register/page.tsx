"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would submit the form data to your backend
    console.log("Form submitted:", formData);
    alert("Registration submitted! In a real application, this would be sent to the server.");
  };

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
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                      placeholder="••••••••"
                    />
                  </div>
                  
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full bg-[#1193d4] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#1193d4]/90 transition-colors"
                    >
                      Create Account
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