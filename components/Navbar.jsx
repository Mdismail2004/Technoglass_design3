import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/icon/glasslogo.png";
import "./Navbar.css";
import { LanguageContext } from "../context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { lang, toggleLanguage } = useContext(LanguageContext);

  const handleLinkClick = () => {
    setOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <img src={logo} className="logo" alt="Technoglass Logo" />

      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/" onClick={handleLinkClick}>
          {lang === "EN" ? "Home" : "الرئيسية"}
        </Link>
        <Link to="/architectural-glass" onClick={handleLinkClick}>
          {lang === "EN" ? "Architectural Glass" : "الزجاج المعماري"}
        </Link>
        <Link to="/automotive-glass" onClick={handleLinkClick}>
          Automotive Glass
        </Link>{" "}
        <Link to="/OEM" onClick={handleLinkClick}>
          OEM Glass
        </Link>
        <Link to="/about" onClick={handleLinkClick}>
          {lang === "EN" ? "About Us" : "معلومات عنا"}
        </Link>
        <Link to="/projects" onClick={handleLinkClick}>
          Projects
        </Link>
        <Link to="/contact" onClick={handleLinkClick}>
          {lang === "EN" ? "Contact" : "اتصل بنا"}
        </Link>
        {/* 🌐 Language Switch */}
        <div className="lang-switch-menu" onClick={toggleLanguage}>
          <span className={lang === "EN" ? "active" : ""}>EN</span>
          <span className="divider">|</span>
          <span className={lang === "AR" ? "active" : ""}>AR</span>
        </div>
      </div>

      <div
        className={`hamburger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>
    </nav>
  );
}
