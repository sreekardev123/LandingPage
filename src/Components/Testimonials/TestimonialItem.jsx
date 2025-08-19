import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { RiDoubleQuotesL } from "react-icons/ri";
import "swiper/css";
import "swiper/css/pagination";
import "./TestimonialItem.css";

const testimonials = [
  {
    text: "They understood our brand and created a stunning website design. Professional, responsive, and on-time delivery. Highly recommended!",
    name: "Allan Collins",
    role: "Managing Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    color: "#009688",
  },
  {
    text: "Efficient, reliable, and results-oriented. Visually appealing website, improved online visibility. Highly recommended!",
    name: "Tanya Grant",
    role: "CEO & Founder",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    color: "#3f51b5",
  },
  {
    text: "Best decision we made. Stunning website, exceptional support. Always available and prompt issue resolution. Hassle-free experience!",
    name: "Clay Washington",
    role: "Fashion Designer",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    color: "#009688",
  },
  {
    text: "Working with them was a pleasure. They brought our vision to life and exceeded expectations!",
    name: "Sarah Lee",
    role: "Entrepreneur",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
    color: "#e91e63",
  },
  {
    text: "Their creativity and professionalism are unmatched. I would recommend them to anyone!",
    name: "James Carter",
    role: "Startup Founder",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    color: "#ff9800",
  },
  {
    text: "They have a brilliant design team that is always ready to go the extra mile!",
    name: "Olivia Parker",
    role: "Creative Director",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    color: "#4caf50",
  },
];

export default function TestimonialItem() {
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [isFullColor, setIsFullColor] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setIsFullColor(true);
      setTimeout(() => setIsFullColor(false), 2000);
      setHighlightIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="testimonial-container">
      <h2 className="testimonial-heading">What Our Clients Say</h2>
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={3}
        spaceBetween={20}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {testimonials.map((t, i) => {
          const isActive = i === highlightIndex;
          return (
            <SwiperSlide key={i}>
              <div
                className={`testimonial-card ${
                  isActive
                    ? isFullColor
                      ? "full-bg breathing"
                      : "corner-bg breathing"
                    : ""
                }`}
                style={{ "--card-color": t.color }}
              >
                <div className="quote-icon"><RiDoubleQuotesL /></div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-footer">
                  <img src={t.image} alt={t.name} className="testimonial-img" />
                  <div>
                    <h4>{t.name}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
