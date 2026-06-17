import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, ChevronDown, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { ShippingAddress, PaymentMethod } from '../types';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>({
    type: 'card',
    details: {
      cardNumber: '',
      cardName: '',
      cardExpiry: '',
      cardCvv: '',
    },
  });

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-4">No items in cart</h2>
          <Link to="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = state.total;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    field: keyof ShippingAddress
  ) => {
    setShippingAddress((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handlePaymentChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: string
  ) => {
    setPaymentMethod((prev) => ({
      ...prev,
      details: { ...prev.details, [field]: e.target.value },
    }));
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-6 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-amber-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <h1 className="text-3xl font-serif font-bold text-neutral-800 dark:text-white mb-8">
          Checkout
        </h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {(['shipping', 'payment', 'review'] as const).map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                    step === s || (s === 'shipping' && (step === 'payment' || step === 'review')) ||
                    (s === 'payment' && step === 'review')
                      ? 'bg-amber-600 text-white'
                      : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {i + 1}
                </div>
                <span className="text-sm font-medium text-neutral-800 dark:text-white capitalize hidden sm:block">
                  {s}
                </span>
              </div>
              {i < 2 && (
                <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700 mx-4" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {/* Shipping Address */}
            {step === 'shipping' && (
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-neutral-800 dark:text-white mb-6">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.fullName}
                      onChange={(e) => handleInputChange(e, 'fullName')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={shippingAddress.email}
                      onChange={(e) => handleInputChange(e, 'email')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={shippingAddress.phone}
                      onChange={(e) => handleInputChange(e, 'phone')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      Address *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.address}
                      onChange={(e) => handleInputChange(e, 'address')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => handleInputChange(e, 'city')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.state}
                      onChange={(e) => handleInputChange(e, 'state')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.zipCode}
                      onChange={(e) => handleInputChange(e, 'zipCode')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                      Country *
                    </label>
                    <select
                      value={shippingAddress.country}
                      onChange={(e) => handleInputChange(e, 'country')}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                    </select>
                  </div>
                </div>
                <Button
                  onClick={() => setStep('payment')}
                  className="w-full mt-6"
                  size="lg"
                >
                  Continue to Payment
                </Button>
              </div>
            )}

            {/* Payment Method */}
            {step === 'payment' && (
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-neutral-800 dark:text-white mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  {/* Payment Type Selection */}
                  <div className="grid grid-cols-3 gap-4">
                    {(['card', 'upi', 'cod'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setPaymentMethod((prev) => ({ ...prev, type }))}
                        className={`p-4 border-2 rounded-xl transition-all ${
                          paymentMethod.type === type
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                            : 'border-neutral-200 dark:border-neutral-700 hover:border-amber-300'
                        }`}
                      >
                        <CreditCard className="w-6 h-6 mx-auto mb-2 text-neutral-600 dark:text-neutral-400" />
                        <span className="text-sm font-medium text-neutral-800 dark:text-white capitalize">
                          {type === 'card' ? 'Card' : type === 'upi' ? 'UPI' : 'Cash on Delivery'}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Card Details */}
                  {paymentMethod.type === 'card' && (
                    <div className="space-y-4 mt-6 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                      <div>
                        <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={paymentMethod.details?.cardNumber || ''}
                          onChange={(e) => handlePaymentChange(e, 'cardNumber')}
                          className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                          Name on Card
                        </label>
                        <input
                          type="text"
                          value={paymentMethod.details?.cardName || ''}
                          onChange={(e) => handlePaymentChange(e, 'cardName')}
                          className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={paymentMethod.details?.cardExpiry || ''}
                            onChange={(e) => handlePaymentChange(e, 'cardExpiry')}
                            className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                            CVV
                          </label>
                          <input
                            type="text"
                            placeholder="123"
                            value={paymentMethod.details?.cardCvv || ''}
                            onChange={(e) => handlePaymentChange(e, 'cardCvv')}
                            className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI */}
                  {paymentMethod.type === 'upi' && (
                    <div className="mt-6 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                      <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        placeholder="yourname@upi"
                        value={paymentMethod.details?.upiId || ''}
                        onChange={(e) => handlePaymentChange(e, 'upiId')}
                        className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  )}

                  {/* COD */}
                  {paymentMethod.type === 'cod' && (
                    <div className="mt-6 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-600 dark:text-neutral-400">
                      <p>Pay with cash when your order is delivered. A confirmation call may be made for verification.</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 mt-6">
                  <Button variant="outline" onClick={() => setStep('shipping')} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => setStep('review')} className="flex-1" size="lg">
                    Review Order
                  </Button>
                </div>
              </div>
            )}

            {/* Review Order */}
            {step === 'review' && (
              <div className="space-y-4">
                {/* Shipping Summary */}
                <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-neutral-800 dark:text-white">Shipping Address</h3>
                    <button
                      onClick={() => setStep('shipping')}
                      className="text-sm text-amber-600 hover:text-amber-700"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {shippingAddress.fullName}<br />
                    {shippingAddress.address}<br />
                    {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                    {shippingAddress.country}
                  </p>
                </div>

                {/* Payment Summary */}
                <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-neutral-800 dark:text-white">Payment Method</h3>
                    <button
                      onClick={() => setStep('payment')}
                      className="text-sm text-amber-600 hover:text-amber-700"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 capitalize">
                    {paymentMethod.type === 'card' && `Card ending in ${paymentMethod.details?.cardNumber?.slice(-4) || '****'}`}
                    {paymentMethod.type === 'upi' && `UPI: ${paymentMethod.details?.upiId || 'yourname@upi'}`}
                    {paymentMethod.type === 'cod' && 'Cash on Delivery'}
                  </p>
                </div>

                {/* Order Items */}
                <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
                  <h3 className="font-semibold text-neutral-800 dark:text-white mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {state.items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.earring.images[0]}
                          alt={item.earring.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-neutral-800 dark:text-white">{item.earring.name}</p>
                          <p className="text-sm text-neutral-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-amber-600">
                          ${((item.earring.price + (item.customization?.priceAdjustment || 0)) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep('payment')} className="flex-1">
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    isLoading={isProcessing}
                    className="flex-1"
                    size="lg"
                  >
                    Place Order
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">
                Order Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Subtotal ({state.items.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex justify-between text-lg font-bold text-neutral-800 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
