import type { Faq } from './services';
export type Industry = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  lede: string;
  why: string[];
  uses: { name: string; text: string }[];
  proof: string;
  work: string[];
  services: string[];
  faqs: Faq[];
};

export const industries: Industry[] = [
  {
    slug: 'commercial-property-brokers',
    name: 'Commercial property brokers',
    title: 'AI for Commercial Property Brokers and Agents',
    metaDescription:
      'AI for commercial property brokers: brochure data extraction, ranked shortlists, commute analysis and client reports, from the developer of MandateDeck.',
    h1: 'AI for commercial property brokers and tenant-rep advisers',
    lede: 'I build software that reads landlord brochures, compares the options against a client brief and produces the report, so brokers spend their time advising.',
    why: [
      'An office search produces a stack of landlord brochures, each laid out differently. Before any advice can be given, someone copies rents, floor areas, lease terms and service charges into a spreadsheet.',
      'That work is slow, easy to get wrong and invisible to the client. It is also exactly the kind of reading that current AI models do well, provided a person can check and correct the result.',
    ],
    uses: [
      { name: 'Brochure extraction', text: 'Upload landlord PDFs and get the figures a broker compares, in one consistent table, with anything uncertain flagged for review.' },
      { name: 'Ranked shortlists', text: 'Score every option against what the client said matters most, and show why each one ranks where it does.' },
      { name: 'Commute analysis', text: 'Travel times from staff postcodes to each building, using Transport for London network data, shown on a map.' },
      { name: 'Client-ready reports', text: 'A branded comparison and shortlist PDF produced from the same data, without rebuilding it in PowerPoint.' },
      { name: 'Enquiry and instruction handling', text: 'Sort inbound requirements and landlord updates, and file them against the right search.' },
    ],
    proof: 'I built MandateDeck, software for tenant-rep brokers that does the first four of these today. It was shaped by feedback from a working broker and has a public guided tour you can try.',
    work: ['mandatedeck'],
    services: ['custom-ai-development', 'ai-automation', 'web-app-development'],
    faqs: [
      { q: 'How accurate is AI at reading property brochures?', a: 'Good on clearly stated figures, weaker where a brochure is vague or inconsistent. That is why MandateDeck falls back to a rules-based reader if the AI read fails, and why a broker should check the extracted figures before anything goes to a client.' },
      { q: 'Is client and landlord data kept confidential?', a: 'Each firm\'s searches are visible only to that firm. For AI processing I use providers and settings that do not train on your documents, and I can set out exactly where data is processed.' },
      { q: 'Can this work with the software we already use?', a: 'Usually. If your CRM or deal system can import a spreadsheet or has an API, extracted data can be sent to it.' },
      { q: 'Do you only work on office searches?', a: 'No. The same approach applies to industrial, retail and investment work: anywhere the job starts with reading a pile of documents and comparing them.' },
    ],
  },
  {
    slug: 'advisory-firms',
    name: 'Advisory and M&A firms',
    title: 'AI for M&A Advisory and Corporate Finance Firms',
    metaDescription:
      'AI for M&A advisory and corporate finance firms: proposal generation, target research and reporting automation, from a consultant who has worked in one.',
    h1: 'AI for M&A advisory and corporate finance firms',
    lede: 'From 2024 to 2026 I worked with a London M&A advisory firm. I build the tools that take research, proposals and reporting off senior people\'s desks.',
    why: [
      'In a small advisory firm, the people who win and run deals also write the proposals, assemble the reports and screen the targets. Every hour on those is an hour not spent with clients.',
      'Much of that work follows a pattern: the same proposal structure, the same report every month, the same screening criteria. Patterned work on documents is where AI helps most.',
    ],
    uses: [
      { name: 'Proposal generation', text: 'A director describes the company in a conversation and gets a finished proposal in the firm\'s house style, ready to review.' },
      { name: 'Target and buyer research', text: 'Screen companies against sector, size and ownership criteria and produce a consistent profile for each, with sources.' },
      { name: 'Reporting automation', text: 'Recurring internal and client reports assembled from the underlying data without manual copying.' },
      { name: 'Document review support', text: 'Summaries and comparison tables from information memoranda, accounts and data room documents, with page references for checking.' },
      { name: 'A website the team can run', text: 'A fast, credible site with sector pages and articles the team publishes themselves.' },
    ],
    proof: 'From 2024 to 2026 I worked with Morphose Capital Partners in London. I researched companies for the deal team, rebuilt the firm\'s website, which saved £3,000 a year, automated internal reporting and built the proposal generator its directors use.',
    work: ['morphose'],
    services: ['ai-consultancy', 'ai-automation', 'website-design'],
    faqs: [
      { q: 'Is it safe to use AI on confidential deal information?', a: 'It can be, with the right setup: providers that contractually do not train on your data, access limited to named people, and sensitive documents kept out of consumer chat tools. Setting this up properly is the first thing I do.' },
      { q: 'Will directors actually use it?', a: 'They do when it fits how they already work. The proposal generator at Morphose is used by directors with no technical background, through a plain conversation.' },
      { q: 'Does AI replace analysts?', a: 'No. It removes the copying, formatting and first-pass screening, so that analysts spend their time on judgement and on checking the output.' },
      { q: 'Do you understand how regulated firms work?', a: 'I have worked with an M&A advisory firm, so I have seen how carefully client information and communications have to be handled. I am not a compliance adviser, and anything touching regulated communications should be reviewed by yours.' },
    ],
  },
];
