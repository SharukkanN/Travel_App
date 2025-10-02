import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaPlane,
  FaHospital,
  FaHeart,
  FaTree,
  FaSun,
  FaMountain,
} from "react-icons/fa";
import { MdOutlineAirlineSeatReclineExtra } from "react-icons/md";
import backgroundImage from "../assets/images/img14.jpg"; // Import your background image from the assets folder

// Define the services with a more structured data model for clarity
const services = [
  {
    title: "Sri Lanka Tours",
    icon: FaGlobeAsia,
    id: "sri-lanka",
    items: [
      { name: "Cultural tours", icon: FaHeart },
      { name: "Wildlife & nature tours", icon: FaTree },
      { name: "Beach holidays", icon: FaSun },
      { name: "Hill country tours", icon: FaMountain },
    ],
  },
  {
    title: "International Tours",
    icon: MdOutlineAirlineSeatReclineExtra,
    id: "international",
    items: [
      { name: "Group tours" },
      { name: "Tailor-made packages" },
      { name: "Hotel & visa assistance" },
    ],
  },
  {
    title: "Air Ticketing",
    icon: FaPlane,
    id: "air-ticket",
    items: [{ name: "Flight booking" }, { name: "Best price deals" }, { name: "24/7 support" }],
  },
  {
    title: "Medical Tourism",
    icon: FaHospital,
    id: "medical",
    items: [
      { name: "Health check-up tours" },
      { name: "Hospital coordination" },
      { name: "Full support" },
    ],
  },
  {
    title: "Custom Solutions",
    icon: FaHeart,
    id: "custom",
    items: [
      { name: "Honeymoon packages" },
      { name: "Corporate travel" },
      { name: "Pilgrimage tours" },
      { name: "Student visa travel" },
    ],
  },
];

const BookingPage = () => {
  // Use service IDs for a more robust state management
  const [tourType, setTourType] = useState("sri-lanka");

  const renderAdditionalFields = () => {
    switch (tourType) {
      case "international":
        return (
          <div className="space-y-4">
            <label className="block text-gray-700 font-medium">
              Preferred Countries
            </label>
            <input
              type="text"
              placeholder="e.g., India, Thailand"
              className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
            />
          </div>
        );
      case "medical":
        return (
          <div className="space-y-4">
            <label className="block text-gray-700 font-medium">
              Medical Concern
            </label>
            <input
              type="text"
              placeholder="e.g., Dental, Knee Surgery"
              className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
            />
            <label className="block text-gray-700 font-medium">
              Preferred Hospital
            </label>
            <input
              type="text"
              placeholder="Hospital Name"
              className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
            />
          </div>
        );
      case "air-ticket":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-gray-700 font-medium">From</label>
              <input
                type="text"
                placeholder="City / Airport"
                className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-gray-700 font-medium">To</label>
              <input
                type="text"
                placeholder="Destination City / Airport"
                className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
              />
            </div>
            <div className="space-y-2 col-span-full">
              <label className="block text-gray-700 font-medium">
                Preferred Date
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
              />
            </div>
          </div>
        );
      case "custom":
        return (
          <div className="space-y-4">
            <label className="block text-gray-700 font-medium">
              Describe Your Custom Requirement
            </label>
            <textarea
              placeholder="Your request..."
              className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors h-32"
            />
          </div>
        );
      default:
        // Default to 'sri-lanka' tour packages
        return (
          <div className="space-y-4">
            <label className="block text-gray-700 font-medium">
              Preferred Package
            </label>
            <select className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors">
              <option value="sri-lanka-1">Sri Lanka Tour Package 1</option>
              <option value="sri-lanka-2">Sri Lanka Tour Package 2</option>
              <option value="sri-lanka-3">Sri Lanka Tour Package 3</option>
            </select>
          </div>
        );
    }
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen font-sans text-gray-800 py-6 px-6 sm:px-8 lg:px-12"
      //style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="0 py-16 px-6 sm:px-8 lg:px-12 min-h-screen">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-[#053b50] mb-6 text-center drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Book Your Journey
        </motion.h1>
        <motion.p
          className="text-center text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Choose your desired service below, fill out the form, and let's get you
          started on your next adventure.
        </motion.p>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left Side: Booking Form */}
          <motion.div
            className="md:col-span-2 bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sm:p-10 border border-gray-100"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-2xl font-bold mb-6 text-[#053b50]">Your Details</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
                />
                <input
                  type="text"
                  placeholder="Passport Number"
                  className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <select className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors">
                  <option value="">Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="number"
                  placeholder="Age"
                  className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Country"
                className="w-full rounded-lg border border-gray-300 shadow-sm py-2.5 px-4 focus:ring-[#043d4c] focus:border-[#043d4c] transition-colors"
              />
              
              {/* Tour Type Selection */}
              <div className="space-y-3">
                <label className="block font-medium text-gray-700">Select Service Type</label>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {services.map((service) => (
                    <label key={service.id} className="relative flex items-center justify-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-300 ease-in-out border-2">
                      <input
                        type="radio"
                        name="tourType"
                        value={service.id}
                        checked={tourType === service.id}
                        onChange={() => setTourType(service.id)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <div className="absolute inset-0 rounded-xl transition-all duration-300"
                           style={{
                             background: tourType === service.id ? 'linear-gradient(to right, #043d4c, #eead0b)' : 'transparent',
                             transform: tourType === service.id ? 'scale(1.05)' : 'scale(1)',
                             boxShadow: tourType === service.id ? '0 10px 20px rgba(0, 0, 0, 0.1)' : 'none'
                           }}></div>
                      <span className={`relative z-10 flex items-center gap-2 text-sm sm:text-base font-semibold transition-all duration-300 ${tourType === service.id ? 'text-white' : 'text-gray-600'}`}>
                        <service.icon className="h-5 w-5" />
                        {service.title}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Dynamic Fields based on tour type */}
              <motion.div
                key={tourType} // Key prop to trigger re-animation on state change
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {renderAdditionalFields()}
              </motion.div>

              <button
                type="submit"
                className="w-full py-4 rounded-full text-lg font-bold text-white bg-gradient-to-r from-[#043d4c] to-[#eead0b] hover:from-[#052b36] hover:to-[#e6a100] shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Submit Booking
              </button>
            </form>
          </motion.div>

          {/* Right Side: Services Cards */}
          <motion.div
            className="md:col-span-1 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl p-6 border-2 border-transparent transition-all duration-300 ease-in-out cursor-pointer"
                  onHoverStart={() => setTourType(service.id)}
                  whileHover={{ scale: 1.05, borderColor: '#eead0b' }}
                >
                  <div className="flex items-center justify-center mb-4">
                    <Icon className="h-10 w-10 text-[#043d4c]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#053b50] mb-3 text-center">{service.title}</h3>
                  <ul className="text-gray-700 space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {item.icon && <item.icon className="h-4 w-4 text-[#eead0b]" />}
                        {!item.icon && <span className="h-2 w-2 rounded-full bg-[#eead0b] inline-block" />}
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;