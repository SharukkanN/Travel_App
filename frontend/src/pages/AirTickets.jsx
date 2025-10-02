import React, { useEffect, useState } from "react";
import {
  FaPlane,
  FaTag,
  FaHeadset,
  FaUsers,
  FaCalendarAlt,
  FaCreditCard,
  FaRegCalendarCheck,
  FaGlobe,
  FaSearch,
  FaHeart,
  FaCheckCircle,
} from "react-icons/fa";
import { motion } from "framer-motion";

// Generate random plane data
const generateRandomPlane = () => {
  const size = Math.floor(Math.random() * 30) + 30; // size between 30-60px
  const top = Math.floor(Math.random() * 80); // vertical position
  const duration = Math.random() * 8 + 4; // duration 4-12s
  const rotate = Math.random() * 40 - 20; // rotation between -20 to 20
  const colorOptions = [
    "text-blue-400",
    "text-blue-500",
    "text-indigo-500",
    "text-cyan-400",
    "text-teal-400",
    "text-sky-400",
  ];
  const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
  return { size, top, duration, rotate, color };
};

const AirTickets = () => {
  const [planes, setPlanes] = useState([]);

  useEffect(() => {
    const planeArray = Array.from({ length: 40 }, () => generateRandomPlane()); // 40 planes
    setPlanes(planeArray);
  }, []);

  return (
    <div className="relative overflow-hidden  py-16 px-6 sm:px-8 lg:px-12">
      {/* Animated Planes in Background */}
      {planes.map((plane, index) => (
        <motion.div
          key={index}
          className={`absolute ${plane.color}`}
          style={{ top: `${plane.top}%` }}
          initial={{ x: "-100vw", rotate: plane.rotate }}
          animate={{ x: "100vw", rotate: plane.rotate + 10 }}
          transition={{
            duration: plane.duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <FaPlane style={{ fontSize: plane.size, opacity: 0.6 }} />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-gray-900 sm:text-6xl tracking-tight">
            Fly Smart with{" "}
            <span className="text-blue-600">WingsPro Holidays</span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Get the <span className="font-semibold text-blue-600">lowest fares</span>, enjoy{" "}
            <span className="font-semibold text-blue-600">exclusive offers</span>, and travel
            with ease worldwide.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Booking Features */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105">
            <div className="flex items-center mb-6">
              <FaTag className="text-blue-600 h-8 w-8 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900">Booking Features</h3>
            </div>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <FaSearch className="text-blue-500 h-5 w-5 mr-3" />
                Lowest Airfare Deals worldwide
              </li>
              <li className="flex items-center">
                <FaHeadset className="text-blue-500 h-5 w-5 mr-3" />
                24/7 Customer Support
              </li>
              <li className="flex items-center">
                <FaUsers className="text-blue-500 h-5 w-5 mr-3" />
                Group Discounts Available
              </li>
              <li className="flex items-center">
                <FaCalendarAlt className="text-blue-500 h-5 w-5 mr-3" />
                Easy Rescheduling Options
              </li>
            </ul>
          </div>

          {/* Special Offers */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105">
            <div className="flex items-center mb-6">
              <FaCreditCard className="text-blue-600 h-8 w-8 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900">Special Offers</h3>
            </div>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <FaPlane className="text-blue-500 h-5 w-5 mr-3" />
                Student Fares & Discounts
              </li>
              <li className="flex items-center">
                <FaHeart className="text-blue-500 h-5 w-5 mr-3" />
                Honeymoon Packages
              </li>
              <li className="flex items-center">
                <FaUsers className="text-blue-500 h-5 w-5 mr-3" />
                Family Travel Offers
              </li>
              <li className="flex items-center">
                <FaRegCalendarCheck className="text-blue-500 h-5 w-5 mr-3" />
                Seasonal Promotions
              </li>
            </ul>
          </div>

          {/* Why Book With Us */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105">
            <div className="flex items-center mb-6">
              <FaGlobe className="text-blue-600 h-8 w-8 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900">Why Book With Us?</h3>
            </div>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <FaPlane className="text-blue-500 h-5 w-5 mr-3" />
                Direct Airline Partnerships
              </li>
              <li className="flex items-center">
                <FaCreditCard className="text-blue-500 h-5 w-5 mr-3" />
                Flexible Payment Options
              </li>
              <li className="flex items-center">
                <FaRegCalendarCheck className="text-blue-500 h-5 w-5 mr-3" />
                Instant E-ticket Confirmation
              </li>
              <li className="flex items-center">
                <FaHeadset className="text-blue-500 h-5 w-5 mr-3" />
                Free Travel Consultation
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-4xl font-extrabold mb-4">Ready to Take Off?</h3>
            <p className="text-lg mb-8">
              Start your journey today — book with us for the best deals and seamless travel.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button className="bg-white text-blue-600 font-bold py-3 px-10 rounded-full shadow-md hover:bg-gray-200 transition transform hover:scale-110">
                Search Flights
              </button>
              <a
                href="#contact"
                className="bg-white text-blue-600 font-bold py-3 px-10 rounded-full shadow-md hover:bg-gray-200 transition transform hover:scale-110"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>

        {/* Inquiry Section */}
        <div
          id="contact"
          className="mt-20 bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          <div className="md:col-span-2 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose WingsPro Holidays?
            </h3>
            <p className="text-gray-700 mb-6">
              At WingsPro Holidays, we don’t just book tickets — we create seamless travel
              experiences. From competitive fares to 24/7 support, we ensure your journey is
              smooth, safe, and memorable.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-3" />
                Trusted by 10,000+ Happy Travelers
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-3" />
                Hassle-Free Visa & Travel Assistance
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-3" />
                Customized Packages for Every Budget
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-3" />
                Exclusive Deals with Leading Airlines
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Quick Inquiry
            </h3>
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Destination"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="date"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Contact Info"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg transform hover:scale-105 transition"
              >
                🚀 Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirTickets;
