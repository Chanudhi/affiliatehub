import Link from "next/link";
import AdminNavbar from "@/components/AdminNavbar";
import Footer from "@/components/Footer";

export default function AdminDashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      <AdminNavbar />
      
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Admin Dashboard</h1>
            <p className="text-subtle-light dark:text-subtle-dark mt-2">
              Welcome to the admin dashboard. Select an option below to get started.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link 
              href="/admin/orders"
              className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="rounded-lg bg-primary/10 p-3">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h2 className="ml-4 text-lg font-semibold text-content-light dark:text-content-dark">Order Management</h2>
              </div>
              <p className="mt-4 text-subtle-light dark:text-subtle-dark">
                View and manage all orders in the system.
              </p>
            </Link>
            
            <Link 
              href="/admin/users"
              className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="rounded-lg bg-cta/10 p-3">
                  <svg className="h-6 w-6 text-cta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h2 className="ml-4 text-lg font-semibold text-content-light dark:text-content-dark">User Management</h2>
              </div>
              <p className="mt-4 text-subtle-light dark:text-subtle-dark">
                Manage users and affiliates.
              </p>
            </Link>
            
            <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 opacity-50">
              <div className="flex items-center">
                <div className="rounded-lg bg-green-500/10 p-3">
                  <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="ml-4 text-lg font-semibold text-content-light dark:text-content-dark">Reports</h2>
              </div>
              <p className="mt-4 text-subtle-light dark:text-subtle-dark">
                View analytics and reports. (Coming soon)
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}