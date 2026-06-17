import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, X, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import { EarringCardSkeleton } from '../components/Skeleton';

const WishlistPage: React.FC = () => {
  const { state, removeItem } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (earring: typeof state.items[0]['earring']) => {
    addItem(earring);
    removeItem(earring.id);
    showToast('Moved to cart', 'success');
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 mx-auto mb-6 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
            <Heart className="w-12 h-12 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-3">
            Your Wishlist is Empty
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Save your favorite earrings here to purchase later or share with friends.
          </p>
          <Link to="/shop">
            <Button>Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-neutral-800 dark:text-white">
              My Wishlist
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">
              {state.items.length} {state.items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {state.items.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white dark:bg-neutral-800 rounded-2xl shadow-sm overflow-hidden"
            >
              <Link to={`/earring/${item.earring.id}`} className="block aspect-square overflow-hidden">
                <img
                  src={item.earring.images[0]}
                  alt={item.earring.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <button
                onClick={() => {
                  removeItem(item.earring.id);
                  showToast('Removed from wishlist', 'info');
                }}
                className="absolute top-3 right-3 p-2 bg-white dark:bg-neutral-700 rounded-full shadow-md hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors"
              >
                <X className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
              </button>
              <div className="p-4">
                <Link to={`/earring/${item.earring.id}`}>
                  <h3 className="font-semibold text-neutral-800 dark:text-white group-hover:text-amber-600 transition-colors line-clamp-1">
                    {item.earring.name}
                  </h3>
                </Link>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 capitalize mt-1">
                  {item.earring.material.replace('-', ' ')} | {item.earring.color.replace('-', ' ')}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    ${item.earring.price.toFixed(2)}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(item.earring)}
                    disabled={item.earring.stock === 0}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
