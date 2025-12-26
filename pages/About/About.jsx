import React from "react";
import "./About.css";

import whoImg from "../../assets/AboutUsImg/Who1.jpg";
import whatImg from "../../assets/AboutUsImg/What.jpg";
import storyImg from "../../assets/AboutUsImg/story.jpg";
import purposeImg from "../../assets/AboutUsImg/purpose.jpg";
import visionImg from "../../assets/AboutUsImg/vision.jpg";
import missionImg from "../../assets/AboutUsImg/mission.avif";
import safetyImg from "../../assets/AboutUsImg/safety.jpg";
import whyImg from "../../assets/AboutUsImg/whyjpg.jpg";
import journeyImg from "../../assets/AboutUsImg/journey.jpg";

export default function About() {
  const sections = [
    {
      title: "Who We Are",
      img: whoImg,
      content:
        "At Technoglass (Technical Glass Co.), we specialize in delivering high-quality architectural, automotive, and security glass solutions with precision and innovation.",
    },
    {
      title: "What We Do",
      img: whatImg,
      content: (
        <>
          <p>We design, manufacture, and supply advanced glass solutions.</p>
          <ul>
            <li>Architectural Glass</li>
            <li>Automotive Glass</li>
            <li>Security Glass</li>
          </ul>
        </>
      ),
    },
    {
      title: "Our Story",
      img: storyImg,
      content:
        "With decades of experience, Technoglass blends craftsmanship, advanced engineering, and continuous innovation to deliver long-term value.",
    },
    {
      title: "Our Purpose",
      img: purposeImg,
      content: (
        <>
          <p className="highlight">
            Supporting Mobility & Home for a Better Life
          </p>
          <p>Enhancing Physical Mobility</p>
          <p>Optimizing Living Environments</p>
          <p>Improving Quality of Life</p>
        </>
      ),
    },
    {
      title: "Vision",
      img: visionImg,
      content: "Make every glass deliver a great experience.",
    },
    {
      title: "Mission",
      img: missionImg,
      content:
        "To build a customer-centric organization driven by innovation, safety excellence, and operational excellence.",
    },
    {
      title: "Safety & Quality Commitment",
      img: safetyImg,
      content:
        "Safety is embedded at every stage — from design and manufacturing to delivery and installation.",
    },
    {
      title: "Why Technoglass",
      img: whyImg,
      content: (
        <ul>
          <li>Premium Quality Materials</li>
          <li>Advanced Engineering Expertise</li>
          <li>Global Safety Standards</li>
          <li>Customer-Focused Solutions</li>
        </ul>
      ),
    },
  ];

  return (
    <section className="about-page">
      {/* HERO */}
      <div className="about-hero">
        <div className="about-hero-overlay">
          <h1>About Technoglass</h1>
          <p>Engineering the Future of Glass Since 1991</p>
        </div>
      </div>

      <div className="about-wrapper">
        {sections.map((item, index) => (
          <div
            key={index}
            className={`zigzag-row ${index % 2 !== 0 ? "reverse" : ""}`}
          >
            <div className="zigzag-image">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="glass-card">
              <h2>{item.title}</h2>
              {item.content}
            </div>
          </div>
        ))}

        {/* JOURNEY INTRO */}
        <div className="zigzag-row reverse journey-section">
          <div className="zigzag-image">
            <img src={journeyImg} alt="Our Journey" />
          </div>
          <div className="glass-card">
            <h2>Our Journey</h2>
            <p>
              Our Journey From a single idea to a trusted name in specialty
              glass, our journey has been shaped by curiosity, craftsmanship,
              and an unwavering commitment to excellence. What began as a small
              operation with a bold vision has grown into a modern manufacturing
              company serving customers across industries and geographies. Over
              the years, we invested in advanced technologies, strengthened our
              technical capabilities, and built a culture rooted in quality,
              transparency, and continuous improvement. Each milestone—new
              product lines, expanded facilities, global certifications, and
              long‑term partnerships—has reinforced our belief that progress
              comes from discipline, innovation, and doing the right things
              consistently. Today, we stand as a company that blends engineering
              precision with customer‑centric thinking. Our journey is far from
              over; it continues every day as we push boundaries, embrace new
              challenges, and create solutions that shape safer, stronger, and
              more beautiful spaces.
            </p>
            <p> Our journey began with a simple belief: quality, innovation, and integrity can transform industries. Today, we stand as a trusted name in Architectural & Automotive glazing, driven by technology, craftsmanship, and a commitment to continuous improvement.</p>
            <p className="journey-highlight">
              Engineering precision with customer-centric thinking.
            </p>
            <div className="journey-customers">
              <strong>OEM:</strong> CEER, Volvo, Mercedes-Benz
            </div>
            <div className="journey-customers">
              <strong>Markets:</strong> KSA & MENA Regions
            </div>
          </div>
        </div>

        {/* HORIZONTAL TIMELINE */}
        <section className="journey-horizontal">
          <div className="journey-track">
            <div className="journey-line" />
            {[
              "1991 Stone Laying",
              "1992 Construction Completed",
              "1993 MENA Exports",
              "1994 Europe Export",
              "1997 Double Glass Line",
              "2003 Plant Expansion",
              "2010 Curve Bending Furnace",
              "2014 Tempering Furnace",
              "2020 SGCC Certification",
              "2023 OEM Collaborations",
              "2025 IATF 16949 Initiated",
            ].map((item, i) => (
              <div className="journey-step" key={i}>
                <span className="dot" />
                <span className="label">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
