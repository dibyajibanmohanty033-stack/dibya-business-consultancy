export interface ParsedYouTube {
  videoId: string;
  embedUrl: string;
  watchUrl: string;
  thumbnailUrl: string;
}

export function parseYouTubeUrl(rawUrl: string): ParsedYouTube | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();

  let videoId: string | null = null;
  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] || null;
    } else if (host.includes('youtube.com')) {
      if (url.pathname.startsWith('/watch')) {
        videoId = url.searchParams.get('v');
      } else if (
        url.pathname.startsWith('/shorts/') ||
        url.pathname.startsWith('/live/') ||
        url.pathname.startsWith('/embed/')
      ) {
        videoId = url.pathname.split('/').filter(Boolean)[1] || null;
      }
    }
  } catch {
    return null;
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;

  return {
    videoId,
    embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  };
}
