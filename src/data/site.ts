// One place for everything that changes when the business name, domain or
// contact details are decided.
export const site = {
  name: 'Dan Price',
  legalName: 'Dan Price',
  descriptor: 'Websites, apps and AI',
  person: 'Dan Price',
  email: 'd4price@outlook.com',
  linkedin: 'https://www.linkedin.com/in/danielprice32',
  city: 'London',
  country: 'GB',
  areaServed: 'United Kingdom',
  // Put a Cal.com or Calendly link here and every "Book a call" button uses it.
  bookingUrl: '',
  // Cloudflare Web Analytics beacon token (cookieless). Empty string turns it off.
  cfBeacon: 'a7376f2aad92475890a5c0428e390954',
  // Address of the small server (worker/) behind the AI tools.
  api: 'https://api.danprice.uk',
  callLength: '30-minute',
  description:
    'Dan Price is a London-based website designer and software developer. Websites, web apps, mobile apps, AI automation and AI audits for small and mid-sized UK businesses.',
};

export const cta = {
  label: `Book a free ${site.callLength} call`,
  href: site.bookingUrl || '/contact/',
};

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'Tools', href: '/tools/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about/' },
];
