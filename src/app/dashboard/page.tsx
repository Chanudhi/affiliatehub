"use client";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-background-light dark:bg-background-dark p-6 flex flex-col justify-between border-r border-primary/20 dark:border-primary/30">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-10">AffiliateHub Pro</h1>
          <nav className="flex flex-col space-y-2">
            <a className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/20 text-primary font-bold" href="#">
              <span className="material-symbols-outlined">dashboard</span>
              <span>Dashboard</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-content-light dark:text-content-dark hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">link</span>
              <span>Links</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-content-light dark:text-content-dark hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">trending_up</span>
              <span>Stats</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-content-light dark:text-content-dark hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">payments</span>
              <span>Payouts</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold text-content-light dark:text-content-dark mb-8">Dashboard</h1>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-white dark:bg-background-dark p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-1">Earnings Overview</h2>
            <p className="text-subtle-light dark:text-subtle-dark mb-4">
              Total Earned: <span className="font-bold text-content-light dark:text-content-dark">$1,250.00</span>   
              Pending: <span className="font-bold text-content-light dark:text-content-dark">$350.00</span>   
              Paid: <span className="font-bold text-content-light dark:text-content-dark">$900.00</span>
            </p>
            <div className="h-80 bg-gradient-to-br from-primary/20 to-cta/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-cta/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-cta text-2xl">trending_up</span>
                </div>
                <p className="text-subtle-light dark:text-subtle-dark">Earnings Chart Placeholder</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-background-dark p-6 rounded-xl shadow-md flex flex-col">
            <h2 className="text-xl font-bold text-content-light dark:text-content-dark mb-2">Clicks & Conversions</h2>
            <p className="text-5xl font-bold text-primary">15%</p>
            <div className="flex items-center text-subtle-light dark:text-subtle-dark">
              <span>Last 30 Days</span>
              <span className="ml-2 text-cta font-bold">+5%</span>
            </div>
          </div>
        </div>

        {/* Referral Link */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-content-light dark:text-content-dark mb-4">Unique Referral Link</h2>
          <div className="relative max-w-lg">
            <input 
              className="w-full h-14 pl-4 pr-12 text-content-light dark:text-content-dark bg-white dark:bg-background-dark border-2 border-primary/30 dark:border-primary/50 rounded-lg focus:ring-primary focus:border-primary" 
              readOnly 
              type="text" 
              value="https://affiliatehub.pro/r/your-unique-id"
            />
            <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary">
              <span className="material-symbols-outlined">content_copy</span>
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div>
          <h2 className="text-2xl font-bold text-content-light dark:text-content-dark mb-4">Recent Orders Credited</h2>
          <div className="overflow-x-auto bg-white dark:bg-background-dark rounded-xl shadow-md">
            <table className="w-full text-left">
              <thead className="border-b border-primary/20 dark:border-primary/30">
                <tr>
                  <th className="p-4 font-bold text-content-light dark:text-content-dark">Order ID</th>
                  <th className="p-4 font-bold text-content-light dark:text-content-dark">Product</th>
                  <th className="p-4 font-bold text-content-light dark:text-content-dark">Amount</th>
                  <th className="p-4 font-bold text-content-light dark:text-content-dark">Commission</th>
                  <th className="p-4 font-bold text-content-light dark:text-content-dark">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-primary/10 dark:border-primary/20">
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">#12345</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">Eco-Friendly Water Bottle</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">$25.00</td>
                  <td className="p-4 text-cta font-bold">$2.50</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">2023-11-15</td>
                </tr>
                <tr className="border-b border-primary/10 dark:border-primary/20">
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">#12346</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">Organic Cotton T-Shirt</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">$30.00</td>
                  <td className="p-4 text-cta font-bold">$3.00</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">2023-11-16</td>
                </tr>
                <tr className="border-b border-primary/10 dark:border-primary/20">
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">#12347</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">Reusable Shopping Bag</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">$15.00</td>
                  <td className="p-4 text-cta font-bold">$1.50</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">2023-11-17</td>
                </tr>
                <tr className="border-b border-primary/10 dark:border-primary/20">
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">#12348</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">Bamboo Toothbrush</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">$10.00</td>
                  <td className="p-4 text-cta font-bold">$1.00</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">2023-11-18</td>
                </tr>
                <tr>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">#12349</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">Solar-Powered Charger</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">$50.00</td>
                  <td className="p-4 text-cta font-bold">$5.00</td>
                  <td className="p-4 text-subtle-light dark:text-subtle-dark">2023-11-19</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
