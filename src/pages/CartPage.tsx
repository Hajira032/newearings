import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';

const CartPage: React.FC = () => {
  const { state, updateQuantity, removeItem, clearCart } = useCart();
  const { showToast } = useToast();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 mx-auto mb-6 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-3">
            Your Cart is Empty
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Looks like you haven't added any earrings to your cart yet.
          </p>
          <Link to="/shop">
            <Button>
              <ShoppingBag className="w-5 h-5 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = state.total;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-neutral-800 dark:text-white">
              Shopping Cart
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">
              {state.items.reduce((sum, item) => sum + item.quantity, 0)} items
            </p>
          </div>
          <button
            onClick={() => {
              clearCart();
              showToast('Cart cleared', 'info');
            }}
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-rose-500 transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-white dark:bg-neutral-800 rounded-xl shadow-sm"
              >
                <Link to={`/earring/${item.earring.id}`} className="flex-shrink-0">
                  <img
                    src={item.earring.images[0]}
                    alt={item.earring.name}
                    className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <div>
                      <Link to={`/earring/${item.earring.id}`}>
                        <h3 className="font-semibold text-neutral-800 dark:text-white hover:text-amber-600 transition-colors">
                          {item.earring.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                        {item.earring.material.replace('-', ' ')} | {item.earring.shape}
                      </p>
                      {item.customization && (
                        <div className="mt-2 text-xs text-amber-600 dark:text-amber-400">
                          <span className="font-medium">Custom: </span>
                          {item.customization.shape} | {item.customization.size} | {item.customization.color.replace('-', ' ')}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-neutral-400 hover:text-rose-500" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <Minus className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <span className="w-10 text-center font-medium text-neutral-800 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <Plus className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-amber-600 dark:text-amber-400">
                        ${((item.earring.price + (item.customization?.priceAdjustment || 0)) * item.quantity).toFixed(2)}
                      </p>
                      {item.customization && (
                        <p className="text-xs text-neutral-500">
                          ${(item.earring.price.toFixed(2))} + ${item.customization.priceAdjustment.toFixed(2)} custom
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">
                Order Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex justify-between text-lg font-bold text-neutral-800 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="w-full mt-6" size="lg">
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <Link to="/shop">
                <Button variant="ghost" className="w-full mt-3">
                  Continue Shopping
                </Button>
              </Link>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>30-day returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
