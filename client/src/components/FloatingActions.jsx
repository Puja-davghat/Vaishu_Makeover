import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_LINKS } from '../data/fallbackData';

export default function FloatingActions() {
  return (
    <>
      <a
        href={BRAND_LINKS.phoneHref}
        className="floating-edge floating-call"
        aria-label={`Call Vaishnavi Makeover Artist at ${BRAND_LINKS.phoneDisplay}`}
      >
        <Phone size={18} aria-hidden="true" />
        <span className="floating-label">Call Now</span>
      </a>

      <a
        href={BRAND_LINKS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-edge floating-whatsapp"
        aria-label="Chat with Vaishnavi Makeover Artist on WhatsApp"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span className="floating-label">WhatsApp</span>
      </a>
    </>
  );
}
