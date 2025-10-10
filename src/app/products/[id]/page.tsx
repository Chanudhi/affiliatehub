// app/products/[id]/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { apiClient, Product, Review, BlogPost } from "@/lib/api";

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;
  
  const { addToCart } = useData();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getProductById(id);
      
      if (response.success && response.data) {
        const productData = response.data.product;
        
        // Transform main product
        const transformedProduct: Product = {
          id: productData.id.toString(),
          name: productData.name,
          slug: productData.slug,
          price: parseFloat(productData.price.toString()),
          sale_price: productData.sale_price ? parseFloat(productData.sale_price.toString()) : undefined,
          description: productData.description,
          short_description: productData.short_description,
          features: Array.isArray(productData.features) ? productData.features : [],
          images: productData.image_url ? [productData.image_url] : 
                  Array.isArray(productData.images) ? productData.images : 
                  ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'],
          inStock: productData.status === 'active',
          status: productData.status as 'active' | 'inactive' | 'draft',
          category: productData.category_name || productData.category,
          category_name: productData.category_name,
          category_slug: productData.category_slug,
          merchant_name: productData.merchant_name,
          merchant_description: productData.merchant_description,
          merchant_website: productData.merchant_website,
          merchant_logo: productData.merchant_logo,
          merchant_commission: productData.merchant_commission ? parseFloat(productData.merchant_commission.toString()) : undefined,
          average_rating: calculateAverageRating(response.data.reviews),
          review_count: response.data.reviews.length,
          created_at: productData.created_at
        };
        
        setProduct(transformedProduct);
        
        // Transform related products
        const transformedRelatedProducts = response.data.relatedProducts.map((prod: any) => ({
          id: prod.id.toString(),
          name: prod.name,
          slug: prod.slug,
          price: parseFloat(prod.price.toString()),
          sale_price: prod.sale_price ? parseFloat(prod.sale_price.toString()) : undefined,
          description: prod.description,
          images: prod.image_url ? [prod.image_url] : 
                 ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'],
          inStock: prod.status === 'active',
          status: prod.status,
          category: prod.category_name,
          category_name: prod.category_name
        }));
        setRelatedProducts(transformedRelatedProducts);
        
        // Set reviews
        setReviews(response.data.reviews || []);
        
        // Transform featured posts
        const transformedPosts = response.data.featuredPosts.map((post: any) => ({
          id: post.id.toString(),
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          featuredImage: post.featured_image || 
                        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
          author: post.author_name,
          publishDate: new Date(post.created_at),
          status: 'published' as const,
          tags: [],
          category: post.category,
          readTime: 5
        }));
        setFeaturedPosts(transformedPosts);
        
      } else {
        setError(response.message || 'Product not found');
      }
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err instanceof Error ? err.message : 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const calculateAverageRating = (reviews: Review[]): number => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / reviews.length;
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      alert(`Added ${quantity} ${product.name}${quantity > 1 ? 's' : ''} to cart!`);
    }
  };

  const getDisplayPrice = () => {
    if (!product) return 0;
    const price = typeof product.price === 'number' ? product.price : parseFloat(product.price.toString());
    const salePrice = product.sale_price && typeof product.sale_price === 'number' 
      ? product.sale_price 
      : product.sale_price ? parseFloat(product.sale_price.toString()) : undefined;
    
    return salePrice && salePrice < price ? salePrice : price;
  };

  const isOnSale = () => {
    if (!product) return false;
    const price = typeof product.price === 'number' ? product.price : parseFloat(product.price.toString());
    const salePrice = product.sale_price && typeof product.sale_price === 'number' 
      ? product.sale_price 
      : product.sale_price ? parseFloat(product.sale_price.toString()) : undefined;
    
    return salePrice && salePrice < price;
  };

  const formatRating = (rating: number) => {
    if (!rating || isNaN(rating)) return '0.0';
    return rating.toFixed(1);
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1193d4] mx-auto"></div>
              <p className="mt-4 text-[#6b7280] dark:text-[#9ca3af]">Loading product...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">
              {error || 'Product not found'}
            </h1>
            <Link 
              href="/products"
              className="text-[#1193d4] hover:text-[#1193d4]/90 font-medium"
            >
              ← Back to Products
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
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-[#6b7280] dark:text-[#9ca3af] mb-8">
            <Link className="hover:text-[#1193d4]" href="/products">Products</Link>
            <span>/</span>
            {product.category_name && (
              <>
                <Link 
                  className=" hover:text-[#1193d4]" 
                  href={`/products?category=${product.category}`}
                >
                  {product.category_name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[#101c22] dark:text-[#f6f7f8]">{product.name}</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <div className="aspect-[4/3] w-full rounded-lg bg-gray-200 dark:bg-gray-700 relative overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded-lg"
                />
                {isOnSale() && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    On Sale
                  </span>
                )}
                {!product.inStock && (
                  <span className="absolute top-4 right-4 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Out of Stock
                  </span>
                )}
              </div>
              
              {/* Additional Images */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {product.images.slice(1).map((image, index) => (
                    <img 
                      key={index}
                      src={image} 
                      alt={`${product.name} view ${index + 2}`}
                      className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Product Info */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8]">
                  {product.name}
                </h1>
                {product.merchant_name && (
                  <div className="flex items-center gap-2">
                    {product.merchant_logo && (
                      <img 
                        src={product.merchant_logo} 
                        alt={product.merchant_name}
                        className="h-8 w-auto"
                      />
                    )}
                    <span className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
                      by {product.merchant_name}
                    </span>
                  </div>
                )}
              </div>

              {/* Rating */}
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.round(product.average_rating || 0))}
                    {'☆'.repeat(5 - Math.round(product.average_rating || 0))}
                  </div>
                  <span className="text-lg font-semibold text-[#101c22] dark:text-[#f6f7f8]">
                    {formatRating(product.average_rating || 0)}
                  </span>
                  <span className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
                    ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                  </span>
                </div>
              )}
              
              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <p className="text-3xl font-bold text-[#1193d4]">
                  ${getDisplayPrice().toFixed(2)}
                </p>
                {isOnSale() && (
                  <p className="text-xl text-[#6b7280] dark:text-[#9ca3af] line-through">
                    ${product.price.toFixed(2)}
                  </p>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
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
              
              <p className="text-[#101c22] dark:text-[#f6f7f8] mb-6">
                {product.description}
              </p>
              
              {/* Features */}
              {product.features.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#101c22] dark:text-[#f6f7f8] mb-3">Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-[#1193d4] mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[#101c22] dark:text-[#f6f7f8]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Options */}
              <div className="mb-8 flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-2" htmlFor="color">
                    Color
                  </label>
                  <select 
                    id="color" 
                    name="color" 
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                  >
                    <option value="">Select Color</option>
                    <option value="black">Midnight Black</option>
                    <option value="white">Arctic White</option>
                    <option value="blue">Ocean Blue</option>
                  </select>
                </div>
                
                <div className="w-full sm:w-32">
                  <label className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-2" htmlFor="quantity">
                    Quantity
                  </label>
                  <select 
                    id="quantity" 
                    name="quantity" 
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Add to Cart Button */}
              <div className="mb-8">
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full bg-[#1193d4] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#1193d4]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>

              {/* Additional Info */}
              <div className="flex items-center justify-center gap-6 text-sm text-[#6b7280] dark:text-[#9ca3af]">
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

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-8">
                Related Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link 
                    key={relatedProduct.id}
                    href={`/products/${relatedProduct.id}`}
                    className="bg-white dark:bg-[#101c22] rounded-lg shadow-sm border border-[#e5e7eb] dark:border-[#374151] overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={relatedProduct.images[0]} 
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-[#101c22] dark:text-[#f6f7f8] mb-2 line-clamp-2 group-hover:text-[#1193d4] transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-sm text-[#6b7280] dark:text-[#9ca3af] line-clamp-2 mb-3">
                        {relatedProduct.short_description || relatedProduct.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-[#1193d4]">
                          ${typeof relatedProduct.price === 'number' ? relatedProduct.price.toFixed(2) : parseFloat(relatedProduct.price.toString()).toFixed(2)}
                        </span>
                        <span className="text-[#1193d4] text-sm font-medium">View Product</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-8">
                Featured Posts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <Link 
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="bg-white dark:bg-[#101c22] rounded-lg shadow-sm border border-[#e5e7eb] dark:border-[#374151] overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={post.featuredImage} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-[#101c22] dark:text-[#f6f7f8] mb-2 line-clamp-2 group-hover:text-[#1193d4] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#6b7280] dark:text-[#9ca3af] line-clamp-3 mb-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-[#6b7280] dark:text-[#9ca3af]">
                        <span>By {post.author}</span>
                        <span className="text-[#1193d4]">Read more →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}