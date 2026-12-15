import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import {
  FALLBACK_GALLERY,
  FALLBACK_REVIEWS,
  FALLBACK_SERVICES,
} from './data/fallbackData';
import { fetchGallery, fetchReviews, fetchServices, submitReview } from './api/client';

function calculateSummary(list) {
  if (!list.length) return { count: 0, average: 5.0 };
  const total = list.reduce((sum, item) => sum + Number(item.rating || 0), 0);
  return { count: list.length, average: Number((total / list.length).toFixed(1)) };
}

export default function App() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [gallery, setGallery] = useState(FALLBACK_GALLERY);
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [reviewSummary, setReviewSummary] = useState(() => calculateSummary(FALLBACK_REVIEWS));
  const [selectedService, setSelectedService] = useState('Makeup Artist');

  useEffect(() => {
    let active = true;

    async function loadPortfolioData() {
      const [servicesRes, galleryRes, reviewsRes] = await Promise.allSettled([
        fetchServices(),
        fetchGallery(),
        fetchReviews(),
      ]);

      if (!active) return;

      if (servicesRes.status === 'fulfilled' && Array.isArray(servicesRes.value.data)) {
        setServices(servicesRes.value.data);
      }
      if (galleryRes.status === 'fulfilled' && Array.isArray(galleryRes.value.data)) {
        setGallery(galleryRes.value.data);
      }
      if (reviewsRes.status === 'fulfilled' && Array.isArray(reviewsRes.value.data)) {
        setReviews(reviewsRes.value.data);
        if (reviewsRes.value.summary) {
          setReviewSummary(reviewsRes.value.summary);
        } else {
          setReviewSummary(calculateSummary(reviewsRes.value.data));
        }
      }
    }

    loadPortfolioData();
    return () => {
      active = false;
    };
  }, []);

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    const bookingElement = document.getElementById('booking');
    bookingElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitReview = async (reviewData) => {
    const response = await submitReview(reviewData);
    if (response.data) {
      setReviews((prev) => [response.data, ...prev]);
    }
    if (response.summary) {
      setReviewSummary(response.summary);
    }
    return response;
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ServicesSection services={services} onSelectService={handleSelectService} />
        <GallerySection items={gallery} />
        <ReviewsSection
          reviews={reviews}
          summary={reviewSummary}
          onSubmitReview={handleSubmitReview}
        />
        <BookingSection selectedService={selectedService} />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
