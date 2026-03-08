import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white mt-10">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-10 py-12">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold mb-4">Lacoste</h1>
          <p className="text-sm text-gray-200">
            Premium fashion and lifestyle products. Discover the best
            collections with modern style and comfort.
          </p>

          <div className="flex gap-4 mt-6">
            <Instagram className="cursor-pointer hover:text-gray-300"/>
            <Twitter className="cursor-pointer hover:text-gray-300"/>
            <Youtube className="cursor-pointer hover:text-gray-300"/>
            <Facebook className="cursor-pointer hover:text-gray-300"/>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <ul className="flex flex-col gap-3 text-sm text-gray-200">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Products</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Customer */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Customer Service</h2>
          <ul className="flex flex-col gap-3 text-sm text-gray-200">
            <li className="hover:text-white cursor-pointer">My Account</li>
            <li className="hover:text-white cursor-pointer">Orders</li>
            <li className="hover:text-white cursor-pointer">Wishlist</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Subscribe</h2>
          <p className="text-sm text-gray-200 mb-4">
            Get updates about new collections and offers.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="px-3 py-2 w-full rounded-l-md text-black outline-none"
            />
            <button className="bg-white text-green-900 px-4 rounded-r-md font-semibold hover:bg-gray-200">
              Join
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-green-700 text-center py-4 text-sm text-gray-300">
        © {new Date().getFullYear()} Lacoste Store. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;