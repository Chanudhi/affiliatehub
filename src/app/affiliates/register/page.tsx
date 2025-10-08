"use client";

import { useState } from 'react';
import { useAffiliate } from '@/contexts/AffiliateContext';
import { useToast } from '@/contexts/ToastContext';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AffiliateRegister() {
  const { registerAffiliate } = useAffiliate();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    paymentInfo: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.paymentInfo.trim()) {
      newErrors.paymentInfo = 'Payment information is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await registerAffiliate({
        name: formData.name,
        email: formData.email,
        website: formData.website,
        paymentInfo: formData.paymentInfo
      });
      
      showToast('Affiliate application submitted successfully!', 'success');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        website: '',
        paymentInfo: ''
      });
    } catch (error) {
      showToast('Failed to submit application. Please try again.', 'error');
      console.error('Affiliate registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-content-light dark:text-content-dark">
                Affiliate Program Registration
              </h1>
              <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">
                Join our affiliate program and start earning commissions today
              </p>
            </div>
            
            <div className="bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6 sm:p-8">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <InputField
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="John Smith"
                    required
                    fullWidth
                  />
                  
                  <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="john@example.com"
                    required
                    fullWidth
                  />
                  
                  <InputField
                    label="Website/Social Media"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com or @username"
                    fullWidth
                    className="sm:col-span-2"
                  />
                  
                  <div className="sm:col-span-2">
                    <label 
                      htmlFor="paymentInfo" 
                      className="block text-sm font-medium text-content-light dark:text-content-dark"
                    >
                      Payment Information
                    </label>
                    <textarea
                      id="paymentInfo"
                      name="paymentInfo"
                      value={formData.paymentInfo}
                      onChange={handleChange}
                      placeholder="Please provide your preferred payment method (e.g., PayPal email, bank account details, etc.)"
                      rows={3}
                      className="mt-1 block w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark shadow-sm focus:border-cta focus:ring-cta focus:outline-none p-3"
                      required
                    />
                    {errors.paymentInfo && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.paymentInfo}</p>
                    )}
                  </div>
                </div>
                
                <div className="mt-8">
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    fullWidth
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
              
              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="font-bold text-content-light dark:text-content-dark">Application Process</h3>
                <p className="mt-2 text-sm text-subtle-light dark:text-subtle-dark">
                  After submitting your application, our team will review it. You will receive an email notification once your application is approved. 
                  Approved affiliates will receive their unique affiliate link to start promoting our products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}