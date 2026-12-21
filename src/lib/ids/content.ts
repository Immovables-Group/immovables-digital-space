/**
 * Single source of truth for the AI-first IDS experience.
 *
 * Rules for this file:
 * - Only projects that are real and publicly linked appear as case studies.
 * - No outcome figure is shown unless it has been verified with a documented
 *   baseline, comparison period and source (see `verifiedMetrics`).
 * - Package prices mirror the approved set on /packages (₦500K / ₦1M / ₦2M / Custom).
 */

export const brand = {
  name: 'Immovables Digital Space',
  short: 'IDS',
  positioning: 'Intelligence that transforms business.',
  email: 'info@immovablestech.com',
  phones: ['+234 813 283 3083', '+234 816 714 5405'],
  phoneHrefs: ['tel:+2348132833083', 'tel:+2348167145405'],
  whatsapp: 'https://wa.me/2348132833083',
  address: '12 Obasanjo Way, Abeokuta, Nigeria',
};

/* ------------------------------------------------------------------ */
/* Chapter 02: four pillars                                            */
/* ------------------------------------------------------------------ */

export const pillars = [
  {
    id: 'ai-first',
    title: 'AI-first operations',
    lead: 'We start from how work moves through your business, then decide where intelligence belongs.',
    points: [
      'AI assistants that answer, qualify and route enquiries around the clock',
      'Decisions supported by data instead of guesswork',
      'Teams freed from repetitive questions and manual follow-up',
    ],
    signal: 'Enquiry answered → lead qualified → team notified',
  },
  {
    id: 'automation',
    title: 'Intelligent automation',
    lead: 'Repetitive steps between people, tools and customers run on their own, with people in control.',
    points: [
      'WhatsApp, email and website flows connected end to end',
      'Follow-ups, reminders and hand-offs that never get forgotten',
      'Clear audit trail of what the system did and why',
    ],
    signal: 'Trigger → workflow → result → report',
  },
  {
    id: 'custom',
    title: 'Custom-built systems',
    lead: 'Software shaped around your process, not the other way round.',
    points: [
      'Websites, portals, CRM and ERP built for how you actually operate',
      'Integrations with the tools you already pay for',
      'Secure, scalable architecture you own',
    ],
    signal: 'Your process → your system → your data',
  },
  {
    id: 'partnership',
    title: 'Long-term technology partnership',
    lead: 'Launch is the start. We stay to measure, maintain and improve.',
    points: [
      'Support periods included with every package',
      'Ongoing optimisation as your business changes',
      'One accountable team from strategy to support',
    ],
    signal: 'Discover → build → launch → improve',
  },
];

/* ------------------------------------------------------------------ */
/* Chapter 04: Intelligent Business Engine                             */
/* ------------------------------------------------------------------ */

export type CapabilityId =
  | 'ai-employees'
  | 'automation'
  | 'erp'
  | 'visibility'
  | 'analytics'
  | 'custom-software'
  | 'infrastructure';

export interface Capability {
  id: CapabilityId;
  name: string;
  short: string;
  description: string;
  examples: string[];
  startsWhen: string;
  connects: CapabilityId[];
  href: string;
}

