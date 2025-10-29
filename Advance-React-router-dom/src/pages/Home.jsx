import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-6 text-center">
      {/* Title */}
      <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 tracking-wide">
        Welcome to{" "}
        <span className="text-blue-500">Jass. Technology</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mb-8">
        We build modern, scalable, and high-performance web solutions
        that help your business grow faster.
      </p>

      {/* Buttons */}
      <div className="flex gap-6">
        <Link
          to="/services"
          className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-6 py-3 rounded-lg font-medium"
        >
          Explore Services
        </Link>
        <Link
          to="/contact"
          className="border border-gray-400 hover:border-blue-500 hover:text-blue-400 transition duration-300 px-6 py-3 rounded-lg font-medium"
        >
          Contact Us
        </Link>
      </div>

      {/* Decorative Element */}
      <div className="mt-12 w-20 h-1 bg-blue-500 rounded-full"></div>
    </section>
  );
};

export default Home;
