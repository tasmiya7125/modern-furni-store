import React from "react";
import Slider from "./Slider";
import About from "./About";
import Products from "./Products";
import Contact from "./Contact";
import "../index.css";

const Home = () => {
  return (
    <div>
      {/* ================= HOME ================= */}
      <section id="home" className="section-area">
        <Slider />
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section-area">
        <About />
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="products" className="section-area">
        <Products />
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section-area">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
