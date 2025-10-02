import React from "react";
import {
  FaHospital,
  FaHeartbeat,
  FaUserMd,
  FaPlane,
  FaHotel,
} from "react-icons/fa";
import { motion } from "framer-motion";

// Local image imports
import hospitalImage from "../assets/images/img1.jpg";
import healthCheckupImage from "../assets/images/img2.jpg";
import travelBeachImage from "../assets/images/img3.jpg";
import spaRelaxationImage from "../assets/images/img4.jpg";
import clinicHospitalImage from "../assets/images/img5.jpg";

// Blog posts data
const blogPosts = [
  {
    title: "Why Sri Lanka is a Medical Tourism Hub",
    excerpt:
      "Sri Lanka offers world-class healthcare services at affordable prices. Learn why more travelers choose Sri Lanka for their medical treatments.",
    category: "Healthcare",
    icon: <FaHospital className="text-[#0b4f6c] text-4xl mb-3" />,
    image: hospitalImage,
  },
  {
    title: "Top Health Check-Up Packages for Travelers",
    excerpt:
      "Discover the most comprehensive health check-up packages designed for international patients visiting Sri Lanka.",
    category: "Check-Ups",
    icon: <FaHeartbeat className="text-[#0b4f6c] text-4xl mb-3" />,
    image: healthCheckupImage,
  },
  {
    title: "Combining Treatment with Leisure Travel",
    excerpt:
      "Explore how you can enjoy city tours, beaches, and cultural experiences while receiving your medical care in Sri Lanka.",
    category: "Tourism",
    icon: <FaPlane className="text-[#0b4f6c] text-4xl mb-3" />,
    image: travelBeachImage,
  },
  {
    title: "Aftercare & Recovery Tips in Sri Lanka",
    excerpt:
      "Tips for a smooth recovery after medical procedures, including relaxation spots, wellness centers, and local cuisine recommendations.",
    category: "Wellness",
    icon: <FaHotel className="text-[#0b4f6c] text-4xl mb-3" />,
    image: spaRelaxationImage,
  },
  {
    title: "Top Hospitals & Clinics for International Patients",
    excerpt:
      "A guide to the most trusted hospitals and clinics in Sri Lanka for international patients seeking specialized treatments.",
    category: "Hospitals",
    icon: <FaUserMd className="text-[#0b4f6c] text-4xl mb-3" />,
    image: clinicHospitalImage,
  },
];

// Animation variants for staggered reveal
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const BlogPage = () => {
  return (
    <div className=" py-20 px-4 sm:px-8 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Page Title & Subheading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold text-[#053b50] leading-tight drop-shadow-lg">
            Medical Tourism in Sri Lanka
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted guide to world-class healthcare, wellness, and travel
            experiences on the beautiful island of Sri Lanka.
          </p>
        </motion.div>

        {/* Blog Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              className="rounded-3xl shadow-xl overflow-hidden flex flex-col bg-white border border-gray-100 relative group"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              {/* Image with Gradient Overlay and Hover Effect */}
              <div className="h-56 w-full overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b4f6c]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-center bg-[#e0f7fa] rounded-full w-16 h-16 mx-auto mb-4 -mt-16 border-4 border-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#b2ebf2]">
                    {post.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800 text-center leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-center">
                    {post.excerpt}
                  </p>
                </div>
                <div className="text-center mt-4">
                  <span className="inline-block bg-[#053b50] text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md transition-colors duration-300 group-hover:bg-[#1565c0]">
                    {post.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Section */}
        <motion.div
          className="mt-24 text-center bg-white rounded-3xl p-10 shadow-2xl relative"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#e0f7fa] to-[#b2ebf2] opacity-50 rounded-3xl -z-10 blur-3xl"></div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#053b50] mb-4 leading-snug">
            Stay Updated on Medical Tourism Trends
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest updates, health tips, and
            exclusive offers for your medical travel in Sri Lanka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="rounded-full px-6 py-4 w-full sm:w-80 border border-gray-300 focus:outline-none focus:ring-4 focus:ring-[#0b4f6c]/50 focus:border-transparent transition duration-300 shadow-inner"
            />
            <button className="bg-gradient-to-r from-[#0b4f6c] to-[#04283c] rounded-full px-8 py-4 text-white font-semibold shadow-lg hover:shadow-xl transform transition-transform hover:scale-105 duration-300">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPage;