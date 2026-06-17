import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Minus, Plus, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { earrings } from '../data/earrings';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import { EarringCardSkeleton } from '../components/Skeleton';
import EarringCard from '../components/EarringCard';

const EarringDetailPage: React.FC<{ onQuickView: (earring: typeof earrings[0]) => void }> = ({ onQuickView }) => {
  const { id } = useParams<{ id: string }>();
  const earring = earrings.find((e) => e.id === id);
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  if (!earring) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-4">
            Product Not Found
          </h2>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(earring.id);
  const relatedEarrings = earrings
    .filter((e) => e.id !== id && (e.category === earring.category || e.material === earring.material))
    .slice(0, 4);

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
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % earring.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + earring.images.length) % earring.images.length);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-6">
          <Link to="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-amber-600">Shop</Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-white">{earring.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-neutral-800">
              <img
                src={earring.images[currentImageIndex]}
                alt={earring.name}
                className="w-full h-full object-cover"
              />
              {earring.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              {earring.stock > 0 && earring.stock < 10 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-white text-sm font-semibold rounded-full">
                  Only {earring.stock} left
                </span>
              )}
            </div>
            {earring.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {earring.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      currentImageIndex === index
                        ? 'border-amber-500 scale-105'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${earring.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 dark:text-white">
                {earring.name}
              </h1>
              <div className="flex items-center gap-3 mt-3">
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
                  {earring.rating.toFixed(1)} ({earring.reviews.length} reviews)
                </span>
              </div>
            </div>

            <p className="text-4xl font-bold text-amber-600 dark:text-amber-400">
              ${earring.price.toFixed(2)}
            </p>

            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-lg">
              {earring.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-white dark:bg-neutral-800 rounded-xl">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Material</span>
                <p className="font-semibold text-neutral-800 dark:text-white capitalize mt-1">
                  {earring.material.replace('-', ' ')}
                </p>
              </div>
              <div className="p-4 bg-white dark:bg-neutral-800 rounded-xl">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Color</span>
                <p className="font-semibold text-neutral-800 dark:text-white capitalize mt-1">
                  {earring.color.replace('-', ' ')}
                </p>
              </div>
              <div className="p-4 bg-white dark:bg-neutral-800 rounded-xl">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Shape</span>
                <p className="font-semibold text-neutral-800 dark:text-white capitalize mt-1">
                  {earring.shape}
                </p>
              </div>
              <div className="p-4 bg-white dark:bg-neutral-800 rounded-xl">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Size</span>
                <p className="font-semibold text-neutral-800 dark:text-white capitalize mt-1">
                  {earring.size}
                </p>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                earring.stock > 0
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                  : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${earring.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                <span className="text-sm font-medium">
                  {earring.stock > 0 ? `In Stock (${earring.stock} available)` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Quantity:</span>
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
                    disabled={quantity >= earring.stock}
                    className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleWishlistToggle}
                  className="flex-1"
                >
                  <Heart className={`w-5 h-5 mr-2 ${isWishlisted ? 'fill-current text-rose-500' : ''}`} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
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

              <Link to={`/customize/${earring.id}`} className="block">
                <Button variant="secondary" className="w-full">
                  Customize This Design
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
                <Check className="w-5 h-5 text-emerald-500" />
                <span>Free shipping on orders over $100</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
                <Check className="w-5 h-5 text-emerald-500" />
                <span>30-day return policy</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
                <Check className="w-5 h-5 text-emerald-500" />
                <span>Authenticity guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-8 border-b border-neutral-200 dark:border-neutral-700">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 font-medium transition-colors ${
                activeTab === 'description'
                  ? 'text-amber-600 border-b-2 border-amber-600'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 font-medium transition-colors ${
                activeTab === 'reviews'
                  ? 'text-amber-600 border-b-2 border-amber-600'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white'
              }`}
            >
              Reviews ({earring.reviews.length})
            </button>
          </div>

          <div className="py-8">
            {activeTab === 'description' ? (
              <div className="space-y-4 text-neutral-600 dark:text-neutral-400 max-w-3xl">
                <p className="text-lg leading-relaxed">{earring.description}</p>
                <p>
                  Each piece in our collection is meticulously crafted with attention to detail. The {earring.material.replace('-', ' ')} construction ensures durability while maintaining an elegant appearance that will last for years to come.
                </p>
                <h3 className="text-lg font-semibold text-neutral-800 dark:text-white pt-4">Care Instructions</h3>
                <p>
                  To maintain the beauty of your earrings, store them in a cool, dry place away from direct sunlight. Clean gently with a soft cloth after each wear. Avoid contact with harsh chemicals, perfumes, and lotions.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {earring.reviews.length === 0 ? (
                  <p className="text-neutral-600 dark:text-neutral-400">No reviews yet. Be the first to review this product!</p>
                ) : (
                  earring.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-6 bg-white dark:bg-neutral-800 rounded-xl"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'text-amber-500 fill-current'
                                  : 'text-neutral-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-neutral-800 dark:text-white">
                          {review.userName}
                        </span>
                        <span className="text-sm text-neutral-500">{review.date}</span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-400">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedEarrings.length > 0 && (
          <div className="mt-16 pb-16">
            <h2 className="text-2xl font-serif font-bold text-neutral-800 dark:text-white mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedEarrings.map((e) => (
                <EarringCard key={e.id} earring={e} onQuickView={onQuickView} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EarringDetailPage;
