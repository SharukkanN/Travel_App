import React from "react";
import { motion } from "framer-motion";
import bgImage from "../assets/images/img10.jpg"; // Hero image

const About = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <div
        className="w-full h-[450px] md:h-[550px] flex items-center justify-center relative rounded-b-3xl overflow-hidden"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1c8293]/70 to-[#1c8293]/30"></div>
        <motion.div
          className="relative z-10 text-center px-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-[#f0af0d] mb-4">
            WINGSPRO HOLIDAYS
          </h1>
          <p className="text-white text-lg md:text-xl max-w-3xl mx-auto">
            Explore the wonders of Sri Lanka and the world with us. Unforgettable experiences, luxury tours, and personalized itineraries tailored just for you.
          </p>
        </motion.div>
      </div>

      {/* About Us Section */}
      <div className="my-20 px-6 md:px-20">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-3xl md:text-4xl font-semibold text-gray-700 mb-4">
            ABOUT <span className="text-[#1c8293] font-bold">US</span>
          </p>
          <p className="text-gray-600 max-w-4xl mx-auto text-base md:text-lg leading-relaxed">
            WINGSPRO HOLIDAYS is your trusted partner in crafting extraordinary travel experiences across Sri Lanka and worldwide. From breathtaking landscapes to cultural adventures and luxury retreats, we provide customized journeys for every traveler. Our expert team ensures seamless planning, safety, and memorable experiences, allowing you to enjoy your holidays without any worries.
          </p>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            className="bg-[#f0af0d]/10 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-[#1c8293] mb-4">Our Vision</h3>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              To become the premier travel agency connecting travelers to the most unforgettable experiences in Sri Lanka and worldwide, inspiring a passion for exploration and discovery.
            </p>
          </motion.div>

          <motion.div
            className="bg-[#1c8293]/10 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-[#f0af0d] mb-4">Our Mission</h3>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              To deliver personalized, hassle-free travel services with expertly curated itineraries, outstanding customer care, and attention to every detail, creating memories that last a lifetime.
            </p>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-2xl md:text-3xl font-semibold mb-6">
            WHY <span className="text-[#1c8293] font-bold">CHOOSE US</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Personalized Itineraries",
              desc: "Tailored tours designed to match your interests, pace, and preferences for an unforgettable journey.",
            },
            {
              title: "Expert Guides",
              desc: "Knowledgeable local guides provide insights, safety, and cultural context for every destination.",
            },
            {
              title: "Luxury & Comfort",
              desc: "Premium accommodations, transportation, and curated activities for a smooth and indulgent experience.",
            },
            {
              title: "Global & Local Destinations",
              desc: "From Sri Lanka’s hidden gems to international adventures, we make every trip seamless.",
            },
            {
              title: "Affordable Packages",
              desc: "Competitive pricing ensures exceptional value while maintaining high-quality service.",
            },
            {
              title: "24/7 Customer Support",
              desc: "Our dedicated team is always ready to assist, making your journey stress-free from start to finish.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="border p-6 rounded-3xl shadow-md hover:shadow-2xl transition-all cursor-pointer hover:bg-[#1c8293] hover:text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <h4 className="font-bold text-xl mb-2">{item.title}</h4>
              <p className="text-gray-700 md:text-base">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
