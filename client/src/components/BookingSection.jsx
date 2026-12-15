import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import { BRAND_LINKS } from '../data/fallbackData';
import { submitBooking } from '../api/client';
import { useScrollReveal } from '../hooks/useScrollReveal';

const BOOKING_SERVICES = [
  'Makeup Artist',
  'Mehndi Artist',
  'Saree Drapist',
  'Beautician',
  'Hairdresser',
  'Full Bridal Package',
];

export default function BookingSection({ selectedService }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const todayIso = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: selectedService || 'Makeup Artist',
    date: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      const response = await submitBooking(form);
      setFeedback({
        type: 'success',
        message: response.message || 'Booking inquiry saved! We will contact you shortly.',
      });
      setForm({
        name: '',
        phone: '',
        service: 'Makeup Artist',
        date: '',
        message: '',
      });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="section booking-section" aria-labelledby="booking-heading">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="booking-wrapper">
          <div className="booking-aside">
            <span className="eyebrow">Reservations</span>
            <h2 id="booking-heading" className="section-title">
              Reserve Your Event Date
            </h2>
            <p className="section-subtitle">
              Available across Maharashtra for bridal ceremonies, engagements, sangeet, haldi, and
              luxury destination events.
            </p>

            <ul className="booking-perks">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Personalized shade-matching &amp; skincare consultation included</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>On-venue travel available across Pune, Mumbai, Nashik &amp; Maharashtra</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Complete bridal suite: Makeup, Mehndi, Nauvari Drape &amp; Hair</span>
              </li>
            </ul>

            <div style={{ marginTop: '1.75rem' }}>
              <a
                href={BRAND_LINKS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Prefer Instant Chat? Book on WhatsApp</span>
              </a>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit} aria-labelledby="booking-form-title">
            <h3 id="booking-form-title" className="form-card-title">
              Book an Appointment
            </h3>
            <p className="form-card-subtitle">
              Fill in your ceremony details and Vaishnavi will confirm availability.
            </p>

            <div className="form-grid">
              <div className="form-grid form-grid-two">
                <div className="field">
                  <label htmlFor="booking-name">Full Name</label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div className="field">
                  <label htmlFor="booking-phone">Phone / WhatsApp</label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-grid form-grid-two">
                <div className="field">
                  <label htmlFor="booking-service">Service Needed</label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                  >
                    {BOOKING_SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="booking-date">Event Date</label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={todayIso}
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-message">Message &amp; Venue Details</label>
                <textarea
                  id="booking-message"
                  rows={4}
                  maxLength={800}
                  placeholder="Share your venue city, ceremony time, or saree/mehndi preferences..."
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <CalendarCheck size={18} aria-hidden="true" />
                <span>{submitting ? 'Sending Inquiry...' : 'Request Booking'}</span>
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
