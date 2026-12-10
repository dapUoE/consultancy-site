export type Work = {
  slug: string;
  name: string;
  kind: string;
  role: string;
  year: string;
  url?: string;
  urlLabel?: string;
  stat: string;
  statLabel: string;
  summary: string;
  title: string;
  metaDescription: string;
  problem: string[];
  built: string[];
  outcome: string[];
  facts: { label: string; value: string }[];
  stack: string[];
  services: string[];
  featured?: boolean;
};

export const work: Work[] = [
  {
    slug: 'morphose',
    name: 'Morphose Capital Partners',
    kind: 'Website rebuild and internal AI tooling',
    role: 'Website rebuild, automation and tooling',
    year: '2024 to 2026',
    url: 'https://www.morphose.co.uk',
    urlLabel: 'morphose.co.uk',
    stat: '£3,000 a year',
    statLabel: 'Saved by rebuilding the firm\'s website in-house',
    summary:
      'A London M&A and fundraising advisory firm. I rebuilt the website on a modern stack, automated internal reporting and built a tool that lets directors produce house-style proposals.',
    title: 'Morphose: Website Rebuild and AI Proposal Tool',
    metaDescription:
      'Work for Morphose Capital Partners, a London M&A advisory firm: a website rebuild that saves £3,000 a year and an AI proposal generator.',
    problem: [
      'Morphose Capital Partners advises on M&A and fundraising from London. Its website was costly to run and hard for the team to update.',
      'Internally, recurring reports and client proposals took senior people time that was better spent on deals.',
    ],
    built: [
      'A full rebuild of morphose.co.uk in Next.js with a Postgres database and an admin area, so the team can publish articles and sector pages themselves.',
      'An SEO and security pass: correct canonical URLs, a sitemap that matches the live pages, and removal of leftover setup routes.',
      'Automation of internal reporting.',
      'A proposal generator built on Claude: a director describes the company in conversation and the tool produces a finished proposal PDF in the house style.',
    ],
    outcome: [
      'The rebuild saves the firm £3,000 a year in running costs.',
      'Directors with no technical background can start a company profile and generate a proposal without help.',
    ],
    facts: [
      { label: 'Annual saving', value: '£3,000' },
      { label: 'Sector', value: 'M&A advisory' },
      { label: 'Period', value: '2024 to 2026' },
    ],
    stack: ['Next.js', 'Prisma', 'Postgres', 'Vercel', 'Claude'],
    services: ['ai-automation', 'website-design', 'ai-consultancy'],
    featured: true,
  },
  {
    slug: 'tinker-tailor',
    name: 'Tinker Tailor',
    kind: 'Business website with online booking',
    role: 'Design and build',
    year: '2026',
    url: 'https://tinker-tailor.co.uk',
    urlLabel: 'tinker-tailor.co.uk',
    stat: 'New site, same bookings',
    statLabel: 'Redesign with the booking system moved across intact',
    summary:
      'A new website for a careers guidance consultancy that works with schools and families, with its online booking system moved over from the old site.',
    title: 'Tinker Tailor: Website Redesign with Online Booking',
    metaDescription:
      'A redesigned WordPress website for Tinker Tailor, a careers guidance consultancy, with online booking migrated and old links redirected.',
    problem: [
      'Tinker Tailor gives careers guidance to schools and families. The old website no longer reflected the business, and the owner needed to be able to edit pages herself.',
      'Clients book and pay for sessions online, so the booking system had to keep working throughout.',
    ],
    built: [
      'A full redesign on WordPress using native blocks, so every page can be edited without a developer.',
      'Real photography from the consultancy\'s own workshops in place of stock images.',
      'The existing booking system moved to the new site, with the old booking links redirected so nothing a client had saved stopped working.',
    ],
    outcome: [
      'The new site launched in September 2026 at tinker-tailor.co.uk, and online booking moved across in December 2026.',
    ],
    facts: [
      { label: 'Launched', value: 'September 2026' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Sector', value: 'Careers guidance' },
    ],
    stack: ['WordPress', 'Amelia booking', 'Custom CSS and JavaScript'],
    services: ['website-design'],
    featured: true,
  },
  {
    slug: 'linktwos',
    name: 'Linktwos',
    kind: 'Mobile and web app with an AI matchmaker',
    role: 'Co-founder, product and engineering',
    year: '2026',
    url: 'https://linktwos.com',
    urlLabel: 'linktwos.com',
    stat: '3 platforms',
    statLabel: 'iPhone, Android and web, all live',
    summary:
      'A professional networking app where an AI chat learns who you want to meet and introduces you to the right person. Live on the App Store and Google Play.',
    title: 'Linktwos: AI Networking App for iPhone, Android and Web',
    metaDescription:
      'How Linktwos was built: an AI matchmaker chat, native iPhone and Android apps, a web app, event tools and subscriptions, all on one backend.',
    problem: [
      'Professional networking tools show you a feed and leave the introductions to you. Linktwos starts from the opposite end: say who you want to meet or what you can offer, and get introduced to one relevant person.',
      'That needed a conversation that captures intent reliably, a matcher that pairs complementary needs (someone raising with someone investing, someone hiring with someone looking), and the same experience on a phone and in a browser.',
    ],
    built: [
      'An AI matchmaker chat that interviews each member and turns the conversation into a structured profile of what they want and what they offer.',
      'Matching on complementary intent, with both people opting in before any message is sent.',
      'Native apps in SwiftUI for iPhone and Kotlin with Compose for Android, plus a Next.js web app, all using one Django API with live messaging.',
      'Event tools for organisers: join codes, check-in and a ranked shortlist of who to meet in the room.',
      'Subscriptions through the App Store on iPhone and Stripe on the web.',
    ],
    outcome: [
      'Linktwos went live on the App Store and Google Play in November 2026, alongside the web app.',
      'The company has been awarded three grants (University of Exeter, SWEF and The King\'s Trust) and was nominated for Tech Startup of the Year at Exeter.',
      'I co-founded Linktwos with Tom Hartley-Mills, who leads events and sales. I lead the product and the engineering.',
    ],
    facts: [
      { label: 'Platforms', value: 'iPhone, Android, web' },
      { label: 'Launched', value: 'November 2026' },
      { label: 'Grants', value: '3' },
    ],
    stack: ['Django', 'Postgres with pgvector', 'Next.js', 'SwiftUI', 'Kotlin and Compose', 'Stripe', 'Railway'],
    services: ['mobile-app-development', 'custom-ai-development', 'web-app-development'],
    featured: true,
  },
  {
    slug: 'mandatedeck',
    name: 'MandateDeck',
    kind: 'SaaS product with AI document extraction',
    role: 'Founder, design and engineering',
    year: '2026',
    url: 'https://mandatedeck.com',
    urlLabel: 'mandatedeck.com',
    stat: 'PDFs in, shortlist out',
    statLabel: 'Landlord brochures read by AI into a ranked client report',
    summary:
      'Software for tenant-rep brokers running office searches. It reads landlord PDFs with AI, ranks the options against the client brief and exports a client-ready report.',
    title: 'MandateDeck: AI Document Extraction for Property Brokers',
    metaDescription:
      'How MandateDeck turns landlord PDF brochures into a ranked office shortlist: AI extraction with a rules fallback, commute maps and a client-ready PDF report.',
    problem: [
      'A tenant-rep broker running an office search receives dozens of landlord brochures as PDFs, each laid out differently. Rents, floor areas, lease terms and service charges have to be copied out by hand before any comparison can start.',
      'The client then wants to know which option suits them, including how each one changes the commute for their staff.',
    ],
    built: [
      'AI extraction that reads each landlord PDF and pulls out the figures a broker compares. A rules-based parser takes over if the AI read fails, so an upload never dead-ends.',
      'A three-step client brief, including what matters most to the client, which drives a ranked shortlist.',
      'Commute maps built on Transport for London network data, showing travel times for staff postcodes to each building.',
      'A side-by-side comparison and a client-ready PDF export.',
      'Separate firm accounts with admin and broker roles, and a one-click guided tour that gives each visitor a private demo copy.',
    ],
    outcome: [
      'MandateDeck is live at mandatedeck.com with a public guided tour, and is onboarding pilot firms.',
      'Changes are checked by a suite of around 290 automated tests before each release.',
      'It was shaped by feedback from a working broker, which changed the ranking and the map during the build.',
    ],
    facts: [
      { label: 'Status', value: 'Live, onboarding pilot firms' },
      { label: 'Automated tests', value: 'About 290' },
      { label: 'AI model', value: 'Claude' },
    ],
    stack: ['Next.js', 'Postgres', 'Claude API', 'TfL network data', 'Stripe', 'Railway'],
    services: ['custom-ai-development', 'web-app-development', 'ai-automation'],
    featured: true,
  },
  {
    slug: 'ai-translation-platform',
    name: 'AI translation platform',
    kind: 'Consumer product for web fiction',
    role: 'Founder, product and engineering',
    year: '2023 to 2026',
    stat: '20,000+ users',
    statLabel: 'More than 100,000 visits in a year',
    summary:
      'An AI translation platform for web fiction. It grew from a tool for a small group of readers into a public site with more than 20,000 unique users.',
    title: 'AI Translation Platform with 20,000+ Users',
    metaDescription:
      'How I built an AI translation platform: a pipeline on large language models that keeps names and terms consistent, used by more than 20,000 readers.',
    problem: [
      'Machine translation of long fiction drifts. Character names, places and invented terms change from chapter to chapter, and the tone flattens.',
      'The platform started in late 2023 with a small group of readers who were frustrated by exactly that.',
    ],
    built: [
      'A translation pipeline on large language models that works line by line and carries a glossary of names and terms forward, so they stay consistent across chapters.',
      'A Django web platform for reading and for running translations, with accounts and payments.',
      'The public site, launched as a platform in mid 2025.',
    ],
    outcome: [
      'More than 20,000 unique users and more than 100,000 visits in a year.',
      'The product had paying users. It now runs as a free reading platform, with the translation pipeline kept for staff use.',
    ],
    facts: [
      { label: 'Unique users', value: '20,000+' },
      { label: 'Visits in a year', value: '100,000+' },
      { label: 'Started', value: 'Late 2023' },
    ],
    stack: ['Python', 'Django', 'OpenAI API', 'Stripe', 'Heroku'],
    services: ['custom-ai-development', 'web-app-development'],
    featured: true,
  },
  {
    slug: 'blockmediary',
    name: 'BlockMediary',
    kind: 'Escrow prototype for international trade',
    role: 'Product and smart contracts, in a team of six',
    year: '2026',
    stat: 'Pay on proof',
    statLabel: 'Payment released when shipping documents pass the checks',
    summary:
      'A prototype escrow platform for international trade. A smart contract holds the buyer\'s payment and releases it once the shipping documents are verified.',
    title: 'BlockMediary: Smart Contract Escrow for Trade Payments',
    metaDescription:
      'BlockMediary is a prototype escrow platform: a smart contract holds payment and a rules engine checks shipping documents before release. Team project, 2026.',
    problem: [
      'In international trade the buyer does not want to pay before the goods ship, and the seller does not want to ship before being paid. Banks solve this with letters of credit, which are slow and expensive for smaller deals.',
    ],
    built: [
      'An escrow smart contract that holds the buyer\'s payment in a dollar stablecoin and moves through four states: agreed, funded, release pending and released.',
      'A rules engine that checks the seller\'s shipping documents (bill of lading, invoice, packing list, certificate of origin) against the agreed terms and against each other.',
      'A 48-hour window in which the buyer can object on set grounds before the payment is released.',
    ],
    outcome: [
      'A working prototype on a test network, built as the final project of my MSc in FinTech at the University of Exeter.',
      'It was built by a team of six. My part was the product design and the smart contracts.',
    ],
    facts: [
      { label: 'Team', value: '6 people' },
      { label: 'Stage', value: 'Prototype on a test network' },
      { label: 'Year', value: '2026' },
    ],
    stack: ['Solidity', 'Hardhat', 'OpenZeppelin', 'Next.js'],
    services: ['web-app-development'],
  },
];

export const featured = work.filter((w) => w.featured);
export const getWork = (slug: string) => work.find((w) => w.slug === slug)!;
