"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Checkout() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const { cart, cartTotal, clearCart, createOrder } = useData();
  const router = useRouter();

  useEffect(() => {
    // Redirect if cart is empty
    if (cart.length === 0 && !orderPlaced) {
      router.push('/cart');
    }
  }, [cart, orderPlaced, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.address || !formData.city || 
        !formData.state || !formData.zip || !formData.cardNumber || !formData.expiry || !formData.cvv) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create order
      const order = createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        product: cart[0].product, // For simplicity, just taking the first product
        quantity: cart[0].quantity,
        total: cartTotal,
        status: 'pending',
        paymentStatus: 'paid',
        shippingAddress: {
          street: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
          country: formData.country
        }
      });
      
      setOrderId(order.id);
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  if (cart.length === 0 && !orderPlaced) {
    return null; // Will be redirected by useEffect
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {orderPlaced ? (
            <div className="max-w-2xl mx-auto text-center py-12">
              <div className="rounded-full bg-green-100 dark:bg-green-900/20 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-4">
                Order Placed Successfully!
              </h1>
              <p className="text-lg text-subtle-light dark:text-subtle-dark mb-2">
                Thank you for your order.
              </p>
              <p className="text-subtle-light dark:text-subtle-dark mb-8">
                Your order confirmation number is: <span className="font-mono font-bold">{orderId}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors text-center"
                  href="/"
                >
                  Continue Shopping
                </Link>
                <Link 
                  className="px-6 py-3 border border-border-light dark:border-border-dark hover:bg-background-light/50 dark:hover:bg-background-dark/50 text-content-light dark:text-content-dark font-medium rounded-lg transition-colors text-center"
                  href="/products"
                >
                  View More Products
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-8">
                  Checkout
                </h1>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <h2 className="text-xl font-semibold text-content-light dark:text-content-dark mb-4">
                      Shipping Information
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                          Full Name
                        </label>
                        <input
                          className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                          name="name"
                          onChange={handleChange}
                          required
                          type="text"
                          value={formData.name}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                          Email Address
                        </label>
                        <input
                          className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                          name="email"
                          onChange={handleChange}
                          required
                          type="email"
                          value={formData.email}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                          Address
                        </label>
                        <input
                          className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                          name="address"
                          onChange={handleChange}
                          required
                          type="text"
                          value={formData.address}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            City
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="city"
                            onChange={handleChange}
                            required
                            type="text"
                            value={formData.city}
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            State
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="state"
                            onChange={handleChange}
                            required
                            type="text"
                            value={formData.state}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            ZIP Code
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="zip"
                            onChange={handleChange}
                            required
                            type="text"
                            value={formData.zip}
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            Country
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="country"
                            onChange={handleChange}
                            required
                            type="text"
                            value={formData.country}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-semibold text-content-light dark:text-content-dark mb-4">
                      Payment Information
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                          Card Number
                        </label>
                        <input
                          className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                          name="cardNumber"
                          onChange={handleChange}
                          placeholder="0000 0000 0000 0000"
                          required
                          type="text"
                          value={formData.cardNumber}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            Expiry Date
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="expiry"
                            onChange={handleChange}
                            placeholder="MM/YY"
                            required
                            type="text"
                            value={formData.expiry}
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1">
                            CVV
                          </label>
                          <input
                            className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-background-dark text-content-light dark:text-content-dark"
                            name="cvv"
                            onChange={handleChange}
                            placeholder="123"
                            required
                            type="text"
                            value={formData.cvv}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors"
                    type="submit"
                  >
                    Place Order
                  </button>
                </form>
              </div>
              
              <div>
                <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 sticky top-8">
                  <h2 className="text-xl font-semibold text-content-light dark:text-content-dark mb-4">
                    Order Summary
                  </h2>
                  
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4 py-4 border-b border-border-light dark:border-border-dark">
                      <div className="bg-background-light dark:bg-background-dark rounded-lg w-16 h-16 flex items-center justify-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium text-content-light dark:text-content-dark">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-subtle-light dark:text-subtle-dark">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <div className="font-medium text-content-light dark:text-content-dark">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                  
                  <div className="space-y-2 mt-4 pt-4 border-t border-border-light dark:border-border-dark">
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
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-border-light dark:border-border-dark">
                      <span className="text-content-light dark:text-content-dark">Total</span>
                      <span className="text-content-light dark:text-content-dark">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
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