import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { work } from '../data/work';
import { industries } from '../data/industries';
import { tools, games } from '../data/tools';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async ({ site: s }) => {
  const guides = await getCollection('guides');
  const u = (p: string) => new URL(p, s).href;
  const body = `# ${site.name}\n\n> ${site.description}\n\n## Services\n${services.map((x) => `- [${x.name}](${u(`/services/${x.slug}/`)}): ${x.short}`).join('\n')}\n\n## Case studies\n${work.map((x) => `- [${x.name}](${u(`/work/${x.slug}/`)}): ${x.summary}`).join('\n')}\n\n## Industries\n${industries.map((x) => `- [${x.title}](${u(`/industries/${x.slug}/`)}): ${x.lede}`).join('\n')}\n\n## Guides\n${guides.map((g) => `- [${g.data.title}](${u(`/guides/${g.id}/`)}): ${g.data.summary}`).join('\n')}\n\n## Free tools\n${tools.map((x) => `- [${x.name}](${u(x.href)}): ${x.summary}`).join('\n')}\n\n## Games\n${games.map((x) => `- [${x.name}](${u(x.href)}): ${x.summary}`).join('\n')}\n\n## Contact\n- [Contact](${u('/contact/')}): ${site.email}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
