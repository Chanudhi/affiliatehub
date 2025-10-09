"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import AdminNavbar from "@/components/AdminNavbar";
import Footer from "@/components/Footer";

interface Order {
  id: string;
  customerEmail: string;
  customerName: string;
  product: {
    id: string;
    name: string;
    price: number;
  };
  quantity: number;
  total: number;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'completed' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed';
  orderDate: string;
  affiliateId?: string;
  commission?: number;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch orders
    const fetchOrders = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) {
        try {
          setOrders(JSON.parse(storedOrders));
        } catch (e) {
          console.error('Error parsing orders:', e);
        }
      }
      setLoading(false);
    };

    fetchOrders();
  }, []);

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    // Update in localStorage as well
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      try {
        const ordersArray = JSON.parse(storedOrders);
        const updatedOrders = ordersArray.map((order: Order) => 
          order.id === orderId ? { ...order, status: newStatus } : order
        );
        localStorage.setItem('orders', JSON.stringify(updatedOrders));
      } catch (e) {
        console.error('Error updating orders in localStorage:', e);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AdminNavbar />
      
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-content-light dark:text-content-dark">Order Management</h1>
            <p className="text-subtle-light dark:text-subtle-dark mt-2">
              Manage all orders and track affiliate commissions
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="bg-white dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
                  <thead className="bg-background-light/50 dark:bg-background-dark/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Order
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Product
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Affiliate
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Commission
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-subtle-light dark:text-subtle-dark uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-background-dark divide-y divide-border-light dark:divide-border-dark">
                    {orders.length === 0 ? (
                      <tr>
                        <td className="px-6 py-4 text-center text-subtle-light dark:text-subtle-dark" colSpan={9}>
                          No orders found
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr key={order.id} className="hover:bg-background-light/50 dark:hover:bg-background-dark/50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-content-light dark:text-content-dark">
                            {order.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            <div>{order.customerName}</div>
                            <div className="text-subtle-light dark:text-subtle-dark">{order.customerEmail}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            {order.product.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-content-light dark:text-content-dark">
                            ${order.total.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-content-light dark:text-content-dark">
                            {order.affiliateId || '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-content-light dark:text-content-dark">
                            {order.commission ? `$${order.commission.toFixed(2)}` : '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'paid' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'refunded' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-subtle-light dark:text-subtle-dark">
                            {formatDate(order.orderDate)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <select
                              className="bg-white dark:bg-background-dark border border-border-light dark:border-border-dark rounded-md px-2 py-1 text-content-light dark:text-content-dark"
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                              value={order.status}
                            >
                              <option value="pending">Pending</option>
                              <option value="paid">Paid</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="completed">Completed</option>
                              <option value="refunded">Refunded</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}