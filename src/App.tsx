import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext';
import { FilterProvider } from './context/FilterContext';
import { ToastProvider } from './context/ToastContext';
import { Earring } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import QuickViewModal from './components/QuickViewModal';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import EarringDetailPage from './pages/EarringDetailPage';
import CustomizePage from './pages/CustomizePage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';

function App() {
  const [quickViewEarring, setQuickViewEarring] = useState<Earring | null>(null);

  const handleQuickView = (earring: Earring) => {
    setQuickViewEarring(earring);
  };

  const closeQuickView = () => {
    setQuickViewEarring(null);
  };

  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>
            <WishlistProvider>
              <FilterProvider>
                <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
                  <Navbar />
                  <main>
                    <Routes>
                      <Route path="/" element={<HomePage onQuickView={handleQuickView} />} />
                      <Route path="/shop" element={<ShopPage onQuickView={handleQuickView} />} />
                      <Route path="/earring/:id" element={<EarringDetailPage onQuickView={handleQuickView} />} />
                      <Route path="/customize/:id" element={<CustomizePage />} />
                      <Route path="/customize" element={<CustomizePage />} />
                      <Route path="/wishlist" element={<WishlistPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/order-success" element={<OrderSuccessPage />} />
                    </Routes>
                  </main>
                  <Footer />
                  <ToastContainer />
                  {quickViewEarring && (
                    <QuickViewModal
                      earring={quickViewEarring}
                      isOpen={!!quickViewEarring}
                      onClose={closeQuickView}
                    />
                  )}
                </div>
              </FilterProvider>
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
