import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductDetail() {
  // In a real app, this would be fetched from a database based on the ID
  const product = {
    id: 1,
    name: "Wireless Noise-Canceling Headphones",
    price: "$199.99",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    description: "Experience immersive sound with our wireless noise-canceling headphones. Perfect for travel, work, or relaxation, these headphones deliver crystal-clear audio and block out distractions. Available in multiple colors.",
    features: [
      "Active noise cancellation",
      "30-hour battery life",
      "Bluetooth 5.0 connectivity",
      "Voice assistant support",
      "Foldable design for easy storage"
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-[#6b7280] dark:text-[#9ca3af] mb-8">
            <Link className="hover:text-[#1193d4]" href="/products">Products</Link>
            <span>/</span>
            <span className="text-[#101c22] dark:text-[#f6f7f8]">Tech Gadgets</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="aspect-[4/3] w-full rounded-lg bg-gray-200 dark:bg-gray-700 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
            
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8]">
                {product.name}
              </h1>
              <p className="mt-4 text-3xl font-bold text-[#1193d4]">{product.price}</p>
              <p className="mt-6 text-[#101c22] dark:text-[#f6f7f8]">
                {product.description}
              </p>
              
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-[#101c22] dark:text-[#f6f7f8] mb-3">Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-[#1193d4] mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#101c22] dark:text-[#f6f7f8]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-2" htmlFor="color">
                    Color
                  </label>
                  <select 
                    id="color" 
                    name="color" 
                    className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                  >
                    <option>Select Color</option>
                    <option>Midnight Black</option>
                    <option>Arctic White</option>
                    <option>Ocean Blue</option>
                  </select>
                </div>
                
                <div className="w-full sm:w-32">
                  <label className="block text-sm font-medium text-[#101c22] dark:text-[#f6f7f8] mb-2" htmlFor="quantity">
                    Quantity
                  </label>
                  <select 
                    id="quantity" 
                    name="quantity" 
                    className="w-full rounded-lg border border-[#e5e7eb] dark:border-[#374151] bg-[#f6f7f8] dark:bg-[#101c22] px-3 py-2 focus:border-[#1193d4] focus:ring-[#1193d4] text-[#101c22] dark:text-[#f6f7f8]"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mt-8">
                <button className="w-full bg-[#1193d4] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#1193d4]/90 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}