export const capabilities: Capability[] = [
  {
    id: 'ai-employees',
    name: 'AI Employees',
    short: 'AI',
    description:
      'AI assistants that handle sales conversations, customer support and lead qualification on your website and WhatsApp.',
    examples: ['AI sales chatbots', 'AI WhatsApp sales bots', 'AI lead qualification', 'AI customer support'],
    startsWhen: 'Your team spends hours answering the same questions or misses enquiries after hours.',
    connects: ['automation', 'analytics', 'visibility'],
    href: '/ai-solutions',
  },
  {
    id: 'automation',
    name: 'Business Automation',
    short: 'AUT',
    description:
      'Workflows that move information between your channels, people and tools without manual copying.',
    examples: ['Workflow automation', 'WhatsApp automation', 'Email automation sequences', 'Lead routing'],
    startsWhen: 'Work stalls waiting for someone to forward, re-type or remember something.',
    connects: ['ai-employees', 'erp', 'custom-software'],
    href: '/services/ai-automation',
  },
  {
    id: 'erp',
    name: 'Enterprise Software & ERP',
    short: 'ERP',
    description:
      'CRM and ERP systems that bring customers, operations, inventory and finance into one source of truth.',
    examples: ['CRM systems', 'ERP solutions', 'Client and staff portals', 'System integration'],
    startsWhen: 'Your data lives in spreadsheets, notebooks and disconnected apps.',
    connects: ['automation', 'analytics', 'infrastructure'],
    href: '/services/business-software',
  },
  {
    id: 'visibility',
    name: 'Digital Visibility',
    short: 'VIS',
    description:
      'Websites, SEO, branding and digital marketing that make sure the right customers find you and trust you.',
    examples: ['Website development', 'SEO & local search', 'Branding & identity', 'Digital marketing'],
    startsWhen: 'Customers cannot find you online, or what they find does not reflect your quality.',
    connects: ['ai-employees', 'analytics'],
    href: '/services/website-development',
  },
  {
    id: 'analytics',
    name: 'Analytics',
    short: 'DATA',
    description:
      'Dashboards and reporting that show what is working, so decisions are based on evidence.',
    examples: ['Analytics dashboards', 'Marketing and sales reporting', 'Operational KPIs', 'Advanced analytics & BI'],
    startsWhen: 'You cannot say with confidence where your leads come from or which activity pays off.',
    connects: ['ai-employees', 'erp', 'visibility'],
    href: '/services/digital-marketing',
  },
  {
    id: 'custom-software',
    name: 'Custom Software',
    short: 'DEV',
    description:
      'Web applications, SaaS products and APIs built around a process no off-the-shelf tool fits.',
    examples: ['Custom applications', 'Web applications', 'API development', 'SaaS products'],
    startsWhen: 'Your competitive advantage depends on a way of working that existing software cannot support.',
    connects: ['automation', 'infrastructure'],
    href: '/services/business-software',
  },
  {
    id: 'infrastructure',
    name: 'Digital Infrastructure',
    short: 'INF',
    description:
      'The secure, scalable foundation underneath: hosting, integrations, security and support.',
    examples: ['Scalable architecture', 'Multi-platform integration', 'Compliance & security', 'Monitoring & support'],
    startsWhen: 'Systems go down, do not talk to each other, or cannot grow with the business.',
    connects: ['erp', 'custom-software'],
    href: '/services',
  },
];

/* ------------------------------------------------------------------ */
/* Chapter 05: case studies                                            */
/* ------------------------------------------------------------------ */

export interface VerifiedMetric {
  value: string;
  label: string;
  baseline: string;
  period: string;
  source: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  explorerIndustry?: IndustryId;
  summary: string;
  challenge: string;
  solution: string[];
  technology: string[];
  image?: string;
  liveUrl?: string;
  /** Only metrics with a documented baseline, period and source. */
  verifiedMetrics: VerifiedMetric[];
  /** Shown when no verified metrics exist yet. */
  verificationNote: string;
}

