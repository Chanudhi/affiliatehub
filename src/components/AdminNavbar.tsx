"use client";

import Link from "next/link";
import { useUser } from "@/contexts/UserContext";

const AdminNavbar = () => {
  const { user, logout } = useUser();

  const handleAuthAction = () => {
    if (user) {
      logout();
    } else {
      window.location.href = '/login';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm border-b border-border-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="flex items-center gap-2">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-xl font-bold text-content-light">Admin Panel</h2>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-content-light hover:text-cta transition-colors" href="/admin/orders">
              Orders
            </Link>
            <Link className="text-sm font-medium text-content-light hover:text-cta transition-colors" href="/admin/users">
              Users
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-content-light hover:text-cta transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">
                    {user.name} (Admin)
                  </span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border-light py-2 hidden group-hover:block z-50">
                  <Link 
                    href="/" 
                    className="block px-4 py-2 text-sm text-content-light hover:bg-background-light"
                  >
                    Back to Site
                  </Link>
                  
                  <button
                    onClick={handleAuthAction}
                    className="block w-full text-left px-4 py-2 text-sm text-content-light hover:bg-background-light"
                  >
                    Sign Out
                  </button>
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

export default AdminNavbar;