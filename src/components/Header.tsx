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

  // Get user display name safely
  const getDisplayName = () => {
    if (!user) return '';
    
    if (user.first_name && user.last_name) {
      return `${user.first_name} ${user.last_name}`;
    }
    return user.username || user.email || 'User';
  };

  // Get user initial safely
  const getUserInitial = () => {
    if (!user) return 'U';
    
    const displayName = getDisplayName();
    return displayName.charAt(0).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm border-b border-border-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-xl font-bold text-content-light">AffiliateHub Pro</h2>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-content-light hover:text-cta transition-colors" href="/affiliates/register">
              Affiliate Program
            </Link>
            <Link className="text-sm font-medium text-content-light hover:text-cta transition-colors" href="/blog">
              Blog
            </Link>
            <Link className="text-sm font-medium text-content-light hover:text-cta transition-colors" href="/store">
              Shop
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link className="relative p-2 text-content-light hover:text-cta transition-colors" href="/cart">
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
                <button className="flex items-center gap-2 text-content-light hover:text-cta transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {getUserInitial()}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">
                    {getDisplayName()}
                  </span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border-light py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="px-4 py-2 border-b border-border-light">
                    <p className="text-sm font-medium text-content-light">{getDisplayName()}</p>
                    <p className="text-xs text-subtle-light">{user.email}</p>
                    <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-cta/10 text-cta rounded-full capitalize">
                      {user.role}
                    </span>
                  </div>
                  
                  {user.role === 'admin' && (
                    <>
                      <Link 
                        href="/admin" 
                        className="block px-4 py-2 text-sm text-content-light hover:bg-background-light transition-colors"
                      >
                        Admin Dashboard
                      </Link>
                      <Link 
                        href="/admin/orders" 
                        className="block px-4 py-2 text-sm text-content-light hover:bg-background-light transition-colors"
                      >
                        Order Management
                      </Link>
                      <Link 
                        href="/admin/users" 
                        className="block px-4 py-2 text-sm text-content-light hover:bg-background-light transition-colors"
                      >
                        User Management
                      </Link>
                    </>
                  )}
                  
                  {user.role === 'affiliate' && (
                    <Link 
                      href="/affiliates/dashboard" 
                      className="block px-4 py-2 text-sm text-content-light hover:bg-background-light transition-colors"
                    >
                      Affiliate Dashboard
                    </Link>
                  )}
                  
                  <Link 
                    href="/profile" 
                    className="block px-4 py-2 text-sm text-content-light hover:bg-background-light transition-colors"
                  >
                    My Profile
                  </Link>
                  
                  <div className="border-t border-border-light mt-2 pt-2">
                    <button
                      onClick={handleAuthAction}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={handleAuthAction}
                className="px-4 py-2 text-sm font-bold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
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