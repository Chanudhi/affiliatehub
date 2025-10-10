"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { apiClient, BlogPost } from "@/lib/api";

const categories = ['All', 'Marketing', 'Content', 'SEO', 'Strategy'];

export default function Blog() {
  const { blogPosts: localPosts } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [apiPosts, setApiPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    pages: 0
  });

  // Use API posts if available, fallback to local posts
  const posts = apiPosts.length > 0 ? apiPosts : localPosts;

  useEffect(() => {
    fetchPosts();
  }, [selectedCategory, searchTerm, pagination.page]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: pagination.page,
        limit: pagination.limit,
        status: 'published'
      };

      if (selectedCategory !== 'All') {
        params.category = selectedCategory;
      }

      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await apiClient.getBlogPosts(params);
      
      if (response.success && response.data) {
        // Transform API response to match our BlogPost interface
        const transformedPosts = response.data.posts.map(post => ({
          id: post.id.toString(),
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          featuredImage: post.featuredImage,
          author: post.author_name || post.author,
          publishDate: new Date(post.created_at || post.publishDate),
          status: post.status as 'draft' | 'published' | 'scheduled',
          tags: Array.isArray(post.tags) ? post.tags : [],
          category: post.category_name || post.category,
          readTime: post.readTime || 5
        }));

        setApiPosts(transformedPosts);
        setPagination(prev => ({
          ...prev,
          total: response.data!.pagination.total,
          pages: response.data!.pagination.pages
        }));
      }
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts');
      // Fallback to local posts if API fails
      setApiPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter(post => {
    if (selectedCategory !== 'All' && post.category !== selectedCategory) {
      return false;
    }
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        post.title.toLowerCase().includes(searchLower) ||
        post.excerpt.toLowerCase().includes(searchLower) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    return post.status === 'published';
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && apiPosts.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-grow py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cta mx-auto"></div>
              <p className="mt-4 text-subtle-light dark:text-subtle-dark">Loading posts...</p>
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
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-content-light dark:text-content-dark mb-4">
              AffiliateHub Blog
            </h1>
            <p className="text-lg text-subtle-light dark:text-subtle-dark max-w-2xl mx-auto">
              Insights, tips, and strategies to help you succeed in affiliate marketing
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setPagination(prev => ({ ...prev, page: 1 }));
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-cta text-white'
                      : 'bg-white dark:bg-content-light/10 text-content-light dark:text-content-dark hover:bg-cta/10 dark:hover:bg-cta/20 border border-border-light dark:border-border-dark'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-subtle-light dark:text-subtle-dark">
                search
              </span>
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPagination(prev => ({ ...prev, page: 1 }));
                }}
                className="pl-10 pr-4 py-2 border border-border-light dark:border-border-dark rounded-lg bg-white dark:bg-background-dark text-content-light dark:text-content-dark focus:outline-none focus:ring-2 focus:ring-cta focus:border-cta"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
              <p className="text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}
          
          {/* Blog Posts Grid */}
          {filteredPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bg-white dark:bg-content-light/10 rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="aspect-w-16 aspect-h-9">
                      <img 
                        src={post.featuredImage} 
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark mb-3">
                        <span className="bg-cta/10 text-cta px-2 py-1 rounded text-xs font-medium mr-2">
                          {post.category}
                        </span>
                        <span>{post.readTime} min read</span>
                      </div>
                      
                      <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-3 line-clamp-2 group-hover:text-cta transition-colors">
                        {post.title}
                      </h2>
                      
                      <p className="text-subtle-light dark:text-subtle-dark mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark">
                          <span>By {post.author}</span>
                          <span className="mx-2">•</span>
                          <span>{formatDate(post.publishDate)}</span>
                        </div>
                        
                        <Link 
                          href={`/blog/${post.slug}`}
                          className="text-cta hover:text-cta-hover font-medium text-sm transition-colors"
                        >
                          Read more →
                        </Link>
                      </div>

                      {/* Tags */}
                      <div className="mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span 
                              key={tag} 
                              className="text-xs bg-background-light dark:bg-content-light/5 text-subtle-light dark:text-subtle-dark px-2 py-1 rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-12">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 rounded-lg border border-border-light dark:border-border-dark disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cta/10 transition-colors"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        page === pagination.page
                          ? 'bg-cta text-white'
                          : 'border border-border-light dark:border-border-dark hover:bg-cta/10'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                    className="px-4 py-2 rounded-lg border border-border-light dark:border-border-dark disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cta/10 transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-6xl text-subtle-light dark:text-subtle-dark mb-4 block">
                article
              </span>
              <h3 className="text-xl font-semibold text-content-light dark:text-content-dark mb-2">
                No posts found
              </h3>
              <p className="text-subtle-light dark:text-subtle-dark">
                {searchTerm ? `No posts match "${searchTerm}"` : 'No posts available in this category'}
              </p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </>
  );
}