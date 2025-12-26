import React, { useState, useRef } from "react";
import Slider from "../../components/Slider";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaPlay, FaTimes, FaArrowLeft } from "react-icons/fa";
import glassVideo from "../../assets/Video/Samplevideo2.mp4";
import "./Home.css";
import archImg from "../../assets/cardimg/Cardimg.jpg";
import autoImg from "../../assets/cardimg/autocardimg2webp.webp";
import oemImg from "../../assets/cardimg/OEMimages.jpg";
import securityImg from "../../assets/cardimg/securitycard.jpg";
import Solutionscard from "../Solutionscards/Solutionscard";
import Reviews from "../CustomerTestimonials/Customerfeedback";
import { LanguageContext } from "../../context/LanguageContext.jsx";

export default function Home() {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause(); // stop video
      videoRef.current.currentTime = 0; // reset video
    }
    setShowVideo(false); // close modal
  };

  return (
    <>
      <Slider />

      <section className="our-story">
        <div className="our-story-container">
          {/* LEFT CONTENT */}
          <motion.div
            className="our-story-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2>Our Story</h2>

            <p>
              At <strong>Technoglass</strong>, we have been delivering
              high-quality architectural, automotive, and security glass
              solutions since <strong>1993</strong>. With over
              <strong> 30 years of expertise</strong>, we combine precision
              engineering, innovation, and craftsmanship.
            </p>

            <p>
              Our commitment to safety, sustainability, and customer-focused
              solutions enables us to serve commercial, residential, and
              industrial projects across the Gulf region with excellence.
            </p>

            <div className="our-story-actions">
              <Link to="/about" className="our-story-btn">
                Learn More About Us
              </Link>

              <button
                className="video-play-btn"
                onClick={() => setShowVideo(true)}
              >
                <FaPlay /> Watch Manufacturing
              </button>
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div className="our-story-highlight">
            <h3>Why Technoglass?</h3>
            <ul>
              <li>30+ Years Experience</li>
              <li>Premium Glass Quality</li>
              <li>Trusted Safety Standards</li>
              <li>Customer-Centric Approach</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* =========================
   TECHNOGLASS STRENGTHS
========================= */}
      <section className="tg-strengths">
        <div className="tg-container">
          <motion.div
            className="tg-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Technoglass Strengths</h2>
            <p>
              Built on decades of expertise, innovation, and uncompromising
              quality.
            </p>
          </motion.div>

          <div className="tg-content">
            {/* LEFT IMAGE */}
            <motion.div
              className="tg-image"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <img
                src={autoImg}
                alt="Technoglass Manufacturing Strengths"
                loading="lazy"
              />
            </motion.div>

            {/* RIGHT STRENGTH POINTS */}
            <motion.div
              className="tg-points"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="tg-point">
                10+ years of experience in handling different coated glass
              </div>
              <div className="tg-point">
                Over 1300 windshields developed across 30+ years of operation
              </div>
              <div className="tg-point">OEM-focused Glass Manufacturing</div>
              <div className="tg-point">
                ISO-certified Quality & Safety Processes
              </div>
              {/* <div className="tg-point">In-house Design & Tool Development</div> */}
              {/* <div className="tg-point">High-volume & Precision Production</div> */}
            </motion.div>
          </div>

          {/* CTA */}
          <div className="tg-cta">
            <Link to="/strengths" className="tg-btn">
              View All Strengths
            </Link>
          </div>
        </div>
      </section>

      {/* =========================
   PRODUCTS / SOLUTIONS
========================= */}
      <Solutionscard />

      <section className="cert-preview">
        <div className="cert-container">
          <h2>Certified for Quality & Safety</h2>
          <p className="cert-subtitle">
            Our manufacturing processes meet internationally recognized ISO
            standards.
          </p>

          <div className="cert-grid">
            <div className="cert-card">
              <h3>ISO 9001</h3>
              <span>Quality Management</span>
              <small>2015</small>
            </div>

            <div className="cert-card">
              <h3>ISO 14001</h3>
              <span>Environmental Management</span>
              <small>2015</small>
            </div>

            <div className="cert-card">
              <h3>ISO 45001</h3>
              <span>Health & Safety</span>
              <small>2018</small>
            </div>
          </div>

          <Link to="/certifications" className="cert-cta">
            View Certification Details
          </Link>

          <Reviews />
        </div>
         
      </section>

      {/* VIDEO MODAL */}
      {showVideo && (
        <div className="video-modal" onClick={closeVideo}>
          <div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
          >
            {/* BACK BUTTON */}
            <button className="video-back" onClick={closeVideo}>
              <FaArrowLeft /> Back
            </button>

            {/* CLOSE (X) BUTTON */}
            <button className="video-close" onClick={closeVideo}>
              <FaTimes />
            </button>

            {/* VIDEO */}
            <video ref={videoRef} controls autoPlay>
              <source src={glassVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
           
          </div>
        </div>
      )}
    </>
  );
}
