import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Instagram, Plus, Sparkles } from 'lucide-react';
import { BRAND_LINKS } from '../data/fallbackData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Lightbox from './Lightbox';

let instagramEmbedPromise = null;

function loadInstagramEmbedScript() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.instgrm?.Embeds || window.instagram?.embeds) {
    return Promise.resolve();
  }
  if (instagramEmbedPromise) return instagramEmbedPromise;

  instagramEmbedPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[data-instagram-embed="true"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(), { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Embed script blocked')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.dataset.instagramEmbed = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Instagram embeds'));
    document.body.appendChild(script);
  });

  return instagramEmbedPromise;
}

function processInstagramEmbeds() {
  if (typeof window === 'undefined') return;
  window.instagram?.embeds?.process?.();
  window.instgrm?.Embeds?.process?.();
}

export default function GallerySection({
  categories,
  posts = [],
  items = [],
  openPostsOnInstagram = false,
  activeCategory = 'All',
  onCategoryChange,
}) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [embedError, setEmbedError] = useState(false);
  const [sectionRef, isVisible] = useScrollReveal();

  const filterChips = useMemo(() => ['All', ...categories], [categories]);

  const visibleCategories = useMemo(
    () => (activeCategory === 'All' ? categories : [activeCategory]),
    [activeCategory, categories]
  );

  // Flat list of currently displayed photos so Lightbox Next/Prev works across both modes
  const displayedPhotos = useMemo(() => {
    if (activeCategory !== 'All') {
      return items.filter((item) => item.category === activeCategory);
    }
    return categories.flatMap((cat) => items.filter((item) => item.category === cat));
  }, [items, categories, activeCategory]);

  const displayedPosts = useMemo(() => {
    if (activeCategory === 'All') return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  useEffect(() => {
    setSelectedPhotoIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (displayedPosts.length === 0) return undefined;

    let cancelled = false;
    loadInstagramEmbedScript()
      .then(() => {
        if (!cancelled) {
          setEmbedError(false);
          processInstagramEmbeds();
        }
      })
      .catch(() => {
        if (!cancelled) {
          setEmbedError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [displayedPosts, openPostsOnInstagram, activeCategory]);

  const activePhoto =
    selectedPhotoIndex !== null && displayedPhotos[selectedPhotoIndex]
      ? displayedPhotos[selectedPhotoIndex]
      : null;

  const handleCategoryChange = (category) => {
    onCategoryChange?.(category);
    setSelectedPhotoIndex(null);
  };

  const handlePrev = () => {
    setSelectedPhotoIndex((prev) => (prev === 0 ? displayedPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedPhotoIndex((prev) => (prev === displayedPhotos.length - 1 ? 0 : prev + 1));
  };

  const renderInstagramPostCard = (post) => (
    <div key={post._id || post.instagramUrl} className="masonry-item">
      {openPostsOnInstagram ? (
        <a
          href={post.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ig-post-link-wrapper"
          aria-label={`View ${post.category} post on Instagram`}
        >
          <div className="ig-post-header">
            <span className="gallery-cat">{post.category}</span>
            {post.caption && <p className="ig-post-caption">{post.caption}</p>}
          </div>
          <div className="ig-embed-frame ig-embed-locked">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={post.instagramUrl}
              data-instgrm-version="14"
            >
              <span className="ig-blockquote-placeholder">Instagram {post.category} Look</span>
            </blockquote>
          </div>
          <div className="ig-post-footer">
            <span className="btn btn-outline-gold ig-view-btn">
              <ExternalLink size={15} aria-hidden="true" />
              <span>View on Instagram</span>
            </span>
          </div>
        </a>
      ) : (
        <article className="ig-post-card">
          <div className="ig-post-header">
            <span className="gallery-cat">{post.category}</span>
            {post.caption && <p className="ig-post-caption">{post.caption}</p>}
          </div>
          <div className="ig-embed-frame">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={post.instagramUrl}
              data-instgrm-version="14"
            >
              <a href={post.instagramUrl} target="_blank" rel="noopener noreferrer">
                View this post on Instagram
              </a>
            </blockquote>
          </div>
          {embedError && (
            <div className="ig-post-footer">
              <a
                href={post.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-fallback-link"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>View on Instagram</span>
              </a>
            </div>
          )}
        </article>
      )}
    </div>
  );

  const renderPhotoCard = (item) => {
    const photoIndex = displayedPhotos.findIndex(
      (p) => (p._id && p._id === item._id) || p.title === item.title
    );
    return (
      <div key={item._id || item.title} className="masonry-item">
        <button
          type="button"
          className="gallery-card"
          onClick={() => setSelectedPhotoIndex(photoIndex >= 0 ? photoIndex : 0)}
          aria-label={`View ${item.title} (${item.category})`}
        >
          <img src={item.imageUrl} alt={item.title} loading="lazy" />
          <div className="gallery-overlay">
            <span className="gallery-cat">{item.category}</span>
            <h3 className="gallery-title">{item.title}</h3>
          </div>
        </button>
      </div>
    );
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
            Explore real bridal reels, Instagram highlights, and curated studio looks divided
            category-wise.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter gallery by category">
          {filterChips.map((category) => (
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

        <div className="gallery-admin-bar">
          <a href="#admin" className="gallery-admin-link">
            <Plus size={15} aria-hidden="true" />
            <span>Add / Manage Instagram Posts</span>
          </a>
        </div>

        <div className="gallery-category-groups">
          {visibleCategories.map((category) => {
            const catPosts = posts.filter((post) => post.category === category);
            const catPhotos = items.filter((item) => item.category === category);
            const totalCount = catPosts.length + catPhotos.length;

            return (
              <div key={category} className="gallery-category-block">
                <div className="gallery-category-heading">
                  <div>
                    <h3 className="gallery-category-title">{category}</h3>
                    <span className="gallery-category-meta">
                      {catPosts.length} Instagram {catPosts.length === 1 ? 'post' : 'posts'}
                      {catPhotos.length > 0
                        ? ` · ${catPhotos.length} studio ${catPhotos.length === 1 ? 'look' : 'looks'}`
                        : ''}
                    </span>
                  </div>

                  <a
                    href={BRAND_LINKS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gallery-category-ig"
                  >
                    <Instagram size={15} aria-hidden="true" />
                    <span>{BRAND_LINKS.instagramHandle}</span>
                  </a>
                </div>

                {totalCount > 0 ? (
                  <div className="masonry-grid">
                    {catPosts.map(renderInstagramPostCard)}
                    {catPhotos.map(renderPhotoCard)}
                  </div>
                ) : (
                  <div className="coming-soon-grid" aria-live="polite">
                    {[1, 2, 3].map((slot) => (
                      <div key={slot} className="coming-soon-tile">
                        <Sparkles size={22} aria-hidden="true" />
                        <span className="gallery-cat">{category}</span>
                        <h4>Posts coming soon</h4>
                        <p>
                          Add your {category.toLowerCase()} Instagram post links from the{' '}
                          <a href="#admin" className="ig-fallback-link">
                            Admin Dashboard
                          </a>{' '}
                          or view on{' '}
                          <a
                            href={BRAND_LINKS.instagramHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ig-fallback-link"
                          >
                            Instagram
                          </a>
                          .
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="gallery-follow-cta">
          <a
            href={BRAND_LINKS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Instagram size={18} aria-hidden="true" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </div>

      <Lightbox
        item={activePhoto}
        onClose={() => setSelectedPhotoIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={displayedPhotos.length > 1}
      />
    </section>
  );
}
