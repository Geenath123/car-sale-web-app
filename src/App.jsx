import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./styles/style.css";

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <Home />
      <Footer />
    </>
  );
}

export default App;
