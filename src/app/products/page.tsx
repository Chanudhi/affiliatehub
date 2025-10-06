"use client";

import Link from "next/link";
import { useState } from "react";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Products() {
  const { product, addToCart } = useData();
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Simple alert for demo - in production you'd use a proper toast notification
    alert(`Added ${quantity} ${product.name}${quantity > 1 ? 's' : ''} to cart!`);
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'shipping', label: 'Shipping Info' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <>
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark">
              <Link href="/" className="hover:text-cta transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-content-light dark:text-content-dark">Products</span>
            </div>
          </nav>

          {/* Single Product Display */}
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="aspect-w-1 aspect-h-1">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-xl shadow-lg"
                  />
                </div>
                
                {/* Thumbnail images (if more than one) */}
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.map((image, index) => (
                      <img 
                        key={index}
                        src={image} 
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity border-2 border-transparent hover:border-cta"
                      />
                    ))}
                  </div>
                )}
              </div>
              
              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <span className="inline-block bg-cta/10 text-cta px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {product.category}
                  </span>
                  <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-4">
                    {product.name}
                  </h1>
                  <p className="text-lg text-subtle-light dark:text-subtle-dark leading-relaxed">
                    {product.description}
                  </p>
                </div>
                
                {/* Price */}
                <div className="border-t border-b border-border-light dark:border-border-dark py-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl font-bold text-highlight">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.inStock ? (
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
                        ✓ In Stock
                      </span>
                    ) : (
                      <span className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 px-3 py-1 rounded-full text-sm font-medium">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-medium text-content-light dark:text-content-dark">
                      Quantity:
                    </label>
                    <div className="flex items-center border border-border-light dark:border-border-dark rounded-lg">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 hover:bg-background-light dark:hover:bg-content-light/10 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-2 hover:bg-background-light dark:hover:bg-content-light/10 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Features */}
                <div>
                  <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-subtle-light dark:text-subtle-dark">
                        <span className="material-symbols-outlined text-cta text-sm">check_circle</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Add to Cart */}
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <button 
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                      className="flex-1 bg-cta text-white py-3 px-6 rounded-lg hover:bg-cta-hover transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                    >
                      <span className="material-symbols-outlined">shopping_cart</span>
                      {product.inStock ? `Add ${quantity} to Cart` : 'Out of Stock'}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-center gap-6 text-sm text-subtle-light dark:text-subtle-dark">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">local_shipping</span>
                      Free shipping over $25
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">assignment_return</span>
                      30-day returns
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Product Details Tabs */}
            <div className="mt-16">
              <div className="border-b border-border-light dark:border-border-dark">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                  {tabs.map((tab) => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-cta text-cta'
                          : 'border-transparent text-subtle-light dark:text-subtle-dark hover:text-content-light dark:hover:text-content-dark hover:border-border-light dark:hover:border-border-dark'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
              
              <div className="py-8">
                <div className="max-w-3xl">
                  {activeTab === 'description' && (
                    <div>
                      <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">
                        Product Description
                      </h3>
                      <div className="prose prose-lg dark:prose-invert text-subtle-light dark:text-subtle-dark">
                        <p className="mb-4">
                          Our {product.name.toLowerCase()} represents the perfect fusion of sustainability and functionality. 
                          Crafted with care for both you and the environment, this product delivers exceptional performance 
                          while minimizing environmental impact.
                        </p>
                        <p className="mb-4">
                          Made from premium, sustainable materials, each product undergoes rigorous quality testing 
                          to ensure it meets our high standards for durability and performance. Whether you're at home, 
                          in the office, or on the go, this product is designed to enhance your daily routine.
                        </p>
                        <p>
                          Join thousands of satisfied customers who have made the switch to more sustainable choices 
                          without compromising on quality or style.
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'shipping' && (
                    <div>
                      <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">
                        Shipping Information
                      </h3>
                      <div className="space-y-4 text-subtle-light dark:text-subtle-dark">
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-cta mt-1">local_shipping</span>
                          <div>
                            <h4 className="font-medium text-content-light dark:text-content-dark">Free Standard Shipping</h4>
                            <p className="text-sm">On orders over $25. Delivery in 5-7 business days.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-cta mt-1">speed</span>
                          <div>
                            <h4 className="font-medium text-content-light dark:text-content-dark">Express Shipping</h4>
                            <p className="text-sm">$9.99. Delivery in 2-3 business days.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-cta mt-1">assignment_return</span>
                          <div>
                            <h4 className="font-medium text-content-light dark:text-content-dark">Easy Returns</h4>
                            <p className="text-sm">30-day money-back guarantee. Free return shipping.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'reviews' && (
                    <div>
                      <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">
                        Customer Reviews
                      </h3>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="text-3xl font-bold text-content-light dark:text-content-dark">4.8</div>
                          <div>
                            <div className="flex text-highlight mb-1">
                              {'★'.repeat(5)}
                            </div>
                            <div className="text-sm text-subtle-light dark:text-subtle-dark">Based on 127 reviews</div>
                          </div>
                        </div>
                        
                        {/* Sample Review */}
                        <div className="border-b border-border-light dark:border-border-dark pb-6">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex text-highlight text-sm">{'★'.repeat(5)}</div>
                            <span className="text-sm font-medium text-content-light dark:text-content-dark">Sarah M.</span>
                            <span className="text-xs text-subtle-light dark:text-subtle-dark">Verified Purchase</span>
                          </div>
                          <p className="text-subtle-light dark:text-subtle-dark">
                            "Love this {product.name.toLowerCase()}! Great quality and exactly as described. 
                            Highly recommend for anyone looking for an eco-friendly option."
                          </p>
                        </div>
                        
                        <div className="text-center">
                          <button className="text-cta hover:text-cta-hover font-medium text-sm">
                            View All Reviews →
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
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
