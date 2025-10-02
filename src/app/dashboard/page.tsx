import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Header />
      
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-8">Affiliate Dashboard</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 bg-white dark:bg-[#101c22] p-6 rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151]">
              <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">Earnings Overview</h2>
              <div className="h-80 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-[#101c22] dark:text-[#f6f7f8]">Earnings Chart</span>
              </div>
            </div>
            
            <div className="bg-white dark:bg-[#101c22] p-6 rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151]">
              <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">Performance Metrics</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-[#6b7280] dark:text-[#9ca3af]">Total Earnings</p>
                  <p className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8]">$1,250.00</p>
                </div>
                <div>
                  <p className="text-[#6b7280] dark:text-[#9ca3af]">Pending Commission</p>
                  <p className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8]">$350.00</p>
                </div>
                <div>
                  <p className="text-[#6b7280] dark:text-[#9ca3af]">Conversion Rate</p>
                  <p className="text-2xl font-bold text-[#101c22] dark:text-[#f6f7f8]">15%</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#101c22] p-6 rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151] mb-8">
            <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">Your Referral Link</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                readOnly 
                value="https://affiliatehub.pro/r/your-unique-id" 
                className="flex-1 px-4 py-2 border border-[#e5e7eb] dark:border-[#374151] rounded-lg bg-[#f6f7f8] dark:bg-[#101c22] text-[#101c22] dark:text-[#f6f7f8]"
              />
              <button className="px-4 py-2 bg-[#1193d4] text-white rounded-lg hover:bg-[#1193d4]/90 transition-colors">
                Copy Link
              </button>
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#101c22] p-6 rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#374151]">
            <h2 className="text-xl font-bold text-[#101c22] dark:text-[#f6f7f8] mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 border border-[#e5e7eb] dark:border-[#374151] rounded-lg">
                  <div>
                    <p className="font-medium text-[#101c22] dark:text-[#f6f7f8]">Sale from John D.</p>
                    <p className="text-sm text-[#6b7280] dark:text-[#9ca3af]">2 hours ago</p>
                  </div>
                  <p className="font-bold text-[#101c22] dark:text-[#f6f7f8]">+$25.00</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}