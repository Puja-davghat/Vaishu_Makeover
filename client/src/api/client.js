async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Request failed. Please try again.');
  }
  return payload;
}

export function fetchServices() {
  return requestJson('/api/services');
}

export function fetchGallery(category = 'All') {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  return requestJson(`/api/gallery${query}`);
}

export function fetchReviews() {
  return requestJson('/api/reviews');
}

export function submitReview(reviewData) {
  return requestJson('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(reviewData),
  });
}

export function submitBooking(bookingData) {
  return requestJson('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  });
}
