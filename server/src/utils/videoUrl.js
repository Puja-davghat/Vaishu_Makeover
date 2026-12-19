const INSTAGRAM_PATH_REGEX = /^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/;
const YOUTUBE_SHORTS_REGEX = /^\/shorts\/([A-Za-z0-9_-]{6,20})\/?$/;
const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{6,20}$/;

/**
 * Validates and normalizes an Instagram (/p/, /reel/, /tv/) or YouTube (watch, youtu.be, shorts) URL.
 * Strips all tracking query strings and returns { url, source }.
 * Throws an Error with a user-facing message if invalid.
 *
 * @param {string} rawUrl
 * @returns {{ url: string, source: 'instagram' | 'youtube' }}
 */
export function parseVideoUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    throw new Error('Video URL is required.');
  }

  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Please enter a valid URL starting with https://');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Only http/https video links are supported.');
  }

  const host = parsed.hostname.toLowerCase();

  // Instagram: https://www.instagram.com/(p|reel|tv)/<id>/
  if (host === 'instagram.com' || host === 'www.instagram.com' || host === 'm.instagram.com') {
    const match = parsed.pathname.match(INSTAGRAM_PATH_REGEX);
    if (!match) {
      throw new Error(
        'Invalid Instagram link. Expected https://www.instagram.com/p/<id>/, /reel/<id>/, or /tv/<id>/'
      );
    }
    const [, kind, id] = match;
    return {
      source: 'instagram',
      url: `https://www.instagram.com/${kind}/${id}/`,
    };
  }

  // YouTube short link: https://youtu.be/<id>
  if (host === 'youtu.be' || host === 'www.youtu.be') {
    const videoId = parsed.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
    if (!YOUTUBE_ID_REGEX.test(videoId)) {
      throw new Error('Invalid youtu.be video link.');
    }
    return {
      source: 'youtube',
      url: `https://www.youtube.com/watch?v=${videoId}`,
    };
  }

  // YouTube standard or shorts: youtube.com/watch?v=<id> or youtube.com/shorts/<id>
  if (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com') {
    const shortsMatch = parsed.pathname.match(YOUTUBE_SHORTS_REGEX);
    if (shortsMatch) {
      return {
        source: 'youtube',
        url: `https://www.youtube.com/shorts/${shortsMatch[1]}`,
      };
    }

    if (parsed.pathname === '/watch') {
      const videoId = parsed.searchParams.get('v') || '';
      if (!YOUTUBE_ID_REGEX.test(videoId)) {
        throw new Error('Invalid YouTube watch URL (missing or invalid video ID).');
      }
      return {
        source: 'youtube',
        url: `https://www.youtube.com/watch?v=${videoId}`,
      };
    }

    throw new Error('Unsupported YouTube URL. Use a watch, youtu.be, or shorts link.');
  }

  throw new Error(
    'Unsupported link. Paste an Instagram (/p/, /reel/, /tv/) or YouTube (watch, youtu.be, shorts) URL.'
  );
}
