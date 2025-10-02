import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="mt-10 text-white "  style={{ backgroundColor: "#177e8f"  }}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10">
        
        {/* Left Section */}
        <div>
          <h1
            className="text-3xl font-bold cursor-pointer mb-4"
            style={{ color: "#f0af0d" }}
            onClick={() => navigate("/")}
          >
            WINGSPRO HOLIDAYS
          </h1>
          <p className="text-sm leading-relaxed mb-4 text-gray-100">
            TravelPlus brings you the best travel experiences across Sri Lanka
            and the world. We are here to make your journey safe, affordable,
            and memorable.
          </p>
          {/* Social Media Icons */}
          <div className="flex gap-3 mt-2">
            <a
              href="#"
              className="p-2 bg-white text-[#177e8f] rounded-full hover:bg-[#f0af0d] hover:text-white transition"
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href="#"
              className="p-2 bg-white text-[#177e8f] rounded-full hover:bg-[#f0af0d] hover:text-white transition"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="#"
              className="p-2 bg-white text-[#177e8f] rounded-full hover:bg-[#f0af0d] hover:text-white transition"
            >
              <FaLinkedinIn size={16} />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <div className="text-center sm:text-left flex flex-col items-center sm:items-start">
          <h2 className="text-xl font-semibold mb-5 text-[#f0af0d]">Company</h2>
          <ul className="space-y-2 text-sm">
            <li
              onClick={() => navigate("/")}
              className="cursor-pointer hover:text-[#f0af0d] transition"
            >
              Home
            </li>
            <li
              onClick={() => navigate("/about")}
              className="cursor-pointer hover:text-[#f0af0d] transition"
            >
              About Us
            </li>
            <li
              onClick={() => navigate("/booking-contact")}
              className="cursor-pointer hover:text-[#f0af0d] transition"
            >
              Booking
            </li>
            <li
              onClick={() => navigate("/blog")}
              className="cursor-pointer hover:text-[#f0af0d] transition"
            >
              Blog
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex flex-col">
          <h2 className="text-xl font-semibold mb-5 text-[#f0af0d]">Get in Touch</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#f0af0d] transition">📞 +94 123 456 789</li>
            <li className="hover:text-[#f0af0d] transition">📧 support@travelplus.com</li>
            <li className="hover:text-[#f0af0d] transition">🏢 123 Beach Road, Colombo</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        className="text-center py-4 text-sm"
        style={{ backgroundColor: "#125f6d" }}
      >
        © {new Date().getFullYear()} TravelPlus. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
