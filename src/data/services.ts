export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  short: string;
  title: string;
  metaDescription: string;
  h1: string;
  lede: string;
  fit: string[];
  deliverables: { name: string; text: string }[];
  steps: { name: string; text: string }[];
  honest: string;
  work: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'ai-consultancy',
    name: 'AI consultancy',
    short: 'An audit of where AI will save your business time or money, with a costed plan and no jargon.',
    title: 'AI Consultant for Small Businesses | Audit and Plan',
    metaDescription:
      'AI consultancy for UK small businesses. A hands-on audit of your processes, a costed shortlist of what to automate, and a consultant who builds it too.',
    h1: 'AI consultancy for small businesses that want it built, not just advised',
    lede: 'I look at how your business runs, find the places where AI will save real time or money, and give you a short, costed plan. Then, if you want, I build it.',
    fit: [
      'You know AI could help but not where to start, or which tools are worth paying for.',
      'Your team loses hours each week to copying data, writing the same documents or answering the same questions.',
      'You have been quoted for an AI project and want an independent view before you commit.',
      'You want advice from someone who ships working software, not a slide deck.',
    ],
    deliverables: [
      { name: 'AI opportunity audit', text: 'I map your main processes with you and your team, then score each one on time spent, how repetitive it is, and how well current AI handles it.' },
      { name: 'A costed shortlist', text: 'Three to five changes ranked by payback, each with an estimate of build cost, running cost and hours saved. Some will be off-the-shelf tools you can switch on yourself.' },
      { name: 'Tool and data review', text: 'Which AI tools are safe to use with your client data, what your current software can already do, and what to stop paying for.' },
      { name: 'A working prototype', text: 'Where it helps the decision, I build a small working version of the top idea so you can see it on your own data before spending more.' },
    ],
    steps: [
      { name: 'Call', text: 'A free 30-minute call to understand the business and whether I can help.' },
      { name: 'Audit', text: 'Interviews with the people who do the work, and a look at the documents and systems involved.' },
      { name: 'Plan', text: 'A written report with the ranked shortlist, costs and risks, walked through with you.' },
      { name: 'Build', text: 'If you go ahead, I build the first item and measure it against the estimate.' },
    ],
    honest: 'Plenty of processes do not need AI. If a spreadsheet formula, a setting in software you already own or a cheap subscription solves it, the report will say so.',
    work: ['morphose', 'mandatedeck'],
    faqs: [
      { q: 'What does an AI consultant actually do for a small business?', a: 'Looks at where your team\'s time goes, identifies the tasks current AI handles well (reading documents, drafting, answering routine questions, moving data between systems), estimates what each change would cost and save, and then helps you put the best ones in place.' },
      { q: 'Do we need to be technical?', a: 'No. I work with owners and directors who have no technical background. The proposal generator I built for Morphose Capital Partners is used by directors through a plain conversation.' },
      { q: 'Is our data safe?', a: 'Part of the audit is checking which tools can be used with client or personal data and on what terms. Where data is sensitive, I recommend providers and settings that do not train on your data, and I only ask for access to what the work needs.' },
      { q: 'Do you only advise, or do you build as well?', a: 'Both. Most of my work is building: AI tools, automations, web apps and mobile apps. The audit exists so that what gets built is the right thing.' },
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI automation',
    short: 'Hand repetitive work to software: reading documents, drafting proposals, producing reports and moving data between systems.',
    title: 'AI Automation for Small Businesses | Dan Price',
    metaDescription:
      'AI workflow automation for UK small businesses: document reading, proposal and report generation, and data entry handled by software that fits your team.',
    h1: 'AI automation for the repetitive work that eats your team\'s week',
    lede: 'I build automations that read documents, draft the paperwork you produce again and again, and move data between your systems, with a person checking the output where it matters.',
    fit: [
      'Someone on your team copies figures out of PDFs or emails into a spreadsheet or CRM.',
      'You write proposals, quotes or reports that follow the same structure every time.',
      'The same reports get assembled by hand every week or month.',
      'Enquiries wait hours for an answer that is nearly always the same.',
    ],
    deliverables: [
      { name: 'Document reading', text: 'Software that pulls the figures and terms you need out of PDFs, brochures, invoices or forms, and flags anything it is unsure about.' },
      { name: 'Document generation', text: 'Proposals, reports and client packs produced in your house style from a short brief or a conversation.' },
      { name: 'Connected systems', text: 'Data moved between your inbox, spreadsheets, CRM and accounts software without retyping.' },
      { name: 'Checks and a fallback', text: 'A human review step where a mistake would be costly, and a non-AI fallback so the process keeps running if an AI service fails.' },
    ],
    steps: [
      { name: 'Pick one process', text: 'We choose a single process with a clear cost, and measure how long it takes today.' },
      { name: 'Prototype', text: 'I build a working version on your real documents so you can judge the output.' },
      { name: 'Harden', text: 'Error handling, review steps, logging and tests, so it can be trusted day to day.' },
      { name: 'Hand over', text: 'Training for your team, written instructions and a measure of the time saved.' },
    ],
    honest: 'If a tool like Zapier or a feature of your existing software does the job for a few pounds a month, I will set that up or point you to it. Custom automation is for the processes those tools cannot handle.',
    work: ['morphose', 'mandatedeck'],
    faqs: [
      { q: 'What kind of work can AI automate reliably today?', a: 'Reading and extracting information from documents, drafting text that follows a known structure, classifying and routing messages, summarising, and answering questions from your own documents. It is weaker where there is no clear right answer or where a mistake cannot be caught, which is why I build in review steps.' },
      { q: 'What happens when the AI gets something wrong?', a: 'The process is designed for that. In MandateDeck, the software I built for property brokers, a rules-based reader takes over if the AI read of a document fails, and people can correct any extracted figure before it reaches a client.' },
      { q: 'Will this replace our staff?', a: 'The projects I take on remove the copying, formatting and chasing from a job, so that people spend their time on the parts that need judgement.' },
      { q: 'Which AI models do you use?', a: 'Usually Claude or OpenAI models, chosen per task on accuracy, cost and data terms. The automation is built so that the model can be swapped later.' },
    ],
  },
  {
    slug: 'custom-ai-development',
    name: 'Custom AI tools',
    short: 'AI software built around your own data and process: document extraction, assistants, matching and translation.',
    title: 'Custom AI Development | AI Tools for Your Business',
    metaDescription:
      'Custom AI development for UK businesses: document extraction, assistants that answer from your own data, matching and translation, tested for daily use.',
    h1: 'Custom AI tools built around your data and your process',
    lede: 'When off-the-shelf AI tools do not fit, I build software that does: tested, monitored and designed for the people who will use it every day.',
    fit: [
      'A general chatbot gets you most of the way but cannot see your documents, systems or rules.',
      'You want an AI feature inside your own product.',
      'You need answers drawn only from your own material, with sources shown.',
      'You tried a prototype and it was impressive in the demo and unreliable in real use.',
    ],
    deliverables: [
      { name: 'Document extraction', text: 'Structured data out of messy documents. MandateDeck reads landlord brochures laid out a hundred different ways into one comparable table.' },
      { name: 'Assistants on your data', text: 'A chat or search tool that answers from your documents and systems, shows where each answer came from and says when it does not know.' },
      { name: 'Matching and ranking', text: 'Software that pairs people, products or options by what they need. Linktwos uses an AI interview and matching to introduce members to each other.' },
      { name: 'Language pipelines', text: 'Translation and rewriting at volume with consistent terminology. My translation platform keeps names and terms stable across thousands of chapters.' },
    ],
    steps: [
      { name: 'Define success', text: 'We agree what a correct output looks like and collect real examples to test against.' },
      { name: 'Prototype', text: 'A working version on your data, measured against those examples.' },
      { name: 'Build', text: 'The interface, accounts, security, cost limits and automated tests around it.' },
      { name: 'Launch and watch', text: 'Deployment, monitoring of accuracy and cost, and changes as real use shows what is needed.' },
    ],
    honest: 'A language model that is right nine times in ten is not a product. Most of the work is in the tenth case: tests on real examples, fallbacks, spending limits and a clear way for people to correct the output.',
    work: ['mandatedeck', 'linktwos', 'ai-translation-platform'],
    faqs: [
      { q: 'How is a custom AI tool different from using ChatGPT?', a: 'A custom tool is connected to your own documents and systems, follows your rules every time, fits into the screens your team already uses, and is tested against your real cases. A general chatbot starts from nothing in every conversation.' },
      { q: 'How do you keep running costs under control?', a: 'By choosing the cheapest model that passes the tests for each step, caching repeated work and setting hard limits on usage. MandateDeck caps the number of AI reads per account and per day.' },
      { q: 'Can you add AI to software we already have?', a: 'Usually, yes. If your product has an API or a database I can work with, an AI feature can be added alongside what is there.' },
      { q: 'Who owns the code?', a: 'This is agreed in writing before work starts. My default is that you own what you pay me to build for you.' },
    ],
  },
  {
    slug: 'web-app-development',
    name: 'Web apps and MVPs',
    short: 'A working product from an idea: accounts, payments, dashboards and admin tools, built to launch and to grow.',
    title: 'Web App and MVP Development | SaaS Developer',
    metaDescription:
      'Web app and MVP development for founders and small businesses. Accounts, payments, dashboards and AI features, designed, built and launched by one developer.',
    h1: 'Web app and MVP development, from first sketch to paying users',
    lede: 'I design and build complete web products: sign-up, payments, dashboards, admin tools and the hosting underneath. You deal with one person from idea to launch.',
    fit: [
      'You have a product idea and need a first version in front of real users.',
      'Your business runs on spreadsheets that have outgrown themselves.',
      'You need a client portal, a booking tool or an internal dashboard.',
      'You want AI features designed in from the start.',
    ],
    deliverables: [
      { name: 'Product design', text: 'Screens and flows worked out before code, using patterns your users already know from the apps they use daily.' },
      { name: 'The full build', text: 'Front end, back end, database, accounts with roles, email and payments through Stripe.' },
      { name: 'Demo and onboarding', text: 'A way for prospects to try it. MandateDeck gives every visitor a private demo copy and a guided tour in one click.' },
      { name: 'Launch and upkeep', text: 'Hosting, backups, automated tests and monitoring, with documentation so another developer could take it on.' },
    ],
    steps: [
      { name: 'Scope', text: 'We cut the idea down to the smallest version worth launching and write down what it must do.' },
      { name: 'Design', text: 'Clickable screens you can show to customers before anything is built.' },
      { name: 'Build', text: 'Working software you can use from the first week, on a private link, released in steps.' },
      { name: 'Launch', text: 'Go live, watch how people use it, and change what needs changing.' },
    ],
    honest: 'The first version should be small. I will push to launch something narrow that works, and add to it from what users do, over building everything on the list.',
    work: ['mandatedeck', 'linktwos', 'ai-translation-platform', 'blockmediary'],
    faqs: [
      { q: 'What is an MVP?', a: 'A minimum viable product: the smallest version of your idea that real users can use and pay for. It exists to test whether people want it before you spend more.' },
      { q: 'What technology do you build with?', a: 'Most often Next.js and TypeScript or Django and Python, with Postgres for data and Stripe for payments, hosted on Railway or Vercel. These are widely used, so you are never tied to me.' },
      { q: 'Can one developer really build a whole product?', a: 'Yes, for a first version. I designed and built MandateDeck end to end, and I lead the engineering of Linktwos across its server, web app and mobile apps. When a project needs a specialist or a bigger team, I will say so.' },
      { q: 'Can you take over an existing project?', a: 'Often. I start with a review of the code and hosting, and tell you plainly whether to continue with it or rebuild.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile apps',
    short: 'Native iPhone and Android apps, taken through App Store and Google Play review, with subscriptions and a shared backend.',
    title: 'Mobile App Development | iPhone and Android Apps',
    metaDescription:
      'iPhone and Android app development for startups and small businesses. Native apps, in-app subscriptions, and App Store and Google Play release handled for you.',
    h1: 'iPhone and Android app development, through to the App Store and Google Play',
    lede: 'I build native mobile apps and take them through store review to release, with the server, web app and subscriptions that sit behind them.',
    fit: [
      'Your product needs to be on people\'s phones, with notifications, a camera or offline use.',
      'You have a web product and your customers are asking for an app.',
      'You want to charge subscriptions through the App Store or Google Play.',
      'You have an app that was rejected in review or has stalled.',
    ],
    deliverables: [
      { name: 'Native apps', text: 'SwiftUI for iPhone and Kotlin with Compose for Android, so the app looks and behaves the way each platform\'s users expect.' },
      { name: 'One backend', text: 'A single server and database behind the iPhone app, the Android app and the web app, so every feature works the same everywhere.' },
      { name: 'Subscriptions', text: 'In-app purchases and subscriptions set up and verified on the server, in line with Apple and Google rules.' },
      { name: 'Store release', text: 'Listings, screenshots, privacy details and review submissions handled, including the fixes when a reviewer pushes back.' },
    ],
    steps: [
      { name: 'Scope', text: 'What the app must do on day one, on which platforms, and what can wait.' },
      { name: 'Design', text: 'Screens for both platforms, tested on real phones early.' },
      { name: 'Build and test', text: 'Test builds on your own phone throughout, through TestFlight and Google Play testing.' },
      { name: 'Release', text: 'Store submission, review, launch and the first updates.' },
    ],
    honest: 'Many ideas do not need an app. If a mobile-friendly website would serve your customers just as well, it costs less to build and to maintain, and I will recommend it.',
    work: ['linktwos'],
    faqs: [
      { q: 'Should we build for iPhone, Android or both?', a: 'It depends on who your customers are. Starting on one platform and adding the other once the product is proven is often the sensible route. Linktwos launched on both, sharing one backend.' },
      { q: 'How long does App Store review take?', a: 'Often a day or two, but a first submission can go back and forth over privacy details, payments or content rules. I handle the submission and any changes the reviewer asks for.' },
      { q: 'Do Apple and Google take a cut of our sales?', a: 'For digital goods and subscriptions sold inside an app, yes, both charge a commission. Physical goods and services are treated differently. I will set out what applies to your product before you commit.' },
      { q: 'Who looks after the app after launch?', a: 'Apps need updates as phones and store rules change. I can maintain it under an agreed arrangement, or hand over to your own developer with full documentation.' },
    ],
  },
  {
    slug: 'website-design',
    name: 'Websites',
    short: 'Fast, well-designed business websites that are built to be found on Google and easy for you to update.',
    title: 'Website Design for Small Businesses | Fast and SEO-Ready',
    metaDescription:
      'Website design and development for UK small businesses. Fast, search-friendly sites with booking, content you can edit and clear calls to action.',
    h1: 'Website design for small businesses that need to be found',
    lede: 'I design and build websites that load fast, read clearly, rank for what you do and turn visitors into enquiries. You get a site you can update yourself.',
    fit: [
      'Your current site looks dated or does not show up on Google.',
      'You pay an agency every time a sentence needs changing.',
      'You need online booking, payments or an enquiry form that works.',
      'You are an adviser, founder or consultant who needs a credible personal site.',
    ],
    deliverables: [
      { name: 'Design', text: 'A design made for your business, with your own photography where possible. No templates shared with a thousand other firms.' },
      { name: 'Search foundations', text: 'A page for each service, clear titles, structured data, a sitemap and fast loading, so Google can understand and rank the site.' },
      { name: 'Editing you control', text: 'WordPress or a simple content system where that suits you, so routine changes do not need a developer.' },
      { name: 'Moving without losing anything', text: 'Old addresses redirected, bookings and forms carried over, and search rankings protected during the switch.' },
    ],
    steps: [
      { name: 'Brief', text: 'Who the site is for, what you want visitors to do, and which searches you want to appear in.' },
      { name: 'Design', text: 'Homepage and key pages designed for your approval before the build.' },
      { name: 'Build', text: 'The full site on a private link, with your content, checked on phones and for speed.' },
      { name: 'Launch', text: 'Go live, redirects, Search Console set up and a short lesson in editing.' },
    ],
    honest: 'A new website does not rank overnight. I build the foundations properly and tell you what ongoing work, such as useful content and a Google Business Profile, will make the difference.',
    work: ['tinker-tailor', 'morphose'],
    faqs: [
      { q: 'Will my website appear on Google?', a: 'I build every site so that Google can read and index it: one clear page per service, fast loading, correct titles and structured data, and a submitted sitemap. How high it ranks then depends on competition, content and time.' },
      { q: 'Can I update the site myself?', a: 'Yes. The Tinker Tailor site is built so the owner can edit every page herself. For sites that rarely change, a simpler build is faster and cheaper to run, and I make changes on request.' },
      { q: 'Can you move my existing site without losing my search rankings?', a: 'That is the aim of a careful move: every old address redirected to its new equivalent, titles and content carried across, and Search Console checked after launch.' },
      { q: 'Do you provide hosting?', a: 'I set up hosting in your own account so that you stay in control of your site and domain. The Morphose rebuild cut that firm\'s running costs by £3,000 a year.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;

export const generalFaqs: Faq[] = [
  { q: 'What kinds of business do you work with?', a: 'Small and mid-sized UK businesses and founders. Past work includes an M&A advisory firm, a careers consultancy, property software and my own startups.' },
  { q: 'How does a project start?', a: 'With a free 30-minute call. If I can help, you get a written proposal with scope, timeline and price before any work begins.' },
  { q: 'Where are you based?', a: 'London. I work with clients across the UK, mostly remotely, and can meet in person where it helps.' },
  { q: 'Do you build it yourself?', a: 'Yes. You work directly with me from the first call to launch, and I write the code.' },
  { q: 'Will I be tied to you afterwards?', a: 'No. I use widely adopted tools, set up accounts in your name and document the work so that another developer could pick it up.' },
];
