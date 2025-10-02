import React from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/images/img4.jpg";
import img2 from "../assets/images/img5.jpg";
import img3 from "../assets/images/img6.jpg";
import img4 from "../assets/images/img7.jpg";

const PopularPackages = () => {
  const navigate = useNavigate();

  const packages = [
    {
      title: "Sri Lanka – Cultural Heritage Tour",
      image: img1,
      duration: "7 Days / 6 Nights",
      price: "LKR 95,000",
    },
    {
      title: "Sri Lanka – Beach Paradise Escape",
      image: img2,
      duration: "5 Days / 4 Nights",
      price: "LKR 75,000",
    },
    {
      title: "World Tour – European Explorer",
      image: img3,
      duration: "10 Days / 9 Nights",
      price: "$1,200",
    },
    {
      title: "World Tour – Asian Adventure",
      image: img4,
      duration: "8 Days / 7 Nights",
      price: "$950",
    },
  ];

  return (
    <div className="py-16 px-4 md:px-10  text-gray-800">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#177e8f]">
          Our Popular Packages
        </h1>
        <p className="text-gray-700 mt-4 text-sm sm:text-base leading-relaxed">
          Discover the most loved Sri Lanka and World travel packages curated
          for unforgettable experiences. Choose your adventure today!
        </p>
      </div>

      {/* Packages Grid 2x2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className="relative rounded-3xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-72 object-cover rounded-3xl transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-3xl transition-opacity duration-500 group-hover:opacity-50"></div>

              {/* Duration & Price badge */}
             
            </div>

            {/* Content */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center px-4 transition-all duration-500 group-hover:-translate-y-6">
              <h3 className="text-white font-bold text-lg sm:text-xl mb-2">
                {pkg.title}
              </h3>
              <button
                onClick={() => navigate("/packages")}
                className="bg-[#177e8f] text-white px-6 py-2 rounded-full font-semibold text-sm sm:text-base hover:bg-[#f0af0d] hover:text-[#177e8f] transition-colors shadow-md"
              >
                View Package
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularPackages;
