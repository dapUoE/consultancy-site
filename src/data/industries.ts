import type { Faq } from './services';
export type Industry = {
  slug: string;
  name: string;
  footLabel?: string;
  usesTitle?: string;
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
  {
    slug: 'event-organisers',
    name: 'Event organisers',
    title: 'AI for Event Organisers and Networking Communities',
    metaDescription:
      'AI and apps for event organisers: attendee matching, join codes, check-in and who-to-meet shortlists, from the co-founder and developer of Linktwos.',
    h1: 'AI for event organisers and networking communities',
    lede: 'I build tools that tell each attendee who in the room they should meet, and handle joining and check-in, so an event produces introductions and not just a crowd.',
    why: [
      'People come to a networking event to meet two or three useful people. Most leave having talked to whoever stood nearest the coffee.',
      'The organiser knows who is in the room and often knows who should meet. Making those introductions by hand does not scale past a few dozen people. Matching people on what they want and what they offer is a job software can do, if it asks the right questions first.',
    ],
    uses: [
      { name: 'Attendee matching', text: 'A short AI chat learns what each person is looking for and what they can offer, then pairs complementary needs: someone raising with someone investing, someone hiring with someone looking.' },
      { name: 'Who-to-meet shortlists', text: 'Each attendee gets a ranked list of people at this event worth finding, with the reason for each.' },
      { name: 'Joining and check-in', text: 'Join codes and links for an event, and check-in on arrival, so the app knows who is actually in the room.' },
      { name: 'Opt-in introductions', text: 'Both people agree before any message is sent, which keeps the experience comfortable for attendees.' },
      { name: 'Your own app or web tool', text: 'The same ideas built into a community or membership product of your own, on iPhone, Android or the web.' },
    ],
    proof: 'I co-founded Linktwos and lead its product and engineering. It is a networking app with an AI matchmaker and event tools for organisers: join codes, check-in and a ranked shortlist of who to meet in the room. It went live on the App Store, Google Play and the web in November 2026.',
    work: ['linktwos'],
    services: ['mobile-app-development', 'custom-ai-development', 'web-app-development'],
    faqs: [
      { q: 'Do attendees have to download an app?', a: 'Not necessarily. Linktwos has a web app as well as iPhone and Android apps, so someone can join an event from a link in a browser.' },
      { q: 'How does AI matching work?', a: 'Each person has a short conversation about who they want to meet and what they can offer. That becomes a structured profile, and people are paired where one person\'s need fits another\'s offer.' },
      { q: 'What happens to attendee data?', a: 'It should be collected for the purpose of introductions and nothing else, with attendees opting in. I can set out exactly what is stored, where, and for how long before anything is built.' },
      { q: 'Can I just use Linktwos for my event?', a: 'Yes. Linktwos has tools for organisers, and that is often the quickest route. If you need something specific to your community, I can build it.' },
    ],
  },
  {
    slug: 'service-businesses',
    name: 'Service businesses that take bookings',
    footLabel: 'Websites for service businesses',
    usesTitle: 'What I can set up',
    title: 'Websites and AI for Service Businesses That Take Bookings',
    metaDescription:
      'Websites, online booking and simple automation for consultants, tutors, clinics and other service businesses, from the developer of the Tinker Tailor site.',
    h1: 'Websites and automation for service businesses that take bookings',
    lede: 'For consultants, tutors, coaches, clinics and studios: a website you can edit yourself, online booking that works, and the routine admin handled by software.',
    why: [
      'In a small service business the owner is also the receptionist. Enquiries, bookings, reminders and follow-ups arrive in the gaps between clients, and each one is a few minutes that add up to hours a week.',
      'Most of this does not need anything exotic. It needs a clear website, a booking system clients can use without phoning, and a few well-chosen automations around it.',
    ],
    uses: [
      { name: 'A website you can edit', text: 'Built so that you can change any page yourself, without calling a developer.' },
      { name: 'Online booking and payment', text: 'Clients pick a time and pay online. If you already have a booking system, it can be moved to a new site without breaking links clients have saved.' },
      { name: 'Enquiry handling', text: 'Incoming questions sorted, with a drafted reply waiting for you to check and send.' },
      { name: 'Reminders and follow-ups', text: 'Confirmation, reminder and thank-you messages sent at the right moment without you remembering to.' },
      { name: 'Being found locally', text: 'Pages, titles and structure set up so that people searching for your service in your area can find you.' },
    ],
    proof: 'I designed and built the website for Tinker Tailor, a careers guidance consultancy that works with schools and families. The owner can edit every page herself, and the existing online booking system was moved to the new site with the old booking links redirected.',
    work: ['tinker-tailor'],
    services: ['website-design', 'ai-automation', 'ai-consultancy'],
    faqs: [
      { q: 'Do I need AI at all?', a: 'Often not at first. A clear website and working online booking usually come before anything else. I will say so if that is all you need.' },
      { q: 'Can I keep my current booking system?', a: 'Usually yes. For Tinker Tailor the existing booking system was moved to the new site, and old booking links were redirected so that nothing a client had saved stopped working.' },
      { q: 'Will I be able to update the site myself?', a: 'Yes. That is a requirement, not an extra. You get a short walkthrough and written notes.' },
      { q: 'How much does a website cost?', a: 'It depends on the number of pages and whether booking or payment is involved. I give a fixed price in writing before any work starts.' },
    ],
  },
];
