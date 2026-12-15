import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ item, onClose, onPrev, onNext, hasMultiple }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (hasMultiple && event.key === 'ArrowLeft') onPrev();
      if (hasMultiple && event.key === 'ArrowRight') onNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={20} />
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={onPrev}
              aria-label="Previous look"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={onNext}
              aria-label="Next look"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <div className="lightbox-media">
          <img src={item.imageUrl} alt={item.title} />
        </div>

        <div className="lightbox-body">
          <span className="gallery-cat">{item.category}</span>
          <h3 id="lightbox-title">{item.title}</h3>
          <p>{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
