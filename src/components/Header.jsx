import React from "react";
import "../styles/style.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="/images/logo.jpg" alt="Company Logo" />
        <h1>GeenathLine Cars</h1>
      </div>
      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Cars</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
