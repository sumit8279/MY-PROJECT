import { Instagram, Mail, MapPin } from 'lucide-react';
import { BrandMark } from './Navbar.jsx';

export default function Footer({ onReserveClick }) {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <a href="#hero" className="brand-logo" aria-label="FLAVORA">
              <BrandMark />
              <span>FLAVORA</span>
            </a>
            <p className="footer-tagline">
              Crafted with Passion. Served with Perfection.
            </p>
          </div>

          <div className="footer-details">
            <div>
              <div className="footer-col-label">Location</div>
              <p className="footer-col-text">
                428 Mercer Street
                <br />
                SoHo, New York
              </p>
            </div>
            <div>
              <div className="footer-col-label">Hours</div>
              <p className="footer-col-text">
                Tue – Sun
                <br />
                5:30 PM – 11:30 PM
              </p>
            </div>
            <div>
              <div className="footer-col-label">Concierge</div>
              <p className="footer-col-text">
                concierge@flavora.dining
                <br />
                +1 (212) 555-0194
              </p>
            </div>
          </div>

          <div className="footer-socials">
            <a
              href="#contact"
              className="social-pill"
              aria-label="Instagram"
              onClick={(e) => e.preventDefault()}
            >
              <Instagram size={16} />
            </a>
            <a
              href="#contact"
              className="social-pill"
              aria-label="Email"
              onClick={(e) => {
                e.preventDefault();
                onReserveClick();
              }}
            >
              <Mail size={16} />
            </a>
            <a
              href="#contact"
              className="social-pill"
              aria-label="Location"
              onClick={(e) => e.preventDefault()}
            >
              <MapPin size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FLAVORA Dining. All rights reserved.</span>
          <span>Fine Dining · Open Fire · SoHo</span>
        </div>
      </div>
    </footer>
  );
}
