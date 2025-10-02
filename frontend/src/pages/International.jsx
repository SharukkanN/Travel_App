import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import package images
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import img6 from "../assets/images/img6.jpg";
import heroBg from "../assets/images/img13.jpg"; // Add a nice travel background image

const packages = [
  {
    id: 1,
    name: "European Highlights Tour",
    image: img1,
    days: 10,
    destinations: ["Paris", "Rome", "Zurich", "Amsterdam"],
    price: "USD 2,500",
    description:
      "Explore Europe's most iconic cities filled with history, romance, and culture.",
  },
  {
    id: 2,
    name: "Dubai Luxury Escape",
    image: img2,
    days: 5,
    destinations: ["Dubai", "Abu Dhabi", "Desert Safari"],
    price: "USD 1,800",
    description:
      "Experience luxury shopping, desert adventures, and modern wonders in the UAE.",
  },
  {
    id: 3,
    name: "Asian Adventure Tour",
    image: img3,
    days: 8,
    destinations: ["Thailand", "Singapore", "Malaysia"],
    price: "USD 2,200",
    description:
      "A perfect mix of beaches, food, culture, and vibrant nightlife in Asia.",
  },
  {
    id: 4,
    name: "Maldives Paradise Retreat",
    image: img4,
    days: 6,
    destinations: ["Male", "Resort Islands", "Underwater Dining"],
    price: "USD 3,000",
    description:
      "Luxury water villas, turquoise lagoons, and unforgettable island serenity.",
  },
  {
    id: 5,
    name: "Australia & New Zealand Explorer",
    image: img5,
    days: 12,
    destinations: ["Sydney", "Melbourne", "Auckland", "Queenstown"],
    price: "USD 3,500",
    description:
      "Adventure, wildlife, and natural wonders in Australia & New Zealand.",
  },
  {
    id: 6,
    name: "USA West Coast Tour",
    image: img6,
    days: 9,
    destinations: ["Los Angeles", "San Francisco", "Las Vegas", "Grand Canyon"],
    price: "USD 2,800",
    description:
      "From Hollywood to the Grand Canyon, experience the best of the West Coast.",
  },
];

const InternationalPackages = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section with Background */}
      <div
        className="relative h-[50vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Discover{" "}
            <span className="text-[#f0af0d]">International Packages</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Handpicked tours crafted to give you unforgettable travel
            experiences.
          </p>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="py-20 px-6 md:px-20 grid md:grid-cols-3 gap-10 ">
        {packages.map((pkg, idx) => (
          <motion.div
            key={pkg.id}
            className="bg-white/80 backdrop-blur-lg rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer flex flex-col border border-white/40"
            whileHover={{ scale: 1.05, y: -8 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.6 }}
          >
            <div className="relative group">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-5">
                <h3 className="text-2xl font-bold text-[#f0af0d] drop-shadow">
                  {pkg.name}
                </h3>
              </div>
            </div>
            <div className="p-6 flex flex-col gap-5 flex-1">
              <p className="text-gray-700 text-base leading-relaxed flex-1">
                {pkg.description}
              </p>
              <button
                onClick={() => setSelectedPackage(pkg)}
                className="bg-[#177e8f] text-white px-6 py-3 rounded-full hover:bg-[#f0af0d] hover:text-[#177e8f] transition font-semibold mt-auto shadow-md"
              >
                View More
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-10 max-w-3xl w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 text-gray-600 hover:text-[#177e8f] text-4xl font-bold"
              >
                &times;
              </button>

              {/* Image */}
              <img
                src={selectedPackage.image}
                alt={selectedPackage.name}
                className="w-full h-72 object-cover rounded-2xl mb-6 shadow-md"
              />

              {/* Title */}
              <h3 className="text-4xl font-bold text-[#f0af0d] mb-4">
                {selectedPackage.name}
              </h3>

              {/* Description */}
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {selectedPackage.description}
              </p>

              {/* Details */}
              <div className="mb-3">
                <span className="font-bold text-gray-900">Days: </span>
                {selectedPackage.days}
              </div>
              <div className="mb-6">
                <span className="font-bold text-gray-900">Destinations: </span>
                {selectedPackage.destinations.join(", ")}
              </div>

              {/* Price */}
              <div className="text-[#177e8f] font-bold text-2xl mb-6">
                Price: {selectedPackage.price}
              </div>

              {/* Book Button */}
              <button className="bg-[#f0af0d] text-[#177e8f] px-8 py-4 rounded-full font-bold hover:bg-[#177e8f] hover:text-[#f0af0d] transition text-lg shadow-md">
                Book Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InternationalPackages;
