import React from "react";
import "./ContactForm.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

const ContactForm = () => {
  return (
    <div className="contact-page">
      <div className="contact-box">
        
        {/* Left Side Form */}
        <div className="contact-left">
          <h2>Get In Touch</h2>
          <p>We are here for you! How can we help?</p>

          <form>
            <input type="text" placeholder="Enter your name" />
            <input type="email" placeholder="Enter your email address" />
            <textarea placeholder="Go ahead, we are listening..." />
            <button type="submit">Submit</button>
          </form>
        </div>

        {/* Right Side */}
        <div className="contact-right">
          {/* Illustration */}
          <img
            src="https://static.vecteezy.com/system/resources/previews/006/552/114/non_2x/isometric-style-illustration-of-login-to-website-free-vector.jpg"
            alt="Contact Illustration"
            className="contact-image"
          />

          {/* Contact Info */}
          <div className="contact-info">
            <p>📍 Plot no:34, Sai deep Nilayam, Sai Nagar Colony Main Road, <br></br>Mansoorabad, LB Nagar, Hyderabad, 500068</p>
            <p>📞 +91 9666698149</p>
            <p>📧 24hr7comit@gmail.com</p>
          </div>
        </div>

        {/* Social Icons Bar */}
        <div className="social-bar">
          <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
