import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/oemHero.jpg";
import "./Slider.css";

const slides = [
  { title: "ARCHITECTURAL GLASS", image: hero1, link: "/architectural-glass" },
  { title: "AUTOMOTIVE GLASS", image: hero2, link: "/automotive-glass" },
  { title: "OEM GLASS", image: hero3, link: "/OEM" }
];

export default function Slider() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <div
      className="slider"
      style={{
        backgroundImage: `
          linear-gradient(rgba(28,40,51,0.65), rgba(28,40,51,0.65)),
          url(${slides[index].image})
        `
      }}
    >
      {/* ✅ CENTER BRAND OVERLAY */}
      <div className="brand-center">
        <h1 className="brand-title">TECHNOGLASS</h1>
        <p className="brand-quote">
          Engineering Glass. Shaping Modern Architecture.
        </p>
      </div>

      {/* ✅ LEFT SLIDE CONTENT (UNCHANGED) */}
      <div className="overlay">
        <h1 key={slides[index].title} className="slide-text">
          {slides[index].title}
        </h1>

        <button
          className="slide-btn"
          onClick={() => navigate(slides[index].link)}
        >
          Explore This
        </button>
      </div>

      {/* NAV BUTTONS */}
      <button
        className="nav prev"
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
      >
        ❮
      </button>

      <button
        className="nav next"
        onClick={() => setIndex((index + 1) % slides.length)}
      >
        ❯
      </button>
    </div>
  );
}
