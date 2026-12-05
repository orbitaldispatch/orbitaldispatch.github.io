import rss from '@astrojs/rss';
import site from '../data/site.json';
import { getArticles } from '../lib/content';

export async function GET(context) {
  const articles = await getArticles();
  return rss({
    title: site.name,
    description: site.tagline,
    site: context.site,
    items: articles.slice(0, 50).map((a) => ({
      title: a.data.title,
      description: a.data.dek,
      pubDate: a.data.date,
      link: `/articles/${a.id}/`,
    })),
  });
}
