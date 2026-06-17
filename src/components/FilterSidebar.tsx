import React from 'react';
import { useFilter } from '../context/FilterContext';
import { X, ChevronDown } from 'lucide-react';
import { customizationOptions } from '../data/earrings';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ isOpen, onClose }) => {
  const { state, setPriceRange, toggleColor, toggleMaterial, toggleSize, toggleShape, resetFilters } = useFilter();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:sticky top-0 lg:top-16 right-0 lg:right-auto h-screen lg:h-auto w-80 lg:w-72 bg-white dark:bg-neutral-800 shadow-xl lg:shadow-none z-50 lg:z-auto transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-700">
          <h2 className="text-lg font-semibold text-neutral-800 dark:text-white">Filters</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={resetFilters}
              className="text-sm text-amber-600 hover:text-amber-700 dark:text-amber-400"
            >
              Reset All
            </button>
            <button
              onClick={onClose}
              className="p-1 lg:hidden hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
            >
              <X className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6 overflow-y-auto h-[calc(100vh-80px)] lg:h-auto">
          {/* Price Range */}
          <div>
            <h3 className="font-medium text-neutral-800 dark:text-white mb-3">Price Range</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={state.filters.priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), state.filters.priceRange[1]])}
                  className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white text-sm"
                  min="0"
                  max={state.filters.priceRange[1]}
                />
                <span className="text-neutral-400">to</span>
                <input
                  type="number"
                  value={state.filters.priceRange[1]}
                  onChange={(e) => setPriceRange([state.filters.priceRange[0], Number(e.target.value)])}
                  className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white text-sm"
                  min={state.filters.priceRange[0]}
                />
              </div>
            </div>
          </div>

          {/* Colors */}
          <div>
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h3 className="font-medium text-neutral-800 dark:text-white">Color</h3>
                <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-wrap gap-2 mt-3">
                {customizationOptions.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => toggleColor(color)}
                    className={`px-3 py-1.5 rounded-full text-sm capitalize transition-colors ${
                      state.filters.colors.includes(color)
                        ? 'bg-amber-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                    }`}
                  >
                    {color.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </details>
          </div>

          {/* Materials */}
          <div>
            <details className="group" open>
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h3 className="font-medium text-neutral-800 dark:text-white">Material</h3>
                <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-wrap gap-2 mt-3">
                {customizationOptions.materials.map((material) => (
                  <button
                    key={material}
                    onClick={() => toggleMaterial(material)}
                    className={`px-3 py-1.5 rounded-full text-sm capitalize transition-colors ${
                      state.filters.materials.includes(material)
                        ? 'bg-amber-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                    }`}
                  >
                    {material.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </details>
          </div>

          {/* Sizes */}
          <div>
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h3 className="font-medium text-neutral-800 dark:text-white">Size</h3>
                <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-wrap gap-2 mt-3">
                {customizationOptions.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`px-3 py-1.5 rounded-full text-sm capitalize transition-colors ${
                      state.filters.sizes.includes(size)
                        ? 'bg-amber-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </details>
          </div>

          {/* Shapes */}
          <div>
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h3 className="font-medium text-neutral-800 dark:text-white">Shape</h3>
                <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-wrap gap-2 mt-3">
                {customizationOptions.shapes.map((shape) => (
                  <button
                    key={shape}
                    onClick={() => toggleShape(shape)}
                    className={`px-3 py-1.5 rounded-full text-sm capitalize transition-colors ${
                      state.filters.shapes.includes(shape)
                        ? 'bg-amber-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                    }`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;
