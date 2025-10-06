"use client";

import Link from "next/link";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Cart() {
  const { cart, cartTotal, updateCartQuantity, removeFromCart } = useData();

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, quantity);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-8">
            Shopping Cart
          </h1>
          
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-background-light dark:bg-background-dark rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <svg className="h-12 w-12 text-subtle-light dark:text-subtle-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-content-light dark:text-content-dark mb-2">
                Your cart is empty
              </h2>
              <p className="text-subtle-light dark:text-subtle-dark mb-8">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Link 
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors inline-block"
                href="/store"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
                  <ul className="divide-y divide-border-light dark:divide-border-dark">
                    {cart.map((item) => (
                      <li key={item.product.id} className="p-6">
                        <div className="flex items-center">
                          <div className="bg-background-light dark:bg-background-dark rounded-lg w-20 h-20 flex items-center justify-center">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                          </div>
                          
                          <div className="ml-4 flex-grow">
                            <h3 className="font-medium text-content-light dark:text-content-dark">
                              {item.product.name}
                            </h3>
                            <p className="text-primary font-bold mt-1">
                              ${item.product.price.toFixed(2)}
                            </p>
                          </div>
                          
                          <div className="flex items-center">
                            <div className="flex items-center border border-border-light dark:border-border-dark rounded-lg mr-4">
                              <button 
                                className="px-3 py-1 text-content-light dark:text-content-dark hover:bg-background-light/50 dark:hover:bg-background-dark/50"
                                onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                              >
                                -
                              </button>
                              <span className="px-3 py-1 text-content-light dark:text-content-dark">
                                {item.quantity}
                              </span>
                              <button 
                                className="px-3 py-1 text-content-light dark:text-content-dark hover:bg-background-light/50 dark:hover:bg-background-dark/50"
                                onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                              >
                                +
                              </button>
                            </div>
                            
                            <div className="font-medium text-content-light dark:text-content-dark w-20 text-right">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </div>
                            
                            <button
                              className="ml-6 text-subtle-light dark:text-subtle-dark hover:text-red-500"
                              onClick={() => removeFromCart(item.product.id)}
                            >
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div>
                <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 sticky top-8">
                  <h2 className="text-xl font-semibold text-content-light dark:text-content-dark mb-4">
                    Order Summary
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Subtotal</span>
                      <span className="text-content-light dark:text-content-dark">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Shipping</span>
                      <span className="text-content-light dark:text-content-dark">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Tax</span>
                      <span className="text-content-light dark:text-content-dark">$0.00</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-3 border-t border-border-light dark:border-border-dark">
                      <span className="text-content-light dark:text-content-dark">Total</span>
                      <span className="text-content-light dark:text-content-dark">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Link
                    className="mt-6 w-full py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors text-center block"
                    href="/checkout"
                  >
                    Proceed to Checkout
                  </Link>
                  
                  <Link
                    className="mt-4 w-full py-3 border border-border-light dark:border-border-dark hover:bg-background-light/50 dark:hover:bg-background-dark/50 text-content-light dark:text-content-dark font-medium rounded-lg transition-colors text-center block"
                    href="/store"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}