import React, { useState, useEffect } from "react";
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";

const Header = () => {
  const [count, setCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Animated counter
  useEffect(() => {
    const end = 5000;
    const duration = 3000;
    const increment = 50;
    const stepTime = Math.floor(duration / (end / increment));

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setCount(current);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Background image slider
  const images = [img1, img2, img3];

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(slider);
  }, [images.length]);

  return (
    <div className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden rounded-xl shadow-lg">
      {/* Background Images */}
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`Background ${idx}`}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Content */}
      <div className="relative z-10 text-center px-6 md:px-12 max-w-3xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
          Discover Sri Lanka & Beyond –{" "}
          <span className="text-[#f0af0d]">Your Journey Starts Here</span>
        </h1>

        <p className="text-white/90 text-base md:text-lg font-light mt-4 leading-relaxed">
          From golden beaches to breathtaking mountains, explore the wonders of
          Sri Lanka and unforgettable world tours. Experience hassle-free travel
          with trusted experts who turn your dreams into journeys.
        </p>

        <p className="text-xl md:text-2xl font-semibold mt-6 text-[#f0af0d] drop-shadow-md">
          Trusted by {count.toLocaleString()}+ travelers worldwide 🌍
        </p>

        <a
          href="/booking-contact"
          className="inline-block mt-6 bg-[#177e8f] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-[#f0af0d] hover:text-[#177e8f] transition-all duration-300"
        >
          Plan Your Adventure
        </a>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {images.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              currentIndex === idx
                ? "bg-[#f0af0d] scale-125 shadow-md"
                : "bg-white/70 hover:bg-white"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Header;
