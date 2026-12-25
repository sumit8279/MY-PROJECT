import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function BrandMark() {
  return (
    <svg
      className="brand-emblem"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 3L27 16L16 29L5 16L16 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M16 9C16 9 20.5 13.4 20.5 16.8C20.5 19.3 18.5 21.2 16 21.2C13.5 21.2 11.5 19.3 11.5 16.8C11.5 13.4 16 9 16 9Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="17.2" r="1.4" fill="currentColor" />
    </svg>
  );
}

export default function Navbar({ onReserveClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container navbar-inner">
          <a href="#hero" className="brand-logo" aria-label="FLAVORA Home">
            <BrandMark />
            <span>FLAVORA</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-reserve-btn nav-reserve-desktop"
              onClick={onReserveClick}
            >
              Reserve a Table
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} />
            </button>

            {NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="mobile-drawer-link"
                onClick={handleLinkClick}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 12, opacity: 0 }}
                transition={{ delay: 0.06 * idx, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {item.label}
              </motion.a>
            ))}

            <motion.button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: '1rem' }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
            >
              Book a Table
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
