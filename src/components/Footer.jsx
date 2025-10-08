import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-8">

        {/* About Section */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white text-xl font-bold mb-4">HotelBooking</h3>
          <p className="text-gray-400 text-sm">
            Book your stay at the best hotels worldwide. Fast, easy, and secure reservations with instant confirmation.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-white transition-colors">Home</a>
            </li>
            <li>
              <a href="/hotels" className="hover:text-white transition-colors">Hotels</a>
            </li>
            <li>
              <a href="/bookings" className="hover:text-white transition-colors">My Bookings</a>
            </li>
            <li>
              <a href="/profile" className="hover:text-white transition-colors">Profile</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex-1 min-w-[200px]">
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-400 text-sm space-y-1">
            Email: support@hotelbooking.com <br />
            Phone: +880 123 456 789 <br />
            Address: 123, Hotel St., Dhaka, Bangladesh
          </p>
        </div>

        {/* Social Media */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-white transition-colors">🔵</a>
            <a href="#" className="hover:text-white transition-colors">🐦</a>
            <a href="#" className="hover:text-white transition-colors">📸</a>
            <a href="#" className="hover:text-white transition-colors">💼</a>
          </div>
        </div>

      </div>

      <hr className="border-gray-700 my-8" />

      <p className="text-center text-gray-500 text-sm">
        &copy; 2025 HotelBooking. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
