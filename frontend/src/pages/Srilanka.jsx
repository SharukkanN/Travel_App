import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import images
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import img6 from "../assets/images/img6.jpg";
import heroBg from "../assets/images/img12.jpg";

const packages = [
  {
    id: 1,
    name: "Cultural Heritage Tour",
    image: img1,
    days: 5,
    destinations: ["Kandy", "Sigiriya", "Anuradhapura", "Polonnaruwa"],
    price: "LKR 95,000",
    description: "Explore Sri Lanka’s ancient cities and cultural landmarks.",
  },
  {
    id: 2,
    name: "Adventure & Nature Tour",
    image: img2,
    days: 7,
    destinations: ["Ella", "Haputale", "Nuwara Eliya", "Horton Plains"],
    price: "LKR 120,000",
    description:
      "Hike, explore waterfalls, tea plantations, and scenic landscapes.",
  },
  {
    id: 3,
    name: "Beach & Relaxation Tour",
    image: img3,
    days: 6,
    destinations: ["Bentota", "Mirissa", "Unawatuna", "Galle"],
    price: "LKR 110,000",
    description: "Sun, sand, and serenity on Sri Lanka’s top beaches.",
  },
  {
    id: 4,
    name: "Wildlife Safari Tour",
    image: img4,
    days: 5,
    destinations: ["Yala", "Udawalawe", "Minneriya"],
    price: "LKR 100,000",
    description: "Spot elephants, leopards, and exotic birds in national parks.",
  },
  {
    id: 5,
    name: "Luxury Train & Scenic Tour",
    image: img5,
    days: 6,
    destinations: ["Colombo", "Nuwara Eliya", "Kandy", "Ella"],
    price: "LKR 130,000",
    description: "Travel in luxury trains through Sri Lanka’s breathtaking scenery.",
  },
  {
    id: 6,
    name: "Island Explorer Tour",
    image: img6,
    days: 8,
    destinations: ["Colombo", "Galle", "Sigiriya", "Trincomalee", "Jaffna"],
    price: "LKR 150,000",
    description: "Discover the diversity of Sri Lanka from north to south.",
  },
];

const SriLankaPackages = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div
        className="relative h-[60vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Discover <span className="text-[#f0af0d]">Sri Lanka</span>
          </h1>
          <p className="mt-4 text-gray-200 max-w-3xl mx-auto text-lg md:text-xl">
            Culture, beaches, wildlife & landscapes — explore it all with{" "}
            <span className="font-semibold text-[#f0af0d]">WingsPro Holidays</span>.
          </p>
        </div>
      </div>

      {/* Packages Section */}
      <div className="py-20 px-6 md:px-20 ">
        

        {/* Packages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              className="bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer flex flex-col"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
            >
              <div className="relative group">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-5">
                  <h3 className="text-2xl font-bold text-[#f0af0d]">{pkg.name}</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4 flex-1">
                <p className="text-gray-700 flex-1">{pkg.description}</p>
                <button
                  onClick={() => setSelectedPackage(pkg)}
                  className="bg-[#177e8f] text-white px-6 py-3 rounded-full hover:bg-[#f0af0d] hover:text-[#177e8f] transition font-semibold mt-auto"
                >
                  View More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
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
              className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-3xl w-full relative"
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
                className="w-full h-72 object-cover rounded-2xl mb-6"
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
              <button className="bg-[#f0af0d] text-[#177e8f] px-8 py-4 rounded-full font-bold hover:bg-[#177e8f] hover:text-[#f0af0d] transition text-lg">
                Book Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SriLankaPackages;
