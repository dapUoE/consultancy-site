// The free tools and the games. The Tools and Games pages, the footer, the
// homepage and llms.txt all read from here, so a new one is added in one place.
export type Item = { name: string; href: string; summary: string; tag: string };

export const tools: Item[] = [
  {
    name: 'Can AI do this task?',
    href: '/tools/can-ai-do-this/',
    tag: 'AI checker',
    summary: 'Describe a task someone in your business does by hand. An AI model says how well it suits automation, what a person still has to do and what could go wrong.',
  },
  {
    name: 'Automation savings calculator',
    href: '/tools/automation-savings-calculator/',
    tag: 'Calculator',
    summary: 'See what one repetitive task costs your business each year, what automating it would save and how quickly a build would pay for itself.',
  },
  {
    name: 'Project brief builder',
    href: '/tools/project-brief-builder/',
    tag: 'Brief writer',
    summary: 'Answer a few questions and get a one-page brief for an AI, automation, app or website project, ready to send to any supplier.',
  },
];

export const games: Item[] = [
  {
    name: 'The Door',
    href: '/games/the-door/',
    tag: 'Daily puzzle',
    summary: 'A bouncer has one secret rule about what gets in. Send anything to the door, see what happens and work out the rule. A new rule every day.',
  },
  {
    name: 'Beat the bot',
    href: '/games/beat-the-bot/',
    tag: '60-second race',
    summary: 'Three messy customer messages, you against a real AI model. Tap what each customer wants before the bot does.',
  },
];
