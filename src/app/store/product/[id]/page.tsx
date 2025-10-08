"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function StoreProduct() {
  const { id } = useParams();
  const { product, addToCart } = useData();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Mock product data - in a real app, this would be fetched from an API
  const mockProducts = [
    {
      id: "prod-1",
      name: "Eco-Friendly Water Bottle",
      price: 24.99,
      description: "Stay hydrated and help the planet with our reusable water bottle. Made from sustainable materials with a leak-proof design.",
      features: [
        "Made from 100% recycled materials",
        "BPA-free and non-toxic",
        "500ml capacity",
        "Leak-proof design",
        "Dishwasher safe",
        "Available in multiple colors"
      ],
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBewPlbzgAHZF7Ds6KIGl1o6vgGzboIBOgjPYhneBDQLYXMeBiHTuGAHbHJG0DaG_eEkIocVMIbAHKbOpYFtV4IbcNZE_DyGs-w4cxjSisY0Jqjl_OytBeoKNO18XrCGEcIbGOqzmskbvU8zVGw80A7mE4cgBz3pv7UAnWWAIUxCeAnConv3RLPi2hMFMlV6cju6d8IMx7oCucNPTf9LhB9VhqkRbKC9jWIb_Dp25uSPgV4sPFf8auGh4oTMInHDla7L5nFdPVMhBA"
      ]
    },
    {
      id: "prod-2",
      name: "Wireless Noise-Canceling Headphones",
      price: 199.99,
      description: "Experience immersive sound with our wireless noise-canceling headphones. Perfect for travel, work, or relaxation, these headphones deliver crystal-clear audio and block out distractions.",
      features: [
        "Active noise cancellation",
        "30-hour battery life",
        "Bluetooth 5.0 connectivity",
        "Voice assistant support",
        "Foldable design for easy storage"
      ],
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
      ]
    },
    {
      id: "prod-3",
      name: "Fitness Tracker Watch",
      price: 49.99,
      description: "Track your steps, heart rate, and sleep patterns with our advanced fitness watch.",
      features: [
        "24/7 heart rate monitoring",
        "Sleep quality analysis",
        "Water resistant up to 50m",
        "7-day battery life",
        "Smartphone notifications"
      ],
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDzbjoRw3Y6yT55amb2_HXv5xh8fqKgI5G1Gxqjkj1J6vo93N3oq7GsonpqD7BL3oLa420L0C8LOtWAa8RddAbHCU7s2fmE2UeefsDqMK8z-VKMlP3lp1LCNVdQqcUILODI0ZmarlP8sWFIG2J4m6JiKQNtMa4Wf77VbJKl7xbQJ0RQrjCRsIDBcjrQi-GeaBiGFjrk1xFIsquKnxsXGtG1wqNdwWNQWXIB_5lszNrarjRKS2T_vx5xXFMjx2MZxlHCvXRoINZHZnk"
      ]
    }
  ];

  const currentProduct = mockProducts.find(p => p.id === id) || mockProducts[0];

  const handleAddToCart = () => {
    // In a real app, you would add the actual product object
    addToCart({
      ...product,
      id: currentProduct.id,
      name: currentProduct.name,
      price: currentProduct.price
    } as any, quantity);
    
    alert(`Added ${quantity} ${currentProduct.name}${quantity > 1 ? 's' : ''} to cart!`);
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'features', label: 'Features' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <div className="flex items-center text-sm text-subtle-light">
              <Link href="/" className="hover:text-cta transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/store" className="hover:text-cta transition-colors">Store</Link>
              <span className="mx-2">›</span>
              <span className="text-content-light">{currentProduct.name}</span>
            </div>
          </nav>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="aspect-square w-full rounded-xl bg-background-light overflow-hidden">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
              </div>
            </div>
            
            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-content-light">
                {currentProduct.name}
              </h1>
              
              <div className="mt-4">
                <span className="text-3xl font-bold text-highlight">
                  ${currentProduct.price.toFixed(2)}
                </span>
              </div>
              
              <div className="mt-6">
                <p className="text-subtle-light">
                  {currentProduct.description}
                </p>
              </div>
              
              <div className="mt-8">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border-light rounded-lg">
                    <button 
                      className="px-4 py-2 text-content-light hover:bg-background-light/50"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-content-light">
                      {quantity}
                    </span>
                    <button 
                      className="px-4 py-2 text-content-light hover:bg-background-light/50"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  
                  <button
                    className="flex-1 px-6 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-lg transition-colors"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="mt-8">
                <div className="border-b border-border-light">
                  <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        className={`py-4 px-1 text-sm font-medium border-b-2 ${
                          activeTab === tab.id
                            ? 'border-cta text-cta'
                            : 'border-transparent text-subtle-light hover:text-content-light hover:border-border-light'
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </nav>
                </div>
                
                <div className="py-6">
                  {activeTab === 'description' && (
                    <div className="prose max-w-none text-content-light">
                      <p>{currentProduct.description}</p>
                    </div>
                  )}
                  
                  {activeTab === 'features' && (
                    <div className="prose max-w-none text-content-light">
                      <ul className="space-y-2">
                        {currentProduct.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-cta mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {activeTab === 'reviews' && (
                    <div className="text-content-light">
                      <p>No reviews yet. Be the first to review this product!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}