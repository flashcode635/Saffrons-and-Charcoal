import React from 'react';
import { Link } from 'react-router-dom';

import { FiShoppingCart } from "react-icons/fi";
import HeadingPara from "@/components/HeadingPara.jsx";

export default function Cart({ cart, removeFromCart, updateQuantity }) {


  // Calculate subtotal
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Calculate tax (assuming 10% tax rate)
  const tax = subtotal * 0.1;
  
  // Calculate total
  const total = subtotal + tax;
  
  // Handle quantity change
  const handleQuantityChange = (itemId, newQuantity) => {
    const parsedQuantity = parseInt(newQuantity, 10);
    if (!isNaN(parsedQuantity) && parsedQuantity > 0) {
      updateQuantity(itemId, parsedQuantity);
    }
  };
  // empty cart
  if (cart.length === 0) {
    return (
      <div className={`min-h-screen  py-12 bg-orange-800/4 `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center flex justify-center items-center flex-col pt-10 gap-3 ">
            {/*<svg*/}
            {/*  className="mx-auto h-12 w-12 text-gray-400"*/}
            {/*  fill="none"*/}
            {/*  viewBox="0 0 24 24"*/}
            {/*  stroke="currentColor"*/}
            {/*  aria-hidden="true"*/}
            {/*>*/}
            {/*  <path*/}
            {/*    strokeLinecap="round"*/}
            {/*    strokeLinejoin="round"*/}
            {/*    strokeWidth={2}*/}
            {/*    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"*/}
            {/*  />*/}
            {/*</svg>*/}
          <FiShoppingCart className={`text-gray-400 size-16`} />
            <h2 className={`text-lg font-medium text-black`}>
              Your cart is empty
            </h2>
            <p className={`text-md text-gray-500`}>
              Looks like you haven't added any cuisine to your cart yet.
            </p>
            <div className="mt-2">
              <Link
                to="/menu"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                <svg
                  className="-ml-1 mr-2 h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 1 1 0 001.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                    clipRule="evenodd"
                  />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
else{

  return (
    <div className={`min-h-screen  py-22 bg-orange-50/40`}>
      <HeadingPara title={"Shopping Cart"} >
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:mt-8 lg:items-start">
          {/* Cart items */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {cart.map((item) => (
                  <div
                      key={item.id}
                      className={`flex items-center p-4 rounded-lg bg-white shadow`}
                  >
                    <div className="flex-shrink-0 h-16 w-16 overflow-hidden rounded-md">
                      <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex-1 flex flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium">
                          <h3 className="text-black">
                            {item.name}
                          </h3>
                          <p className={`ml-4  text-black`}>₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className={`mt-1 text-sm text-gray-500`}>
                          {item.category}
                        </p>
                      </div>
                      <div className="flex-1 flex items-end justify-between text-sm">
                        <div className="flex items-center">
                          <label htmlFor={`quantity-${item.id}`} className="sr-only">
                            Quantity
                          </label>
                          <select
                              id={`quantity-${item.id}`}
                              name={`quantity-${item.id}`}
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                              className={`max-w-full rounded-md border border-gray-300 text-gray-700 py-1.5 text-left text-base font-medium leading-5 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 sm:text-sm`}
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <option key={num} value={num}>
                                  {num}
                                </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex">
                          <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className={`font-medium text-amber-600 hover:text-amber-500`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
          </div>

          {/* Order summary */}
          <div className="mt-10 lg:mt-0 lg:col-span-5">
            <div className={`rounded-lg p-6 bg-white shadow`}>
              <h2 className={`text-lg font-medium text-black`}>
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className={`text-sm text-gray-600`}>
                    Subtotal
                  </p>
                  <p className={`text-sm font-medium text-black`}>
                    ₹{subtotal.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <p className={`text-base font-medium text-black`}>
                    Total
                  </p>
                  <p className={`text-base font-medium text-black`}>
                    ₹{total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                    to="/checkout"
                    className="w-full flex justify-center items-center px-0 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                >
                  Checkout
                </Link>
              </div>

              <div className="mt-6 flex justify-center text-sm text-center">
                <p className={`text-gray-500`}>
                  or{' '}
                  <Link
                      to="/menu"
                      className={`font-medium text-amber-600 hover:text-amber-500`}
                  >
                    Continue Shopping
                    <span aria-hidden="true"> &rarr;</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </HeadingPara>
      {/*<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">*/}
      {/*  <div className="max-w-2xl mx-auto lg:max-w-none">*/}
      {/*    <h1 className={`text-3xl font-extrabold text-black mb-8`}>*/}
      {/*      Shopping Cart*/}
      {/*    </h1>*/}

      {/*   */}
      {/*  </div>*/}
      {/*</div>*/}
    </div>
  );
}
}
