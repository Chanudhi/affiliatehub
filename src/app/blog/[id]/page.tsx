"use client";

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useData } from '@/contexts/DataContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { notFound } from 'next/navigation';

export default function BlogPost() {
  const { id } = useParams();
  const { blogPosts } = useData();
  
  // Find post by ID instead of slug
  const post = blogPosts.find(post => post.id === id);
  
  if (!post) {
    notFound();
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Get related posts (same category, exclude current post)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id && p.status === 'published')
    .slice(0, 3);

  return (
    <>
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="mb-8">
              <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark">
                <Link href="/" className="hover:text-cta transition-colors">Home</Link>
                <span className="mx-2">›</span>
                <Link href="/blog" className="hover:text-cta transition-colors">Blog</Link>
                <span className="mx-2">›</span>
                <span className="text-content-light dark:text-content-dark">{post.title}</span>
              </div>
            </nav>

            {/* Article Header */}
            <header className="mb-8">
              <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark mb-4">
                <span className="bg-cta/10 text-cta px-3 py-1 rounded-full text-xs font-medium mr-4">
                  {post.category}
                </span>
                <span>{post.readTime} min read</span>
                <span className="mx-2">•</span>
                <span>{formatDate(post.publishDate)}</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-content-light dark:text-content-dark mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center text-subtle-light dark:text-subtle-dark">
                <div className="w-12 h-12 bg-cta/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-cta font-bold text-lg">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-content-light dark:text-content-dark">{post.author}</p>
                  <p className="text-sm">Author</p>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="mb-8 rounded-xl overflow-hidden">
              <img 
                src={post.featuredImage} 
                alt={post.title}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
            </div>

            {/* Article Content */}
            <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
              <div 
                className="text-content-light dark:text-content-dark leading-relaxed"
                dangerouslySetInnerHTML={{ 
                  __html: post.content.replace(/\n/g, '<br>').replace(/## /g, '<h2 class="text-2xl font-bold mt-8 mb-4">').replace(/# /g, '<h1 class="text-3xl font-bold mt-8 mb-6">') 
                }}
              />
            </article>

            {/* Tags */}
            <div className="mb-8 pb-8 border-b border-border-light dark:border-border-dark">
              <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="bg-background-light dark:bg-content-light/10 text-subtle-light dark:text-subtle-dark px-3 py-1 rounded-full text-sm hover:bg-cta/10 hover:text-cta transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share Buttons */}
            <div className="mb-12 pb-8 border-b border-border-light dark:border-border-dark">
              <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">Share this post</h3>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <span className="material-symbols-outlined text-sm">share</span>
                  Facebook
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors">
                  <span className="material-symbols-outlined text-sm">share</span>
                  Twitter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
                  <span className="material-symbols-outlined text-sm">share</span>
                  LinkedIn
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-background-light dark:bg-content-light/10 text-content-light dark:text-content-dark border border-border-light dark:border-border-dark rounded-lg hover:bg-cta/10 hover:text-cta transition-colors">
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                  Copy Link
                </button>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <section className="mb-12">
                <h3 className="text-2xl font-bold text-content-light dark:text-content-dark mb-8">Related Posts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <article key={relatedPost.id} className="bg-white dark:bg-content-light/10 rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-w-16 aspect-h-9">
                        <img 
                          src={relatedPost.featuredImage} 
                          alt={relatedPost.title}
                          className="w-full h-32 object-cover"
                        />
                      </div>
                      
                      <div className="p-4">
                        <div className="flex items-center text-xs text-subtle-light dark:text-subtle-dark mb-2">
                          <span className="bg-cta/10 text-cta px-2 py-1 rounded text-xs font-medium mr-2">
                            {relatedPost.category}
                          </span>
                          <span>{relatedPost.readTime} min read</span>
                        </div>
                        
                        <h4 className="text-sm font-bold text-content-light dark:text-content-dark mb-2 line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        
                        <p className="text-xs text-subtle-light dark:text-subtle-dark mb-3 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                        
                        <Link 
                          href={`/blog/${relatedPost.slug}`}
                          className="text-cta hover:text-cta-hover font-medium text-xs transition-colors"
                        >
                          Read more →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Back to Blog */}
            <div className="text-center">
              <Link 
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cta text-white rounded-lg hover:bg-cta-hover transition-colors"
              >
                <span className="material-symbols-outlined">arrow_back</span>
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}