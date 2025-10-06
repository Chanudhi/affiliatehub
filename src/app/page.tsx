import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-32 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBI1imkwbW41Tveym62nMnOP4WwW7pVvPzTB50q9Lx0Kvk9BHSlbVpnvZ9nKO77FLSzW64vhNDPhLVWiYr6_hAKNJ5nDkKrQ18CKKUTzq-AXVFWuaMbTBtKAzpHb41VouDqCjqBCn1JoiOjNOLKXraE7vVKi6g7hgix_r5P3Bz3q--gE5n4ALITr8ZjO2LZuDDZ9pGfiFL0xes3VH6BxkyVC7r2iYyVAssMEb-c2Ki0HXhXtWjT0Gsir8ZeKrcUylle5zXwOvuxsWo")'
          }}>
            <div className="absolute inset-0 bg-primary/80"></div>
          </div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                Grow with AffiliateHub Pro
              </h1>
              <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto">
                Connect with top brands, publish engaging content, and sell products online. AffiliateHub Pro empowers affiliates, content creators, and e-commerce stores to thrive.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 justify-center">
                <Link href="/register" className="px-8 py-3 text-base font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-transform transform hover:scale-105">
                  Join as Affiliate
                </Link>
                <Link href="/products" className="px-8 py-3 text-base font-bold text-primary bg-background-light dark:bg-background-dark rounded-lg hover:bg-background-light/90 dark:hover:bg-background-dark/90 transition-transform transform hover:scale-105">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-content-light dark:text-content-dark">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">
                AffiliateHub Pro offers a comprehensive suite of tools to help you grow your online presence and revenue.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="p-8 bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">groups</span>
                <h3 className="mt-4 text-xl font-bold text-content-light dark:text-content-dark">Affiliate Management</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Track clicks, conversions, and commissions with our powerful affiliate dashboard.
                </p>
              </div>
              <div className="p-8 bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">edit</span>
                <h3 className="mt-4 text-xl font-bold text-content-light dark:text-content-dark">Content Creation</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Create and manage blog posts with our easy-to-use editor and publishing tools.
                </p>
              </div>
              <div className="p-8 bg-white dark:bg-content-light/10 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">storefront</span>
                <h3 className="mt-4 text-xl font-bold text-content-light dark:text-content-dark">E-commerce Store</h3>
                <p className="mt-2 text-subtle-light dark:text-subtle-dark">
                  Sell products online with our integrated e-commerce platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Ready to start your journey?
              </h2>
              <p className="mt-4 text-lg text-white/90">
                Join thousands of affiliates and creators who are already growing with AffiliateHub Pro.
              </p>
              <div className="mt-8">
                <Link href="/register" className="inline-block px-8 py-3 text-base font-bold text-primary bg-white rounded-lg hover:bg-white/90 transition-transform transform hover:scale-105">
                  Get Started Today
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}