import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { WishlistItem, Earring } from '../types';

interface WishlistState {
  items: WishlistItem[];
}

type WishlistAction =
  | { type: 'ADD_ITEM'; payload: Earring }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'LOAD_WISHLIST'; payload: WishlistItem[] };

const WishlistContext = createContext<{
  state: WishlistState;
  addItem: (earring: Earring) => void;
  removeItem: (earringId: string) => void;
  isInWishlist: (earringId: string) => boolean;
} | null>(null);

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      if (state.items.some((item) => item.earring.id === action.payload.id)) {
        return state;
      }
      const newItem: WishlistItem = {
        id: `wishlist-${action.payload.id}-${Date.now()}`,
        earring: action.payload,
        addedAt: new Date().toISOString(),
      };
      return { items: [...state.items, newItem] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((item) => item.earring.id !== action.payload) };
    case 'LOAD_WISHLIST':
      return { items: action.payload };
    default:
      return state;
  }
};

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  useEffect(() => {
    const savedWishlist = localStorage.getItem('earring-shop-wishlist');
    if (savedWishlist) {
      dispatch({ type: 'LOAD_WISHLIST', payload: JSON.parse(savedWishlist) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('earring-shop-wishlist', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (earring: Earring) => {
    dispatch({ type: 'ADD_ITEM', payload: earring });
  };

  const removeItem = (earringId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: earringId });
  };

  const isInWishlist = (earringId: string) => {
    return state.items.some((item) => item.earring.id === earringId);
  };

  return (
    <WishlistContext.Provider value={{ state, addItem, removeItem, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
