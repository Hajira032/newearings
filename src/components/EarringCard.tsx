import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Earring } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import Button from './Button';

interface EarringCardProps {
  earring: Earring;
  onQuickView: (earring: Earring) => void;
}

const EarringCard: React.FC<EarringCardProps> = ({ earring, onQuickView }) => {
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isWishlisted = isInWishlist(earring.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(earring.id);
      showToast('Removed from wishlist', 'info');
    } else {
      addToWishlist(earring);
      showToast('Added to wishlist', 'success');
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(earring);
    showToast('Added to cart', 'success');
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(earring);
  };

  return (
    <div
      className="group relative bg-white dark:bg-neutral-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link to={`/earring/${earring.id}`} className="block relative aspect-square overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
        )}
        <img
          src={earring.images[0]}
          alt={earring.name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Overlay Actions */}
        <div
          className={`absolute inset-0 bg-black/20 flex items-center justify-center gap-3 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            onClick={handleQuickView}
            className="p-3 bg-white rounded-full shadow-lg hover:bg-amber-50 transition-colors"
            aria-label="Quick view"
          >
            <Eye className="w-5 h-5 text-neutral-700" />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-3 bg-white rounded-full shadow-lg hover:bg-amber-50 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5 text-neutral-700" />
          </button>
        </div>
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all ${
            isWishlisted
              ? 'bg-rose-500 text-white'
              : 'bg-white text-neutral-600 hover:bg-rose-50 hover:text-rose-500'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        {/* Stock Badge */}
        {earring.stock < 10 && earring.stock > 0 && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
            Low Stock
          </span>
        )}
        {earring.stock === 0 && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-neutral-800 text-white text-xs font-semibold rounded-full">
            Out of Stock
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/earring/${earring.id}`}>
          <h3 className="font-semibold text-neutral-800 dark:text-white group-hover:text-amber-600 transition-colors line-clamp-1">
            {earring.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-4 h-4 text-amber-500 fill-current" />
          <span className="text-sm text-neutral-600 dark:text-neutral-400">
            {earring.rating} ({earring.reviews.length} reviews)
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
            ${earring.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleAddToCart}
            disabled={earring.stock === 0}
            className="text-amber-600 hover:text-amber-700 dark:text-amber-400"
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 text-xs rounded-full capitalize">
            {earring.material}
          </span>
          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 text-xs rounded-full capitalize">
            {earring.shape}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EarringCard;
