import { Instagram, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_LINKS } from '../data/fallbackData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">Vaishnavi</p>
            <p
              style={{
                margin: '0.2rem 0 0.85rem',
                letterSpacing: '0.2em',
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                color: '#e6cf9f',
              }}
            >
              Makeover Artist
            </p>
            <p style={{ margin: '0 0 1.15rem', maxWidth: '340px', fontSize: '0.92rem', opacity: 0.85 }}>
              Luxury bridal makeup, heirloom mehndi, Maharashtrian saree draping, beauty rituals,
              and hairstyling across Maharashtra.
            </p>
            <a
              href={BRAND_LINKS.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-gold footer-ig-btn"
            >
              <Instagram size={16} aria-hidden="true" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div>
            <h3
              style={{
                margin: '0 0 0.85rem',
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                color: '#fff',
              }}
            >
              Direct Contact
            </h3>
            <div className="footer-links">
              <a href={BRAND_LINKS.phoneHref} className="footer-link">
                <Phone size={16} aria-hidden="true" />
                <span>{BRAND_LINKS.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_LINKS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <Instagram size={16} aria-hidden="true" />
                <span>{BRAND_LINKS.instagramHandle}</span>
              </a>
              <span className="footer-link">
                <MapPin size={16} aria-hidden="true" />
                <span>{BRAND_LINKS.location}</span>
              </span>
            </div>
          </div>

          <div>
            <h3
              style={{
                margin: '0 0 0.85rem',
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                color: '#fff',
              }}
            >
              Quick Links
            </h3>
            <div className="footer-links">
              <a href="#services" className="footer-link">
                Services
              </a>
              <a href="#gallery" className="footer-link">
                Portfolio Gallery
              </a>
              <a href="#reviews" className="footer-link">
                Client Reviews
              </a>
              <a
                href={BRAND_LINKS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>
              <a href="#admin" className="footer-link">
                <Lock size={15} aria-hidden="true" />
                <span>Artist Admin</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Vaishnavi Makeover Artist. All rights reserved.</span>
          <span>Crafted with grace in Maharashtra, India</span>
        </div>
      </div>
    </footer>
  );
}
