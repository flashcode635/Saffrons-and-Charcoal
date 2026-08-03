import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { useTheme } from '../context/ThemeContext';

export default function Checkout({ cart }) {
  const { darkMode } = useTheme();
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    deliveryInstructions: '',
    paymentMethod: 'credit_card',
  });

  // Calculate order summary
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const deliveryFee = 2.99;
  const total = subtotal + tax + deliveryFee;

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Order submitted:', { ...formData, items: cart, total });
      setIsSubmitting(false);
      setOrderPlaced(true);
      clearCart();
    }, 1500);
  };

  // If cart is empty, redirect to menu
  if (cart.length === 0 && !orderPlaced) {
    navigate('/menu');
    return null;
  }

  // Order confirmation screen
  if (orderPlaced) {
    return (
      <div className={`min-h-screen  py-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className={`text-center p-8 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="flex justify-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <svg
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <h2 className={`mt-4 text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Order Confirmed!
              </h2>
              <p className={`mt-2 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Thank you for your order, {formData.firstName}!
              </p>
              <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Your order has been placed and is being prepared. You'll receive a confirmation email shortly.
              </p>
              <div className="mt-8">
                <Link
                  to="/menu"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                >
                  Back to Menu
                </Link>
              </div>
              <div className="mt-6">
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Order ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen  py-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <h2 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                Delivery Information
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      First name *
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lastName" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Last name *
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email address *
                    </label>
                    <div className="mt-1">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Phone number *
                    </label>
                    <div className="mt-1">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Address *
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="address"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="city" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      City *
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="zipCode" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      ZIP / Postal code *
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        required
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="deliveryInstructions" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Delivery instructions (optional)
                    </label>
                    <div className="mt-1">
                      <textarea
                        id="deliveryInstructions"
                        name="deliveryInstructions"
                        rows={3}
                        value={formData.deliveryInstructions}
                        onChange={handleChange}
                        className={`block w-full rounded-md ${
                          darkMode
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'border-gray-300 text-gray-900'
                        } shadow-sm focus:ring-amber-500 focus:border-amber-500`}
                        placeholder="Any special instructions for delivery"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Payment method
                    </label>
                    <div className="mt-1">
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <input
                            id="credit_card"
                            name="paymentMethod"
                            type="radio"
                            value="credit_card"
                            checked={formData.paymentMethod === 'credit_card'}
                            onChange={handleChange}
                            className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                          />
                          <label htmlFor="credit_card" className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Credit card
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            id="cash"
                            name="paymentMethod"
                            type="radio"
                            value="cash"
                            checked={formData.paymentMethod === 'cash'}
                            onChange={handleChange}
                            className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                          />
                          <label htmlFor="cash" className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Cash on delivery
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <Link
                    to="/cart"
                    className={`text-sm font-medium ${
                      darkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-500'
                    }`}
                  >
                    &larr; Back to cart
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow rounded-lg p-6`}>
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                Order Summary
              </h2>

              <div className="flow-root">
                <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
                  {cart.map((item) => (
                    <li key={item.id} className="py-4 flex">
                      <div className="flex-shrink-0 h-20 w-20 rounded-md overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="ml-4 flex-1 flex flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                            <h3>{item.name}</h3>
                            <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Qty {item.quantity}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 py-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-base font-medium">
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Subtotal</p>
                    <p className={darkMode ? 'text-white' : 'text-gray-900'}>${subtotal.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-base font-medium">
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Tax</p>
                    <p className={darkMode ? 'text-white' : 'text-gray-900'}>${tax.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-base font-medium">
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Delivery Fee</p>
                    <p className={darkMode ? 'text-white' : 'text-gray-900'}>${deliveryFee.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                    <p className={darkMode ? 'text-white' : 'text-gray-900'}>Total</p>
                    <p className={darkMode ? 'text-white' : 'text-gray-900'}>${total.toFixed(2)}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 ${
                      isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      `Place Order ($${total.toFixed(2)})`
                    )}
                  </button>
                </div>

                <div className="mt-4 text-center text-sm">
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                    or{' '}
                    <Link
                      to="/menu"
                      className={`font-medium ${
                        darkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-500'
                      }`}
                    >
                      Continue Shopping
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
