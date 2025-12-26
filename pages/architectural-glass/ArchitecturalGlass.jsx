import "./ArchietecturalGlass.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import heroImg from "../../assets/Architectureimage/heroimg.jpg";
import img1 from "../../assets/Architectureimage/LowEsolar.avif";
import img2 from "../../assets/Architectureimage/insulatedglass.jpg";
import img3 from "../../assets/Architectureimage/Laminatedglass.jpg";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ArchitecturalGlass() {
  const navigate = useNavigate();

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="arch-material-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="arch-hero-overlay"></div>

        <div className="arch-hero-center">
          <motion.div
            className="arch-hero-content"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <h1>Architectural Glass</h1>
            <h2>Engineered for Strength & Design</h2>
            <p>
              High-performance architectural glass for facades, commercial
              buildings, and modern infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= CARDS ================= */}
      <section className="arch-material-section">
        <h2 className="arch-card-title">Types of Architectural Glass</h2>

        <motion.div
          className="arch-card-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.25 }}
        >
          {[
            {
              img: img1,
              title: "Low-E & Solar Control Glass",
              path: "/glass/lowe",
            },
            { img: img2, title: "Insulated Glass", path: "/glass/insulated" },
            { img: img3, title: "Laminated Glass", path: "/glass/laminated" },
          ].map((card, i) => (
            <motion.div
              key={i}
              className="arch-material-card"
              variants={cardVariants}
              whileHover={{ scale: 1.06 }}
              onClick={() => navigate(card.path)}
            >
              <img src={card.img} alt={card.title} />
              <h4>{card.title}</h4>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= SPECIFICATION ================= */}
      <motion.section
        className="arch-spec-section"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="arch-spec-title">Specification</h2>

        <p>
          Laminated glass is a safety glass that holds together when shattered.
          An interlayer such as PVB or EVA provides strength, sound insulation,
          and impact resistance.
        </p>

        <ul>
          <li>Human impact and fall-risk zones</li>
          <li>Architectural facades and skylights</li>
          <li>Enhanced sound insulation</li>
          <li>Hurricane and security resistance</li>
          <li>Advanced autoclave processing lines</li>
        </ul>
      </motion.section>
    </>
  );
}
