import React from "react";
import "../styles/style.css";

function HeroSection() {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: "url('/images/showroom.jpg')", // ✅ direct public path
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Welcome to GeenathLine Cars</h1>
        <p>
          We offer a wide range of high-quality vehicles at unbeatable prices.
          Drive your dream car today with GeenathLine — trusted by thousands across Sri Lanka.
        </p>
        <button className="hero-btn">Explore Cars</button>
      </div>
    </section>
  );
}

export default HeroSection;
