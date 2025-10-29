import React from "react";
import { Link } from "react-router-dom";

const Product = () => {
  // Dummy product data (tu chahe to API se fetch kar sakta hai)
  const products = [
    {
      id: 1,
      name: "Smart Web App",
      price: "₹14,999",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    },
    {
      id: 2,
      name: "E-Commerce Solution",
      price: "₹24,999",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
    },
    {
      id: 3,
      name: "Business Portfolio",
      price: "₹9,999",
      image:
        "https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=600",
    },
  ];

  return (
<>
 <div className="flex justify-center items-center gap-6 py-10 bg-gray-950 text-white">
      <Link
        to="/product/men"
        className="px-8 py-3 bg-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-blue-500/40"
      >
        Men’s Collection
      </Link>

      <Link
        to="/product/women"
        className="px-8 py-3 bg-pink-600 rounded-lg font-semibold text-lg hover:bg-pink-700 transition duration-300 shadow-md hover:shadow-pink-500/40"
      >
        Women’s Collection
      </Link>
    </div>
<section className="min-h-screen bg-gray-950 text-white px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          Our <span className="text-blue-500">Products</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Explore the powerful digital solutions crafted by{" "}
          <span className="text-blue-400">Jass. Technology</span>
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/30 transition duration-500"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-5 text-center">
              <h2 className="text-2xl font-semibold mb-2">{item.name}</h2>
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

export default Product;
