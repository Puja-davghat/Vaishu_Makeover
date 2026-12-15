import { Instagram, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_LINKS } from '../data/fallbackData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-blobs" aria-hidden="true">
        <div className="blob blob-rose" />
        <div className="blob blob-berry" />
        <div className="blob blob-gold" />
      </div>

      <div className="container hero-content">
        <div className="hero-location">
          <MapPin size={14} aria-hidden="true" />
          <span>Maharashtra, India</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-script">Vaishnavi</span>
          <span className="hero-title-sub">Makeover Artist</span>
        </h1>

        <p className="hero-roles">
          Bespoke Bridal Makeup Artist &middot; Mehndi Artist &middot; Saree Drapist &middot;
          Beautician &middot; Hairdresser
        </p>

        <div className="hero-actions">
          <a
            href={BRAND_LINKS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Book on WhatsApp</span>
          </a>

          <a
            href={BRAND_LINKS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-gold"
          >
            <Instagram size={18} aria-hidden="true" />
            <span>See Instagram</span>
          </a>
        </div>

        <div className="hero-highlights" aria-label="Atelier specialties">
          <span>
            <Sparkles size={15} aria-hidden="true" />
            HD &amp; Airbrush Bridal
          </span>
          <span>
            <Sparkles size={15} aria-hidden="true" />
            Authentic Nauvari &amp; Paithani Draping
          </span>
          <span>
            <Sparkles size={15} aria-hidden="true" />
            100% Organic Bridal Mehndi
          </span>
        </div>
      </div>
    </section>
  );
}
