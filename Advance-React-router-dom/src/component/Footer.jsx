import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Jass<span className="text-blue-500">.</span> Technology
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Building modern, fast and reliable digital solutions for businesses
            and individuals. We turn your ideas into reality with technology.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-blue-400 transition duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-blue-400 transition duration-300"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-blue-400 transition duration-300"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-blue-400 transition duration-300"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Products / Offerings */}
        <div>
          <h3 className="text-white font-semibold mb-3">Our Products</h3>
          <ul className="space-y-2 text-sm">
            <li>Website Development</li>
            <li>Mobile Apps</li>
            <li>Business Automation</li>
            <li>Custom Software</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 Bhopal, India</li>
            <li>📧 contact@jasstechnology.com</li>
            <li>📞 +91 98765 43210</li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Jass. Technology — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
