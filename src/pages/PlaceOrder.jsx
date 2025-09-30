import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const { navigate } = useContext(ShopContext);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-2 gap-10">
      {/* Left Side: Delivery Info */}
      <div className="bg-white shadow-lg rounded-xl p-8">
        <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <input
            type="text"
            placeholder="First Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <input
          type="email"
          placeholder="Email Address"
          className="w-full mt-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="Street"
          className="w-full mt-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <input
            type="text"
            placeholder="City"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="text"
            placeholder="State"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <input
            type="number"
            placeholder="Zipcode"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="text"
            placeholder="Country"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <input
          type="number"
          placeholder="Phone"
          className="w-full mt-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Right Side: Cart & Payment */}
      <div className="space-y-8">
        {/* Cart Total */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <CartTotal />
        </div>

        {/* Payment Method */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          <div className="mt-6 space-y-4">
            {/* Stripe */}
            <div
              onClick={() => setMethod("stripe")}
              className={`flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:shadow-md transition ${
                method === "stripe" ? "border-indigo-500 bg-indigo-50" : ""
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border ${
                  method === "stripe" ? "bg-indigo-500 border-indigo-500" : ""
                }`}
              ></div>
              <img src={assets.stripe_logo} alt="Stripe" className="h-6" />
            </div>

            {/* Razorpay */}
            <div
              onClick={() => setMethod("razorpay")}
              className={`flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:shadow-md transition ${
                method === "razorpay" ? "border-indigo-500 bg-indigo-50" : ""
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border ${
                  method === "razorpay" ? "bg-indigo-500 border-indigo-500" : ""
                }`}
              ></div>
              <img src={assets.razorpay_logo} alt="Razorpay" className="h-6" />
            </div>

            {/* COD */}
            <div
              onClick={() => setMethod("cod")}
              className={`flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:shadow-md transition ${
                method === "cod" ? "border-indigo-500 bg-indigo-50" : ""
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border ${
                  method === "cod" ? "bg-indigo-500 border-indigo-500" : ""
                }`}
              ></div>
              <p className="font-medium">Cash on Delivery</p>
            </div>
          </div>
        </div>

        {/* Place Order Button */}
        <div className="text-right">
          <button
            onClick={() => navigate("/orders")}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
