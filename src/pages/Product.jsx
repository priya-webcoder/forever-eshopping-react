import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductData(foundProduct);
      setImage(foundProduct.image[0]);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId]);

  return productData ? (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Product Content */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left: Images */}
        <div>
          <div className="flex gap-4 mb-6">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                alt="product"
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  image === item ? "border-indigo-500" : "border-gray-200"
                }`}
              />
            ))}
          </div>
          <div className="rounded-lg overflow-hidden shadow-md">
            <img
              className="w-full h-auto object-cover"
              src={image}
              alt={productData.name}
            />
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-6">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800">
            {productData.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} alt="star" className="h-5" />
            ))}
            <img src={assets.star_dull_icon} alt="star" className="h-5" />
            <p className="text-sm text-gray-500">(122)</p>
          </div>

          {/* Price */}
          <p className="text-2xl font-semibold text-indigo-600">
            {currency}
            {productData.price}
          </p>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">
            {productData.description}
          </p>

          {/* Size Selection */}
          <div>
            <p className="font-medium mb-2">Select Size</p>
            <div className="flex gap-3">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  key={index}
                  className={`px-4 py-2 border rounded-lg transition ${
                    size === item
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-gray-300 hover:border-indigo-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={() => addToCart(productData._id, size)}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            ADD TO CART
          </button>

          {/* Guarantee Section */}
          <div className="border-t pt-4 text-sm text-gray-600 space-y-1">
            <p>✅ 100% Original product.</p>
            <p>🚚 Cash on delivery available.</p>
            <p>🔄 Easy return & exchange within 7 days.</p>
          </div>
        </div>
      </div>

      {/* Description + Reviews */}
      <div className="mt-16">
        <div className="flex items-center gap-6 border-b pb-2 mb-4">
          <b className="text-lg text-gray-800 cursor-pointer">Description</b>
          <p className="text-gray-500 cursor-pointer">Reviews (122)</p>
        </div>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            An e-commerce website is an online platform that facilitates the
            buying and selling of products or services over the internet. It
            serves as a virtual marketplace where businesses and individuals can
            showcase their products, interact with customers, and conduct
            transactions without the need for a physical presence.
          </p>
          <p>
            E-commerce websites typically display products or services along
            with detailed descriptions, images, prices, and any available
            variations (e.g., sizes, colors). Each product usually has its own
            dedicated page with relevant information.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <RelatedProducts
          category={productData.category}
          subCategory={productData.subCategory}
        />
      </div>
    </div>
  ) : (
    <div className="text-center py-20 text-gray-500">Loading...</div>
  );
};

export default Product;
