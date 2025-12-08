// Footer.jsx
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-pink-50 text-gray-800 py-10 mt-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-pink-600 mb-3">Aurabasket</h1>
          <p className="text-sm text-gray-600">
            Your one-stop destination for thoughtful gifts and surprises for every occasion.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-pink-600">Home</a></li>
            <li><a href="#" className="hover:text-pink-600">Shop</a></li>
            <li><a href="#" className="hover:text-pink-600">Categories</a></li>
            <li><a href="#" className="hover:text-pink-600">About Us</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h2 className="font-semibold mb-3">Customer Service</h2>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-pink-600">Help Center</a></li>
            <li><a href="#" className="hover:text-pink-600">Shipping Info</a></li>
            <li><a href="#" className="hover:text-pink-600">Returns</a></li>
            <li><a href="#" className="hover:text-pink-600">Track Order</a></li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h2 className="font-semibold mb-3">Stay Connected</h2>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="text-gray-600 hover:text-pink-600"><FaFacebookF /></a>
            <a href="#" className="text-gray-600 hover:text-pink-600"><FaInstagram /></a>
            <a href="#" className="text-gray-600 hover:text-pink-600"><FaTwitter /></a>
            <a href="#" className="text-gray-600 hover:text-pink-600"><FaLinkedinIn /></a>
          </div>
          <form className="flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="px-3 py-2 border border-gray-300 rounded-md flex-grow focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <button 
              type="submit" 
              className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-200 pt-4 text-center text-sm text-gray-500">
        &copy; 2025 Aurabasket. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
