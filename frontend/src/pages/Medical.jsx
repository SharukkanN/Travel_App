import React from "react";
import {
  FaHospital,
  FaHeartbeat,
  FaUserMd,
  FaPlane,
  FaHotel,
  FaBus,
  FaCheckCircle,
  FaQuestionCircle,
  FaAward,
  FaSpa,
} from "react-icons/fa";
import { motion } from "framer-motion";

const MedicalTourism = () => {
  const floatVariants = {
    animate: {
      y: ["0%", "-20%", "0%"],
      x: ["0%", "10%", "-10%", "0%"],
      rotate: [0, 15, -15, 0],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="relative overflow-hidden  py-16 px-6 sm:px-8 lg:px-12">
      {/* Floating Background Icons */}
      <motion.div
        className="absolute top-10 left-0 text-[#177e8f] text-6xl opacity-20"
        variants={floatVariants}
        animate="animate"
      >
        <FaPlane />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-0 text-[#eead0b] text-7xl opacity-15"
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "2s" }}
      >
        <FaHeartbeat />
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-1/4 text-[#177e8f] text-5xl opacity-25"
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "4s" }}
      >
        <FaHospital />
      </motion.div>
      <motion.div
        className="absolute top-1/2 left-1/3 text-[#eead0b] text-6xl opacity-15"
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "1s" }}
      >
        <FaSpa />
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 right-1/4 text-[#177e8f] text-6xl opacity-20"
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "3s" }}
      >
        <FaAward />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4">
            Experience World-Class Healthcare While Exploring{" "}
            <span className="text-[#177e8f]">Sri Lanka</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Affordable, high-quality medical services combined with leisure, culture, and nature. Let us plan your full medical & recovery tour.
          </p>
        </motion.div>

        {/* Medical Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {[
            {
              icon: <FaHospital className="text-[#eead0b] h-8 w-8 mr-3" />,
              title: "Health Check-Up Packages",
              items: [
                "Comprehensive Blood Tests (FBC, FBS, Lipid Profile, Liver, Kidney, Thyroid)",
                "Cardiovascular & Diabetes Screening",
                "Full Body Check-Ups & Preventive Screening",
              ],
            },
            {
              icon: <FaUserMd className="text-[#eead0b] h-8 w-8 mr-3" />,
              title: "Specialized Treatments",
              items: [
                "Cardiology & Heart Care",
                "Orthopedics & Joint Replacement",
                "Cosmetic & Plastic Surgery",
                "Fertility & IVF Treatments",
                "Eye & Dental Care",
              ],
            },
            {
              icon: <FaCheckCircle className="text-[#eead0b] h-8 w-8 mr-3" />,
              title: "Hospital Partnerships",
              items: [
                "Top Hospitals & Clinics in Colombo, Kandy, and Galle",
                "Certified doctors & modern equipment",
                "24/7 emergency care and support",
              ],
            },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105 border-t-4 border-[#177e8f]"
            >
              <div className="flex items-center mb-4">
                {service.icon}
                <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
              </div>
              <ul className="text-gray-700 space-y-2 list-disc list-inside">
                {service.items.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Tour Packages */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Tour Packages & Combos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <FaPlane className="text-[#177e8f] text-5xl mb-4" />,
                title: "Health + Holiday Packages",
                desc: "Medical treatment combined with city tours, beach relaxation, or cultural experiences.",
              },
              {
                icon: <FaHotel className="text-[#177e8f] text-5xl mb-4" />,
                title: "Accommodation Assistance",
                desc: "Hotels or guesthouses near hospitals with full support.",
              },
              {
                icon: <FaBus className="text-[#177e8f] text-5xl mb-4" />,
                title: "Airport Pickup & Personal Assistance",
                desc: "Hassle-free pickup/drop and medical assistant or translator included.",
              },
            ].map((pkg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.3 }}
                className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105 flex flex-col items-center text-center border-t-4 border-[#177e8f]"
              >
                {pkg.icon}
                <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
                <p className="text-gray-700">{pkg.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Sri Lanka / Benefits */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="bg-gradient-to-r from-[#177e8f]/20 to-[#eead0b]/20 backdrop-blur-md rounded-3xl shadow-xl p-12 mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Why Choose Sri Lanka?</h2>
          <ul className="space-y-4 text-gray-700 max-w-3xl mx-auto list-disc list-inside">
            <li>High-quality medical services at lower costs than many countries</li>
            <li>Qualified doctors & modern medical facilities</li>
            <li>Short waiting times for appointments and procedures</li>
            <li>Safe & serene environment for recovery</li>
            <li>Explore beautiful destinations after treatment</li>
            <li>Personalized medical packages & aftercare</li>
          </ul>
        </motion.div>

        {/* Step-by-Step Process */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">How It Works</h2>
          <ol className="space-y-6 max-w-3xl mx-auto text-gray-700 list-decimal list-inside">
            <li>Contact us with your medical requirements</li>
            <li>Receive a customized medical & travel package</li>
            <li>Book flights, accommodation, and hospital appointments</li>
            <li>Travel to Sri Lanka with complete support</li>
            <li>Receive treatment & enjoy recovery with leisure activities</li>
            <li>Return home safely with post-treatment aftercare instructions</li>
          </ol>
        </motion.div>

        {/* FAQ Section */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            {[
              {
                question: "Is medical treatment in Sri Lanka affordable?",
                answer: "Yes! Sri Lanka provides world-class healthcare at a fraction of the cost compared to many countries.",
              },
              {
                question: "Do you assist with visas and travel?",
                answer: "Absolutely. We handle your travel, visas, accommodation, and hospital appointments for a seamless experience.",
              },
              {
                question: "Are there English-speaking medical staff?",
                answer: "Yes. All hospitals and clinics have English-speaking doctors, nurses, and support staff.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl hover:shadow-2xl transition border-l-4 border-[#177e8f]">
                <div className="flex items-center mb-2">
                  <FaQuestionCircle className="text-[#eead0b] h-6 w-6 mr-3" />
                  <h3 className="font-bold text-gray-900">{faq.question}</h3>
                </div>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Inquiry Form */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-4xl mx-auto mb-16 border-t-4 border-[#177e8f]">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Plan Your Medical Tour Now</h2>
          <form className="space-y-5">
            <input type="text" placeholder="Full Name" required className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-[#177e8f] focus:border-[#177e8f]" />
            <input type="number" placeholder="Age" required className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-[#177e8f] focus:border-[#177e8f]" />
            <input type="text" placeholder="Medical Concern" required className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-[#177e8f] focus:border-[#177e8f]" />
            <input type="date" placeholder="Preferred Date" required className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-[#177e8f] focus:border-[#177e8f]" />
            <input type="text" placeholder="Contact Info" required className="w-full rounded-lg border-gray-300 shadow-sm py-3 px-4 focus:ring-[#177e8f] focus:border-[#177e8f]" />
            <input type="file" className="w-full text-gray-700" />
            <button type="submit" className="w-full py-3 px-6 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-[#177e8f] to-[#eead0b] hover:from-[#155d65] hover:to-[#cc9507] shadow-lg transform hover:scale-105 transition">
              🚀 Submit Inquiry
            </button>
          </form>
        </motion.div>

        {/* Testimonials */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                text: "Thanks to WingsPro Holidays, my knee surgery and recovery were seamless, and I enjoyed Sri Lanka's beaches!",
                name: "– John D.",
              },
              {
                text: "I received excellent dental treatment while exploring Colombo. Highly recommend this service!",
                name: "– Maria S.",
              },
              {
                text: "A perfect combination of medical care and a vacation. Everything was handled professionally.",
                name: "– Ahmed K.",
              },
            ].map((t, idx) => (
              <div key={idx} className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 text-center hover:shadow-2xl transition border-t-4 border-[#177e8f]">
                <p className="text-gray-700 mb-4">{t.text}</p>
                <h3 className="font-bold text-gray-900">{t.name}</h3>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MedicalTourism;
