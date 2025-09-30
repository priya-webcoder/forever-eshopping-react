import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Orders = () => {
  const { products, currency } = useContext(ShopContext);

  return (
    <div className="w-full">
      {/* Title */}
      <div className="text-center my-10">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {/* Orders List */}
      <div className="max-w-6xl mx-auto grid gap-6 px-4">
        {products.slice(1, 4).map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-2xl transition-shadow"
          >
            {/* Left Section: Image + Info */}
            <div className="flex gap-6">
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-lg border"
              />
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {item.name}
                </p>
                <div className="text-sm text-gray-600 mt-1 space-y-1">
                  <p>
                    <span className="font-medium">{currency}</span>
                    {item.price}
                  </p>
                  <p>
                    Quantity: <span className="font-medium">1</span>
                  </p>
                  <p>
                    Size: <span className="font-medium">M</span>
                  </p>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Date: <span className="font-medium">25 Oct, 2025</span>
                </p>
              </div>
            </div>

            {/* Right Section: Status + Button */}
            <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end gap-2">
              <p className="text-sm text-green-600 font-medium">
                ✅ Ready to ship
              </p>
              <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-colors">
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
