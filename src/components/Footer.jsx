import { Link } from "react-router-dom";


export default function Footer() {
    return (
      <footer className="mainFooter">
        <div className="footerGrid">
          <div>
            <h4>Estate Agent</h4>
            <p>Your trusted partner in real estate since 2020.</p>
          </div>
  
        <div>
            <h4>Quick Links</h4>
            <p><Link to="/properties">Properties</Link></p>
            <p><Link to="/about">About Us</Link></p>
            <p><Link to="/services">Services</Link></p>
            <p><Link to="/contact">Contact</Link></p>
        </div>

  
          <div>
            <h4>Contact Us</h4>
            <p>📞 +44 20 7123 4567</p>
            <p>✉️ info@estateagent.co.uk</p>
            <p>📍 London, United Kingdom</p>
          </div>
  
          <div>
            <h4>Follow Us</h4>
            <p>Instagram • Twitter • Facebook • LinkedIn</p>
          </div>
        </div>
  
        <div className="footerBottom">
          © {new Date().getFullYear()} Estate Agent. All rights reserved.
        </div>
      </footer>
    );
  }
  