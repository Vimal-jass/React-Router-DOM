import React from "react";
import { Link } from "react-router-dom";

const Women = () => {
  // Dummy women's collection data
  const womensCollection = [
    {
      id: 1,
      name: "Elegant Floral Dress",
      price: "₹2,299",
      image:
        "https://images.unsplash.com/photo-1520975918311-5703d6b37f5d?w=600",
    },
    {
      id: 2,
      name: "Casual Cotton Top",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    },
    {
      id: 3,
      name: "Denim Jacket",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
    },
    {
      id: 4,
      name: "Traditional Saree",
      price: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1593032457860-9e5e8d7b4ef0?w=600",
    },
    {
      id: 5,
      name: "Stylish Handbag",
      price: "₹1,599",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    },
    {
      id: 6,
      name: "Comfort Sandals",
      price: "₹1,299",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600",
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
    </div>
    <section className="min-h-screen bg-gray-950 text-white px-6 pt-2 pb-5">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          Women’s <span className="text-pink-500">Collection</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Discover our latest range of fashion for women — elegant, bold, and timeless.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {womensCollection.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-pink-500 transition duration-300 hover:shadow-lg hover:shadow-pink-500/20"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover hover:scale-105 transition duration-500"
            />
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
              <p className="text-gray-400 mb-4">{item.price}</p>
              <button className="bg-pink-600 hover:bg-pink-700 transition duration-300 px-6 py-2 rounded-lg font-medium">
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

export default Women;
