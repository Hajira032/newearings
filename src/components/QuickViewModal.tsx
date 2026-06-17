import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingCart, Star, Minus, Plus } from 'lucide-react';
import { Earring } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import Button from './Button';

interface QuickViewModalProps {
  earring: Earring;
  isOpen: boolean;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ earring, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const isWishlisted = isInWishlist(earring.id);

  if (!isOpen) return null;

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(earring.id);
      showToast('Removed from wishlist', 'info');
    } else {
      addToWishlist(earring);
      showToast('Added to wishlist', 'success');
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(earring);
    }
    showToast(`Added ${quantity} item(s) to cart`, 'success');
    setQuantity(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors z-10"
        >
          <X className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-700">
              <img
                src={earring.images[currentImageIndex]}
                alt={earring.name}
                className="w-full h-full object-cover"
              />
            </div>
            {earring.images.length > 1 && (
              <div className="flex gap-2">
                {earring.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      currentImageIndex === index
                        ? 'border-amber-500'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img
                      src={earring.images[index]}
                      alt={`${earring.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                {earring.name}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(earring.rating)
                          ? 'text-amber-500 fill-current'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {earring.rating} ({earring.reviews.length} reviews)
                </span>
              </div>
            </div>

            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
              ${earring.price.toFixed(2)}
            </p>

            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {earring.description}
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Material</span>
                <p className="font-medium text-neutral-800 dark:text-white capitalize">
                  {earring.material.replace('-', ' ')}
                </p>
              </div>
              <div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Color</span>
                <p className="font-medium text-neutral-800 dark:text-white capitalize">
                  {earring.color.replace('-', ' ')}
                </p>
              </div>
              <div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Shape</span>
                <p className="font-medium text-neutral-800 dark:text-white capitalize">
                  {earring.shape}
                </p>
              </div>
              <div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Size</span>
                <p className="font-medium text-neutral-800 dark:text-white capitalize">
                  {earring.size}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${earring.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {earring.stock > 0 ? `${earring.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            {/* Quantity & Actions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                >
                  <Minus className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                </button>
                <span className="w-12 text-center font-medium text-neutral-800 dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(earring.stock, quantity + 1))}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                >
                  <Plus className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleWishlistToggle}
                className="flex-1"
              >
                <Heart className={`w-5 h-5 mr-2 ${isWishlisted ? 'fill-current text-rose-500' : ''}`} />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </Button>
              <Button
                onClick={handleAddToCart}
                disabled={earring.stock === 0}
                className="flex-1"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>

            <Link
              to={`/earring/${earring.id}`}
              onClick={onClose}
              className="block text-center text-amber-600 hover:text-amber-700 dark:text-amber-400 font-medium"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
