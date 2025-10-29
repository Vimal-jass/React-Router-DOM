import React from "react";
import { Link } from "react-router-dom";

const Men = () => {
  // Dummy men collection data (baad me tu API ya DB se fetch kar sakta hai)
  const mensCollection = [
    {
      id: 1,
      name: "Classic Denim Jacket",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?w=600",
    },
    {
      id: 2,
      name: "Formal Cotton Shirt",
      price: "₹1,299",
      image:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
    },
    {
      id: 3,
      name: "Casual T-Shirt",
      price: "₹799",
      image:
        "https://images.unsplash.com/photo-1520975922071-c4ec0e1bfa3b?w=600",
    },
    {
      id: 4,
      name: "Slim Fit Jeans",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600",
    },
    {
      id: 5,
      name: "Leather Jacket",
      price: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600",
    },
    {
      id: 6,
      name: "Casual Sneakers",
      price: "₹2,199",
      image:
        "https://images.unsplash.com/photo-1528701800489-20be9c1e3c48?w=600",
    },
  ];

  return (
    <>
    <div className="flex justify-center items-center gap-6 py-10 bg-gray-950 text-white">
      <Link
        to="/product/women"
        className="px-8 py-3 bg-pink-600 rounded-lg font-semibold text-lg hover:bg-pink-700 transition duration-300 shadow-md hover:shadow-pink-500/40"
      >
        Women’s Collection
      </Link>
    </div>
    <section className="min-h-screen bg-gray-950 text-white px-6 pt-2 pb-5">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          Men’s <span className="text-blue-500">Collection</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Explore our latest range of men’s fashion designed for comfort and style.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {mensCollection.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500 transition duration-300 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover hover:scale-105 transition duration-500"
            />
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
              <p className="text-gray-400 mb-4">{item.price}</p>
              <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-6 py-2 rounded-lg font-medium">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
    
  );
};

export default Men;
