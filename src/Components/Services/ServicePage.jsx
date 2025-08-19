import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./ServicePage.css";

const services = [
  {
    title: "Business",
    descriptions: [
      "We offer comprehensive business solutions.",
      "Startup guidance and corporate registration support.",
      "Streamlined processes for business growth.",
      "Tailored strategies for small and large businesses.",
    ],
    images: [
      "https://www.techicy.com/wp-content/uploads/2022/02/Important-is-IT-for-your-Business.jpg",
      "https://b2bblogassets.airtel.in/wp-content/uploads/2022/06/startup-company-scaled.jpg",
      "https://static.vecteezy.com/system/resources/thumbnails/013/577/994/small_2x/starting-new-working-day-as-a-team-top-view-of-group-of-six-young-people-holding-hands-together-and-smile-while-sitting-at-the-office-desk-photo.jpg",
      "https://png.pngtree.com/thumb_back/fh260/background/20230418/pngtree-accountants-discussing-sales-and-finance-planning-for-the-next-year-photo-image_51296100.jpg",
    ],
  },
  {
    title: "Financial",
    descriptions: [
      "Expert financial planning and tax guidance.",
      "Track your corporate expenses with ease.",
      "Budgeting, forecasting, and investment tips.",
      "Manage assets and grow wealth efficiently.",
    ],
    images: [
      "https://suborimida.com/wp-content/uploads/2024/10/post20.jpg",
      "https://happay.com/blog/wp-content/uploads/sites/12/2023/11/corporate-finance.webp",
      "https://st4.depositphotos.com/10325396/20155/i/450/depositphotos_201554746-stock-photo-double-exposure-image-stock-market.jpg",
      "https://tradebrains.in/wp-content/uploads/2022/01/Top-Housing-Finance-Companies-in-India-Cover-Image-1080x675.jpg",
    ],
  },
  {
    title: "Legal",
    descriptions: [
      "Legal assistance with precision and speed.",
      "Corporate and personal legal advice.",
      "Simplify contracts and regulatory filings.",
      "Stay compliant with latest legal reforms.",
    ],
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXcF8MMCu6I7y8zXg0J46yZs_HVa_AFjMwkQ&s",
      "https://www.aeccglobal.com.ph/images/2022/10/07/study-law-abroad.webp",
      "https://d1e00ek4ebabms.cloudfront.net/production/19cdfcfe-9d92-4bf3-a42b-9837f856bfaf.jpg",
      "https://imageio.forbes.com/specials-images/imageserve/6780c3e6182928b5a75f9806/Artificial-intelligence-and-technology-are-revolutionizing-the-legal-industry-in/960x0.jpg?format=jpg&width=960",
    ],
  },
  {
    title: "Advertisement",
    descriptions: [
      "Creative digital and media marketing.",
      "Grow your brand with social ads.",
      "Engage your audience with powerful campaigns.",
      "Video and content marketing strategies.",
    ],
    images: [
      "https://gegosoft.com/wp-content/uploads/2024/11/Best-Companies-in-Network-Marketing.webp",
      "https://njbmagazine.com/wp-content/uploads/2024/10/Advertising-Marketing-Trends_589427987.jpg",
      "https://www.markonik.com/public/img/uploads/blogs/1729516567.jpg",
      "https://t3.ftcdn.net/jpg/14/30/19/56/360_F_1430195693_uVmlNIAQIKGChCxD36t5ywkf5mOBmMy6.jpg",
    ],
  },
];

const directions = ["top", "bottom", "left", "right"];

const ServicePage = () => {
  const [activeDescriptions, setActiveDescriptions] = useState(
    services.map((service) => service.descriptions[0])
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDescriptions((prev) =>
        prev.map((_, i) => {
          const randomIndex = Math.floor(Math.random() * services[i].descriptions.length);
          return services[i].descriptions[randomIndex];
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="service-page">
      <h2 className="main-heading">Our Services</h2>
      <div className="card-grid">
        {services.map((service, index) => (
          <div key={index} className={`card`}>
            <div className={`swiper-container all-directions`}>
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                className={`card-swiper direction-${directions[index % 4]}`}
              >
                {service.images.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <img src={img} alt={service.title} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="card-content">
              <h3>{service.title}</h3>
              <p>{activeDescriptions[index]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicePage;
