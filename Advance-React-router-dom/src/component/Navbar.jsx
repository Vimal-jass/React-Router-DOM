import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex sticky top-0 left-0 items-center justify-between px-8 py-4 bg-gray-900 text-white shadow-md">
      {/* Logo / Brand */}
      <h2 className="text-2xl font-bold tracking-wide">
        Jass<span className="text-blue-500">.</span> Technology
      </h2>

      {/* Links */}
      <div className="flex gap-8 text-lg">
        <Link
          to="/"
          className="hover:text-blue-400 transition duration-300"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="hover:text-blue-400 transition duration-300"
        >
          About
        </Link>
        <Link
          to="/services"
          className="hover:text-blue-400 transition duration-300"
        >
          Services
        </Link>
        <Link
          to="/product"
          className="hover:text-blue-400 transition duration-300"
        >
          Product
        </Link>
        <Link
          to="/courses"
          className="hover:text-blue-400 transition duration-300"
        >
          Courses
        </Link>
        <Link
          to="/contact"
          className="hover:text-blue-400 transition duration-300"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
