import { formatYouTubeStats, getYouTubeThumbnailUrl, type YouTubeVideoStats } from '@/app/youtube';

// Editorial titles stay consistent when YouTube statistics aren't configured.
export const pathway = { id: 'dX-CHGxzUyA', title: 'Find Your Pathway · UMD Communication 2025' };
export const cpseFilms = [
  { id: 'YP9sqDBSWdo', title: 'UMD CPSE Summer Program 2024' },
  { id: 'y6Y0rzSf0Mc', title: 'Dr. Romel Gomez · Shaping Future Engineers' },
  { id: 'ZgFJxupFYzQ', title: 'CPSE Demo Day 2024' },
];
export const shinobiFilms = [
  { id: 'bPsGUDkz6-0', title: 'Shinobi Story · How Far We’ve Come' },
  { id: 'mkfwWyJT5OU', title: 'Shinobi Story beta announcement' },
  { id: 'X1hkWDu-i9E', title: 'Blood Moon Festival · Shinobi Story Halloween update' },
  { id: '3NiuTEdX1IU', title: 'Shinobi Story developer tutorial · Dummy NPC spawner spells' },
];

export function videoItem(video: { id: string; title: string }, stats?: Map<string, YouTubeVideoStats>) {
  const embedUrl = `https://www.youtube.com/embed/${video.id}`;
  return {
    title: video.title,
    embedUrl,
    thumbnailUrl: getYouTubeThumbnailUrl(embedUrl),
    meta: formatYouTubeStats(stats?.get(video.id)),
  };
}
