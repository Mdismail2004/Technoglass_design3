import "./Footer.css";
import saudiVision from "../../assets/icon/Saudivision.jpg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-brand">
          <h3>TECHNOGLASS</h3>
          <p>
            Precision-engineered architectural, automotive, and security glass
            solutions built for modern infrastructure.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/about">About US</a>
          <a href="/architectural-glass">Architectural Glass</a>
          <a href="/automotive-glass">Automotive Glass</a>
          {/* <a href="/security-glass">Security Glass</a> */}

          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <h5>Address</h5>
          <p>
            Industrial Area Phase 5, Street 74 Jeddah, Kingdom of Saudi Arabia
            P.O. Box: 32013, Jeddah 21428
          </p>
          <p>Email: info@technoglass.com.sa</p>
          <p>Phone: +966 12 637 9909</p>
          <p>Fax:+966 12 637 2041</p>
          <p>Saudi Arabia</p>
        </div>
        {/* International Customers */}
        <div className="footer-customers">
          <h4>International Customers</h4>
          <ul>
            <li>Master Auto Glass (UK)</li>
            <li>Technoglass SARL (Morocco)</li>
            <li>Expert Auto (Tunis)</li>
            <li>Vetrauto Glass (Italy)</li>
            <li>Saint Gobain (Greece)</li>
            <li>Nikel Glass (Kuwait)</li>
            <li>Afrique Pare Brise (Senegal)</li>
            <li>Lion Auto (Mali)</li>
            <li>Wolde Abzaw Importer (Ethiopia)</li>
            <li>Petrim Ltd (Ghana)</li>
            <li>Myjoan Trading PLC (Ethiopia)</li>
          </ul>
        </div>

        {/* Saudi Vision */}
        <div className="footer-vision">
          <img src={saudiVision} alt="Saudi Vision 2030" />
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Technoglass. All rights reserved.
      </div>
    </footer>
  );
}
