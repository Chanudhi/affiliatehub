"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useAffiliate } from "@/contexts/AffiliateContext";

export default function Store() {
  const { referralId } = useAffiliate();
  
  // Mock product data
  const products = [
    {
      id: "prod-1",
      name: "Eco-Friendly Water Bottle",
      price: 24.99,
      description: "Stay hydrated and help the planet with our reusable water bottle. Made from sustainable materials.",
      featured: true
    },
    {
      id: "prod-2",
      name: "Wireless Bluetooth Headphones",
      price: 89.99,
      description: "Premium sound quality with noise cancellation and 30-hour battery life.",
      featured: false
    },
    {
      id: "prod-3",
      name: "Fitness Tracker Watch",
      price: 49.99,
      description: "Track your steps, heart rate, and sleep patterns with our advanced fitness watch.",
      featured: false
    }
  ];
  
  return (
    <>
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-content-light">Our Products</h1>
            <p className="mt-2 text-subtle-light">
              Browse our collection of premium products
            </p>
          </div>
          
          {referralId && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-green-500">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-medium text-green-800">Affiliate Link Detected</h3>
                  <p className="mt-1 text-green-700 text-sm">
                    You've been referred by an affiliate. Thank you for supporting our partners!
                  </p>
                </div>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl border border-border-light shadow-sm overflow-hidden flex flex-col">
                <div className="flex-shrink-0 h-48 relative">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center mb-2">
                    {product.featured && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-content-light">{product.name}</h2>
                  <p className="mt-2 text-subtle-light flex-grow">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-highlight">${product.price.toFixed(2)}</span>
                    <Link 
                      href={`/store/product/${product.id}`} 
                      className="px-4 py-2 text-sm font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-colors"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-content-light mb-6">Why Shop With Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background-light rounded-xl p-6 border border-border-light">
                <span className="material-symbols-outlined text-3xl text-cta">local_shipping</span>
                <h3 className="mt-4 text-lg font-bold text-content-light">Free Shipping</h3>
                <p className="mt-2 text-subtle-light">
                  Free shipping on all orders over $50
                </p>
              </div>
              
              <div className="bg-background-light rounded-xl p-6 border border-border-light">
                <span className="material-symbols-outlined text-3xl text-cta">history</span>
                <h3 className="mt-4 text-lg font-bold text-content-light">30-Day Returns</h3>
                <p className="mt-2 text-subtle-light">
                  Not satisfied? Return within 30 days for a full refund
                </p>
              </div>
              
              <div className="bg-background-light rounded-xl p-6 border border-border-light">
                <span className="material-symbols-outlined text-3xl text-cta">support_agent</span>
                <h3 className="mt-4 text-lg font-bold text-content-light">24/7 Support</h3>
                <p className="mt-2 text-subtle-light">
                  Our support team is always ready to help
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