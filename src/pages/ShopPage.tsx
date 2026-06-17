import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Grid, List, ChevronDown } from 'lucide-react';
import { earrings } from '../data/earrings';
import { useFilter } from '../context/FilterContext';
import EarringCard from '../components/EarringCard';
import FilterSidebar from '../components/FilterSidebar';
import { EarringCardSkeleton } from '../components/Skeleton';
import { SortOption } from '../types';

interface ShopPageProps {
  onQuickView: (earring: typeof earrings[0]) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onQuickView }) => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const { state, setSort } = useFilter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(false);

  const filteredAndSortedEarrings = useMemo(() => {
    let result = [...earrings];

    // Category filter
    if (category) {
      result = result.filter((e) => e.category === category);
    }

    // Price filter
    result = result.filter(
      (e) =>
        e.price >= state.filters.priceRange[0] &&
        e.price <= state.filters.priceRange[1]
    );

    // Color filter
    if (state.filters.colors.length > 0) {
      result = result.filter((e) => state.filters.colors.includes(e.color));
    }

    // Material filter
    if (state.filters.materials.length > 0) {
      result = result.filter((e) => state.filters.materials.includes(e.material));
    }

    // Size filter
    if (state.filters.sizes.length > 0) {
      result = result.filter((e) => state.filters.sizes.includes(e.size));
    }

    // Shape filter
    if (state.filters.shapes.length > 0) {
      result = result.filter((e) => state.filters.shapes.includes(e.shape));
    }

    // Search filter
    if (state.filters.search) {
      const search = state.filters.search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(search) ||
          e.description.toLowerCase().includes(search) ||
          e.material.toLowerCase().includes(search) ||
          e.color.toLowerCase().includes(search)
      );
    }

    // Sort
    switch (state.sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        break;
    }

    return result;
  }, [category, state]);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-neutral-800 dark:text-white">
              {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Earrings'}
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">
              {filteredAndSortedEarrings.length} products found
            </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={state.sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none pl-4 pr-10 py-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            </div>
            {/* View Toggle */}
            <div className="hidden sm:flex items-center border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${
                  viewMode === 'grid'
                    ? 'bg-amber-600 text-white'
                    : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${
                  viewMode === 'list'
                    ? 'bg-amber-600 text-white'
                    : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            {/* Filter Toggle - Mobile */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-white lg:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filter Sidebar - Desktop */}
          <div className="hidden lg:block">
            <FilterSidebar isOpen={true} onClose={() => {}} />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <EarringCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredAndSortedEarrings.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                  No products found matching your criteria.
                </p>
                <p className="text-neutral-500 dark:text-neutral-500 mt-2">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filteredAndSortedEarrings.map((earring) => (
                  <EarringCard key={earring.id} earring={earring} onQuickView={onQuickView} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filter Sidebar */}
        <FilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
      </div>
    </div>
  );
};

export default ShopPage;
