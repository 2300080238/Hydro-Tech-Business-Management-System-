import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AgriCommerce</h3>
            <p className="text-gray-400">Your trusted partner for quality agricultural equipment and supplies.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/products" className="hover:text-white">Products</a></li>
              <li><a href="/about" className="hover:text-white">About Us</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <FaPhone /> <span>+91 6300964485</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope /> <span>info@agricomerce.com</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt /> <span>Karamchedu, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaFacebook /></a>
          <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaTwitter /></a>
          <a href="#" className="text-gray-400 hover:text-white text-2xl"><FaLinkedin /></a>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 AgriCommerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
