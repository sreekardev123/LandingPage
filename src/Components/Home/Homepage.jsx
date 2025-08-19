
import React, { useEffect, useState } from 'react';
import './HomePage.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import logo from '../../assets/mycpmpanylogo.jpeg';

const images = [
  'https://imgproxy.epicpxls.com/e00JDwBzqsk5AmGslToXf9n9ibqwyWL4UhiLqQzSlxE/rs:fill:800:600:0/g:no/aHR0cHM6Ly9pdGVt/cy5lcGljcHhscy5j/b20vdXBsb2Fkcy9w/aG90by84ZTE4Mjc3/NDdhZmY5ZThhMmY3/OWI0NTY2NTkyOTZm/Mw.jpg',
  'https://images.unsplash.com/photo-1548983965-416c1920352e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFuZGluZyUyMHBhZ2V8ZW58MHx8MHx8fDA%3D',
  'https://landingi.com/wp-content/uploads/2021/10/finance-landing-pages-660x371-optimized.webp',
  'https://png.pngtree.com/png-vector/20240322/ourmid/pngtree-digital-marketing-studio-landing-page-png-image_12183943.png',
  'https://cdn.dribbble.com/userupload/14138507/file/original-59b724a864911cfc5ea6ca835c86dd0f.png?format=webp&resize=400x300&vertical=center',
];

const HomePage = () => {
  const [showLogo, setShowLogo] = useState(true);

  // Toggle logo every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="homepage-container">
      <Swiper
        className="background-swiper"
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="slide-image-wrapper">
              <img src={img} alt={`bg${i}`} className="bg-image" />
              <div className="overlay-gradient" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="overlay-content">
        <h1 className="company-name">24HR7 COMMERCE PVT. LTD</h1>
        <p className="tagline">Empowering Business Digitally</p>

        {showLogo && (
          <img
            src={logo}
            className="company-logo-circle"
            alt="Company Logo"
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;
