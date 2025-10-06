"use client";

import Link from 'next/link';
import { useData } from '@/contexts/DataContext';
import { useUser } from '@/contexts/UserContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, clearCart, cartTotal } = useData();
  const { user } = useUser();
  const router = useRouter();

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      router.push('/login?redirect=checkout');
      return;
    }
    router.push('/checkout');
  };

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-grow py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mb-8">
                <span className="material-symbols-outlined text-6xl text-subtle-light dark:text-subtle-dark mb-4 block">
                  shopping_cart
                </span>
                <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-4">
                  Your cart is empty
                </h1>
                <p className="text-subtle-light dark:text-subtle-dark mb-8">
                  Looks like you haven't added anything to your cart yet.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cta text-white rounded-lg hover:bg-cta-hover transition-colors"
                >
                  <span className="material-symbols-outlined">shopping_bag</span>
                  Start Shopping
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-content-light dark:text-content-dark mb-2">
                Shopping Cart
              </h1>
              <p className="text-subtle-light dark:text-subtle-dark">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="bg-white dark:bg-content-light/10 rounded-xl p-6 border border-border-light dark:border-border-dark">
                    <div className="flex items-center gap-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-1">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-subtle-light dark:text-subtle-dark mb-2">
                          {item.product.category}
                        </p>
                        <p className="text-lg font-bold text-highlight">
                          ${item.product.price.toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-border-light dark:border-border-dark rounded-lg">
                          <button
                            onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                            className="px-3 py-2 hover:bg-background-light dark:hover:bg-content-light/10 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-4 py-2 min-w-[3rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                            className="px-3 py-2 hover:bg-background-light dark:hover:bg-content-light/10 transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                      <div className="flex justify-between items-center">
                        <span className="text-subtle-light dark:text-subtle-dark">
                          Subtotal ({item.quantity} {item.quantity === 1 ? 'item' : 'items'})
                        </span>
                        <span className="font-semibold text-content-light dark:text-content-dark">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Cart Actions */}
                <div className="flex justify-between items-center pt-4">
                  <Link
                    href="/products"
                    className="text-cta hover:text-cta-hover font-medium transition-colors"
                  >
                    ← Continue Shopping
                  </Link>
                  
                  <button
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 font-medium transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-content-light/10 rounded-xl p-6 border border-border-light dark:border-border-dark sticky top-8">
                  <h2 className="text-xl font-semibold text-content-light dark:text-content-dark mb-4">
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Subtotal</span>
                      <span className="text-content-light dark:text-content-dark">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Shipping</span>
                      <span className="text-content-light dark:text-content-dark">
                        {cartTotal >= 25 ? (
                          <span className="text-cta">Free</span>
                        ) : (
                          '$5.99'
                        )}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-subtle-light dark:text-subtle-dark">Tax</span>
                      <span className="text-content-light dark:text-content-dark">
                        ${(cartTotal * 0.08).toFixed(2)}
                      </span>
                    </div>
                    
                    <hr className="border-border-light dark:border-border-dark" />
                    
                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-content-light dark:text-content-dark">Total</span>
                      <span className="text-content-light dark:text-content-dark">
                        ${(cartTotal + (cartTotal >= 25 ? 0 : 5.99) + cartTotal * 0.08).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {cartTotal >= 25 ? (
                    <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 p-3 rounded-lg text-sm mb-4">
                      🎉 You qualify for free shipping!
                    </div>
                  ) : (
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-3 rounded-lg text-sm mb-4">
                      Add ${(25 - cartTotal).toFixed(2)} more for free shipping
                    </div>
                  )}

                  <button
                    onClick={handleCheckout}
                    className="w-full bg-cta text-white py-3 px-6 rounded-lg hover:bg-cta-hover transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">lock</span>
                    {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
                  </button>

                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-center gap-4 text-xs text-subtle-light dark:text-subtle-dark">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">security</span>
                        Secure checkout
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">assignment_return</span>
                        Free returns
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}