// lib/api.ts
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  author_name?: string;
  author_avatar?: string;
  publishDate: Date;
  created_at?: string;
  status: 'draft' | 'published' | 'scheduled';
  tags: string[];
  category: string;
  category_name?: string;
  readTime: number;
  post_type?: string;
}

export interface PaginatedResponse {
  posts: BlogPost[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  sale_price?: number;
  description: string;
  short_description?: string;
  features: string[];
  images: string[];
  inStock: boolean;
  status: 'active' | 'inactive' | 'draft';
  category: string;
  category_name?: string;
  category_slug?: string;
  merchant_id?: string;
  merchant_name?: string;
  merchant_logo?: string;
  merchant_commission?: number;
  average_rating?: number;
  review_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProductResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface SingleProductResponse {
  product: Product;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface ProductDetailResponse {
  product: Product;
  relatedProducts: Product[];
  reviews: Review[];
  featuredPosts: BlogPost[];
}

export interface Review {
  id: string;
  user_id: string;
  username: string;
  avatar_url: string;
  rating: number;
  title?: string;
  comment?: string;
  created_at: string;
}


class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
  }

  private async fetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        // Get more detailed error information
        let errorMessage = `API error: ${response.status} ${response.statusText}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch {
          // If we can't parse JSON, use the status text
        }
        throw new Error(errorMessage);
      }

      return response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error: Failed to fetch data');
    }
  }

  // Blog posts
  async getBlogPosts(params?: {
    page?: number;
    limit?: number;
    post_type?: string;
    status?: string;
    category?: string;
    author?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<ApiResponse<PaginatedResponse>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    return this.fetch(`/posts?${queryParams}`);
  }

  async getBlogPost(slug: string): Promise<ApiResponse<{ post: BlogPost }>> {
    return this.fetch(`/posts/${slug}`);
  }

  

  // Products
  async getProducts(params?: {
    page?: number;
    limit?: number;
    category?: string;
    merchant?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<ApiResponse<ProductResponse>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    return this.fetch(`/products?${queryParams}`);
  }

  async getProduct(slugOrId: string): Promise<ApiResponse<SingleProductResponse>> {
    return this.fetch(`/products/${slugOrId}`);
  }

  async getProductById(id: string): Promise<ApiResponse<ProductDetailResponse>> {
  return this.fetch(`/products/${id}`);
  }

  async getCategories(): Promise<ApiResponse<{ categories: any[] }>> {
    return this.fetch('/categories');
  }

  async getMerchants(): Promise<ApiResponse<{ merchants: any[] }>> {
    return this.fetch('/merchants');
  }

}

export const apiClient = new ApiClient();