const pendingNote =
  'Outcome figures will be published here once they are measured against a documented baseline and confirmed with the client.';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'cascadia-holdings',
    client: 'Cascadia Holdings',
    industry: 'Logistics, Green Energy and Farmstead',
    explorerIndustry: 'professional-services',
    summary:
      'A single digital home for a multi-division Nigerian holding company spanning logistics, renewable energy and agriculture.',
    challenge:
      'Three very different divisions needed to be presented as one credible group, while still letting each division speak to its own customers and partners.',
    solution: [
      'Group website with a dedicated presence for Cascadia Logistics, Cascadia Greenenergy and Cascadia Farmstead',
      'Division navigation, team, portfolio, careers, news and partnership sections',
      'Clear partnership and contact pathways for enquiries across divisions',
      'Responsive design for mobile-first visitors',
    ],
    technology: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    image: '/portfolio/cascadia.png',
    liveUrl: 'https://www.cascadiaholdings.net/',
    verifiedMetrics: [],
    verificationNote: pendingNote,
  },
  {
    slug: 'affordable-gadgets',
    client: 'Affordable Gadgets',
    industry: 'Retail and Commerce',
    explorerIndustry: 'retail',
    summary:
      'A conversion-focused storefront for a gadget retailer with four outlets in Ogun State.',
    challenge:
      'Customers needed a fast way to find products, repairs and the nearest outlet, and to reach the store instantly on the channel they already use.',
    solution: [
      'Retail website covering repairs, buying, selling and swapping gadgets',
      'One-tap WhatsApp chat and click-to-call on every page',
      'Products, gallery and store locations for all four outlets',
      'Mobile-first layout built for shoppers on their phones',
    ],
    technology: ['Next.js', 'React', 'WhatsApp integration'],
    image: '/portfolio/affordable.png',
    liveUrl: 'https://www.affordablegadgets.ng/',
    verifiedMetrics: [],
    verificationNote: pendingNote,
  },
  {
    slug: 'mps-solar',
    client: 'MPS Solar Energy',
    industry: 'Power, Security and Smart Automation',
    explorerIndustry: 'manufacturing',
    summary:
      'A lead-generating website for an engineering firm that designs and installs power, security and smart automation systems.',
    challenge:
      'Technical services had to be explained clearly to homeowners and organisations, and turned into qualified quote and site-survey requests.',
    solution: [
      'Service website for power, security and smart automation installations',
      'Interactive load calculator to help visitors size their system',
      'Book-a-survey and request-a-quote flows',
      'Portfolio and FAQ sections that answer buying questions up front',
    ],
    technology: ['Next.js', 'React', 'Tailwind CSS', 'Interactive calculators'],
    image: '/portfolio/mpssolar.png',
    liveUrl: 'https://mps.solar/',
    verifiedMetrics: [],
    verificationNote: pendingNote,
  },
  {
    slug: 'premium-properties',
    client: 'Premium Properties Ltd',
    industry: 'Real Estate',
    explorerIndustry: 'real-estate',
    summary:
      'A digital visibility and lead management system for a real estate company.',
    challenge:
      'The company needed more visibility in search and a reliable way to capture, qualify and follow up property enquiries.',
    solution: [
      'Custom website with property search and listings',
      'AI chatbot for 24/7 lead qualification',
      'Automated email marketing sequences',
      'SEO optimisation and Google Ads management',
      'CRM integration for lead tracking',
    ],
    technology: ['Custom website', 'AI chatbot', 'Email automation', 'SEO & Google Ads', 'CRM integration'],
    verifiedMetrics: [],
    verificationNote:
      'A visibility improvement has been reported for this project. We will publish the figure once the analytics baseline, comparison period and measurement method are documented and confirmed.',
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ */
/* Chapter 03: industries                                              */
/* ------------------------------------------------------------------ */

export type IndustryId =
  | 'healthcare'
  | 'real-estate'
  | 'hospitality'
  | 'manufacturing'
  | 'professional-services'
  | 'retail';

export interface Industry {
  id: IndustryId;
  name: string;
  tagline: string;
  challenges: string[];
  solutions: string[];
  products: CapabilityId[];
  workflow: string[];
  outcomes: string[];
  projectSlug?: string;
  exampleEngagement?: string;
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    tagline: 'Less time on admin. More time on patients.',
    challenges: [
      'Phone lines overwhelmed by appointment and opening-hours questions',
      'Patient records and bookings spread across paper and spreadsheets',
      'Missed follow-ups and no-shows',
    ],
    solutions: [
      'AI assistant that answers common questions and books appointments',
      'Patient and appointment management system',
      'Automated reminders on WhatsApp, SMS and email',
    ],
    products: ['ai-employees', 'automation', 'erp'],
    workflow: ['Patient enquiry', 'AI assistant', 'Booking', 'Reminder', 'Follow-up'],
    outcomes: ['Faster responses to patients', 'Fewer missed appointments', 'Front-desk time returned to care'],
    exampleEngagement: 'A clinic starts with an AI booking assistant, then connects reminders and records.',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    tagline: 'Every enquiry captured, qualified and followed up.',
    challenges: [
      'Property enquiries lost across calls, DMs and listing sites',
      'Agents spending time on unqualified leads',
      'Low visibility in local search',
    ],
    solutions: [
      'Listing website with property search',
      'AI lead qualification on website and WhatsApp',
      'CRM with automated follow-up sequences',
    ],
    products: ['visibility', 'ai-employees', 'erp', 'automation'],
    workflow: ['Search visibility', 'Listing view', 'AI qualification', 'CRM', 'Agent follow-up'],
    outcomes: ['More enquiries reach an agent', 'Agents focus on serious buyers', 'A clear view of the pipeline'],
    projectSlug: 'premium-properties',
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    tagline: 'Direct bookings and guest service that never sleeps.',
    challenges: [
      'Reliance on third-party booking platforms and their commissions',
      'Guest questions arriving at all hours',
      'Little data on where guests come from',
    ],
    solutions: [
      'Direct booking website',
      'AI concierge on website and WhatsApp',
      'Guest communication automation and reporting',
    ],
    products: ['visibility', 'ai-employees', 'automation', 'analytics'],
    workflow: ['Guest discovers', 'Direct booking', 'AI concierge', 'Stay', 'Review request'],
    outcomes: ['More direct bookings', 'Instant answers for guests', 'Clear channel reporting'],
    exampleEngagement: 'A hotel starts with a direct-booking site and AI concierge, then adds guest analytics.',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Engineering',
    tagline: 'Connected operations from quote to delivery.',
    challenges: [
      'Quotes and site surveys handled manually',
      'Inventory, orders and production tracked in separate tools',
      'Limited visibility for management',
    ],
    solutions: [
      'Quote, calculator and survey-booking flows',
      'ERP for inventory, orders and production',
      'Operational dashboards for management',
    ],
    products: ['visibility', 'erp', 'analytics', 'infrastructure'],
    workflow: ['Enquiry', 'Quote / survey', 'Order', 'Production', 'Delivery'],
    outcomes: ['Faster, more consistent quotes', 'One view of operations', 'Better planning decisions'],
    projectSlug: 'mps-solar',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    tagline: 'A credible presence and a system behind it.',
    challenges: [
      'Several service lines or divisions with no unified presence',
      'Partnership and client enquiries landing in personal inboxes',
      'Proposals, onboarding and reporting done by hand',
    ],
    solutions: [
      'Group or firm website with a clear story per service line',
      'Enquiry routing and client onboarding automation',
      'Client portal and CRM',
    ],
    products: ['visibility', 'automation', 'erp', 'custom-software'],
    workflow: ['Credibility', 'Enquiry', 'Routing', 'Onboarding', 'Delivery'],
    outcomes: ['A stronger first impression', 'Enquiries reach the right person', 'Less manual onboarding'],
    projectSlug: 'cascadia-holdings',
  },
  {
    id: 'retail',
    name: 'Retail and Commerce',
    tagline: 'Turn browsers into buyers on the channels they use.',
    challenges: [
      'Customers asking the same product and price questions on WhatsApp',
      'Stock and orders tracked manually across outlets',
      'No online path from discovery to purchase',
    ],
    solutions: [
      'Storefront or e-commerce website',
      'AI WhatsApp sales bot',
      'Inventory and order management',
    ],
    products: ['visibility', 'ai-employees', 'erp', 'automation'],
    workflow: ['Discovery', 'Product page', 'WhatsApp / AI', 'Order', 'Repeat purchase'],
    outcomes: ['Quicker answers for shoppers', 'Orders captured, not lost in chats', 'Stock visibility across outlets'],
    projectSlug: 'affordable-gadgets',
  },
];

