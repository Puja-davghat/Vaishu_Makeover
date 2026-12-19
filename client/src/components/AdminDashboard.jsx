import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  ImagePlus,
  Instagram,
  Layers,
  Lock,
  LogOut,
  Plus,
  Settings as SettingsIcon,
  Trash2,
} from 'lucide-react';
import {
  adminLogin,
  bulkCreatePosts,
  createPost,
  deleteGalleryPhoto,
  deletePost,
  getStoredAdminToken,
  setStoredAdminToken,
  updatePostCategory,
  updateSiteSettings,
  uploadGalleryPhoto,
  verifyAdminSession,
} from '../api/client';

export default function AdminDashboard({
  categories,
  posts,
  gallery,
  openPostsOnInstagram,
  onSettingsUpdated,
  onPostsUpdated,
  onGalleryUpdated,
  onExitAdmin,
}) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Single post state
  const [singleUrl, setSingleUrl] = useState('');
  const [singleCategory, setSingleCategory] = useState(categories[0] || 'Bridal Makeup');
  const [singleCaption, setSingleCaption] = useState('');
  const [singleFeedback, setSingleFeedback] = useState({ type: '', message: '' });
  const [singleBusy, setSingleBusy] = useState(false);

  // Bulk add state
  const [bulkText, setBulkText] = useState('');
  const [bulkCategory, setBulkCategory] = useState(categories[0] || 'Bridal Makeup');
  const [bulkFeedback, setBulkFeedback] = useState({ type: '', message: '' });
  const [bulkBusy, setBulkBusy] = useState(false);

  // Photo upload state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState(categories[0] || 'Bridal Makeup');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoFeedback, setPhotoFeedback] = useState({ type: '', message: '' });
  const [photoBusy, setPhotoBusy] = useState(false);

  // Settings & list feedback
  const [settingsFeedback, setSettingsFeedback] = useState({ type: '', message: '' });
  const [settingsBusy, setSettingsBusy] = useState(false);
  const [listFeedback, setListFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    const token = getStoredAdminToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    verifyAdminSession()
      .then(() => setAuthenticated(true))
      .catch(() => {
        setStoredAdminToken('');
        setAuthenticated(false);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  useEffect(() => {
    if (categories.length > 0 && !categories.includes(singleCategory)) {
      setSingleCategory(categories[0]);
      setBulkCategory(categories[0]);
      setPhotoCategory(categories[0]);
    }
  }, [categories, singleCategory]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await adminLogin(password);
      setStoredAdminToken(res.token);
      setAuthenticated(true);
      setPassword('');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setStoredAdminToken('');
    setAuthenticated(false);
  };

  const handleToggleSetting = async () => {
    setSettingsBusy(true);
    setSettingsFeedback({ type: '', message: '' });
    try {
      const nextValue = !openPostsOnInstagram;
      const res = await updateSiteSettings({ openPostsOnInstagram: nextValue });
      onSettingsUpdated(Boolean(res.data?.openPostsOnInstagram));
      setSettingsFeedback({ type: 'success', message: res.message });
    } catch (error) {
      setSettingsFeedback({ type: 'error', message: error.message });
    } finally {
      setSettingsBusy(false);
    }
  };

  const handleAddSinglePost = async (event) => {
    event.preventDefault();
    setSingleBusy(true);
    setSingleFeedback({ type: '', message: '' });
    try {
      const res = await createPost({
        instagramUrl: singleUrl,
        category: singleCategory,
        caption: singleCaption,
      });
      setSingleUrl('');
      setSingleCaption('');
      setSingleFeedback({ type: 'success', message: res.message });
      await onPostsUpdated();
    } catch (error) {
      setSingleFeedback({ type: 'error', message: error.message });
    } finally {
      setSingleBusy(false);
    }
  };

  const handleBulkAdd = async (event) => {
    event.preventDefault();
    const urls = bulkText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (urls.length === 0) {
      setBulkFeedback({ type: 'error', message: 'Please paste at least one Instagram URL.' });
      return;
    }

    setBulkBusy(true);
    setBulkFeedback({ type: '', message: '' });
    try {
      const res = await bulkCreatePosts({ urls, category: bulkCategory });
      setBulkText('');
      setBulkFeedback({ type: 'success', message: res.message });
      await onPostsUpdated();
    } catch (error) {
      setBulkFeedback({ type: 'error', message: error.message });
    } finally {
      setBulkBusy(false);
    }
  };

  const handleDeletePost = async (postId) => {
    setListFeedback({ type: '', message: '' });
    try {
      const res = await deletePost(postId);
      setListFeedback({ type: 'success', message: res.message || 'Post deleted.' });
      await onPostsUpdated();
    } catch (error) {
      setListFeedback({ type: 'error', message: error.message });
    }
  };

  const handleChangePostCategory = async (postId, nextCategory) => {
    setListFeedback({ type: '', message: '' });
    try {
      const res = await updatePostCategory(postId, nextCategory);
      setListFeedback({ type: 'success', message: res.message || 'Category updated.' });
      await onPostsUpdated();
    } catch (error) {
      setListFeedback({ type: 'error', message: error.message });
    }
  };

  const handleUploadPhoto = async (event) => {
    event.preventDefault();
    if (!photoFile) {
      setPhotoFeedback({ type: 'error', message: 'Please select an image file.' });
      return;
    }

    setPhotoBusy(true);
    setPhotoFeedback({ type: '', message: '' });
    try {
      const formData = new FormData();
      formData.append('title', photoTitle);
      formData.append('category', photoCategory);
      formData.append('caption', photoCaption);
      formData.append('image', photoFile);

      const res = await uploadGalleryPhoto(formData);
      setPhotoTitle('');
      setPhotoCaption('');
      setPhotoFile(null);
      event.target.reset();
      setPhotoFeedback({ type: 'success', message: res.message });
      await onGalleryUpdated();
    } catch (error) {
      setPhotoFeedback({ type: 'error', message: error.message });
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    setListFeedback({ type: '', message: '' });
    try {
      const res = await deleteGalleryPhoto(photoId);
      setListFeedback({ type: 'success', message: res.message || 'Photo removed.' });
      await onGalleryUpdated();
    } catch (error) {
      setListFeedback({ type: 'error', message: error.message });
    }
  };

  if (checkingAuth) {
    return (
      <section className="section admin-section">
        <div className="container">
          <div className="form-card admin-login-card">
            <p>Verifying admin session...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="section admin-section" aria-labelledby="admin-login-heading">
        <div className="container">
          <div className="admin-topbar">
            <button type="button" className="btn btn-outline-gold" onClick={onExitAdmin}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>
          </div>

          <form className="form-card admin-login-card" onSubmit={handleLogin}>
            <div className="service-icon-wrap" aria-hidden="true">
              <Lock size={22} />
            </div>
            <h1 id="admin-login-heading" className="form-card-title">
              Artist Admin Studio
            </h1>
            <p className="form-card-subtitle">
              Sign in to manage Instagram gallery posts, uploaded photos, and gallery settings.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="admin-password">Admin Password</label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={authLoading}>
                {authLoading ? 'Signing In...' : 'Sign In to Dashboard'}
              </button>

              {authError && (
                <div role="alert" className="status-banner status-error">
                  {authError}
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section admin-section" aria-labelledby="admin-dashboard-heading">
      <div className="container">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">Studio Management</span>
            <h1 id="admin-dashboard-heading" className="section-title" style={{ textAlign: 'left' }}>
              Vaishnavi Gallery Admin
            </h1>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" className="btn btn-outline-gold" onClick={onExitAdmin}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>View Portfolio</span>
            </button>
            <button type="button" className="btn btn-primary" onClick={handleLogout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Settings Card */}
        <div className="form-card admin-settings-card">
          <div className="admin-settings-row">
            <div>
              <h2 className="form-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SettingsIcon size={20} aria-hidden="true" />
                <span>Gallery Display Settings</span>
              </h2>
              <p className="form-card-subtitle" style={{ marginBottom: 0 }}>
                <strong>Open posts on Instagram:</strong> When ON, each gallery post is wrapped in a
                direct Instagram link with a visible &ldquo;View on Instagram&rdquo; button. When
                OFF, only the Instagram embed is shown.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={openPostsOnInstagram}
              className={`toggle-switch ${openPostsOnInstagram ? 'is-on' : ''}`}
              disabled={settingsBusy}
              onClick={handleToggleSetting}
            >
              <span className="toggle-knob" />
              <span className="toggle-text">{openPostsOnInstagram ? 'ON' : 'OFF'}</span>
            </button>
          </div>
          {settingsFeedback.message && (
            <div
              role="status"
              className={`status-banner ${
                settingsFeedback.type === 'success' ? 'status-success' : 'status-error'
              }`}
            >
              {settingsFeedback.message}
            </div>
          )}
        </div>

        {/* Forms Grid */}
        <div className="admin-grid">
          {/* Add Single Post */}
          <form className="form-card" onSubmit={handleAddSinglePost}>
            <h2 className="form-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Instagram size={20} aria-hidden="true" />
              <span>Add Instagram Post</span>
            </h2>
            <p className="form-card-subtitle">
              Paste a post or reel link (e.g., https://www.instagram.com/p/ABC123/). Query strings
              are stripped automatically.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="single-ig-url">Instagram Post / Reel URL</label>
                <input
                  id="single-ig-url"
                  type="url"
                  required
                  placeholder="https://www.instagram.com/p/..."
                  value={singleUrl}
                  onChange={(e) => setSingleUrl(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="single-ig-cat">Category</label>
                <select
                  id="single-ig-cat"
                  value={singleCategory}
                  onChange={(e) => setSingleCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="single-ig-cap">Short Caption (Optional)</label>
                <input
                  id="single-ig-cap"
                  type="text"
                  maxLength={400}
                  placeholder="e.g., Pune Bridal Haldi &amp; Floral Mehndi"
                  value={singleCaption}
                  onChange={(e) => setSingleCaption(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={singleBusy}>
                <Plus size={17} aria-hidden="true" />
                <span>{singleBusy ? 'Saving...' : 'Add Post'}</span>
              </button>

              {singleFeedback.message && (
                <div
                  role="status"
                  className={`status-banner ${
                    singleFeedback.type === 'success' ? 'status-success' : 'status-error'
                  }`}
                >
                  {singleFeedback.message}
                </div>
              )}
            </div>
          </form>

          {/* Bulk Add Posts */}
          <form className="form-card" onSubmit={handleBulkAdd}>
            <h2 className="form-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={20} aria-hidden="true" />
              <span>Bulk Add Instagram Links</span>
            </h2>
            <p className="form-card-subtitle">
              Paste multiple post or reel URLs (one link per line) under one category.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="bulk-ig-cat">Category for All Links</label>
                <select
                  id="bulk-ig-cat"
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="bulk-ig-urls">Instagram URLs (one per line)</label>
                <textarea
                  id="bulk-ig-urls"
                  rows={6}
                  required
                  placeholder={'https://www.instagram.com/p/Example1/\nhttps://www.instagram.com/reel/Example2/'}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={bulkBusy}>
                <Plus size={17} aria-hidden="true" />
                <span>{bulkBusy ? 'Importing...' : 'Bulk Add Posts'}</span>
              </button>

              {bulkFeedback.message && (
                <div
                  role="status"
                  className={`status-banner ${
                    bulkFeedback.type === 'success' ? 'status-success' : 'status-error'
                  }`}
                >
                  {bulkFeedback.message}
                </div>
              )}
            </div>
          </form>

          {/* Upload Studio Photo (multer) */}
          <form className="form-card" onSubmit={handleUploadPhoto}>
            <h2 className="form-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ImagePlus size={20} aria-hidden="true" />
              <span>Upload Studio Photo</span>
            </h2>
            <p className="form-card-subtitle">
              Upload a photo directly to appear alongside Instagram posts in the gallery.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="photo-title">Look Title</label>
                <input
                  id="photo-title"
                  type="text"
                  required
                  placeholder="e.g., Shahi Bridal Paithani"
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="photo-cat">Category</label>
                <select
                  id="photo-cat"
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="photo-file">Image File (JPG, PNG, WEBP)</label>
                <input
                  id="photo-file"
                  type="file"
                  accept="image/*"
                  required
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                />
              </div>

              <div className="field">
                <label htmlFor="photo-caption">Caption (Optional)</label>
                <input
                  id="photo-caption"
                  type="text"
                  placeholder="Describe the bridal look or event"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={photoBusy}>
                <ImagePlus size={17} aria-hidden="true" />
                <span>{photoBusy ? 'Uploading...' : 'Upload Photo'}</span>
              </button>

              {photoFeedback.message && (
                <div
                  role="status"
                  className={`status-banner ${
                    photoFeedback.type === 'success' ? 'status-success' : 'status-error'
                  }`}
                >
                  {photoFeedback.message}
                </div>
              )}
            </div>
          </form>
        </div>

        {listFeedback.message && (
          <div
            role="status"
            className={`status-banner ${
              listFeedback.type === 'success' ? 'status-success' : 'status-error'
            }`}
            style={{ marginTop: '1.5rem' }}
          >
            {listFeedback.message}
          </div>
        )}

        {/* Saved Instagram Posts List */}
        <div className="form-card" style={{ marginTop: '1.75rem' }}>
          <h2 className="form-card-title">Saved Instagram Posts ({posts.length})</h2>
          {posts.length === 0 ? (
            <p className="form-card-subtitle" style={{ marginBottom: 0 }}>
              No Instagram posts added yet. Use the forms above to add posts to your gallery.
            </p>
          ) : (
            <ul className="admin-post-list">
              {posts.map((post) => (
                <li key={post._id} className="admin-post-row">
                  <div className="admin-post-info">
                    <span className="gallery-cat">{post.category}</span>
                    <a
                      href={post.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="admin-post-url"
                    >
                      <span>{post.instagramUrl}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    {post.caption && <span className="admin-post-caption">{post.caption}</span>}
                  </div>
                  <div className="admin-post-actions">
                    <select
                      className="admin-category-select"
                      aria-label={`Change category for ${post.instagramUrl}`}
                      value={post.category}
                      onChange={(e) => handleChangePostCategory(post._id, e.target.value)}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn-delete"
                      aria-label={`Delete post ${post.instagramUrl}`}
                      onClick={() => handleDeletePost(post._id)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Saved Studio Photos List */}
        <div className="form-card" style={{ marginTop: '1.75rem' }}>
          <h2 className="form-card-title">Gallery Photos ({gallery.length})</h2>
          <ul className="admin-post-list">
            {gallery.map((photo) => (
              <li key={photo._id || photo.title} className="admin-post-row">
                <div className="admin-post-info">
                  <span className="gallery-cat">{photo.category}</span>
                  <strong>{photo.title}</strong>
                  <span className="admin-post-caption">{photo.imageUrl}</span>
                </div>
                {photo._id && !String(photo._id).startsWith('gal-') && (
                  <button
                    type="button"
                    className="btn-delete"
                    aria-label={`Delete photo ${photo.title}`}
                    onClick={() => handleDeletePhoto(photo._id)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
