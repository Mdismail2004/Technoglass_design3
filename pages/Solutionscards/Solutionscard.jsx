import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Solutionscard.css";

/* IMAGES */
import laminationImg from "../../assets/Cardsolution/lamination.jpg";
import temperingImg from "../../assets/Cardsolution/TemperedGlass.jpg";
import glazingImg from "../../assets/Cardsolution/double-glazing.avif";
import curveImg from "../../assets/Cardsolution/curve-bending.jpg";
import mirrorImg from "../../assets/Cardsolution/mirror.jpg";
import coatedImg from "../../assets/Cardsolution/coated-glass.jpg";
import bulletImg from "../../assets/Cardsolution/bullet-proof.jpg";
import heatImg from "../../assets/Cardsolution/heat-strength.jpg";
import ceramicImg from "../../assets/Cardsolution/ceramic-frit.jpg";
import patternImg from "../../assets/Cardsolution/patternedglassjpg.jpg";

const solutionsData = [
  { title: "Lamination", desc: "Safety glass bonded with interlayers for enhanced strength and impact resistance.", img: laminationImg, path: "/glass/laminated" },
  { title: "Tempering", desc: "Heat-treated glass offering superior strength and safe breakage performance.", img: temperingImg, path: "/tempered" },
  { title: "Double Glazing", desc: "Insulated glass units improving thermal and acoustic efficiency.", img: glazingImg, path: "/glass/insulated" },
  { title: "360° Curve Bending", desc: "Precision curved glass for advanced architectural and automotive designs.", img: curveImg, path: "/curve-bending" },
  { title: "Mirror", desc: "High-clarity mirrors engineered for durability and perfect reflection.", img: mirrorImg, path: "/mirror" },
  { title: "Coated Glass & Low-E", desc: "Energy-efficient coated glass controlling heat and UV transmission.", img: coatedImg, path: "/glass/lowe" },
  { title: "Bullet Proof", desc: "Multi-layered laminated glass designed for maximum security protection.", img: bulletImg, path: "/bullet-proof" },
  { title: "Heat Strengthened", desc: "Glass with improved thermal resistance and mechanical strength.", img: heatImg, path: "/heat-strengthened" },
  { title: "Ceramic Frit & Printed", desc: "Decorative and functional printed glass with permanent ceramic inks.", img: ceramicImg, path: "/ceramic-frit" },
  { title: "Patterned Glass", desc: "Textured glass providing privacy while allowing natural light.", img: patternImg, path: "/ceramic-frit" },
];

export default function Solutionscard() {
  const [index, setIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(340);
  const [visibleCards, setVisibleCards] = useState(3);

  /* RESPONSIVE CARD CONTROL */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
        setCardWidth(280);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
        setCardWidth(300);
      } else {
        setVisibleCards(3);
        setCardWidth(340);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    if (index < solutionsData.length - visibleCards) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <section className="solutions-section">
      <div className="solutions-header">
        <h2>Designed. Engineered. Delivered.</h2>
        <p>Advanced glass solutions crafted for performance, safety, and design excellence.</p>
      </div>

      <div className="solutions-slider">
        <button className="nav-btn desktop-only" onClick={prev}>❮</button>

        <div className="slider-window">
          <motion.div
            className="slider-track"
            animate={{ x: -index * cardWidth }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            {solutionsData.map((item, i) => (
              <motion.div
                key={i}
                className="solution-card"
                whileHover={{ y: -8 }}
              >
                <div className="card-image">
                  <img src={item.img} alt={item.title} />
                </div>

                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to={item.path} className="explore-link">
                    Explore →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <button className="nav-btn desktop-only" onClick={next}>❯</button>
      </div>
    </section>
  );
}
