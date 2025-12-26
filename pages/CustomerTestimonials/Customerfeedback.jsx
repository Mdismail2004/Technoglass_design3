import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function Customerfeedback() {
  return (
    <section
      style={{
        fontFamily: "Montserrat, Helvetica Neue, Arial, sans-serif",
        background: "#1C2833",
        padding: "60px 16px",
        marginTop:"80px",
      }}
    >
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        style={{ textAlign: "center", marginBottom: 40 }}
      >
        <h1
          style={{
            fontSize: "clamp(26px, 5vw, 44px)",
            fontWeight: 300,
            color: "#FFFFFF",
            textTransform: "uppercase",
            letterSpacing: "1px",
            margin: 0,
          }}
        >
          Customer Reviews
        </h1>

        <p
          style={{
            marginTop: 10,
            fontSize: "clamp(14px, 2.5vw, 18px)",
            color: "#D9D9D9",
            fontWeight: 300,
          }}
        >
          See what our customers say about us
        </p>
      </motion.div>

      {/* REVIEW CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          maxWidth: 520,
          margin: "0 auto",
          padding: "28px 22px",
          borderRadius: 16,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.25)",
          textAlign: "center",
          boxShadow: "0 12px 36px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "#FFFFFF",
            marginBottom: 6,
          }}
        >
          Google Reviews
        </h2>

        <p style={{ fontSize: 15, color: "#D9D9D9", marginBottom: 12 }}>
          Rated 4.6 out of 5 by our customers
        </p>

        {/* STARS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginBottom: 16,
          }}
        >
          <FaStar color="#F3C708" size={26} />
          <FaStar color="#F3C708" size={26} />
          <FaStar color="#F3C708" size={26} />
          <FaStar color="#F3C708" size={26} />
          <FaStarHalfAlt color="#F3C708" size={26} />
        </div>

        {/* REVIEW TEXT */}
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: "#E5E5E5",
          }}
        >
          “Excellent service and top-quality glass products!  
          Highly recommend Technoglass for their innovation and professionalism.”
        </p>
      </motion.div>
    </section>
  );
}
