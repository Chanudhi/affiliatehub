"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { useData } from "@/contexts/DataContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = ['All', 'Marketing', 'Content', 'SEO', 'Strategy'];

export default function Blog() {
  const { blogPosts } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    return filtered.filter(post => post.status === 'published');
  }, [blogPosts, selectedCategory, searchTerm]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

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
                  onClick={() => setSelectedCategory(category)}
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
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-border-light dark:border-border-dark rounded-lg bg-white dark:bg-background-dark text-content-light dark:text-content-dark focus:outline-none focus:ring-2 focus:ring-cta focus:border-cta"
              />
            </div>
          </div>
          
          {/* Blog Posts Grid */}
          {filteredPosts.length > 0 ? (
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
                        href={`/blog/${post.id}`}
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
