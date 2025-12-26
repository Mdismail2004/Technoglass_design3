import React, { useState } from "react";
import "./Automotive.css";

/* -------- IMAGES -------- */
import heroImage from "../../assets/Automotive/autohero.avif";
import wind1 from "../../assets/Automotive/windscreen1.jpg";
import wind3 from "../../assets/Automotive/wind2.jpg";
import side1 from "../../assets/Automotive/sidescreenjpg.jpg";
import side2 from "../../assets/Automotive/sidescreen2.jpg";
import safe1 from "../../assets/Automotive/Safetylaminatedglass.webp";
import safe2 from "../../assets/Automotive/safetylaminated2.jpg";
import rear1 from "../../assets/Automotive/rearglass.jpg";
import rear2 from "../../assets/Automotive/rearglass2.jpg";

/* ================= PAGE ================= */
const AutomotiveGlass = () => {
  return (
    <main className="automotive-glass-page">
      <Hero />
      <TabsSection />
    </main>
  );
};

export default AutomotiveGlass;

/* ================= HERO ================= */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Automotive Glass <br />
            Engineered for <br />
            <span className="highlight">Safety & Clarity</span>
          </h1>

          <p>
            Premium windshields and glazing solutions for OEMs, fleets, and
            aftermarket repair with certified performance standards.
          </p>

          <div className="hero-buttons">
           
           
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img src={heroImage} alt="Automotive Glass" />
            <div className="image-badge">✓ Certified Quality</div>
          </div>

          <div className="hero-card">
            <h3>Premium Windshields</h3>

            <div className="specs">
              <div className="spec">
                <span>Thickness</span>
                <strong>5–6 mm</strong>
              </div>
              <div className="spec">
                <span>Safety</span>
                <strong>ANSI Z26.1</strong>
              </div>
              <div className="spec">
                <span>Warranty</span>
                <strong>10 Years</strong>
              </div>
            </div>

            <button className="btn card-btn">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= TABS ================= */
function TabsSection() {
  const [activeTab, setActiveTab] = useState("Windshields");

  return (
    <section className="tabs-section">
      <div className="section-title-container">
        <h2 className="section-title">
           Premium Automotive Glass Solutions 
        </h2>
        <p className="section-subtitle">
          Advanced windshield and glazing technologies for modern vehicles
        </p>
      </div>

      <div className="tabs">
        {["Windshields", "Side Glass", "Rear Glass", "Safety Laminates"].map(
          (tab) => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          )
        )}
      </div>

      <div className="tabs-content">
        {activeTab === "Windshields" && (
          <TabContent
            title="Windshields"
            desc="Enhanced impact resistance with advanced optical clarity."
            images={[wind1, wind3]}
          />
        )}

        {activeTab === "Side Glass" && (
          <TabContent
            title="Side Glass"
            desc="Precision tempered side glass with optimal visibility."
            images={[side1, side2]}
          />
        )}

        {activeTab === "Rear Glass" && (
          <TabContent
            title="Rear Glass"
            desc="Rear glass with heating and defog options."
            images={[rear1, rear2]}
          />
        )}

        {activeTab === "Safety Laminates" && (
          <TabContent
            title="Safety Laminates"
            desc="High-performance laminated safety glass."
            images={[safe1, safe2]}
          />
        )}
      </div>
    </section>
  );
}

/* ================= TAB CONTENT ================= */
function TabContent({ title, desc, images }) {
  return (
    <div className="tab-layout">
      <div className="tab-images">
        {images.map((img, i) => (
          <div key={i} className="tab-image">
            <img src={img} alt={title} />
          </div>
        ))}
      </div>

      <div className="tab-info">
        <h2>{title}</h2>
        <p>{desc}</p>

        <a href="#" className="tab-button">
          Download Datasheet
        </a>

        <div className="tab-table">
          <h3>Compare Variants</h3>
          <table>
            <tbody>
              <tr>
                <td>Product</td>
                <td>Various</td>
              </tr>
              <tr>
                <td>Thickness</td>
                <td>5 mm</td>
              </tr>
              <tr>
                <td>Safety</td>
                <td>ANSI Z26.1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
