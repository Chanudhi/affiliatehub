"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  publishDate: Date;
  status: 'draft' | 'published' | 'scheduled';
  tags: string[];
  category: string;
  readTime: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  images: string[];
  inStock: boolean;
  category: string;
}

export interface Order {
  id: string;
  customerEmail: string;
  customerName: string;
  product: Product;
  quantity: number;
  total: number;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'completed' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed';
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  orderDate: Date;
  affiliateId?: string;
  commission?: number;
}

export interface AffiliateClick {
  id: string;
  affiliateId: string;
  timestamp: Date;
  ip: string;
  userAgent: string;
  referrer?: string;
  converted?: boolean;
  orderId?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface DataContextType {
  // Blog
  blogPosts: BlogPost[];
  getBlogPost: (slug: string) => BlogPost | undefined;
  createBlogPost: (post: Omit<BlogPost, 'id'>) => void;
  updateBlogPost: (id: string, updates: Partial<BlogPost>) => void;
  
  // Products
  product: Product;
  
  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'orderDate'>) => Order;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  
  // Affiliate tracking
  affiliateClicks: AffiliateClick[];
  trackAffiliateClick: (affiliateId: string, sessionInfo: Partial<AffiliateClick>) => void;
  getAffiliateStats: (affiliateId: string) => {
    clicks: number;
    conversions: number;
    earnings: number;
  };
}

const DataContext = createContext<DataContextType | null>(null);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Mock data
const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: '5 Tips for Effective Affiliate Marketing',
    slug: '5-tips-effective-affiliate-marketing',
    excerpt: 'Learn how to maximize your affiliate earnings with these proven strategies.',
    content: `# 5 Tips for Effective Affiliate Marketing

Affiliate marketing can be incredibly rewarding when done right. Here are our top 5 tips to help you maximize your success:

## 1. Choose Quality Products You Believe In

The foundation of successful affiliate marketing is authenticity. Only promote products that you genuinely believe in and would recommend to friends and family.

## 2. Know Your Audience

Understanding your audience's needs, pain points, and preferences is crucial for selecting the right products to promote.

## 3. Create Valuable Content

Focus on creating content that provides real value to your audience, not just sales pitches.

## 4. Build Trust and Authority

Consistency and transparency in your recommendations will help build trust with your audience over time.

## 5. Track and Optimize

Use analytics to understand what's working and continuously optimize your strategy for better results.`,
    featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx6PpBsv5fJozq-CaIBgOm5VzXCprnYDqAJ8-J2RZj1OL0p-wlGTzQNPnK7vP7Cp_HqDKvDoh0GMlr0Hozd2v-37yg7gqdwKD5Q8IQZcoKKSSd32gjs_jc-F6re04KgGv4Fd-Ukp1YJHkei_qIvA3aTnYwRMZUAcCH5u1k-eMQfp20nIJ2-DxneCrg0VUj7MecEru8z_K4235BbbWFWSjnJCXLgklEhV0q1BT7OK4w9XTjer-HgDXCrM2TxDk7BXxU3YiQ7FnQRjo',
    author: 'AffiliateHub Team',
    publishDate: new Date('2024-01-15'),
    status: 'published',
    tags: ['affiliate marketing', 'tips', 'strategy'],
    category: 'Marketing',
    readTime: 5
  },
  {
    id: '2',
    title: 'The Ultimate Guide to Content Creation',
    slug: 'ultimate-guide-content-creation',
    excerpt: 'Master the art of creating content that resonates with your audience and drives engagement.',
    content: `# The Ultimate Guide to Content Creation

Creating engaging content is the key to successful affiliate marketing...`,
    featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzbjoRw3Y6yT55amb2_HXv5xh8fqKgI5G1Gxqjkj1J6vo93N3oq7GsonpqD7BL3oLa420L0C8LOtWAa8RddAbHCU7s2fmE2UeefsDqMK8z-VKMlP3lp1LCNVdQqcUILODI0ZmarlP8sWFIG2J4m6JiKQNtMa4Wf77VbJKl7xbQJ0RQrjCRsIDBcjrQi-GeaBiGFjrk1xFIsquKnxsXGtG1wqNdwWNQWXIB_5lszNrarjRKS2T_vx5xXFMjx2MZxlHCvXRoINZHZnk',
    author: 'Content Team',
    publishDate: new Date('2024-01-10'),
    status: 'published',
    tags: ['content creation', 'blogging', 'engagement'],
    category: 'Content',
    readTime: 8
  },
  {
    id: '3',
    title: 'Boosting Your E-commerce Sales with SEO',
    slug: 'boosting-ecommerce-sales-seo',
    excerpt: 'Increase your online store\'s visibility and attract more customers with effective SEO techniques.',
    content: `# Boosting Your E-commerce Sales with SEO

Search Engine Optimization is crucial for e-commerce success...`,
    featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFu67SRiuBDlKGe2r5OepmW_a1M5rti89nw-efyT9CcvcikJM70YnGp3wigc_9ZVqhqqSDTZ4JpoYdo82-gHxSYOnBBDF1GkR2BnOw4IR-SCvfW6Ek12SwXzsqL6nRRADUf8T1J3QjEz2B44_QpY_06ZrBU-nAwHYPV2NMjbatuF7-UiG0bvqEOqGIjgq5V34Mng55dN9Io5mhI7JPTxox8SpCXMePB-zvvntBFn-1uwtBUOApjrwKI_Kq2aIUKDwAapUJ5Lpl_9k',
    author: 'SEO Team',
    publishDate: new Date('2024-01-05'),
    status: 'published',
    tags: ['SEO', 'e-commerce', 'sales'],
    category: 'SEO',
    readTime: 6
  }
];

