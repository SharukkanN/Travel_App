// src/App.jsx
import React from "react";
import { Route, Routes } from "react-router-dom";

// User Pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Login from "./pages/SignUp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import UserTypeSelection from "./pages/UserTypeSelection";
import QuestionsPage from "./pages/QuestionsPage";
import SignIn from "./pages/SignIn";
import Booking from "./pages/Booking";
import Srilanka from "./pages/Srilanka";
import International from "./pages/International";
import Medical from "./pages/Medical";
import Blog from "./pages/Blog";
import TourBooking from "./pages/TourBooking";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDashboardHome from "./pages/admin/Dashboard";
import AdminAppointments from "./pages/admin/Appointments";
import AdminUsers from "./pages/admin/Users";
import AdminSettings from "./pages/admin/Settings";
import AdminDoctor from "./pages/admin/AdminDoctors";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import AirTickets from "./pages/AirTickets";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#177e8f]/20 to-[#eead0b]/10">
      <Routes>
        {/* PUBLIC / USER ROUTES */}
        <Route
          path="/*"
          element={
            <div className="mx-4 sm:mx-[2%]">
              <Navbar />
              <div className="pt-24">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/doctors" element={<Doctors />} />
                  <Route path="/doctors/:speciality" element={<Doctors />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/my-profile/:id" element={<MyProfile />} />
                  <Route path="/my-appointments" element={<MyAppointments />} />
                  <Route path="/appointment/:docId" element={<Appointment />} />
                  <Route path="/step1" element={<UserTypeSelection />} />
                  <Route path="/patient/questions" element={<QuestionsPage />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/booking" element={<Booking />} />
                  <Route path="/sri-lanka-tours" element={<Srilanka />} />
                  <Route path="/international-tours" element={<International />} />
                  <Route path="/air-tickets" element={<AirTickets />} />
                  <Route path="/medical-tour" element={<Medical />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/booking-contact" element={<TourBooking />} />
                </Routes>
              </div>
              <Footer />
            </div>
          }
        />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="dashboard" element={<AdminDashboardHome />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="doctors" element={<AdminDoctor />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* DOCTOR ROUTES */}
        <Route path="/doctor-panel/:id" element={<DoctorDashboard />}>
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="appointments" element={<DoctorAppointments />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
