"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useAffiliate } from "@/contexts/AffiliateContext";
import { useState, useEffect } from "react";
import { apiClient, Product } from "@/lib/api";

export default function Store() {
  const { referralId } = useAffiliate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getProducts({
        limit: 12,
        status: 'active'
      });
      
      if (response.success && response.data) {
        const transformedProducts = response.data.products.map(product => ({
          id: product.id.toString(),
          name: product.name,
          slug: product.slug,
          price: parseFloat(product.price.toString()),
          sale_price: product.sale_price ? parseFloat(product.sale_price.toString()) : undefined,
          description: product.description,
          short_description: product.short_description,
          features: Array.isArray(product.features) ? product.features : [],
          images: Array.isArray(product.images) ? product.images : [product.images],
          inStock: product.status === 'active',
          status: product.status as 'active' | 'inactive' | 'draft',
          category: product.category_name || product.category,
          category_name: product.category_name,
          category_slug: product.category_slug,
          merchant_name: product.merchant_name,
          merchant_logo: product.merchant_logo,
          average_rating: product.average_rating ? parseFloat(product.average_rating.toString()) : undefined,
          review_count: product.review_count ? parseInt(product.review_count.toString()) : 0,
          created_at: product.created_at
        }));

        setProducts(transformedProducts);
        
        // Set first 3 products as featured, or use some logic to determine featured products
        setFeaturedProducts(transformedProducts.slice(0, 3));
      } else {
        setError(response.message || 'Failed to load products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err instanceof Error ? err.message : 'Failed to load products');
      // Fallback to mock data if API fails
      setProducts(getMockProducts());
      setFeaturedProducts(getMockProducts().slice(0, 3));
    } finally {
      setLoading(false);
    }
  };

  // Fallback mock data in case API fails
  const getMockProducts = (): Product[] => [
    {
      id: "prod-1",
      name: "Eco-Friendly Water Bottle",
      price: 24.99,
      description: "Stay hydrated and help the planet with our reusable water bottle. Made from sustainable materials.",
      short_description: "Sustainable reusable water bottle",
      features: ["Made from 100% recycled materials", "BPA-free", "500ml capacity"],
      images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBewPlbzgAHZF7Ds6KIGl1o6vgGzboIBOgjPYhneBDQLYXMeBiHTuGAHbHJG0DaG_eEkIocVMIbAHKbOpYFtV4IbcNZE_DyGs-w4cxjSisY0Jqjl_OytBeoKNO18XrCGEcIbGOqzmskbvU8zVGw80A7mE4cgBz3pv7UAnWWAIUxCeAnConv3RLPi2hMFMlV6cju6d8IMx7oCucNPTf9LhB9VhqkRbKC9jWIb_Dp25uSPgV4sPFf8auGh4oTMInHDla7L5nFdPVMhBA"],
      inStock: true,
      status: 'active',
      category: 'Eco-friendly',
      slug: 'eco-friendly-water-bottle'
    },
    {
      id: "prod-2",
      name: "Wireless Bluetooth Headphones",
      price: 89.99,
      description: "Premium sound quality with noise cancellation and 30-hour battery life.",
      short_description: "Premium wireless headphones",
      features: ["Noise cancellation", "30-hour battery", "Premium sound"],
      images: ["https://via.placeholder.com/400x300?text=Headphones"],
      inStock: true,
      status: 'active',
      category: 'Electronics',
      slug: 'wireless-bluetooth-headphones'
    },
    {
      id: "prod-3",
      name: "Fitness Tracker Watch",
      price: 49.99,
      description: "Track your steps, heart rate, and sleep patterns with our advanced fitness watch.",
      short_description: "Advanced fitness tracking watch",
      features: ["Step tracking", "Heart rate monitor", "Sleep analysis"],
      images: ["https://via.placeholder.com/400x300?text=Fitness+Watch"],
      inStock: true,
      status: 'active',
      category: 'Fitness',
      slug: 'fitness-tracker-watch'
    }
  ];

  const getDisplayPrice = (product: Product) => {
    const price = typeof product.price === 'number' ? product.price : parseFloat(product.price.toString());
    const salePrice = product.sale_price && typeof product.sale_price === 'number' 
      ? product.sale_price 
      : product.sale_price ? parseFloat(product.sale_price.toString()) : undefined;
    
    return salePrice && salePrice < price ? salePrice : price;
  };

  const isOnSale = (product: Product) => {
    const price = typeof product.price === 'number' ? product.price : parseFloat(product.price.toString());
    const salePrice = product.sale_price && typeof product.sale_price === 'number' 
      ? product.sale_price 
      : product.sale_price ? parseFloat(product.sale_price.toString()) : undefined;
    
    return salePrice && salePrice < price;
  };

  const formatRating = (rating?: number) => {
    if (!rating || isNaN(rating)) return '0.0';
    return rating.toFixed(1);
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="flex-grow py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cta mx-auto"></div>
              <p className="mt-4 text-subtle-light">Loading products...</p>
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
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Our Products</h1>
            <p className="mt-2 text-subtle-light dark:text-subtle-dark">
              Browse our collection of premium products
            </p>
          </div>

          {error && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-yellow-500">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-medium text-yellow-800">Notice</h3>
                  <p className="mt-1 text-yellow-700 text-sm">
                    {error} Showing available products.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {referralId && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-8">
              <div className="flex items-start">
                <span className="flex-shrink-0 mr-3 text-green-500">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-medium text-green-800 dark:text-green-200">Affiliate Link Detected</h3>
                  <p className="mt-1 text-green-700 dark:text-green-300 text-sm">
                    You&apos;ve been referred by an affiliate. Thank you for supporting our partners!
                  </p>
                </div>
              </div>
            </div>
          )}
          
          
          
          {/* All Products */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-content-light dark:text-content-dark mb-6">All Products</h2>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden flex flex-col group hover:shadow-lg transition-shadow">
                    <div className="flex-shrink-0 h-48 relative overflow-hidden">
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {isOnSale(product) && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                          Sale
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="absolute top-3 right-3 bg-gray-500 text-white px-2 py-1 rounded text-xs font-medium">
                          Out of Stock
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-cta/10 text-cta">
                          {product.category}
                        </span>
                        {product.average_rating && (
                          <div className="flex items-center gap-1 text-sm text-subtle-light dark:text-subtle-dark">
                            <span className="text-highlight">★</span>
                            <span>{formatRating(product.average_rating)}</span>
                            <span>({product.review_count})</span>
                          </div>
                        )}
                      </div>
                      <h2 className="text-xl font-bold text-content-light dark:text-content-dark">{product.name}</h2>
                      <p className="mt-2 text-subtle-light dark:text-subtle-dark flex-grow line-clamp-2">
                        {product.short_description || product.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-highlight">
                            ${getDisplayPrice(product).toFixed(2)}
                          </span>
                          {isOnSale(product) && (
                            <span className="text-sm text-subtle-light dark:text-subtle-dark line-through">
                              ${product.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <Link 
                          href={`/products/${product.id}`} 
                          className="px-4 py-2 text-sm font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-colors"
                        >
                          View Product
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-subtle-light dark:text-subtle-dark mb-4 block">
                  inventory_2
                </span>
                <h3 className="text-xl font-semibold text-content-light dark:text-content-dark mb-2">
                  No products available
                </h3>
                <p className="text-subtle-light dark:text-subtle-dark">
                  Check back later for new products
                </p>
              </div>
            )}
          </div>
          
          {/* Benefits Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-content-light dark:text-content-dark mb-6">Why Shop With Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background-light dark:bg-content-light/5 rounded-xl p-6 border border-border-light dark:border-border-dark">
                <span className="material-symbols-outlined text-3xl text-cta">local_shipping</span>
                <h3 className="mt-4 text-lg font-bold text-content-light dark:text-content-dark">Free Shipping</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Free shipping on all orders over $50
                </p>
              </div>
              
              <div className="bg-background-light dark:bg-content-light/5 rounded-xl p-6 border border-border-light dark:border-border-dark">
                <span className="material-symbols-outlined text-3xl text-cta">history</span>
                <h3 className="mt-4 text-lg font-bold text-content-light dark:text-content-dark">30-Day Returns</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Not satisfied? Return within 30 days for a full refund
                </p>
              </div>
              
              <div className="bg-background-light dark:bg-content-light/5 rounded-xl p-6 border border-border-light dark:border-border-dark">
                <span className="material-symbols-outlined text-3xl text-cta">support_agent</span>
                <h3 className="mt-4 text-lg font-bold text-content-light dark:text-content-dark">24/7 Support</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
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