"use client";

import Link from "next/link";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#f6f7f8]/80 dark:bg-[#101c22]/80 backdrop-blur-sm border-b border-[#e5e7eb] dark:border-[#374151]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <svg className="h-8 w-8 text-[#1193d4]" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8]">AffiliateHub Pro</h2>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors" href="/affiliates">
              Affiliate Program
            </Link>
            <Link className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors" href="/blog">
              Blog
            </Link>
            <Link className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors" href="/products">
              Shop
            </Link>
          </nav>
          
          <div className="flex items-center gap-2">
            <Link href="/register" className="px-4 py-2 text-sm font-bold text-white bg-[#1193d4] rounded-lg hover:bg-[#1193d4]/90 transition-colors">
              Join as Affiliate
            </Link>
            <Link href="/shop" className="px-4 py-2 text-sm font-bold text-[#1193d4] bg-[#1193d4]/10 dark:bg-[#1193d4]/20 rounded-lg hover:bg-[#1193d4]/20 dark:hover:bg-[#1193d4]/30 transition-colors">
              Shop Now
            </Link>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden ml-2 text-[#101c22] dark:text-[#f6f7f8]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e5e7eb] dark:border-[#374151]">
            <div className="flex flex-col space-y-3">
              <Link 
                className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors px-2 py-1" 
                href="/affiliates"
                onClick={() => setIsMenuOpen(false)}
              >
                Affiliate Program
              </Link>
              <Link 
                className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors px-2 py-1" 
                href="/blog"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link 
                className="text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] hover:text-[#1193d4] dark:hover:text-[#1193d4] transition-colors px-2 py-1" 
                href="/products"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;