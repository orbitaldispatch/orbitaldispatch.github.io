export const SECTIONS = [
  { slug: 'news', name: 'News', blurb: 'The latest from across the space world.' },
  { slug: 'launches', name: 'Launches', blurb: 'Rockets, missions and what is going up next.' },
  { slug: 'industry', name: 'Industry', blurb: 'The companies, contracts and money shaping the space economy.' },
  { slug: 'science', name: 'Science', blurb: 'Discoveries from orbit, the Moon, Mars and deep space.' },
  { slug: 'canada', name: 'Canada', blurb: 'Canadian companies, missions and space policy.' },
  { slug: 'opinion', name: 'Opinion', blurb: 'Arguments about where space is going next.' },
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];

export function sectionName(slug: string) {
  return SECTIONS.find((s) => s.slug === slug)?.name ?? slug;
}

/** Top navigation: Launches goes to the calendar, the rest to their section pages. */
export const NAV = SECTIONS.map((s) => ({
  key: s.slug,
  name: s.name,
  href: s.slug === 'launches' ? '/launches/' : `/section/${s.slug}/`,
}));
