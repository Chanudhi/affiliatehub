"use client";

import Link from "next/link";
import { useUser } from "@/contexts/UserContext";
import { useData } from "@/contexts/DataContext";

const Header = () => {
  const { user, logout } = useUser();
  const { cart } = useData();

  const handleAuthAction = () => {
    if (user) {
      logout();
    } else {
      window.location.href = '/login';
    }
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-border-light dark:border-border-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-xl font-bold text-content-light dark:text-content-dark">AffiliateHub Pro</h2>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/affiliates/register">
              Affiliate Program
            </Link>
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/blog">
              Blog
            </Link>
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/store">
              Shop
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link className="relative p-2 text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/cart">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">
                    {user.name}
                  </span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-background-dark rounded-lg shadow-lg border border-border-light dark:border-border-dark py-2 hidden group-hover:block z-50">
                  {user.role === 'admin' && (
                    <>
                      <Link 
                        href="/admin" 
                        className="block px-4 py-2 text-sm text-content-light dark:text-content-dark hover:bg-background-light dark:hover:bg-background-dark"
                      >
                        Admin Dashboard
                      </Link>
                      <Link 
                        href="/admin/orders" 
                        className="block px-4 py-2 text-sm text-content-light dark:text-content-dark hover:bg-background-light dark:hover:bg-background-dark"
                      >
                        Order Management
                      </Link>
                      <Link 
                        href="/admin/users" 
                        className="block px-4 py-2 text-sm text-content-light dark:text-content-dark hover:bg-background-light dark:hover:bg-background-dark"
                      >
                        User Management
                      </Link>
                    </>
                  )}
                  
                  {user.role === 'affiliate' && (
                    <>
                      <Link 
                        href="/affiliates/dashboard" 
                        className="block px-4 py-2 text-sm text-content-light dark:text-content-dark hover:bg-background-light dark:hover:bg-background-dark"
                      >
                        Affiliate Dashboard
                      </Link>
                    </>
                  )}
                  
                  <button
                    onClick={handleAuthAction}
                    className="block w-full text-left px-4 py-2 text-sm text-content-light dark:text-content-dark hover:bg-background-light dark:hover:bg-background-dark"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={handleAuthAction}
                className="px-4 py-2 text-sm font-bold text-primary bg-primary/10 dark:bg-primary/20 rounded-lg hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
