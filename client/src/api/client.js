const TOKEN_STORAGE_KEY = 'vaishnavi_admin_token';

export function getStoredAdminToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredAdminToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / private mode errors
  }
}

async function requestJson(url, options = {}) {
  const { isFormData = false, auth = false, headers = {}, ...rest } = options;
  const finalHeaders = { ...headers };

  if (!isFormData && !finalHeaders['Content-Type']) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getStoredAdminToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(url, {
      headers: finalHeaders,
      ...rest,
    });
  } catch {
    throw new Error('Unable to reach the server. Please check your connection and try again.');
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Request failed. Please try again.');
  }
  return payload;
}

export function fetchCategories() {
  return requestJson('/api/categories');
}

export function fetchServices() {
  return requestJson('/api/services');
}

export function fetchGallery(category = 'All') {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  return requestJson(`/api/gallery${query}`);
}

export function fetchPosts(category = 'All') {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  return requestJson(`/api/posts${query}`);
}

export function fetchSettings() {
  return requestJson('/api/settings');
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

/* Admin APIs */
export function adminLogin(password) {
  return requestJson('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export function verifyAdminSession() {
  return requestJson('/api/admin/verify', { auth: true });
}

export function createPost(postData) {
  return requestJson('/api/posts', {
    method: 'POST',
    auth: true,
    body: JSON.stringify(postData),
  });
}

export function bulkCreatePosts(bulkData) {
  return requestJson('/api/posts/bulk', {
    method: 'POST',
    auth: true,
    body: JSON.stringify(bulkData),
  });
}

export function updatePostCategory(postId, category) {
  return requestJson(`/api/posts/${encodeURIComponent(postId)}`, {
    method: 'PATCH',
    auth: true,
    body: JSON.stringify({ category }),
  });
}

export function deletePost(postId) {
  return requestJson(`/api/posts/${encodeURIComponent(postId)}`, {
    method: 'DELETE',
    auth: true,
  });
}

export function updateSiteSettings(settingsData) {
  return requestJson('/api/settings', {
    method: 'PUT',
    auth: true,
    body: JSON.stringify(settingsData),
  });
}

export function uploadGalleryPhoto(formData) {
  return requestJson('/api/gallery', {
    method: 'POST',
    auth: true,
    isFormData: true,
    body: formData,
  });
}

export function deleteGalleryPhoto(photoId) {
  return requestJson(`/api/gallery/${encodeURIComponent(photoId)}`, {
    method: 'DELETE',
    auth: true,
  });
}
