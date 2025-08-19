import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./Components/Home/Homepage.jsx";
import Navbar from "./Components/NavBar/Navbar.jsx";
import FeaturePage from "./Components/Features/FeaturePage.jsx";
import AboutPage from "./Components/Aboutus/AboutPage.jsx";
import ServicePage from "./Components/Services/ServicePage.jsx";
import GalleryCarousel from "./Components/GalleryItems/GalleryCarousel.jsx";
import TestimonialItem from "./Components/Testimonials/TestimonialItem.jsx";
import ContactForm from "./Components/Contact/ContactusForm.jsx";
import AdminLogin from "./Components/Login/Admin/AdminLogin.jsx";
import ClientLogin from "./Components/Login/Client/ClientLogin.jsx";
import ProfessionalLogin from "./Components/Login/Professional/ProfessionalLogin.jsx";
import EmployeeLogin from "./Components/Login/Employee/EmployeeLogin.jsx";

// This is your homepage layout
const MainPage = () => (
  <>
    <Navbar />
    <div id="home"><HomePage /></div>
    <div id="features"><FeaturePage /></div>
    <div id="about"><AboutPage /></div>
    <div id="services"><ServicePage /></div>
    <div id="gallery"><GalleryCarousel /></div>
    <div id="testimonials"><TestimonialItem /></div>
    <div id="contact"><ContactForm /></div>
  </>
);

function App() {
  return (
    <Routes>
      {/* Home page */}
      <Route path="/" element={<MainPage />} />

      {/* Login pages */}
      <Route path="/admin-login" element={<AdminLogin />} />
     <Route path="/client-login" element={<ClientLogin/>}/>
     <Route path="/professional-login" element={<ProfessionalLogin/>}/>
     <Route path="/employee-login" element={<EmployeeLogin/>}/>
    </Routes>
  );
}

export default App;
