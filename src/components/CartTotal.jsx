import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
  const subtotal = getCartAmount();
  const shipping = delivery_fee;
  const total = subtotal === 0 ? 0 : subtotal + shipping;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
      {/* Header */}
      <div className="mb-6">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>

      {/* Price Breakdown */}
      <div className="space-y-4">
        {/* Subtotal */}
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-700 font-medium">Subtotal</span>
          </div>
          <span className="text-gray-900 font-semibold text-lg">
            {currency}
            {subtotal}.00
          </span>
        </div>

        {/* Shipping Fee */}
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-700 font-medium">Shipping Fee</span>
          </div>
          <span className="text-gray-900 font-semibold text-lg">
            {currency}
            {shipping}.00
          </span>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center py-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg px-4 -mx-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
            <span className="text-gray-900 font-bold text-lg">Total</span>
          </div>
          <span className="text-gray-900 font-bold text-xl">
            {currency}
            {total}.00
          </span>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <svg
            className="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>Free shipping on orders over {currency}100</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <svg
            className="w-4 h-4 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Estimated delivery: 2-3 business days</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <svg
            className="w-4 h-4 text-purple-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>30-day return policy</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        disabled={subtotal === 0}
      >
        {subtotal === 0 ? "Add items to cart" : "Proceed to Checkout"}
      </button>

      {/* Security Badge */}
      <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-gray-500">
        <div className="flex items-center space-x-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>Secure Checkout</span>
        </div>
        <div className="flex items-center space-x-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <span>SSL Encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
