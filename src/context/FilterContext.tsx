import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { FilterOptions, SortOption, Color, Material, Size, Shape } from '../types';

interface FilterState {
  filters: FilterOptions;
  sort: SortOption;
}

type FilterAction =
  | { type: 'SET_PRICE_RANGE'; payload: [number, number] }
  | { type: 'TOGGLE_COLOR'; payload: Color }
  | { type: 'TOGGLE_MATERIAL'; payload: Material }
  | { type: 'TOGGLE_SIZE'; payload: Size }
  | { type: 'TOGGLE_SHAPE'; payload: Shape }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SORT'; payload: SortOption }
  | { type: 'RESET_FILTERS' };

const initialFilters: FilterOptions = {
  priceRange: [0, 2000],
  colors: [],
  materials: [],
  sizes: [],
  shapes: [],
  search: '',
};

const FilterContext = createContext<{
  state: FilterState;
  setPriceRange: (range: [number, number]) => void;
  toggleColor: (color: Color) => void;
  toggleMaterial: (material: Material) => void;
  toggleSize: (size: Size) => void;
  toggleShape: (shape: Shape) => void;
  setSearch: (search: string) => void;
  setSort: (sort: SortOption) => void;
  resetFilters: () => void;
} | null>(null);

const filterReducer = (state: FilterState, action: FilterAction): FilterState => {
  switch (action.type) {
    case 'SET_PRICE_RANGE':
      return { ...state, filters: { ...state.filters, priceRange: action.payload } };
    case 'TOGGLE_COLOR': {
      const colors = state.filters.colors.includes(action.payload)
        ? state.filters.colors.filter((c) => c !== action.payload)
        : [...state.filters.colors, action.payload];
      return { ...state, filters: { ...state.filters, colors } };
    }
    case 'TOGGLE_MATERIAL': {
      const materials = state.filters.materials.includes(action.payload)
        ? state.filters.materials.filter((m) => m !== action.payload)
        : [...state.filters.materials, action.payload];
      return { ...state, filters: { ...state.filters, materials } };
    }
    case 'TOGGLE_SIZE': {
      const sizes = state.filters.sizes.includes(action.payload)
        ? state.filters.sizes.filter((s) => s !== action.payload)
        : [...state.filters.sizes, action.payload];
      return { ...state, filters: { ...state.filters, sizes } };
    }
    case 'TOGGLE_SHAPE': {
      const shapes = state.filters.shapes.includes(action.payload)
        ? state.filters.shapes.filter((s) => s !== action.payload)
        : [...state.filters.shapes, action.payload];
      return { ...state, filters: { ...state.filters, shapes } };
    }
    case 'SET_SEARCH':
      return { ...state, filters: { ...state.filters, search: action.payload } };
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    case 'RESET_FILTERS':
      return { filters: initialFilters, sort: 'newest' };
    default:
      return state;
  }
};

export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(filterReducer, {
    filters: initialFilters,
    sort: 'newest',
  });

  const setPriceRange = (range: [number, number]) => {
    dispatch({ type: 'SET_PRICE_RANGE', payload: range });
  };

  const toggleColor = (color: Color) => {
    dispatch({ type: 'TOGGLE_COLOR', payload: color });
  };

  const toggleMaterial = (material: Material) => {
    dispatch({ type: 'TOGGLE_MATERIAL', payload: material });
  };

  const toggleSize = (size: Size) => {
    dispatch({ type: 'TOGGLE_SIZE', payload: size });
  };

  const toggleShape = (shape: Shape) => {
    dispatch({ type: 'TOGGLE_SHAPE', payload: shape });
  };

  const setSearch = (search: string) => {
    dispatch({ type: 'SET_SEARCH', payload: search });
  };

  const setSort = (sort: SortOption) => {
    dispatch({ type: 'SET_SORT', payload: sort });
  };

  const resetFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  return (
    <FilterContext.Provider
      value={{
        state,
        setPriceRange,
        toggleColor,
        toggleMaterial,
        toggleSize,
        toggleShape,
        setSearch,
        setSort,
        resetFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
};
