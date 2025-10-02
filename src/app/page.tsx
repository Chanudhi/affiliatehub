import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const features = [
    {
      icon: (
        <svg className="h-6 w-6 text-[#1193d4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Affiliate Management",
      description: "Track clicks, conversions, and commissions with our powerful affiliate dashboard."
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1193d4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      title: "Content Creation",
      description: "Create and manage blog posts with our easy-to-use editor and publishing tools."
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1193d4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "E-commerce Store",
      description: "Sell products online with our integrated e-commerce platform."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1193d4] to-[#1da1f2] text-white">
          <div className="absolute inset-0 bg-grid-white/[0.05]"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="py-8">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                  Grow with AffiliateHub Pro
                </h1>
                <p className="mt-6 text-lg text-white/90 max-w-xl">
                  Connect with top brands, publish engaging content, and sell products online. 
                  AffiliateHub Pro empowers affiliates, content creators, and e-commerce stores to thrive.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/register" className="px-8 py-3 text-base font-bold text-[#1193d4] bg-white rounded-lg hover:bg-white/90 transition-transform transform hover:scale-105 shadow-lg">
                    Join as Affiliate
                  </Link>
                  <Link href="/shop" className="px-8 py-3 text-base font-bold text-white bg-transparent border-2 border-white rounded-lg hover:bg-white/10 transition-colors">
                    Shop Now
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative">
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-2xl">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-80 flex items-center justify-center">
                      <span className="text-gray-500">Dashboard Preview</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
                    <div className="flex items-center">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Total Earnings</p>
                        <p className="text-xl font-bold">$1,250.00</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
                    <div className="flex items-center">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Sales</p>
                        <p className="text-xl font-bold">24</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101c22]">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-[#6b7280]">
                AffiliateHub Pro offers a comprehensive suite of tools to help you grow your online presence and revenue.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-[#e5e7eb] hover:shadow-lg transition-shadow">
                  <div className="bg-[#1193d4]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#101c22] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#6b7280]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-[#f0f9ff]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101c22]">
                Trusted by thousands of affiliates
              </h2>
              <p className="mt-4 text-lg text-[#6b7280]">
                Join our growing community of successful affiliates and content creators
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-[#1193d4]">10K+</div>
                <div className="text-[#6b7280]">Active Affiliates</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#1193d4]">$5M+</div>
                <div className="text-[#6b7280]">Paid Commissions</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#1193d4]">500+</div>
                <div className="text-[#6b7280]">Partner Brands</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#1193d4]">98%</div>
                <div className="text-[#6b7280]">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#1193d4] to-[#1da1f2] rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Ready to start your journey?
              </h2>
              <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
                Join thousands of affiliates and creators who are already growing with AffiliateHub Pro.
              </p>
              <div className="mt-8">
                <Link href="/register" className="inline-block px-8 py-3 text-base font-bold text-[#1193d4] bg-white rounded-lg hover:bg-white/90 transition-transform transform hover:scale-105 shadow-lg">
                  Get Started Today
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}