import React, { useState } from "react";
import { motion } from "framer-motion";
import bgImage from "../assets/images/img9.jpg"; // <- Imported image

const BannerForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    requirement: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.fullName}! We will contact you soon.`);
    setFormData({ fullName: "", email: "", phone: "", requirement: "" });
  };

  return (
    <div
      className="relative rounded-3xl px-6 sm:px-10 md:px-14 lg:px-20 py-16 my-20 shadow-lg overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`, // <- Use imported image
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Bubbles */}
      <div className="absolute top-0 left-10 w-32 h-32 bg-[#5f6FFF]/20 rounded-full animate-bounce-slow opacity-30"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-[#5f6FFF]/30 rounded-full animate-spin-slow opacity-25"></div>
      <div className="absolute bottom-10 left-1/3 w-36 h-36 bg-[#5f6FFF]/20 rounded-full animate-pulse-slow opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-28 h-28 bg-[#5f6FFF]/25 rounded-full animate-bounce-reverse opacity-25"></div>

      <div className="flex flex-col lg:flex-row gap-12 relative z-10 bg-white/30 backdrop-blur-md p-6 rounded-3xl">
        {/* Left Side: Title */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            PLAN YOUR HOLIDAYS WITH OUR ASSISTANCE
          </h2>
          <p className="text-gray-800 text-lg">
            Just fill in your details and we’ll help you plan a perfect trip!
          </p>
        </div>

        {/* Right Side: Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:w-1/2 bg-white rounded-2xl p-10 shadow-xl flex flex-col gap-6"
        >
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5f6FFF] transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5f6FFF] transition"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5f6FFF] transition"
          />
          <select
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5f6FFF] transition"
          >
            <option value="">Select Your Requirement</option>
            <option value="tourPackage">Tour Package</option>
            <option value="airTicket">Air Ticket</option>
            <option value="other">Other Requirement</option>
          </select>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#5f6FFF] text-white font-semibold px-10 py-3 rounded-full shadow-md hover:shadow-lg transition mt-4"
          >
            Submit
          </motion.button>
        </form>
      </div>

      {/* Bubble Animations CSS */}
      <style>
        {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-bounce-slow { animation: bounce-slow 6s infinite; }

          @keyframes bounce-reverse {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(15px); }
          }
          .animate-bounce-reverse { animation: bounce-reverse 7s infinite; }

          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 25s linear infinite; }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
          }
          .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        `}
      </style>
    </div>
  );
};

export default BannerForm;
