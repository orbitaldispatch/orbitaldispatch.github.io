// Looks up the most recent space launches and writes a story-lead sheet.
//
//   npm run launches            -> the 15 latest launches
//   npm run launches -- 25      -> the 25 latest launches
//
// Data comes from Launch Library 2 by The Space Devs (free, no key needed,
// about 15 requests an hour). The sheet is written to story-leads/latest-launches.md.

import { mkdir, writeFile, appendFile } from 'node:fs/promises';

const count = Math.min(Math.max(parseInt(process.argv[2] ?? '15', 10) || 15, 1), 100);
const api = `https://ll.thespacedevs.com/2.3.0/launches/previous/?limit=${count}&mode=normal&format=json`;
const outFile = new URL('../story-leads/latest-launches.md', import.meta.url);

// Words that hint a launch has a Canadian angle (the site has a Canada section).
const canadaHints = /\b(canad|MDA|CSA|Kepler Communications|NorthStar|GHGSat|Telesat|Calian|Magellan|Nanoracks Canada|Mission Control Space)\b/i;

const res = await fetch(api, { headers: { 'User-Agent': 'orbital-dispatch-launch-lookup' } });
if (!res.ok) {
  console.error(`Launch Library answered ${res.status}. It allows about 15 lookups an hour, so try again later.`);
  process.exit(1);
}
const { results = [] } = await res.json();

const utc = (iso) =>
  new Intl.DateTimeFormat('en-CA', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC',
  }).format(new Date(iso)) + ' UTC';

const lines = [
  `# The ${results.length} latest space launches`,
  '',
  `Looked up ${utc(new Date().toISOString())} from [Launch Library 2](https://thespacedevs.com/llapi). Newest first.`,
  'Check facts with the launch provider before publishing.',
  '',
];

results.forEach((l, i) => {
  const provider = l.launch_service_provider?.name ?? 'Unknown provider';
  const rocket = l.rocket?.configuration?.full_name ?? l.rocket?.configuration?.name ?? 'Unknown rocket';
  const pad = [l.pad?.name, l.pad?.location?.name].filter(Boolean).join(', ');
  const m = l.mission ?? {};
  const text = [l.name, provider, m.description].join(' ');
  const canadian = canadaHints.test(text);

  lines.push(
    `## ${i + 1}. ${l.name}${canadian ? ' 🇨🇦' : ''}`,
    '',
    `- **When:** ${utc(l.net)}`,
    `- **Result:** ${l.status?.name ?? 'Unknown'}`,
    `- **Who:** ${provider}, on ${rocket}`,
    `- **Where:** ${pad || 'Unknown'}`,
    `- **Mission:** ${m.type ?? 'Unknown type'}${m.orbit?.name ? `, to ${m.orbit.name}` : ''}`,
  );
  if (canadian) lines.push('- **Canadian angle:** possibly, check the payload owner');
  if (m.description) lines.push('', `> ${m.description.replace(/\s+/g, ' ').trim()}`);
  if (l.slug) lines.push('', `[Full launch record](https://spacelaunchnow.me/launch/${l.slug}/)`);
  lines.push('');
});

const sheet = lines.join('\n');
await mkdir(new URL('../story-leads/', import.meta.url), { recursive: true });
await writeFile(outFile, sheet);
// In GitHub Actions, also show the sheet on the run's summary page.
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, sheet);

console.log(sheet);
console.error(`\nSaved to story-leads/latest-launches.md`);
