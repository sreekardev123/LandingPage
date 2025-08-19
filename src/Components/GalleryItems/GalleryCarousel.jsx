import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import styles from "./GalleryCarousel.module.css";

const galleryItems = [
  {
    title: "Strategic Advisory",
    description: "Navigate business complexities with expert strategies.",
    image:
      "https://png.pngtree.com/thumb_back/fh260/background/20230316/pngtree-city-building-neon-background-image_1948832.jpg",
  },
  {
    title: "Capital Structuring",
    description: "Design the perfect mix of debt and equity funding.",
    image:
      "https://png.pngtree.com/thumb_back/fh260/background/20230304/pngtree-city-business-circle-neon-lights-buildings-shopping-mall-background-image_1745120.jpg",
  },
  {
    title: "Regulatory Framework",
    description: "Comply confidently with international regulations.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQIt1djTQ3_4ytHDZmmL4fCdVI5QbJep7B-8DUU1RAUWYDTGpiUZTVJXQ5rg1aomiKaTk&usqp=CAU",
  },
  {
    title: "IP Protection",
    description: "Turn intellectual property into profit.",
    image:
      "https://img.freepik.com/premium-photo/forex-graph-hologram-aerial-night-panoramic-cityscape-bangkok-developed-location-stock-market-researchers-southeast-asia-concept-fundamental-analysis-double-exposure_269648-4047.jpg",
  },
  {
    title: "Growth Tactics",
    description: "Scale strategically with tailored business tools.",
    image:
      "https://media.istockphoto.com/id/1321450863/photo/forex-graph-hologram-aerial-night-panoramic-cityscape-of-bangkok-the-developed-location-for.jpg?s=1024x1024&w=is&k=20&c=Yo_bfCT4G3t4sWpabR1W1vxkkV1YTYC45I6hrDWu6gU=",
  },
  {
    title: "Legal Protection",
    description: "Safeguard your innovations with robust legal strategies.",
    image:
      "https://media.istockphoto.com/id/2196896353/photo/smart-city-with-glowing-light-trails.jpg?s=612x612&w=0&k=20&c=6edzJKuXLtQ0M0awyrgp6lo9FB5whjKbXXERrXo6edg=",
  },
  {
    title: "Financial Framework",
    description: "Comply confidently with international regulations.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj5WUhYLSgMoulnyAvH0FvaS86NlvOioWJU9mtnhnTDXR9HwUZxcy0oCYLjDy9OgB6fGE&usqp=CAU",
  },

   {
    title: "CapitalMarket Structuring",
    description: "Design the perfect mix of debt and equity funding.",
    image:
      "https://images.shiksha.com/mediadata/images/articles/1731059087phpAbWFz8.jpeg",
  },

  {
    title: " Business Strategic Advisory",
    description: "Navigate business complexities with expert strategies and insights.",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/61420875e8aa26dd86f799af/B2B-Pipeline/960x0.jpg?format=jpg&width=960",
  }


  
];

const GalleryCarousel = () => {
  const swiperRef = useRef(null);
  const [direction, setDirection] = useState("next");

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection((prev) => {
        const newDirection = prev === "next" ? "prev" : "next";
        if (swiperRef.current) {
          swiperRef.current.slideNext(); // Always slide next for autoplay
          swiperRef.current.params.autoplay.reverseDirection =
            newDirection === "prev";
        }
        return newDirection;
      });
    }, 5000); // alternate direction every 5s

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`${styles.carouselWrapper} ${
        direction === "next" ? styles.animateLeft : styles.animateRight
      }`}
    >
      <h2 className={styles.carouselHeading}>Gallery</h2>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Autoplay, Pagination]}
        className={styles.swiperContainer}
      >
        {galleryItems.map((item, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <div className={styles.card}>
              <img
                src={item.image}
                alt={item.title}
                className={styles.cardImage}
              />
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.description}</p>
                <button className={styles.viewMoreBtn}>View More</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default GalleryCarousel;
