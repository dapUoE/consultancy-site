import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { work } from '../data/work';
import { industries } from '../data/industries';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async ({ site: s }) => {
  const guides = await getCollection('guides');
  const u = (p: string) => new URL(p, s).href;
  const body = `# ${site.name}\n\n> ${site.description}\n\n## Services\n${services.map((x) => `- [${x.name}](${u(`/services/${x.slug}/`)}): ${x.short}`).join('\n')}\n\n## Case studies\n${work.map((x) => `- [${x.name}](${u(`/work/${x.slug}/`)}): ${x.summary}`).join('\n')}\n\n## Industries\n${industries.map((x) => `- [${x.title}](${u(`/industries/${x.slug}/`)}): ${x.lede}`).join('\n')}\n\n## Guides\n${guides.map((g) => `- [${g.data.title}](${u(`/guides/${g.id}/`)}): ${g.data.summary}`).join('\n')}\n\n## Free tools\n- [Can AI do this task?](${u('/tools/can-ai-do-this/')}): Describe a task and an AI model says whether it suits automation, what a person still has to do and what could go wrong.\n- [The Door](${u('/tools/the-door/')}): A daily game. Work out an AI bouncer's secret rule by sending things to the door.\n- [Beat the bot](${u('/tools/beat-the-bot/')}): A game. Race a real AI model to read three messy customer orders.\n- [Automation savings calculator](${u('/tools/automation-savings-calculator/')}): Estimates the yearly cost of a manual task, the saving from automating it and the payback time.\n- [Project brief builder](${u('/tools/project-brief-builder/')}): Answer a few questions and get a one-page brief for an AI or software project.\n\n## Contact\n- [Contact](${u('/contact/')}): ${site.email}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
