export type Floor = { name: string; desc: string };

export type District = {
  id: string;
  name: string;
  tag: string;
  desc: string;
  color: string;
  href: string;
  /** why this group matters to a business */
  why: string;
  /** one floor per service in the group, bottom to top */
  floors: Floor[];
  /** position on the ground plane */
  x: number;
  z: number;
  /** height of the main tower, in world units (floors * FLOOR_H) */
  h: number;
};

export const FLOOR_H = 1;

const ring = (k: number, r = 11) => {
  const a = (k / 8) * Math.PI * 2;
  return { x: Math.round(Math.cos(a) * r * 10) / 10, z: Math.round(Math.sin(a) * r * 10) / 10 };
};

type Raw = Omit<District, 'x' | 'z' | 'h'>;

// Each building in the city is one group of TAIO Hub services. Each floor is one service.
const raw: Raw[] = [
  {
    id: 'web',
    name: 'Websites',
    tag: 'Design + development',
    desc: 'Fast, mobile-first websites, stores and booking sites built around what your customers need to do.',
    why: "Your website is the one place online you fully own. Every ad, search and post sends people there, so it decides whether a visitor becomes a customer.",
    color: '#ffb454',
    href: '/contact',
    floors: [
      { name: 'Business website', desc: '4 to 6 pages: home, services, about, contact, WhatsApp button, Google Maps, mobile-first with basic SEO set up.' },
      { name: 'Landing page', desc: 'One page built for one offer or ad campaign, with a lead form and tracking.' },
      { name: 'Online store', desc: 'Product pages, cart, and payment link or WhatsApp checkout.' },
      { name: 'Booking site', desc: 'Services, calendar or WhatsApp booking, and reminders.' },
      { name: 'Site redesign', desc: 'Audit, new layout, refreshed content and redirects for an existing site.' },
      { name: 'Speed and SEO audit', desc: 'A one-off written report on what is slow or hurting search, with a fix quote.' },
    ],
  },
  {
    id: '3d',
    name: '3D web experiences',
    tag: 'Scroll tours + 3D',
    desc: 'Sites where the visitor flies through a 3D scene and every stop explains part of your business.',
    why: "A 3D experience makes people stay, explore and remember you. It is the difference between a page people scan and one they play with.",
    color: '#9b7bff',
    href: '/contact',
    floors: [
      { name: 'Scroll tour', desc: 'Scrolling flies the visitor through a 3D scene, each stop explaining one part of your business.' },
      { name: '3D city or district map', desc: 'Your business shown as a 3D city, each district one service, like this homepage.' },
      { name: 'Product or room 3D tour', desc: 'A venue, showroom or product as a 3D model with clickable hotspots.' },
      { name: '3D hero or product viewer', desc: 'One interactive 3D element on your existing site, lighter than a full tour.' },
      { name: '3D product renders', desc: 'Styled product photos and 3D renders, made remotely from the photos you supply.' },
    ],
  },
  {
    id: 'motion',
    name: 'Motion and video',
    tag: 'Reels, explainers, animation',
    desc: 'Logo reveals, reels, explainers and animation that make a brand move.',
    why: "Video is what people actually watch and share. A short, sharp piece does more than a page of text.",
    color: '#ff4f8b',
    href: '/contact',
    floors: [
      { name: 'Logo reveal and intro', desc: 'A 5 to 15 second opener for social, your site or your videos.' },
      { name: 'Social reels and short ads', desc: '9:16 and 1:1 cuts with captions and a music brief.' },
      { name: 'Kinetic type and explainers', desc: 'Product or service explainer videos of 30 to 90 seconds.' },
      { name: 'Code animation', desc: 'Animated code, terminal and UI walkthroughs for tech and SaaS clients.' },
      { name: 'AI video intros and B-roll', desc: 'Generated and edited footage, with licensed voice and music.' },
      { name: '3D motion pieces', desc: 'Blender and Remotion renders for social or the web.' },
      { name: 'SaaS and app explainers', desc: 'Explainer animation that shows how a software product works.' },
      { name: 'Podcast editing and audiograms', desc: 'Clean episode edits and short audiogram clips for social.' },
    ],
  },
  {
    id: 'brand',
    name: 'Brand and design',
    tag: 'Identity + documents',
    desc: 'Logos, brand kits, posters, templates and decks that make everything look like one business.',
    why: "A consistent look and voice makes a business feel established. It is what people remember and recognise the next time they see you.",
    color: '#3ee6c1',
    href: '/contact',
    floors: [
      { name: 'Logo design', desc: 'Three directions, one picked and refined, delivered as SVG, PNG and print PDF.' },
      { name: 'Brand kit', desc: 'Colours, fonts, logo usage and a one-page guide.' },
      { name: 'Posters and flyers', desc: 'Print and digital sizes.' },
      { name: 'Social template set', desc: 'Feed posts, stories and highlight covers: 5 to 10 templates.' },
      { name: 'Pitch and proposal documents', desc: 'Proposals and documents in your brand style.' },
      { name: 'Presentations and pitch decks', desc: 'Decks for startups and sales conversations.' },
    ],
  },
  {
    id: 'growth',
    name: 'Growth and marketing',
    tag: 'Search, ads, social',
    desc: 'Google, ads and social, planned and run so the right people find you and keep coming back.',
    why: "People search and scroll before they buy. This group puts you in front of them, and shows what every enquiry costs.",
    color: '#d6f24a',
    href: '/contact',
    floors: [
      { name: 'Google Business Profile', desc: 'Listing setup and monthly care: photos, weekly posts and review replies.' },
      { name: 'Local SEO', desc: 'Keyword research, on-page fixes and Search Console monitoring with a monthly report.' },
      { name: 'Review management', desc: 'Review requests, replies and monitoring.' },
      { name: 'Social media management', desc: 'A monthly content plan with drafted posts and reels. You approve before anything is posted.' },
      { name: 'Content retainer', desc: 'We plan, design and post for your social accounts every month.' },
      { name: 'Paid ads', desc: 'Meta and Google campaigns with tracking and a weekly check. Ad spend is billed to you.' },
      { name: 'Email newsletters and sequences', desc: 'Newsletters and automated email sequences.' },
      { name: 'WhatsApp Business setup', desc: 'Catalogue, quick replies and click-to-chat links.' },
      { name: 'Reporting dashboards', desc: 'One page a month: clicks, leads, bookings and next steps.' },
    ],
  },
  {
    id: 'care',
    name: 'Hosting and care',
    tag: 'Always on',
    desc: 'Hosting, updates, backups and monitoring, so everything we build keeps running.',
    why: "A site that is slow, down or out of date quietly loses customers. Looking after it keeps everything else working.",
    color: '#4d8dff',
    href: '/contact',
    floors: [
      { name: 'Hosting setup', desc: 'Vercel or your existing host, domain connection and SSL.' },
      { name: 'Care plan', desc: 'Monthly updates, backups, uptime checks and small text or image changes.' },
      { name: 'Maintenance and security retainer', desc: 'Ongoing patching and security watch for your website.' },
      { name: 'Security and speed check', desc: 'A quarterly check of how safe and fast the site is.' },
      { name: 'Monitoring and deployment', desc: 'Uptime monitoring, backups and deployment pipelines with our DevOps partner.' },
    ],
  },
  {
    id: 'custom',
    name: 'AI and custom build',
    tag: 'Assistants, automation, apps',
    desc: 'Chatbots, automations and custom tools that take repeat work off your team.',
    why: "Replying, booking and copying data by hand does not scale. Automating it frees your time for the work only you can do.",
    color: '#ff8a4d',
    href: '/contact',
    floors: [
      { name: 'AI assistant or chatbot', desc: 'For WhatsApp or your website: FAQs, bookings and lead capture.' },
      { name: 'Automation', desc: 'Form-to-sheet, lead alerts and appointment reminders.' },
      { name: 'Booking and CRM integrations', desc: 'Sheets, calendars and payments connected together.' },
      { name: 'Internal tools and admin dashboards', desc: 'Simple tools your team uses to run the business day to day.' },
      { name: 'Custom web app or dashboard', desc: 'Scoped and quoted per project.' },
    ],
  },
  {
    id: 'bpo',
    name: 'BPO',
    tag: 'Business process outsourcing',
    desc: 'A team that handles support, outreach, data and admin so you can focus on the work itself.',
    why: "Support, follow-ups and paperwork pile up. A reliable team behind you keeps customers answered and the business running.",
    color: '#38c8ff',
    href: '/contact',
    floors: [
      { name: 'Customer support', desc: 'Email, chat, WhatsApp and phone, with shift coverage and escalation rules.' },
      { name: 'Lead generation and appointments', desc: 'Outbound calls and messages, lead qualification and booking into your calendar.' },
      { name: 'Data entry and cleaning', desc: 'Forms, invoices, CRM records and spreadsheet clean-up.' },
      { name: 'Back-office admin', desc: 'Order processing, invoicing, bookkeeping support and document handling.' },
      { name: 'Virtual assistants', desc: 'Calendar, inbox, travel and research tasks, billed hourly or monthly.' },
      { name: 'Content and moderation', desc: 'Review replies, comment moderation and catalogue listings.' },
      { name: 'Quality checks and reporting', desc: 'QA on the team\'s work, weekly metrics, call and ticket reviews.' },
    ],
  },
];

export const districts: District[] = raw.map((d, i) => ({
  ...d,
  ...ring(i),
  h: d.floors.length * FLOOR_H,
}));
