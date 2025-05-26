import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-6 py-10 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-blue-400">Contact Us</h2>
          <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-blue-400" /> Dhaka, Bangladesh</p>
          <p className="flex items-center gap-2"><FaEnvelope className="text-blue-400" /> support@freelancemart.com</p>
          <p className="flex items-center gap-2"><FaPhone className="text-blue-400" /> +880 1234 567890</p>
        </div>

        {/* Terms & Info */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-blue-400">Terms & Info</h2>
          <ul className="space-y-2 text-gray-300">
            <li><a href="/terms" className="hover:text-white transition duration-200">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-white transition duration-200">Privacy Policy</a></li>
            <li><a href="/about" className="hover:text-white transition duration-200">About Us</a></li>
            <li><a href="/faq" className="hover:text-white transition duration-200">FAQs</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-blue-400">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-800 p-3 rounded-full transition duration-200">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-800 p-3 rounded-full transition duration-200">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-800 p-3 rounded-full transition duration-200">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} FreelanceMart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
