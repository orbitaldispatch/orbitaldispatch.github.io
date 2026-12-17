export const SECTIONS = [
  { slug: 'canada', name: 'Canada', blurb: 'Canadian companies, missions and space policy.' },
  { slug: 'ottawa-policy', name: 'Ottawa & Policy', blurb: 'Federal space policy, spending and oversight.' },
  { slug: 'industry', name: 'Industry', blurb: 'The companies, contracts and money shaping the space economy.' },
  { slug: 'defence-arctic', name: 'Defence & Arctic', blurb: 'Space security, defence programs and the North.' },
  { slug: 'science-exploration', name: 'Science & Exploration', blurb: 'Discoveries from orbit, the Moon, Mars and deep space.' },
  { slug: 'environment', name: 'Environment', blurb: 'Earth observation, climate and the space environment.' },
  { slug: 'quebec-regions', name: 'Quebec & Regions', blurb: 'Space work in Quebec and across Canada’s regions.' },
  { slug: 'world', name: 'World', blurb: 'Space affairs from around the world.' },
  { slug: 'opinion', name: 'Opinion', blurb: 'Arguments about where space is going next.' },
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];
export const SECTION_SLUGS = SECTIONS.map((s) => s.slug) as unknown as [SectionSlug, ...SectionSlug[]];

/** Older stories used these slugs; they map onto the current sections. */
export const LEGACY_SECTIONS: Record<string, SectionSlug> = {
  news: 'world',
  launches: 'industry',
  science: 'science-exploration',
};

export function sectionName(slug: string) {
  return SECTIONS.find((s) => s.slug === slug)?.name ?? slug;
}

export const sectionHref = (slug: string) => `/section/${slug}/`;

/** Top nav: these sit on the bar; the rest go in the ☰ Menu. Launches is its own page on the right. */
export const PINNED: SectionSlug[] = ['canada', 'environment', 'quebec-regions', 'industry'];
export const NAV = SECTIONS.map((s) => ({ key: s.slug, name: s.name, href: sectionHref(s.slug) }));
