import React from "react";
import { motion } from "framer-motion";
import heroImg from "../../assets/OEM/Transectorhero.webp";

/* COLOR PALETTE */
const COLORS = {
  crystalWhite: "#FFFFFF",
  frostGray: "#D9D9D9",
  iceBlue: "#A7D8F0",
  cyanGlow: "#00BFFF",
  steelBlue: "#4682B4",
  deepNavy: "#1C2833",
  glassGreen: "#7FFFD4",
};

export default function Transport() {
  return (
    <div style={{ background: COLORS.deepNavy, color: COLORS.crystalWhite }}>
      {/* ================= HERO SECTION ================= */}
      <section
        style={{
          height: "70vh",
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(28,40,51,0.92), rgba(0,0,0,0.75))",
            backdropFilter: "blur(6px)",
          }}
        />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            position: "relative",
            textAlign: "center",
            maxWidth: 900,
            padding: "0 20px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(34px, 5vw, 52px)",
              fontWeight: 800,
              color: COLORS.crystalWhite,
            }}
          >
            Glazing for the Transport Sector
          </h1>

          {/* Accent Line */}
          <div
            style={{
              width: 80,
              height: 4,
              background: COLORS.cyanGlow,
              margin: "18px auto",
              borderRadius: 10,
              boxShadow: `0 0 12px ${COLORS.cyanGlow}`,
            }}
          />

          <p
            style={{
              color: COLORS.iceBlue,
              fontSize: 18,
              marginTop: 10,
            }}
          >
            Advanced safety & performance glass for modern mobility
          </p>
        </motion.div>
      </section>

      {/* ================= CONTENT SECTION ================= */}
      <section
        style={{
          padding: "100px 10%",
          maxWidth: 1100,
          margin: "auto",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: 18,
            color: COLORS.frostGray,
            lineHeight: 1.9,
            textAlign: "center",
          }}
        >
          Our transport sector glazing solutions are engineered to meet the
          demanding requirements of buses, coaches, railways, metros, and
          mass-transit vehicles. Designed for high-impact resistance and
          superior optical clarity, our glass systems ensure enhanced passenger
          safety and comfort.
        </motion.p>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: 1,
            background: COLORS.steelBlue,
            margin: "60px 0",
            opacity: 0.6,
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontSize: 18,
            color: COLORS.frostGray,
            lineHeight: 1.9,
            textAlign: "center",
          }}
        >
          Built to withstand extreme operational environments, our glazing
          products deliver long service life, reduced maintenance, and
          compliance with global safety standards. A subtle infusion of{" "}
          <span style={{ color: COLORS.glassGreen, fontWeight: 600 }}>
            sustainable innovation
          </span>{" "}
          ensures durability without compromise.
        </motion.p>
      </section>
    </div>
  );
}