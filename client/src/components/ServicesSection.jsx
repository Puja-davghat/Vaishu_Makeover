import {
  ArrowRight,
  Flower2,
  Heart,
  Images,
  Layers,
  MessageCircle,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  getGalleryCategoryForService,
  getServicePriceWhatsAppUrl,
} from '../data/fallbackData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  sparkles: Sparkles,
  flower: Flower2,
  layers: Layers,
  heart: Heart,
  scissors: Scissors,
};

export default function ServicesSection({
  services,
  onSelectService,
  onOpenGalleryCategory,
}) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="eyebrow">Signature Craft</span>
          <h2 id="services-heading" className="section-title">
            Curated Bridal &amp; Beauty Services
          </h2>
          <p className="section-subtitle">
            Tap any service card to explore its category gallery, or message Vaishnavi directly on
            WhatsApp.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = ICON_MAP[service.iconKey] || Sparkles;
            const whatsappPriceUrl = getServicePriceWhatsAppUrl(service.title);
            const galleryCategory = getGalleryCategoryForService(service);

            return (
              <article key={service.slug || service.title} className="service-card">
                <button
                  type="button"
                  className="service-card-trigger"
                  onClick={() => onOpenGalleryCategory?.(galleryCategory)}
                  aria-label={`Explore ${service.title} (${galleryCategory}) gallery`}
                >
                  <div className="service-icon-wrap" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-tagline">{service.tagline}</p>
                  <p className="service-desc">{service.description}</p>

                  {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                    <ul className="service-tags" aria-label={`${service.title} highlights`}>
                      {service.highlights.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}

                  <span className="service-gallery-hint">
                    <Images size={15} aria-hidden="true" />
                    <span>Explore {galleryCategory} Gallery</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>

                <div className="service-actions">
                  <a
                    href={whatsappPriceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp-sm"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Ask for price on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    className="service-cta"
                    onClick={() => onSelectService(service.title)}
                  >
                    <span>Reserve {service.title}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
