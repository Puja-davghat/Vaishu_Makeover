import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import AdminDashboard from './components/AdminDashboard';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_GALLERY,
  FALLBACK_POSTS,
  FALLBACK_REVIEWS,
  FALLBACK_SERVICES,
} from './data/fallbackData';
import {
  fetchCategories,
  fetchGallery,
  fetchPosts,
  fetchReviews,
  fetchServices,
  fetchSettings,
  submitReview,
} from './api/client';

function calculateSummary(list) {
  if (!list.length) return { count: 0, average: 5.0 };
  const total = list.reduce((sum, item) => sum + Number(item.rating || 0), 0);
  return { count: list.length, average: Number((total / list.length).toFixed(1)) };
}

export default function App() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [gallery, setGallery] = useState(FALLBACK_GALLERY);
  const [openPostsOnInstagram, setOpenPostsOnInstagram] = useState(false);
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [reviewSummary, setReviewSummary] = useState(() => calculateSummary(FALLBACK_REVIEWS));
  const [selectedService, setSelectedService] = useState('Makeup Artist');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('All');
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );

  useEffect(() => {
    const syncHash = () => {
      const adminActive = window.location.hash === '#admin';
      setIsAdminRoute(adminActive);
      if (adminActive) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const refreshPosts = useCallback(async () => {
    try {
      const res = await fetchPosts();
      if (Array.isArray(res.data)) {
        setPosts(res.data);
      }
    } catch {
      // Keep current posts if network is unreachable
    }
  }, []);

  const refreshGallery = useCallback(async () => {
    try {
      const res = await fetchGallery();
      if (Array.isArray(res.data)) {
        setGallery(res.data);
      }
    } catch {
      // Keep fallback/current gallery
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadPortfolioData() {
      const [categoriesRes, servicesRes, postsRes, galleryRes, settingsRes, reviewsRes] =
        await Promise.allSettled([
          fetchCategories(),
          fetchServices(),
          fetchPosts(),
          fetchGallery(),
          fetchSettings(),
          fetchReviews(),
        ]);

      if (!active) return;

      if (categoriesRes.status === 'fulfilled' && Array.isArray(categoriesRes.value.data)) {
        setCategories(categoriesRes.value.data);
      }
      if (servicesRes.status === 'fulfilled' && Array.isArray(servicesRes.value.data)) {
        setServices(servicesRes.value.data);
      }
      if (postsRes.status === 'fulfilled' && Array.isArray(postsRes.value.data)) {
        setPosts(postsRes.value.data);
      }
      if (galleryRes.status === 'fulfilled' && Array.isArray(galleryRes.value.data)) {
        setGallery(galleryRes.value.data);
      }
      if (settingsRes.status === 'fulfilled' && settingsRes.value.data) {
        setOpenPostsOnInstagram(Boolean(settingsRes.value.data.openPostsOnInstagram));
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

  const handleOpenServiceGallery = (category) => {
    setActiveGalleryCategory(category || 'All');
    const galleryElement = document.getElementById('gallery');
    galleryElement?.scrollIntoView({ behavior: 'smooth' });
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

  const handleExitAdmin = () => {
    window.location.hash = '#top';
    setIsAdminRoute(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {isAdminRoute ? (
          <AdminDashboard
            categories={categories}
            posts={posts}
            gallery={gallery}
            openPostsOnInstagram={openPostsOnInstagram}
            onSettingsUpdated={setOpenPostsOnInstagram}
            onPostsUpdated={refreshPosts}
            onGalleryUpdated={refreshGallery}
            onExitAdmin={handleExitAdmin}
          />
        ) : (
          <>
            <Hero />
            <ServicesSection
              services={services}
              onSelectService={handleSelectService}
              onOpenGalleryCategory={handleOpenServiceGallery}
            />
            <GallerySection
              categories={categories}
              posts={posts}
              items={gallery}
              openPostsOnInstagram={openPostsOnInstagram}
              activeCategory={activeGalleryCategory}
              onCategoryChange={setActiveGalleryCategory}
            />
            <ReviewsSection
              reviews={reviews}
              summary={reviewSummary}
              onSubmitReview={handleSubmitReview}
            />
            <BookingSection selectedService={selectedService} />
          </>
        )}
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