const mockProduct: Product = {
  id: 'eco-water-bottle',
  name: 'Eco-Friendly Water Bottle',
  price: 24.99,
  description: 'Stay hydrated and help the planet with our reusable water bottle. Made from sustainable materials.',
  features: [
    'Made from 100% recycled materials',
    'BPA-free and non-toxic',
    '500ml capacity',
    'Leak-proof design',
    'Dishwasher safe',
    'Available in multiple colors'
  ],
  images: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBewPlbzgAHZF7Ds6KIGl1o6vgGzboIBOgjPYhneBDQLYXMeBiHTuGAHbHJG0DaG_eEkIocVMIbAHKbOpYFtV4IbcNZE_DyGs-w4cxjSisY0Jqjl_OytBeoKNO18XrCGEcIbGOqzmskbvU8zVGw80A7mE4cgBz3pv7UAnWWAIUxCeAnConv3RLPi2hMFMlV6cju6d8IMx7oCucNPTf9LhB9VhqkRbKC9jWIb_Dp25uSPgV4sPFf8auGh4oTMInHDla7L5nFdPVMhBA'
  ],
  inStock: true,
  category: 'Eco-friendly'
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(mockBlogPosts);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [affiliateClicks, setAffiliateClicks] = useState<AffiliateClick[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    const savedCart = localStorage.getItem('cart');
    const savedClicks = localStorage.getItem('affiliateClicks');

    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error('Error loading orders:', error);
      }
    }

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }

    if (savedClicks) {
      try {
        setAffiliateClicks(JSON.parse(savedClicks));
      } catch (error) {
        console.error('Error loading affiliate clicks:', error);
      }
    }
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('affiliateClicks', JSON.stringify(affiliateClicks));
  }, [affiliateClicks]);

  const getBlogPost = (slug: string) => {
    return blogPosts.find(post => post.slug === slug);
  };

  const createBlogPost = (post: Omit<BlogPost, 'id'>) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString()
    };
    setBlogPosts(prev => [...prev, newPost]);
  };

  const updateBlogPost = (id: string, updates: Partial<BlogPost>) => {
    setBlogPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updates } : post
    ));
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'orderDate'>): Order => {
    // Check for affiliate referral
    let affiliateId = orderData.affiliateId;
    
    // If no affiliate ID provided in order data, check localStorage
    if (!affiliateId) {
      const storedReferral = localStorage.getItem('affiliate_ref');
      if (storedReferral) {
        try {
          const refData = JSON.parse(storedReferral);
          // Check if referral is still valid
          if (refData.expires > Date.now()) {
            affiliateId = refData.id;
          } else {
            // Remove expired referral
            localStorage.removeItem('affiliate_ref');
          }
        } catch (e) {
          console.error('Error parsing affiliate_ref:', e);
        }
      }
    }
    
    // Add commission calculation (10% by default, configurable)
    const commissionRate = 0.10; // 10% commission
    const commission = orderData.total * commissionRate;
    
    const newOrder: Order = {
      ...orderData,
      affiliateId: affiliateId || undefined,
      commission,
      id: `ORD${Date.now()}`,
      orderDate: new Date()
    };
    setOrders(prev => [...prev, newOrder]);
    
    // If affiliate order, track conversion
    if (newOrder.affiliateId) {
      setAffiliateClicks(prev => prev.map(click => 
        click.affiliateId === newOrder.affiliateId && !click.converted
          ? { ...click, converted: true, orderId: newOrder.id }
          : click
      ));
    }
    
    return newOrder;
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status } : order
    ));
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.product.id === productId 
        ? { ...item, quantity }
        : item
    ));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const trackAffiliateClick = (affiliateId: string, sessionInfo: Partial<AffiliateClick>) => {
    const click: AffiliateClick = {
      id: Date.now().toString(),
      affiliateId,
      timestamp: new Date(),
      ip: '127.0.0.1', // Mock IP
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      converted: false,
      ...sessionInfo
    };
    setAffiliateClicks(prev => [...prev, click]);
  };

  const getAffiliateStats = (affiliateId: string) => {
    const clicks = affiliateClicks.filter(click => click.affiliateId === affiliateId);
    const conversions = clicks.filter(click => click.converted);
    const earnings = orders
      .filter(order => order.affiliateId === affiliateId)
      .reduce((total, order) => total + (order.commission || 0), 0);

    return {
      clicks: clicks.length,
      conversions: conversions.length,
      earnings
    };
  };

  return (
    <DataContext.Provider value={{
      // Blog
      blogPosts,
      getBlogPost,
      createBlogPost,
      updateBlogPost,
      
      // Products
      product: mockProduct,
      
      // Orders
      orders,
      createOrder,
      updateOrderStatus,
      
      // Cart
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartTotal,
      
      // Affiliate tracking
      affiliateClicks,
      trackAffiliateClick,
      getAffiliateStats
    }}>
      {children}
    </DataContext.Provider>
  );
};