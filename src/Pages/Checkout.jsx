import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { useTheme } from '../context/ThemeContext';
import HeadingPara from '@/components/HeadingPara.jsx';

export default function Checkout({ cart = [] }) {
  const { darkMode } = useTheme();
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    deliveryInstructions: '',
    paymentMethod: 'credit_card',
  });

  // Safe Navigation handling via Side-Effect Effect Hook
  useEffect(() => {
    if (cart.length === 0 && !orderPlaced) {
      navigate('/menu', { replace: true });
    }
  }, [cart, orderPlaced, navigate]);

  // Derived Values
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const deliveryFee = cart.length > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = Math.random().toString(36).substring(2, 11).toUpperCase();
      setOrderId(generatedId);
      setIsSubmitting(false);
      setOrderPlaced(true);
      clearCart();
    }, 1200);
  };

  if (cart.length === 0 && !orderPlaced) {
    return null;
  }

  // --- Confirmation UI ---
  if (orderPlaced) {
    return (
      <div className={`min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className="max-w-2xl mx-auto mt-10">
          <div className={`p-8 rounded-2xl border text-center shadow-xl ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100  mb-6">
              <svg className="h-8 w-8 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-extrabold tracking-tight">Order Confirmed!</h2>
            <p className="mt-2 text-base text-gray-500   ">
              Thank you for your purchase, <span className="font-semibold text-amber-500">{formData.firstName}</span>.
            </p>

            <div className={`my-6 p-4 rounded-xl border text-left text-sm ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500   ">Order ID</span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{orderId}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500   ">Payment Method</span>
                <span className="capitalize font-medium">{formData.paymentMethod.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500   ">Delivery Address</span>
                <span className="font-medium truncate max-w-[200px]">{formData.address}, {formData.city}</span>
              </div>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 border border-transparent text-base font-medium rounded-xl text-white bg-amber-600 hover:bg-amber-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 shadow-lg shadow-amber-600/20"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- Style Dynamic Classes ---
  const inputBase = `w-full rounded-xl border px-5 py-4 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
    darkMode 
      ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500 focus:ring-offset-gray-950' 
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 shadow-sm'
  }`;

  const labelBase = `block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className={`min-h-screen py-20 px-4 sm:px-6 lg:px-8 transition-colors ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <HeadingPara title="Checkout" dark={darkMode} />

        <form onSubmit={handleSubmit} className="mt-8 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:items-start">
          {/* Main Delivery Form Input */}
          <section className="lg:col-span-7 space-y-6">
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-sm ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200/80'}`}>
              <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                1. Delivery Details
              </h2>

              <div className="grid grid-cols-1 gap-y-5 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelBase}>First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    autoComplete="given-name"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="John"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className={labelBase}>Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    autoComplete="family-name"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="Doe"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelBase}>Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="phone" className={labelBase}>Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="address" className={labelBase}>Street Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="Flat / House No., Street, Area"
                  />
                </div>

                <div>
                  <label htmlFor="city" className={labelBase}>City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="Noida"
                  />
                </div>

                <div>
                  <label htmlFor="zipCode" className={labelBase}>Postal Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    autoComplete="postal-code"
                    required
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="201301"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="deliveryInstructions" className={labelBase}>Delivery Instructions (Optional)</label>
                  <textarea
                    id="deliveryInstructions"
                    name="deliveryInstructions"
                    rows={2}
                    value={formData.deliveryInstructions}
                    onChange={handleChange}
                    className={`${inputBase} resize-none`}
                    placeholder="Leave at front door, ring doorbell..."
                  />
                </div>
              </div>
            </div>

            {/* Payment Options Selection */}
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-sm ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200/80'}`}>
              <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                2. Payment Method
              </h2>
              <div className="space-y-3">
                {[
                  { id: 'credit_card', label: 'Credit / Debit Card' },
                  { id: 'cash', label: 'Cash on Delivery (COD)' }
                ].map((method) => (
                  <label
                    key={method.id}
                    htmlFor={method.id}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      formData.paymentMethod === method.id
                        ? 'border-amber-500 ring-1 ring-amber-500 bg-amber-500/5'
                        : darkMode ? 'border-gray-800 hover:border-gray-700' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        id={method.id}
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                      />
                      <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                        {method.label}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </section>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 mt-8 lg:mt-0 lg:sticky lg:top-8">
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-sm ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200/80'}`}>
              <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Order Summary
              </h2>

              <ul className="divide-y divide-gray-200 dark:divide-gray-800 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={item.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-800"
                      />
                      <div className="min-w-0">
                        <h3 className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.name}
                        </h3>
                        <p className="text-xs text-stone-600 ">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-semibold flex-shrink-0 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 ">
                  <span>Estimated Tax (10%)</span>
                  <span className="font-medium text-gray-900 dark:text-white">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 ">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-gray-900 dark:text-white">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-800 pt-3 flex justify-between items-baseline">
                  <span className="text-base font-bold text-gray-900 dark:text-white">Total Amount</span>
                  <span className="text-xl font-extrabold text-amber-600 dark:amber-400">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`mt-6 w-full flex items-center justify-center py-3.5 px-4 rounded-xl font-semibold text-white bg-amber-600 hover:bg-amber-700 transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-lg shadow-amber-600/20 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing Order...
                  </span>
                ) : (
                  `Pay & Place Order (₹${total.toFixed(2)})`
                )}
              </button>

              <div className="mt-4 text-center">
                <Link
                  to="/cart"
                  className="text-xs font-medium text-amber-600 hover:text-amber-500 dark:text-amber-400 transition-colors inline-flex items-center gap-1"
                >
                  ← Edit Cart Items
                </Link>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}