import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

// Sample testimonials with profile pictures
const testimonials = [
  {
    name: "Alice Johnson",
    feedback:
      "Amazing travel experience, highly recommended! The team was super helpful and the itinerary was perfect. I can't wait to book my next trip with them.",
    rating: 5,
    img: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Ravi Perera",
    feedback:
      "Excellent service and memorable tour! Everything was well-organized, and the guide was very knowledgeable. A truly unforgettable journey.",
    rating: 4,
    img: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "Sara Fernando",
    feedback:
      "Smooth booking and well-organized itinerary. It made the entire process stress-free and enjoyable. I'm already recommending this service to my friends.",
    rating: 5,
    img: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Kamal Silva",
    feedback:
      "Top-notch travel guide and hospitality. From start to finish, the trip exceeded all my expectations. They truly care about their customers.",
    rating: 4,
    img: "https://i.pravatar.cc/150?img=4",
  },
  {
    name: "Nisha Kumari",
    feedback:
      "Beautiful destinations and perfect arrangements. The attention to detail was incredible, and I felt safe and comfortable throughout the entire trip.",
    rating: 5,
    img: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Arjun Kumar",
    feedback:
      "Very satisfied with the tour services. The communication was excellent, and the tour package was a great value. I would definitely use them again.",
    rating: 4,
    img: "https://i.pravatar.cc/150?img=6",
  },
];

const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 3) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setStartIndex((prev) => (prev + 3) % testimonials.length);
  };

  const prev = () => {
    setStartIndex(
      (prev) => (prev - 3 + testimonials.length) % testimonials.length
    );
  };

  const visibleTestimonials = [
    testimonials[startIndex],
    testimonials[(startIndex + 1) % testimonials.length],
    testimonials[(startIndex + 2) % testimonials.length],
  ];

  return (
    <div className=" py-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-[#177e8f] mb-4 tracking-tight">
            Our Traveler Reviews
          </h2>
          <p className="text-gray-500 text-xl font-light">
            Hear from our satisfied customers and see why they love traveling
            with us.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center">
          {/* Prev Button */}
          <button
            onClick={prev}
            className="absolute left-0 z-20 p-3 bg-gray-200 text-gray-700 rounded-full shadow-lg hover:bg-gray-300 transition-colors duration-200 text-xl"
          >
            &#8592;
          </button>

          {/* Review Cards */}
          <div className="flex gap-8 overflow-hidden w-full justify-center">
            {visibleTestimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 flex-1 min-w-[320px] max-w-[360px] shadow-lg border border-gray-100 hover:shadow-2xl transform transition-all duration-500"
              >
                {/* Profile and Rating */}
                <div className="flex items-center mb-6">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-16 h-16 rounded-full border-2 border-indigo-400 mr-4 shadow-md"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-xl">
                      {t.name}
                    </p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < t.rating ? "text-yellow-400" : "text-gray-300"
                          } text-lg`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Feedback */}
                <p className="text-gray-600 text-base leading-relaxed italic">
                  "{t.feedback}"
                </p>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={next}
            className="absolute right-0 z-20 p-3 bg-gray-200 text-gray-700 rounded-full shadow-lg hover:bg-gray-300 transition-colors duration-200 text-xl"
          >
            &#8594;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;