/* ------------------------------------------------------------------ */
/* Chapter 06: engagement categories mapped to approved packages      */
/* ------------------------------------------------------------------ */

export interface Engagement {
  id: string;
  name: string;
  packageName: 'Starter' | 'Growth' | 'Professional' | 'Enterprise';
  fallbackPrice: string;
  period: string;
  forWho: string;
  includes: string[];
  highlight?: boolean;
}

export const engagements: Engagement[] = [
  {
    id: 'digital-foundation',
    name: 'Digital Foundation',
    packageName: 'Starter',
    fallbackPrice: '₦500K',
    period: 'one-time',
    forWho: 'Small businesses and startups establishing a credible digital presence.',
    includes: ['5-Page Responsive Website', 'Custom Design', 'Basic SEO Setup', 'Google Analytics Setup', '1 Month Support'],
  },
  {
    id: 'intelligent-growth',
    name: 'Intelligent Growth',
    packageName: 'Growth',
    fallbackPrice: '₦1M',
    period: 'one-time',
    forWho: 'Growing businesses ready to scale visibility and lead generation.',
    includes: ['10-Page Responsive Website', 'Advanced SEO Optimization', 'Basic AI Chatbot', 'WhatsApp Integration', '3 Months Support'],
  },
  {
    id: 'business-automation',
    name: 'Business Automation',
    packageName: 'Professional',
    fallbackPrice: '₦2M',
    period: 'one-time',
    forWho: 'Businesses ready to automate sales, follow-up and reporting.',
    includes: ['AI Sales Chatbot', 'WhatsApp Automation', 'CRM Integration', 'Email Automation Sequences', 'Analytics Dashboard', '6 Months Support'],
    highlight: true,
  },
  {
    id: 'enterprise-solutions',
    name: 'Enterprise Solutions',
    packageName: 'Enterprise',
    fallbackPrice: 'Custom',
    period: 'contact us',
    forWho: 'Organisations that need enterprise software, ERP and custom AI at scale.',
    includes: ['Custom AI Solutions', 'Enterprise Software Development', 'Dedicated Project Team', 'Advanced Analytics & BI', 'SLA Guarantee'],
  },
];

