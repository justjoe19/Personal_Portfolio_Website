export interface Project {
  slug: string;
  name: string;
  kind: 'Website' | 'Software' | 'Product' | 'Concept';
  sector: string;
  locationTag?: string;
  outcomePill?: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  image: string;
  width: number;
  height: number;
  href: string;
  linkLabel: string;
  external: boolean;
  featured?: boolean;
  /** Industry page slug this project is an example for. */
  industry?: 'contractors' | 'restaurants' | 'small-business';
  /** One-line "what I built" for the Results section. */
  built?: string;
  /** Measured outcome. Leave undefined until real numbers exist; nothing renders until it's set. */
  result?: string;
  /** Client quote. Leave undefined until a real quote exists; nothing renders until it's set. */
  testimonial?: { quote: string; name: string; role?: string; href?: string };
}

export const projects: Project[] = [
  {
    slug: 'tristorm',
    name: 'TriStorm Restoration',
    kind: 'Website',
    sector: 'Fire, water & storm restoration',
    locationTag: 'Michiana · Local Trade',
    outcomePill: '24/7 Emergency Call & Estimate Flow',
    summary:
      'A bilingual (English/Spanish) 24/7 emergency-response website for a family-owned Michiana restoration company—built for instant phone calls, insurance claim clarity, and local neighborhood proof.',
    challenge:
      'Their customers arrive mid-crisis—with a flooded basement, fire damage, or a storm-damaged roof—almost always on a phone. Every extra tap or slow-loading page is a lost job.',
    solution:
      'A fast, mobile-first website engineered around the shortest path from a local Google search to a live 24/7 phone call, with an English/Spanish toggle, dedicated restoration service and Michiana town pages, live RankRadius project proof, and clear reassurance that TriStorm handles the insurance paperwork.',
    highlights: [
      '24/7 tap-to-call and "Get Help Now" emergency paths on every screen',
      'Built-in English & Spanish (EN | ES) language switcher for Michiana families',
      'Live neighborhood project feed (powered by RankRadius) plus dedicated service & town pages',
    ],
    stack: ['Bilingual (EN / ES)', '24/7 tap-to-call', 'RankRadius live proof', 'Michiana local SEO'],
    image: '/assets/work/tristorm.webp',
    width: 1600,
    height: 1000,
    href: 'https://tristormrestoration.com',
    linkLabel: 'Visit live site',
    external: true,
    industry: 'contractors',
    built:
      'A bilingual (EN/ES) 24/7 emergency-response site with instant tap-to-call, live RankRadius project proof, and dedicated Michiana service and town pages.',
    testimonial: {
      quote:
        'Joe made my business website and I couldn’t be happier. He was professional, responsive, and truly understood my vision. The final product looks amazing and functions perfectly. I highly recommend working with him!',
      name: 'Hannah',
      role: 'Owner, TriStorm Restoration',
      href: 'https://share.google/Shycqyc3DYoD1z9DR',
    },
    featured: true,
  },
  {
    slug: 'jh-claims',
    name: 'JH Claims Solution',
    kind: 'Website',
    sector: 'Public insurance adjusting',
    locationTag: 'Multi-State · Professional Services',
    outcomePill: 'Credibility-First Lead Generation',
    summary:
      'A credibility-first website for a public adjusting firm that represents commercial and residential property owners in complex insurance claims.',
    challenge:
      'Hiring a public adjuster is a high-stakes decision made by stressed property owners who have been delayed, denied, or underpaid. The site had to establish authority and trust immediately.',
    solution:
      'A calm, authoritative layout built around transparent case outcomes, a clear no-recovery, no-fee promise, and dedicated state and claim-type pages structured for search visibility.',
    highlights: [
      'Trust-driven page structure explaining the claim process clearly',
      'Real claim-result showcases that prove value before the first call',
      'Multi-state local and service-line search architecture',
    ],
    stack: ['Credibility-first design', 'Case-result showcases', 'Multi-state SEO', 'Lead capture'],
    image: '/assets/work/jhclaims.webp',
    width: 1600,
    height: 1000,
    href: 'https://jhclaim.com',
    linkLabel: 'Visit live site',
    external: true,
    industry: 'contractors',
    built:
      'A credibility-first website for a public adjusting firm, built around transparent case outcomes, clear next steps, and multi-state search visibility.',
    testimonial: {
      quote: 'Joe’s work is impeccable. He’s a real pro. Highly recommended.',
      name: 'Josh',
      role: 'Owner, JH Claims Solution',
      href: 'https://share.google/Shycqyc3DYoD1z9DR',
    },
    featured: true,
  },
  {
    slug: 'no-limit-roofing',
    name: 'No Limit Roofing',
    kind: 'Website',
    sector: 'Storm damage & roofing contractor',
    locationTag: 'Northern IN & SW Michigan',
    outcomePill: 'Above-the-Fold Inspection Booking',
    summary:
      'A lead-focused website for a locally owned Michiana roofing contractor specializing in residential roof repair, replacement, and storm damage.',
    challenge:
      'After a hail or wind storm, homeowners compare multiple roofers at once and want to know how an inspection and insurance claim work. The site needed to earn trust fast and make booking an inspection effortless.',
    solution:
      'A bold, high-contrast design with a free-inspection form right beside the main headline, a plain-English five-step walkthrough from inspection to installation, and structured local coverage across five Indiana and Michigan counties.',
    highlights: [
      'Free-inspection request form above the fold on desktop and mobile',
      'Step-by-step homeowner guide for storm damage and insurance claims',
      'Roofing contractor schema and five-county Michiana service coverage',
    ],
    stack: ['Above-the-fold lead form', '5-county local SEO', 'Homeowner claim guide', 'Google-ready local SEO'],
    image: '/assets/work/nolimit.webp',
    width: 1600,
    height: 1000,
    href: 'https://nolimitroofingin.com',
    linkLabel: 'Visit live site',
    external: true,
    industry: 'contractors',
    built:
      'A lead-focused roofing website with a free-inspection form above the fold, a plain-language claim walkthrough, and five-county Michiana local SEO.',
    featured: true,
  },
  {
    slug: 'sebas-pros',
    name: 'Sebas Pros Lawn Care',
    kind: 'Website',
    sector: 'Lawn care & leaf cleanup',
    locationTag: 'Michiana · Local Startup',
    outcomePill: 'Tap-to-Call Free Estimates',
    summary:
      'A bilingual (English/Spanish) one-page website for a young Michiana entrepreneur launching a lawn care and leaf cleanup business.',
    challenge:
      'A brand-new business needed to look established, show real yard work, and make it effortless for neighbors to ask for an estimate.',
    solution:
      'A fast, mobile-first page built around the company logo and job photos, with an English/Spanish switcher, clear starting prices, call, text, and spam-protected estimate-form options, town-by-town Michiana coverage, and structured data for search engines and AI answers.',
    highlights: [
      'Call, text, and free-estimate paths always within reach on phones',
      'Full English and Spanish (EN | ES) versions, including the estimate form',
      'Branded logo preview when the site is shared on Facebook or by text',
      'Responsive AVIF and WebP photos with a before-and-after showcase',
      'Michiana local SEO with structured data, sitemap, and llms.txt',
    ],
    stack: ['Bilingual (EN / ES)', 'Estimate form', 'Michiana local SEO', 'AI-search ready'],
    image: '/assets/work/sebaspros.webp',
    width: 1600,
    height: 1000,
    href: 'https://sebaspros.com',
    linkLabel: 'Visit live site',
    external: true,
    built:
      'A bilingual (EN/ES) one-page website for a new lawn care business, with tap-to-call, an estimate form, starting prices, job photos, and Michiana local SEO.',
    testimonial: {
      quote:
        'Really is talented at his job helped me make a website and walked me through the whole way. If I could I would recommend this guy to everybody who needs help making a website for their business he works wonders and is very good at communicating!',
      name: 'Sebastian',
      role: 'Owner, Sebas Pros Lawn Care',
      href: 'https://share.google/Shycqyc3DYoD1z9DR',
    },
  },
  {
    slug: 'answerradius',
    name: 'AnswerRadius',
    kind: 'Product',
    sector: 'AI phone answering for small businesses',
    locationTag: 'Michiana Dev Software Platform',
    outcomePill: '24/7 Call Answering',
    summary:
      'An AI receptionist I designed, built, and operate that answers a small business’s phone around the clock, sends the real leads to the owner, and connects emergencies live.',
    challenge:
      'Small businesses lose jobs every time a call goes to voicemail, especially after hours or while the owner is on a job. Callers rarely leave a message, and they usually call the next company on the list.',
    solution:
      'AnswerRadius answers the business’s existing phone number on the first ring in English and Spanish, asks the questions the owner would ask, and sends a phone alert and an email with the details of each real lead. True emergencies are connected live to the owner’s phone, and robocalls and sales pitches are ended politely.',
    highlights: [
      'Answers every call day or night, in English and Spanish',
      'Real emergencies are connected live to the owner’s phone with a short briefing',
      'Leads arrive as a phone alert and an email, and can be added to the business’s CRM',
      'A public demo line anyone can call to hear it before signing up',
    ],
    stack: ['AI Phone Answering', 'Emergency Call Transfer', 'English & Spanish', 'Phone & Email Lead Alerts'],
    image: '/assets/work/answerradius.webp',
    width: 1600,
    height: 1000,
    href: 'https://answerradius.io',
    linkLabel: 'Visit answerradius.io',
    external: true,
    featured: true,
  },
  {
    slug: 'rankradius',
    name: 'RankRadius',
    kind: 'Product',
    sector: 'Google & AI search software for local businesses',
    locationTag: 'Michiana Dev Software Platform',
    outcomePill: 'You Approve Everything',
    summary:
      'Software I designed, built, and operate to help customers find local businesses on Google and in AI answers: drafts the owner approves, rank and AI checks, and, for on-location crews, finished jobs mapped on their website.',
    challenge:
      'Local business owners rarely have time to post to Google, answer reviews, check where they show up, or put their recent work on their website.',
    solution:
      'A portal that drafts Google Business Profile posts, review replies and website articles, checks Google Maps positions and what Claude and ChatGPT answer, watches the website and Google listing, and suggests places to get listed. On the Complete plan, finished jobs from a CRM, Zapier, Make, or the portal become write-ups on a neighborhood map with matching 5-star reviews. Nothing is published without the owner’s approval.',
    highlights: [
      'Google posts, review replies and articles drafted for the owner to approve',
      'Google Maps rank checks and a map grid, with ranking drop alerts',
      'AI visibility checks on Claude and ChatGPT, plus a weekly website health check',
      'Performance figures, monthly report and results email, and a daily listing check',
      'Job map and gallery widget for custom sites, WordPress, Squarespace, Wix, and Webflow',
    ],
    stack: ['Approve-First AI Drafts', 'Maps Rank Checks', 'AI Visibility', 'Website Health', 'Job Map & Reviews'],
    image: '/assets/work/rankradius.webp',
    width: 1600,
    height: 1000,
    href: 'https://rankradius.io',
    linkLabel: 'Visit rankradius.io',
    external: true,
    featured: true,
  },
  {
    slug: 'carbjar',
    name: 'CarbJar',
    kind: 'Product',
    sector: 'Free keto tracker',
    locationTag: 'Michiana Dev Software Platform',
    outcomePill: 'Free to Use',
    summary:
      'A free keto tracker I designed, built, and run: a food diary with barcode scanning, keto plans, recipes, a meal planner, and weight tracking.',
    challenge:
      'Tracking carbs means knowing what is in each food, at the shelf as well as at the table, and planning meals so dinner is already decided.',
    solution:
      'A web app that installs to a phone’s home screen. People log meals or scan a barcode, follow daily numbers from their plan, fill a week with recipes, and turn it into a shopping list. It is free, with no subscription and nothing locked.',
    highlights: [
      'Barcode scanning with the phone’s camera',
      'Meal planner that builds a shopping list',
      'Weight and measurement tracking',
      'People can download or delete their data at any time',
    ],
    stack: ['Web app', 'Barcode scanning', 'Private user accounts', 'Installs on phones'],
    image: '/assets/work/carbjar.webp',
    width: 1600,
    height: 1000,
    href: 'https://carbjar.com',
    linkLabel: 'Visit carbjar.com',
    external: true,
  },
  {
    slug: 'hsc-portal',
    name: 'HSC Portal',
    kind: 'Software',
    sector: 'Healthcare scheduling & client portal',
    locationTag: 'Custom Web Application',
    outcomePill: '3-Role Self-Service Portal',
    summary:
      'A full-stack appointment and scheduling platform with secure, role-based portals for patients, providers, and clinic administrators.',
    challenge:
      'Manual appointment booking and phone tag waste hours of front-desk time, while patients, doctors, and administrators each need different views and permissions over the same schedule.',
    solution:
      'A secure web application with role-based access control and dedicated self-service dashboards for patients, providers, and staff—demonstrating the custom business software I build when off-the-shelf tools don’t fit.',
    highlights: [
      'Separate, secure portals for clients/patients, staff, and administrators',
      'Self-service appointment scheduling that cuts down phone tag',
      'Responsive interface that works on office desktops, tablets, and phones',
    ],
    stack: ['Client & staff portals', 'Online scheduling', 'Role-based security', 'Custom database'],
    image: '/assets/HSC-Portal.webp',
    width: 1082,
    height: 895,
    href: 'https://github.com/justjoe19/HSC_Portal',
    linkLabel: 'View project source',
    external: true,
    industry: 'small-business',
  },
  {
    slug: 'review-responder',
    name: 'AI Review Responder',
    kind: 'Software',
    sector: 'Free tool for local business owners',
    locationTag: 'Live Interactive Demo',
    outcomePill: 'Instant Customer Review Replies',
    summary:
      'Paste any customer review from Google, Yelp, or Facebook and get a thoughtful, on-brand reply in seconds—built for restaurants, contractors, clinics, and shops.',
    challenge:
      'Replying to customer reviews builds trust and helps local Google visibility, but busy small-business owners rarely have time to write personalized responses after a long day.',
    solution:
      'A free interactive tool right on this site where local owners can pick their business type, star rating, and tone to draft a human-sounding response in one click.',
    highlights: [
      'Tailored presets for restaurants, contractors, salons, retail, and medical/dental offices',
      'Handles both 5-star praise and sensitive 1-to-3-star complaints professionally',
      'Live example of practical AI automation built for small businesses',
    ],
    stack: ['Free local business tool', 'Reputation management', 'Custom AI workflow', 'Try it live'],
    image: '/assets/work/review-responder.webp',
    width: 1600,
    height: 1000,
    href: '/review-responder',
    linkLabel: 'Try the free tool',
    external: false,
    industry: 'restaurants',
  },
  {
    slug: 'oakmere-haven',
    name: 'Oakmere Haven Church',
    kind: 'Concept',
    sector: 'Church website demo (fictional congregation)',
    locationTag: 'Concept Design',
    outcomePill: 'Demo Site',
    summary:
      'A concept website for a fictional church, showing how sermons, events, and first-visit information can live in one warm, fast, mobile-friendly site.',
    challenge:
      'Visitors want service times and directions quickly, while members look for sermons and upcoming events, and church staff need content that is easy to keep current.',
    solution:
      'An editorial-style site with a searchable sermon archive, event and blog pages, and a clear path to plan a visit. Content lives in structured files that can be connected to an editing dashboard.',
    highlights: [
      'Sermon archive with search and speaker and media filters',
      'Event, blog, and staff pages built from structured content',
      'Mobile-first layout with a clear Plan a Visit path',
    ],
    stack: ['Church website', 'Sermon search', 'Events & blog', 'Mobile-first'],
    image: '/assets/work/oakmere.webp',
    width: 1600,
    height: 1000,
    href: 'https://oakmere-haven.netlify.app',
    linkLabel: 'View the demo',
    external: true,
  },
];
