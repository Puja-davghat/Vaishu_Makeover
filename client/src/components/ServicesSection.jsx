import { ArrowRight, Flower2, Heart, Layers, Scissors, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  sparkles: Sparkles,
  flower: Flower2,
  layers: Layers,
  heart: Heart,
  scissors: Scissors,
};

export default function ServicesSection({ services, onSelectService }) {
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
            Every look is thoughtfully composed around your outfit, skin tone, and Maharashtrian
            ceremonial traditions.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = ICON_MAP[service.iconKey] || Sparkles;
            return (
              <article key={service.slug || service.title} className="service-card">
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

                <button
                  type="button"
                  className="service-cta"
                  onClick={() => onSelectService(service.title)}
                >
                  <span>Reserve {service.title}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
