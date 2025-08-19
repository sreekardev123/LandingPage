import React from 'react';
import './FeaturePage.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const features = [
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
    title: 'Strategic Analysis and Planning',
    desc: 'Utilize advanced analytical tools and industry expertise to conduct comprehensive market analysis and develop tailored strategic plans for clients.',
  },
  {
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
    title: 'Digital Transformation',
    desc: 'Enable businesses to digitize operations and optimize workflows using the latest technology trends and tools.',
  },
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    title: 'Innovative Product Development',
    desc: 'Design and develop cutting-edge solutions tailored to market needs, using agile methodologies and user-centered design.',
  },
  {
    image: 'https://www.analyticssteps.com/backend/media/thumbnail/545695/9692100_1596201614_Title-banner.jpg',
    title: 'Market Intelligence',
    desc: 'Leverage data to provide actionable insights, competitive analysis, and forecasting for better decision-making.',
  },
  {
    image: 'https://www.vishwafin.com/static/picture/5StrategicFinancialPlanning.jpg',
    title: 'Customer Experience Optimization',
    desc: 'Improve customer satisfaction by analyzing journey touchpoints and implementing user-friendly enhancements.',
  },
  {
    image: 'https://media.licdn.com/dms/image/v2/D4D12AQHaAnnzhS3BTg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1690801520873?e=2147483647&v=beta&t=qu9HnxbroaOJBIxipghRabMScLRsbQhtwOq1Swbt2ck',
    title: 'Sustainable Business Strategy',
    desc: 'Develop sustainable practices that align business growth with environmental responsibility and social impact.',
  },
  {
    image: 'https://media.istockphoto.com/id/1368098469/photo/multi-racial-group-of-people-working-with-paperwork-on-a-board-room-table-at-a-business.jpg?s=612x612&w=0&k=20&c=4QHkMIKyvTxLr3VrHnclZYXus1N56M6ZhM9-wOOiF7E=',
    title: 'Alternative Energy Solutions',
    desc: 'Explore innovative approaches to harnessing renewable energy sources and reducing carbon footprints.',
  },
  {
    image: 'https://wikiemanagement.com/wp-content/uploads/Scope-of-Strategic-Management-What-is-Strategic-Management-Scope-What-is-the-Scope-of-Strategic-Management.webp',
    title: 'Strategic Management',
    desc: 'Understand the scope and importance of strategic management in achieving organizational goals.',
  }

];

function FeaturePage() {
  return (
    <div className="feature-page">
      <h2 className="feature-heading">Our Key Features</h2>
      <Swiper
        className="feature-swiper"
        modules={[Autoplay]}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          reverseDirection: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 30 },
          1024: { slidesPerView: 3, spaceBetween: 40 },
        }}
      >
        {features.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="feature-card">
              <div className="image-container">
                <img src={item.image} alt={item.title} className="feature-image" />
              </div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default FeaturePage;
