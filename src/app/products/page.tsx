import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Wireless Noise-Canceling Headphones",
      price: "$199.99",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      description: "Experience immersive sound with our wireless noise-canceling headphones."
    },
    {
      id: 2,
      name: "Smart Fitness Tracker",
      price: "$89.99",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1099&q=80",
      description: "Track your fitness goals with our advanced smart fitness tracker."
    },
    {
      id: 3,
      name: "Portable Bluetooth Speaker",
      price: "$59.99",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      description: "Take your music anywhere with our high-quality portable speaker."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8]">Our Products</h1>
            <p className="text-[#6b7280] dark:text-[#9ca3af] mt-2">
              Discover our range of high-quality products
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white dark:bg-[#101c22] rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151] overflow-hidden">
                <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-2">
                    {product.name}
                  </h2>
                  <p className="text-[#6b7280] dark:text-[#9ca3af] mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#1193d4]">{product.price}</span>
                    <Link 
                      href={`/products/${product.id}`}
                      className="px-4 py-2 bg-[#1193d4] text-white rounded-lg hover:bg-[#1193d4]/90 transition-colors"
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