/* ------------------------------------------------------------------ */
/* Service detail pages (content preserved from /services)             */
/* ------------------------------------------------------------------ */

export interface ServiceDetail {
  slug: string;
  anchor: string;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  capability: CapabilityId;
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'website-development',
    anchor: 'web',
    title: 'Website Development',
    description: 'Custom-built, high-performance websites designed to convert visitors into customers.',
    features: ['Custom Design & Development', 'E-commerce Solutions', 'Web Applications', 'Landing Pages', 'Portal Development', 'CMS Integration'],
    benefits: ['Mobile-first responsive design', 'SEO-optimized structure', 'Fast loading speeds', 'Secure & scalable architecture'],
    capability: 'visibility',
  },
  {
    slug: 'branding-identity',
    anchor: 'branding',
    title: 'Branding & Identity',
    description: 'Create a distinctive brand identity that resonates with your target audience and sets you apart.',
    features: ['Logo Design', 'Brand Strategy', 'Visual Identity Systems', 'Brand Guidelines', 'Rebranding', 'Brand Collateral'],
    benefits: ['Stand out from competition', 'Build brand recognition', 'Create emotional connections', 'Consistent brand experience'],
    capability: 'visibility',
  },
  {
    slug: 'digital-marketing',
    anchor: 'marketing',
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies that maximize ROI and drive sustainable business growth.',
    features: ['Social Media Marketing', 'Content Marketing', 'Email Marketing', 'PPC Advertising', 'Marketing Automation', 'Analytics & Reporting'],
    benefits: ['Increased brand visibility', 'Higher engagement rates', 'Quality lead generation', 'Measurable results'],
    capability: 'analytics',
  },
  {
    slug: 'seo-visibility',
    anchor: 'seo',
    title: 'SEO & Visibility',
    description: 'Dominate search results and establish your digital presence where your customers are looking.',
    features: ['Technical SEO Audits', 'On-Page Optimization', 'Content Strategy', 'Link Building', 'Local SEO', 'SEO Reporting'],
    benefits: ['Higher search rankings', 'Organic traffic growth', 'Improved user experience', 'Long-term visibility'],
    capability: 'visibility',
  },
  {
    slug: 'ai-automation',
    anchor: 'ai',
    title: 'AI Automation',
    description: 'Intelligent automation systems that streamline operations, reduce costs, and enhance customer experience.',
    features: ['AI Chatbots', 'WhatsApp Automation', 'Lead Qualification', 'Customer Support AI', 'Workflow Automation', 'Predictive Analytics'],
    benefits: ['24/7 customer engagement', 'Reduced operational costs', 'Faster response times', 'Scalable operations'],
    capability: 'automation',
  },
  {
    slug: 'business-software',
    anchor: 'software',
    title: 'Business Software',
    description: 'Custom software solutions tailored to your specific business needs and workflows.',
    features: ['Custom Applications', 'CRM Systems', 'ERP Solutions', 'API Development', 'SaaS Products', 'System Integration'],
    benefits: ['Streamlined workflows', 'Increased productivity', 'Data centralization', 'Competitive advantage'],
    capability: 'erp',
  },
];

export const getServiceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug);

/* Audit lead-gen options */
export const auditChallenges = [
  'Not enough leads',
  'Slow response to enquiries',
  'Too much manual admin',
  'Data in too many places',
  'Low visibility on Google',
  'Website does not convert',
  'No reporting on what works',
  'Systems do not talk to each other',
];
