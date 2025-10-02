import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BlogPost() {
  // In a real app, this would be fetched from a database based on the ID
  const post = {
    id: 1,
    title: "10 Tips to Increase Your Affiliate Earnings",
    date: "May 15, 2023",
    author: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    content: `
      <p>Affiliate marketing can be a lucrative income stream when done right. Whether you're just starting out or looking to improve your existing efforts, these 10 tips will help boost your affiliate earnings.</p>
      
      <h2 className="text-xl font-bold mt-6 mb-3 text-[#101c22] dark:text-[#f6f7f8]">1. Choose the Right Products</h2>
      <p>Promote products that genuinely interest you and align with your audience's needs. Your enthusiasm will be evident in your content, making it more persuasive.</p>
      
      <h2 className="text-xl font-bold mt-6 mb-3 text-[#101c22] dark:text-[#f6f7f8]">2. Build Trust with Your Audience</h2>
      <p>Transparency is key in affiliate marketing. Always disclose your affiliate relationships and provide honest reviews of products you promote.</p>
      
      <h2 className="text-xl font-bold mt-6 mb-3 text-[#101c22] dark:text-[#f6f7f8]">3. Create Valuable Content</h2>
      <p>Focus on solving problems and providing value to your audience. When people find your content helpful, they're more likely to trust your recommendations.</p>
      
      <h2 className="text-xl font-bold mt-6 mb-3 text-[#101c22] dark:text-[#f6f7f8]">4. Optimize for SEO</h2>
      <p>Ensure your content ranks well in search engines by using relevant keywords, optimizing meta descriptions, and creating high-quality, original content.</p>
      
      <h2 className="text-xl font-bold mt-6 mb-3 text-[#101c22] dark:text-[#f6f7f8]">5. Use Multiple Promotion Channels</h2>
      <p>Don't rely on just one platform. Diversify your promotional efforts across social media, email marketing, content marketing, and paid advertising.</p>
      
      <p>By implementing these strategies consistently, you'll be well on your way to increasing your affiliate earnings and building a sustainable income stream.</p>
    `
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-[#1193d4] hover:underline mb-6">
              <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Blog
            </Link>
            
            <article>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">
                {post.title}
              </h1>
              
              <div className="flex items-center text-sm text-[#6b7280] dark:text-[#9ca3af] mb-8">
                <span>By {post.author}</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
              </div>
              
              <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-xl mb-8 relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div 
                className="prose prose-lg max-w-none text-[#101c22] dark:text-[#f6f7f8]"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}