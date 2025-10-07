// Seed data for the AffiliateHub Pro application
// This script initializes localStorage with example data

export const seedData = () => {
  // Check if data already exists
  if (localStorage.getItem('seeded')) {
    return;
  }

  // Example affiliate
  const affiliates = [
    {
      id: "AFF-ABC123",
      name: "John Doe",
      email: "affiliate@example.com",
      website: "https://johndoe.com",
      paymentInfo: "john@example.com",
      status: "approved",
      createdAt: new Date().toISOString(),
      clicks: 1250,
      conversions: 45,
      earnings: 1250.00
    }
  ];

  // Example orders
  const orders = [
    {
      id: "ORD001",
      customerEmail: "customer1@example.com",
      customerName: "Alice Smith",
      product: {
        id: "1",
        name: "Eco-Friendly Water Bottle",
        price: 24.99
      },
      quantity: 2,
      total: 49.98,
      status: "completed",
      paymentStatus: "paid",
      orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      affiliateId: "AFF-ABC123",
      commission: 4.99
    },
    {
      id: "ORD002",
      customerEmail: "customer2@example.com",
      customerName: "Bob Johnson",
      product: {
        id: "2",
        name: "Wireless Noise-Canceling Headphones",
        price: 199.99
      },
      quantity: 1,
      total: 199.99,
      status: "processing",
      paymentStatus: "paid",
      orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      affiliateId: "AFF-ABC123",
      commission: 19.99
    }
  ];

  // Example blog posts
  const blogPosts = [
    {
      id: "1",
      title: "5 Tips for Effective Affiliate Marketing",
      slug: "5-tips-effective-affiliate-marketing",
      excerpt: "Learn how to maximize your affiliate earnings with these proven strategies.",
      content: "# 5 Tips for Effective Affiliate Marketing\n\nAffiliate marketing can be incredibly rewarding when done right. Here are our top 5 tips to help you maximize your success:\n\n## 1. Choose Quality Products You Believe In\n\nThe foundation of successful affiliate marketing is authenticity. Only promote products that you genuinely believe in and would recommend to friends and family.\n\n## 2. Know Your Audience\n\nUnderstanding your audience's needs, pain points, and preferences is crucial for selecting the right products to promote.\n\n## 3. Create Valuable Content\n\nFocus on creating content that provides real value to your audience, not just sales pitches.\n\n## 4. Build Trust and Authority\n\nConsistency and transparency in your recommendations will help build trust with your audience over time.\n\n## 5. Track and Optimize\n\nUse analytics to understand what's working and continuously optimize your strategy for better results.",
      featuredImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAx6PpBsv5fJozq-CaIBgOm5VzXCprnYDqAJ8-J2RZj1OL0p-wlGTzQNPnK7vP7Cp_HqDKvDoh0GMlr0Hozd2v-37yg7gqdwKD5Q8IQZcoKKSSd32gjs_jc-F6re04KgGv4Fd-Ukp1YJHkei_qIvA3aTnYwRMZUAcCH5u1k-eMQfp20nIJ2-DxneCrg0VUj7MecEru8z_K4235BbbWFWSjnJCXLgklEhV0q1BT7OK4w9XTjer-HgDXCrM2TxDk7BXxU3YiQ7FnQRjo",
      author: "AffiliateHub Team",
      publishDate: new Date("2024-01-15").toISOString(),
      status: "published",
      tags: ["affiliate marketing", "tips", "strategy"],
      category: "Marketing",
      readTime: 5
    },
    {
      id: "2",
      title: "The Ultimate Guide to Content Creation",
      slug: "ultimate-guide-content-creation",
      excerpt: "Master the art of creating content that resonates with your audience and drives engagement.",
      content: "# The Ultimate Guide to Content Creation\n\nCreating engaging content is the key to successful affiliate marketing...",
      featuredImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzbjoRw3Y6yT55amb2_HXv5xh8fqKgI5G1Gxqjkj1J6vo93N3oq7GsonpqD7BL3oLa420L0C8LOtWAa8RddAbHCU7s2fmE2UeefsDqMK8z-VKMlP3lp1LCNVdQqcUILODI0ZmarlP8sWFIG2J4m6JiKQNtMa4Wf77VbJKl7xbQJ0RQrjCRsIDBcjrQi-GeaBiGFjrk1xFIsquKnxsXGtG1wqNdwWNQWXIB_5lszNrarjRKS2T_vx5xXFMjx2MZxlHCvXRoINZHZnk",
      author: "Content Team",
      publishDate: new Date("2024-01-10").toISOString(),
      status: "published",
      tags: ["content creation", "blogging", "engagement"],
      category: "Content",
      readTime: 8
    }
  ];

  // Save to localStorage
  localStorage.setItem('affiliates', JSON.stringify(affiliates));
  localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
  
  // Mark as seeded
  localStorage.setItem('seeded', 'true');
};