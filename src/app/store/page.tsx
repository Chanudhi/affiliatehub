import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Store() {
  // Mock product data
  const products = [
    {
      id: "1",
      name: "Eco-Friendly Water Bottle",
      price: 24.99,
      description: "Stay hydrated and help the planet with our reusable water bottle.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBewPlbzgAHZF7Ds6KIGl1o6vgGzboIBOgjPYhneBDQLYXMeBiHTuGAHbHJG0DaG_eEkIocVMIbAHKbOpYFtV4IbcNZE_DyGs-w4cxjSisY0Jqjl_OytBeoKNO18XrCGEcIbGOqzmskbvU8zVGw80A7mE4cgBz3pv7UAnWWAIUxCeAnConv3RLPi2hMFMlV6cju6d8IMx7oCucNPTf9LhB9VhqkRbKC9jWIb_Dp25uSPgV4sPFf8auGh4oTMInHDla7L5nFdPVMhBA"
    },
    {
      id: "2",
      name: "Wireless Noise-Canceling Headphones",
      price: 199.99,
      description: "Experience immersive sound with our wireless noise-canceling headphones.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <div className="flex items-center text-sm text-subtle-light dark:text-subtle-dark">
              <Link href="/" className="hover:text-cta transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-content-light dark:text-content-dark">Store</span>
            </div>
          </nav>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-content-light dark:text-content-dark mb-4">
              Our Products
            </h1>
            <p className="text-lg text-subtle-light dark:text-subtle-dark max-w-2xl mx-auto">
              Discover our range of high-quality products designed to enhance your lifestyle.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="aspect-w-16 aspect-h-9">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-2">
                    {product.name}
                  </h2>
                  
                  <p className="text-subtle-light dark:text-subtle-dark mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      ${product.price.toFixed(2)}
                    </span>
                    
                    <Link 
                      href={`/store/product/${product.id}`}
                      className="px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}