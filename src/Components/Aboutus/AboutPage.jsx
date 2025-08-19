import React, { useState, useEffect } from "react";
import "./AboutPage.css";

const AboutPage = () => {
  const [flipped, setFlipped] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  const neonImages = [
    "https://www.statestreet.com/web/insights/articles/images/us-treasuries-still-safe-haven.jpg",
    "https://kinsta.com/fr/wp-content/uploads/sites/4/2018/08/how-to-optimize-images-for-web-and-performance.jpeg",
    "https://static.vecteezy.com/system/resources/thumbnails/023/028/809/small_2x/businessman-using-tablet-business-global-internet-connection-application-technology-and-digital-marketing-financial-and-banking-digital-link-tech-big-data-photo.jpg",
    "https://myvistage.com/hub/wp-content/uploads/sites/4/2022/06/22_222_0043-Sustaining-companies-long-term-BlogHero-1024x686-1.jpg",
    "https://specials-images.forbesimg.com/imageserve/5f6b5aac901e0c454fa599fa/960x0.jpg",
  ];

  useEffect(() => {
    // Preload images
    neonImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const flipInterval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 8000);

    const bgInterval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % neonImages.length);
    }, 6000);

    return () => {
      clearInterval(flipInterval);
      clearInterval(bgInterval);
    };
  }, []);

  return (
    
    <div className="about-container">
      {/* Left Side */}
      {/* <h2>Why Choose Us?</h2> */}
     
      <div className="left-section">
        <div className="left-content">
          {/* <h2 className="left-heading"></h2> */}
          <div className="welcome-card">
            <div className={`flip-card ${flipped ? "flipped" : ""}`}>
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  {/* <div className="animated-text">Welcome to 24HR7 Commerce Pvt Ltd</div> */}
                </div>
                <div className="flip-card-back">
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/PJ5BRNe3sEs?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="right-section">
        <div
          className="text-overlay"
          style={{ backgroundImage: `url(${neonImages[bgIndex]})` }}
        >
          <div className="text-content">
            <h2 className="glow-text">About Us</h2>
            <p>
              24HR7's Application Services partners with business and IT leaders
              to industry solutions, IPs and strategic partnerships with
              technology leaders is helping clients accelerate their digital
              transformation journey to modernize their enterprise making them
              future ready. 24HR7 brings together applications, platforms and
              cloud solutions to enhance the experience across all touchpoints,
              delivering superior business outcomes.
            </p>
            <h3 className="glow-text">Why Choose Us?</h3>
            <ul>
              <li>✅ Dedicated Teams</li>
              <li>✅ Ready For Challenges</li>
              <li>✅ Positive Attitude</li>
              <li>✅ Quick Resolutions</li>
              <li>✅ 24/7 Support</li>
              <li>✅ High Quality</li>
              <li>✅ Cost Effective</li>
              <li>✅ Well Established</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
