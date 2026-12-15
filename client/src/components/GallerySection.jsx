import { useMemo, useState } from 'react';
import { GALLERY_CATEGORIES } from '../data/fallbackData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Lightbox from './Lightbox';

export default function GallerySection({ items }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const activeItem =
    selectedIndex !== null && filteredItems[selectedIndex] ? filteredItems[selectedIndex] : null;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-heading">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="eyebrow">Portfolio</span>
          <h2 id="gallery-heading" className="section-title">
            Bridal &amp; Editorial Gallery
          </h2>
          <p className="section-subtitle">
            Explore transformations across bridal glam, heirloom mehndi, silk saree draping, and
            floral hair artistry.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter gallery by category">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="masonry-grid">
          {filteredItems.map((item, idx) => (
            <div key={item._id || item.title} className="masonry-item">
              <button
                type="button"
                className="gallery-card"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${item.title} (${item.category})`}
              >
                <img src={item.imageUrl} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-cat">{item.category}</span>
                  <h3 className="gallery-title">{item.title}</h3>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        item={activeItem}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={filteredItems.length > 1}
      />
    </section>
  );
}
