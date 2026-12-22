import PortfolioHome from '@/components/portfolio-home';
import { formatYouTubeStats, getYouTubeVideoStats } from '@/app/youtube';

import { shinobiFilms } from '@/content/portfolio-videos';

const shinobiFeaturedVideoId = shinobiFilms[0].id;

export const revalidate = 3600;

export default async function Home() {
  const statsById = await getYouTubeVideoStats([shinobiFeaturedVideoId]);
  const shinobiVideoStatsText = formatYouTubeStats(statsById.get(shinobiFeaturedVideoId));

  return <PortfolioHome shinobiVideoStatsText={shinobiVideoStatsText} />;
}
