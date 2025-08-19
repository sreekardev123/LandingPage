import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import logo from '../../assets/mycpmpanylogo.jpeg';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLoginClick = (e) => {
    e.preventDefault();
    setDropdownOpen(true);

    // Auto close after 7 seconds
    setTimeout(() => {
      setDropdownOpen(false);
    }, 10000);
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-left">
        <a href="#home"><img src={logo} alt="Logo" className="navbar-logo" /></a>
        <a href="#home"><span className="navbar-company">24HR7 COMMERCE PVT. LTD</span></a>
      </div>

      <div className="navbar-right">
        <ul className="navbar-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><span className="weather-icon">🌞</span></li>

          {/* Dropdown */}
          <li className={`dropdown ${dropdownOpen ? 'show' : ''}`}>
            <a href="#login" className="login-button" onClick={handleLoginClick}>
              Log In ▾
            </a>
            <ul className="dropdown-menu">
              <li><Link to="/admin-login">Admin Login</Link></li>
              <li><Link to="/client-login">Client Login</Link></li>
              <li><Link to="/professional-login">Professional Login</Link></li>
              <li><Link to="/employee-login">Employee Login</Link></li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
