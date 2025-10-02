import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets"; // adjust path if needed

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const navLinks = [
    { path: "/", label: "HOME" },
    { path: "/about", label: "ABOUT" },
    { path: "/sri-lanka-tours", label: "SRI LANKA" },
    { path: "/international-tours", label: "INTERNATIONAL" },
    { path: "/medical-tour", label: "MEDICAL TOUR" },
    { path: "/air-tickets", label: "AIR TICKETS" },
    { path: "/blog", label: "BLOG" },
    { path: "/booking-contact", label: "BOOKING" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex items-center justify-between text-sm py-4 px-6 border-b border-b-gray-300"
      style={{ backgroundColor: "white" }}
    >
      {/* Logo */}
      <img
        src={assets.logo} // your logo image
        alt="TravelPlus Logo"
        className="h-12 w-auto cursor-pointer object-contain" // bigger logo only
        onClick={() => navigate("/")}
      />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-6 font-medium">
        {navLinks.map((link, idx) => (
          <NavLink key={idx} to={link.path}>
            <li
              className="py-1 transition-colors duration-300"
              style={{ color: "#177e8f" }} // white text by default
              onMouseEnter={(e) => (e.target.style.color = "#f0af0d")} // hover color
              onMouseLeave={(e) => (e.target.style.color = "#177e8f")}
            >
              {link.label}
            </li>
          </NavLink>
        ))}
      </ul>

      {/* Mobile Hamburger */}
      <img
        onClick={() => setShowMenu(true)}
        className="w-8 cursor-pointer md:hidden"
        src={assets.menu_icon}
        alt="menu"
      />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          showMenu ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ backgroundColor: "white" }}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <img
            src={assets.logo}
            alt="TravelPlus Logo"
            className="h-14 w-auto cursor-pointer"
            onClick={() => {
              navigate("/");
              setShowMenu(false);
            }}
          />
          <img
            onClick={() => setShowMenu(false)}
            className="w-6 cursor-pointer"
            src={assets.cross_icon}
            alt="close"
          />
        </div>

        <ul className="flex flex-col gap-6 p-6 text-lg font-medium">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              onClick={() => setShowMenu(false)}
            >
              <li
                className="transition-colors duration-300"
                style={{ color: "#177e8f" }}
                onMouseEnter={(e) => (e.target.style.color = "#f0af0d")}
                onMouseLeave={(e) => (e.target.style.color = "#177e8f")}
              >
                {link.label}
              </li>
            </NavLink>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
