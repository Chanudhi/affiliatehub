import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Tips to Increase Your Affiliate Earnings",
      excerpt: "Discover proven strategies to maximize your affiliate marketing income and build a sustainable revenue stream.",
      date: "May 15, 2023",
      author: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 2,
      title: "The Future of E-commerce: Trends to Watch",
      excerpt: "Explore the latest trends shaping the e-commerce landscape and how they impact affiliate marketers.",
      date: "April 28, 2023",
      author: "Michael Chen",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      title: "How to Choose the Right Products to Promote",
      excerpt: "Learn how to select products that align with your audience and maximize your conversion rates.",
      date: "April 12, 2023",
      author: "Emma Rodriguez",
      image: "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8]">
              Blog
            </h1>
            <p className="mt-2 text-[#6b7280] dark:text-[#9ca3af]">
              Insights, tips, and stories from our team and community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white dark:bg-[#101c22] rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151] overflow-hidden">
                <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-[#6b7280] dark:text-[#9ca3af] mb-2">
                    {post.date} by {post.author}
                  </div>
                  <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-3">
                    {post.title}
                  </h2>
                  <p className="text-[#6b7280] dark:text-[#9ca3af] mb-4">
                    {post.excerpt}
                  </p>
                  <Link 
                    href={`/blog/${post.id}`}
                    className="text-[#1193d4] hover:underline font-medium"
                  >
                    Read more
                  </Link>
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