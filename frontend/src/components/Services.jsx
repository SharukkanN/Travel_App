import React from 'react';
import { FaGlobeAsia, FaPlane, FaHospital, FaHeart, FaTree, FaSun, FaMountain } from 'react-icons/fa';
import { MdOutlineAirlineSeatReclineExtra } from 'react-icons/md';

const services = [
    {
        title: "Sri Lanka Tours",
        icon: FaGlobeAsia,
        items: [
            { name: "Cultural tours", icon: FaHeart },
            { name: "Wildlife & nature tours", icon: FaTree },
            { name: "Beach holidays", icon: FaSun },
            { name: "Hill country tours", icon: FaMountain },
        ]
    },
    {
        title: "International Tours",
        icon: MdOutlineAirlineSeatReclineExtra,
        items: [
            { name: "Group tours" },
            { name: "Tailor-made packages" },
            { name: "Hotel & visa assistance" },
        ]
    },
    {
        title: "Air Ticketing",
        icon: FaPlane,
        items: [
            { name: "Flight booking" },
            { name: "Best price deals" },
            { name: "24/7 support" },
        ]
    },
    {
        title: "Medical Tourism",
        icon: FaHospital,
        items: [
            { name: "Health check-up tours" },
            { name: "Hospital coordination" },
            { name: "Full support" },
        ]
    },
    {
        title: "Custom Solutions",
        icon: FaHeart,
        items: [
            { name: "Honeymoon packages" },
            { name: "Corporate travel" },
            { name: "Pilgrimage tours" },
            { name: "Student visa travel" },
        ]
    },
];

const Services = () => {
    return (
        <div className=" py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl font-extrabold text-[#177e8f] tracking-tight sm:text-4xl">
                    Our Core Services
                </h2>
                <p className="mt-2 text-md text-gray-500 max-w-2xl mx-auto">
                    We offer a wide range of tailored travel solutions to make your journey unforgettable.
                </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 rounded-lg shadow-md p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 hover:shadow-xl"
                    >
                        <div className="flex-shrink-0">
                            <service.icon className="h-12 w-12 text-blue-600" />
                        </div>
                        <div className="mt-4">
                            <h3 className="text-xl font-semibold text-gray-900">
                                {service.title}
                            </h3>
                            <ul className="mt-2 text-sm text-gray-600 space-y-1">
                                {service.items.map((item, i) => (
                                    <li key={i} className="flex items-center justify-center">
                                        {item.icon ? (
                                            <item.icon className="h-4 w-4 text-blue-400 mr-2" />
                                        ) : (
                                            <svg className="h-4 w-4 text-blue-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                        <span>{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;