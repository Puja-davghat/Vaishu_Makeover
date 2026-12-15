import { useState } from 'react';
import { Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SERVICE_OPTIONS = [
  'Makeup Artist',
  'Mehndi Artist',
  'Saree Drapist',
  'Beautician',
  'Hairdresser',
  'Full Bridal Package',
];

function StarRow({ rating }) {
  return (
    <div className="review-stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          fill={star <= rating ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ReviewsSection({ reviews, summary, onSubmitReview }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [form, setForm] = useState({
    name: '',
    service: 'Makeup Artist',
    rating: 5,
    location: '',
    comment: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      const result = await onSubmitReview(form);
      setFeedback({
        type: 'success',
        message: result.message || 'Thank you! Your review has been published.',
      });
      setForm({
        name: '',
        service: 'Makeup Artist',
        rating: 5,
        location: '',
        comment: '',
      });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="section" aria-labelledby="reviews-heading">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="eyebrow">Kind Words</span>
          <h2 id="reviews-heading" className="section-title">
            Cherished Client Reviews
          </h2>
          <p className="section-subtitle">
            Real stories from brides and families across Maharashtra.
          </p>
        </div>

        <div className="reviews-layout">
          <div>
            <div className="rating-summary">
              <div className="rating-score">
                <strong>{summary.average.toFixed(1)}</strong>
                <span>/ 5.0 average</span>
              </div>
              <div>
                <StarRow rating={Math.round(summary.average)} />
                <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                  Based on {summary.count} verified {summary.count === 1 ? 'review' : 'reviews'}
                </div>
              </div>
            </div>

            <div className="reviews-list">
              {reviews.map((review) => (
                <article key={review._id || `${review.name}-${review.comment}`} className="review-card">
                  <StarRow rating={review.rating} />
                  <p className="review-quote">&ldquo;{review.comment}&rdquo;</p>
                  <div className="review-meta">
                    <span>
                      <strong>{review.name}</strong> &middot; {review.location || 'Maharashtra'}
                    </span>
                    <span>{review.service}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit} aria-labelledby="review-form-title">
            <h3 id="review-form-title" className="form-card-title">
              Share Your Experience
            </h3>
            <p className="form-card-subtitle">
              Booked a makeover, mehndi, or saree drape? Leave your rating below.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="review-name">Your Name</label>
                <input
                  id="review-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="e.g., Priya Kulkarni"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="form-grid form-grid-two">
                <div className="field">
                  <label htmlFor="review-service">Service Booked</label>
                  <select
                    id="review-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="review-location">City (Optional)</label>
                  <input
                    id="review-location"
                    type="text"
                    maxLength={60}
                    placeholder="e.g., Pune"
                    value={form.location}
                    onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  />
                </div>
              </div>

              <div className="field">
                <label id="star-rating-label">Your Rating</label>
                <div className="star-picker" role="group" aria-labelledby="star-rating-label">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={`star-btn ${form.rating >= value ? 'is-filled' : ''}`}
                      aria-label={`Rate ${value} out of 5 stars`}
                      aria-pressed={form.rating === value}
                      onClick={() => setForm((prev) => ({ ...prev, rating: value }))}
                    >
                      <Star
                        size={19}
                        fill={form.rating >= value ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="review-comment">Review</label>
                <textarea
                  id="review-comment"
                  rows={4}
                  required
                  minLength={8}
                  maxLength={600}
                  placeholder="Tell future brides what you loved most..."
                  value={form.comment}
                  onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting Review...' : 'Submit Review'}
              </button>

              {feedback.message && (
                <div
                  role="status"
                  className={`status-banner ${
                    feedback.type === 'success' ? 'status-success' : 'status-error'
                  }`}
                >
                  {feedback.message}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
