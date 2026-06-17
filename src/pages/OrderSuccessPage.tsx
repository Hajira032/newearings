import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag } from 'lucide-react';
import Button from '../components/Button';

const OrderSuccessPage: React.FC = () => {
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-24 h-24 mx-auto mb-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center animate-bounce-slow">
          <CheckCircle className="w-12 h-12 text-emerald-500" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-neutral-800 dark:text-white mb-4">
          Order Placed Successfully!
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mb-6">
          Thank you for your purchase. Your order has been confirmed and will be shipped soon.
        </p>
        <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm mb-6">
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Order Number</p>
          <p className="text-lg font-bold text-neutral-800 dark:text-white">{orderNumber}</p>
        </div>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
          A confirmation email has been sent to your email address.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/shop" className="flex-1">
            <Button className="w-full">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Continue Shopping
            </Button>
          </Link>
          <Link to="/" className="flex-1">
            <Button variant="outline" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
