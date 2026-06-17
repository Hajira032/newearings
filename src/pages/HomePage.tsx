import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Shield, Heart } from 'lucide-react';
import { earrings, categories } from '../data/earrings';
import EarringCard from '../components/EarringCard';
import Button from '../components/Button';

interface HomePageProps {
  onQuickView: (earring: typeof earrings[0]) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onQuickView }) => {
  const featuredEarrings = earrings.filter((e) => e.featured).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=1260')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-xl space-y-6">
            <div className="flex items-center gap-2 text-amber-400">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wider uppercase">New Collection 2024</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white leading-tight">
              Exquisite Craftsmanship for Every Moment
            </h1>
            <p className="text-lg text-neutral-200 leading-relaxed">
              Discover our handpicked collection of elegant earrings, designed to make every occasion special. From timeless classics to contemporary designs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button size="lg" className="group">
                  Shop Collection
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/shop?category=new">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-neutral-900">
                  New Arrivals
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-sm">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-full">
                <Truck className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 dark:text-white">Free Shipping</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-sm">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-full">
                <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 dark:text-white">Secure Payment</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-sm">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-full">
                <Heart className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 dark:text-white">Satisfaction Guaranteed</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 dark:text-white mb-4">
              Shop by Category
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Find the perfect style for every occasion
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group relative aspect-square rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 dark:text-white mb-2">
                Featured Collection
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                Handpicked favorites from our latest arrivals
              </p>
            </div>
            <Link to="/shop?featured=true">
              <Button variant="outline" className="hidden sm:flex items-center gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEarrings.map((earring) => (
              <EarringCard key={earring.id} earring={earring} onQuickView={onQuickView} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/shop?featured=true">
              <Button variant="outline" className="inline-flex items-center gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                Customize Your Perfect Pair
              </h2>
              <p className="text-amber-100 text-lg leading-relaxed">
                Create your dream earrings with our customization options. Choose from various shapes, materials, and colors to design a unique piece that reflects your style.
              </p>
              <Link to="/customize">
                <Button
                  size="lg"
                  className="bg-white text-amber-600 hover:bg-neutral-100"
                >
                  Start Customizing
                </Button>
              </Link>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative w-72 h-72">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl" />
                <img
                  src="https://images.pexels.com/photos/6940483/pexels-photo-6940483.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Custom earrings"
                  className="relative w-full h-full object-cover rounded-full shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1191533/pexels-photo-1191533.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Artisan crafting jewelry"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-serif font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 dark:text-white">
                Crafted with Passion and Precision
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Each piece in our collection is meticulously crafted by skilled artisans who bring decades of experience and passion to their work. We source only the finest materials to ensure every earring meets our exacting standards of quality and beauty.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-amber-100 dark:bg-amber-900/30 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white">Premium Materials</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      We use only ethically sourced, high-quality metals and gemstones
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-amber-100 dark:bg-amber-900/30 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white">Expert Craftsmanship</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Each piece is handcrafted with meticulous attention to detail
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-amber-100 dark:bg-amber-900/30 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white">Timeless Design</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Classic styles that never go out of fashion
                    </p>
                  </div>
                </li>
              </ul>
              <Link to="/about">
                <Button variant="outline">Learn More About Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
