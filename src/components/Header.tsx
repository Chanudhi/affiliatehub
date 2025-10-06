"use client";

import Link from "next/link";
import { useUser } from "@/contexts/UserContext";
import { useData } from "@/contexts/DataContext";

const Header = () => {
  const { user, logout } = useUser();
  const { cart } = useData();

  const handleAuthAction = () => {
    if (user) {
      if (user.role === 'affiliate') {
        window.location.href = '/dashboard';
      } else if (user.role === 'admin') {
        // For now, we'll redirect admin to dashboard as well
        window.location.href = '/dashboard';
      }
    } else {
      window.location.href = '/register';
    }
  };

  const handleShopAction = () => {
    window.location.href = '/products';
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
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/register">
              Affiliate Program
            </Link>
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/blog">
              Blog
            </Link>
            <Link className="text-sm font-medium text-content-light dark:text-content-dark hover:text-cta dark:hover:text-cta transition-colors" href="/products">
              Shop
            </Link>
          </nav>
          
          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-3">
                {/* Cart Icon with Count */}
                <Link href="/cart" className="relative p-2 text-content-light dark:text-content-dark hover:text-cta transition-colors">
                  <span className="material-symbols-outlined">shopping_cart</span>
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-cta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
                
                {/* User Menu */}
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleAuthAction}
                    className="px-4 py-2 text-sm font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-colors"
                  >
                    {user.role === 'affiliate' ? 'Dashboard' : user.role === 'admin' ? 'Admin Panel' : 'Profile'}
                  </button>
                  
                  <button 
                    onClick={() => {
                      logout();
                      window.location.href = '/';
                    }}
                    className="px-4 py-2 text-sm font-bold text-content-light dark:text-content-dark bg-background-light dark:bg-content-light/10 rounded-lg hover:bg-primary/10 transition-colors border border-border-light dark:border-border-dark"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button 
                  onClick={handleAuthAction}
                  className="px-4 py-2 text-sm font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-colors"
                >
                  Join as Affiliate
                </button>
                <button 
                  onClick={handleShopAction}
                  className="px-4 py-2 text-sm font-bold text-primary bg-primary/10 dark:bg-primary/20 rounded-lg hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
                >
                  Shop Now
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
