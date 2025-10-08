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
                <Link href="/affiliates/register" className="px-8 py-3 text-base font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-transform transform hover:scale-105">
                  Join as Affiliate
                </Link>
                <Link href="/store" className="px-8 py-3 text-base font-bold text-primary bg-background-light rounded-lg hover:bg-background-light/90 transition-transform transform hover:scale-105">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-background-light">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-content-light">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-subtle-light">
                AffiliateHub Pro offers a comprehensive suite of tools to help you grow your online presence and revenue.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="p-8 bg-white rounded-xl border border-border-light shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">groups</span>
                <h3 className="mt-4 text-xl font-bold text-content-light">Affiliate Program</h3>
                <p className="mt-2 text-subtle-light">
                  Connect with leading brands and promote their products through your unique affiliate links.
                </p>
                <div className="mt-4">
                  <Link href="/affiliates/register" className="text-cta font-medium hover:underline">
                    Join Program
                  </Link>
                </div>
              </div>
              <div className="p-8 bg-white rounded-xl border border-border-light shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">article</span>
                <h3 className="mt-4 text-xl font-bold text-content-light">Blog Content</h3>
                <p className="mt-2 text-subtle-light">
                  Create and publish engaging blog content directly on our platform, reaching a wider audience.
                </p>
                <div className="mt-4">
                  <Link href="/blog" className="text-cta font-medium hover:underline">
                    Read Articles
                  </Link>
                </div>
              </div>
              <div className="p-8 bg-white rounded-xl border border-border-light shadow-sm">
                <span className="material-symbols-outlined text-4xl text-cta">shopping_cart</span>
                <h3 className="mt-4 text-xl font-bold text-content-light">Shop</h3>
                <p className="mt-2 text-subtle-light">
                  Sell products directly through your own online store, integrated seamlessly with our affiliate network.
                </p>
                <div className="mt-4">
                  <Link href="/store" className="text-cta font-medium hover:underline">
                    Browse Store
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Preview Section */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-content-light text-center">Latest Blog Posts</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="group flex flex-col overflow-hidden rounded-xl border border-border-light shadow-sm">
                <div className="flex-shrink-0">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
                </div>
                <div className="flex-1 bg-background-light p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-xl font-semibold text-content-light">5 Tips for Effective Affiliate Marketing</p>
                    <p className="mt-3 text-base text-subtle-light">Learn how to maximize your affiliate earnings with these proven strategies.</p>
                  </div>
                </div>
              </div>
              <div className="group flex flex-col overflow-hidden rounded-xl border border-border-light shadow-sm">
                <div className="flex-shrink-0">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
                </div>
                <div className="flex-1 bg-background-light p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-xl font-semibold text-content-light">The Ultimate Guide to Content Creation</p>
                    <p className="mt-3 text-base text-subtle-light">Master the art of creating content that resonates with your audience and drives engagement.</p>
                  </div>
                </div>
              </div>
              <div className="group flex flex-col overflow-hidden rounded-xl border border-border-light shadow-sm">
                <div className="flex-shrink-0">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
                </div>
                <div className="flex-1 bg-background-light p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-xl font-semibold text-content-light">Boosting Your E-commerce Sales with SEO</p>
                    <p className="mt-3 text-base text-subtle-light">Increase your online store's visibility and attract more customers with effective SEO techniques.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Product Section */}
        <section className="py-16 sm:py-24 bg-background-light">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-content-light">
                Featured Product
              </h2>
              <p className="mt-4 text-lg text-subtle-light">
                Check out our most popular product, perfect for affiliates to promote.
              </p>
            </div>
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden md:flex">
              <div className="md:flex-shrink-0">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full md:w-64 h-64" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-content-light">Eco-Friendly Water Bottle</h3>
                <p className="mt-2 text-subtle-light">
                  Stay hydrated and help the planet with our reusable water bottle. Made from sustainable materials.
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-3xl font-bold text-highlight">$24.99</p>
                  <Link href="/store/product/prod-1" className="px-6 py-2 text-sm font-bold text-white bg-cta rounded-lg hover:bg-cta-hover transition-colors">
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 bg-background-light rounded-xl">
                <p className="text-4xl font-extrabold text-primary">10,000+</p>
                <p className="mt-2 text-lg font-medium text-subtle-light">Affiliates</p>
              </div>
              <div className="p-8 bg-background-light rounded-xl">
                <p className="text-4xl font-extrabold text-primary">5,000+</p>
                <p className="mt-2 text-lg font-medium text-subtle-light">Content Creators</p>
              </div>
              <div className="p-8 bg-background-light rounded-xl">
                <p className="text-4xl font-extrabold text-primary">2,000+</p>
                <p className="mt-2 text-lg font-medium text-subtle-light">E-commerce Stores</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}