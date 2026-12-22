export interface IndustryData {
  slug: string;
  title: string;
  heroSubtitle: string;
  heroDescription: string;
  painPoints: { title: string; description: string }[];
  channels: { name: string; description: string; icon: string }[];
  stats?: { value: string; label: string }[];
  highlights?: { title: string; description: string }[];
}

export const industries: Record<string, IndustryData> = {
  'retail-ecommerce': {
    slug: 'retail-ecommerce',
    title: 'Retail & E-Commerce',
    heroSubtitle: 'Omnichannel Advertising for Modern Retail',
    heroDescription: 'Reach shoppers across every touchpoint - from streaming TV to in-store digital displays - and close the loop on attribution.',
    painPoints: [
      { title: 'Fragmented Customer Journey', description: 'Shoppers move between devices, apps, and stores. Without identity resolution, you lose track and waste budget.' },
      { title: 'Attribution Gaps', description: 'Connecting digital ad exposure to in-store purchases remains one of retail\'s biggest challenges.' },
      { title: 'Rising Acquisition Costs', description: 'Social media CPMs keep climbing. Diversifying to CTV, audio, and DOOH opens new, more efficient channels.' },
    ],
    channels: [
      { name: 'Retail Media Networks', description: 'Leverage first-party retail data for purchase-based targeting and closed-loop attribution.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>` },
      { name: 'Connected TV', description: 'Premium video ads on streaming platforms with household-level targeting.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Identity Resolution', description: 'Unify online and offline customer profiles for cross-device retargeting.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>` },
    ],
    highlights: [
      { title: 'Omnichannel reach', description: 'Connect streaming, retail media, and identity so shoppers see a consistent message across devices and stores.' },
      { title: 'Clear channel roles', description: 'Give CTV, audio, and display a defined job in the plan instead of stacking disconnected buys.' },
      { title: 'Practical measurement', description: 'Review delivery and agreed outcomes without relying on unpublished benchmark claims.' },
    ],
  },
  'healthcare': {
    slug: 'healthcare',
    title: 'Healthcare',
    heroSubtitle: 'Compliant, Targeted Reach for Health Brands',
    heroDescription: 'Connect with patients and providers using privacy-compliant advertising across audio, digital, and out-of-home channels.',
    painPoints: [
      { title: 'Strict Regulatory Compliance', description: 'HIPAA and state regulations create complexity around targeting and messaging for healthcare organizations.' },
      { title: 'Reaching the Right Patients', description: 'Generic demographic targeting wastes budget. Precision at the condition and behavior level is critical.' },
      { title: 'Multi-Location Attribution', description: 'Tying ad exposure to appointment bookings across dozens of clinic locations is a core challenge.' },
    ],
    channels: [
      { name: 'Digital Audio', description: 'Reach patients during wellness-focused podcast and music sessions.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },
      { name: 'Digital Out of Home', description: 'Programmatic billboards near clinic corridors and high-traffic health zones.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Programmatic Display', description: 'Contextually targeted ads on health information sites and apps.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
    ],
    highlights: [
      { title: 'Audience fit', description: 'Plan audio, display, and out-of-home around the patients, caregivers, or providers the campaign needs to reach.' },
      { title: 'Local access', description: 'Use geography and context so clinic and health-system messages stay close to the communities they serve.' },
      { title: 'Coordinated channels', description: 'Keep creative and landing pages aligned across the media mix.' },
    ],
  },
  'automotive': {
    slug: 'automotive',
    title: 'Automotive',
    heroSubtitle: 'Accelerate Showroom Traffic & Brand Loyalty',
    heroDescription: 'From brand awareness to test-drive bookings, reach auto intenders with precision across streaming, audio, and out-of-home.',
    painPoints: [
      { title: 'Long Purchase Cycles', description: 'Auto buyers research for months across dozens of touchpoints before visiting a dealership.' },
      { title: 'Competitive Conquesting', description: 'Every brand is fighting for the same in-market buyer. Precision targeting is the differentiator.' },
      { title: 'Dealership-Level Attribution', description: 'Connecting national brand campaigns to individual dealership traffic is complex but essential.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Premium video ads targeting in-market auto shoppers on streaming platforms.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Digital Out of Home', description: 'Dynamic billboards near dealership corridors and commuter routes.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>` },
      { name: 'Identity Resolution', description: 'Cross-device targeting of household-level auto intenders.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>` },
    ],
    highlights: [
      { title: 'In-market reach', description: 'Plan streaming, audio, and out-of-home around shoppers who are researching vehicles and dealerships.' },
      { title: 'Local inventory context', description: 'Keep creative and geography close to the rooftops and corridors that matter for each campaign.' },
      { title: 'Coordinated follow-through', description: 'Align media, landing pages, and dealership contact paths so interested shoppers know the next step.' },
    ],
  },
  'real-estate': {
    slug: 'real-estate',
    title: 'Real Estate',
    heroSubtitle: 'Put Your Properties in Front of High-Intent Buyers',
    heroDescription: 'Reach homebuyers, renters, and investors with data-driven campaigns across streaming video, audio, and digital signage.',
    painPoints: [
      { title: 'Hyper-Local Targeting', description: 'Real estate is inherently local. Campaigns must reach the right audiences in very specific geographies.' },
      { title: 'Seasonal Demand Shifts', description: 'Market conditions change rapidly. Agile media buying is essential to capitalize on peak windows.' },
      { title: 'Listing-Level ROI', description: 'Connecting ad spend to individual property inquiries and showings requires sophisticated attribution.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Showcase property video tours to in-market movers on streaming platforms.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Programmatic Display', description: 'Targeted ads on real estate portals, financial planning sites, and local news.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>` },
      { name: 'Digital Out of Home', description: 'Billboards and transit screens in target neighborhoods and commuter corridors.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>` },
    ],
    highlights: [
      { title: 'Hyper-local targeting', description: 'Focus campaigns on the neighborhoods, commute paths, and listing areas that match each property or brokerage.' },
      { title: 'Buyer and renter intent', description: 'Reach people who are actively comparing homes, rentals, or investment options.' },
      { title: 'Clear listing story', description: 'Use video, display, and out-of-home to show the property and the next step to inquire or tour.' },
    ],
  },
  'financial-services': {
    slug: 'financial-services',
    title: 'Financial Services',
    heroSubtitle: 'Build Trust & Acquire High-Value Clients',
    heroDescription: 'Reach affluent consumers and business decision-makers with brand-safe, compliance-friendly advertising.',
    painPoints: [
      { title: 'Brand Trust & Compliance', description: 'Financial brands must appear in premium, brand-safe environments to maintain credibility.' },
      { title: 'High-Value Audience Targeting', description: 'Reaching affluent households and business owners requires precise data activation.' },
      { title: 'Long Decision Cycles', description: 'Financial products require sustained awareness campaigns across multiple touchpoints.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Premium video placements on trusted streaming platforms for brand credibility.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Digital Audio', description: 'Podcast sponsorships in finance, business, and lifestyle programming.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },
      { name: 'Programmatic Display', description: 'Contextual targeting on financial news, investment research, and business publications.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>` },
    ],
    highlights: [
      { title: 'Brand-safe placement', description: 'Keep financial messages in professional environments that support trust and compliance review.' },
      { title: 'High-value audiences', description: 'Plan around households, business owners, and decision-makers who match the product.' },
      { title: 'Sustained awareness', description: 'Stay present across a longer decision cycle with coordinated streaming, audio, and display.' },
    ],
  },
  'entertainment-media': {
    slug: 'entertainment-media',
    title: 'Entertainment & Media',
    heroSubtitle: 'Amplify Launches & Grow Audiences at Scale',
    heroDescription: 'Drive tune-in, ticket sales, and streaming subscriptions with multi-channel campaigns that create cultural moments.',
    painPoints: [
      { title: 'Launch Window Pressure', description: 'Releases have narrow windows. Campaigns must generate maximum impact in compressed timelines.' },
      { title: 'Audience Fragmentation', description: 'Entertainment consumers are spread across dozens of platforms. Reaching them requires a multi-channel approach.' },
      { title: 'Measuring Cultural Impact', description: 'Beyond clicks - understanding brand lift, social buzz, and long-term audience growth.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Trailer placements and sponsored content on major streaming platforms.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Digital Audio', description: 'Sponsorships and dynamic audio ads across podcasts and music streaming.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },
      { name: 'Digital Out of Home', description: 'Programmatic billboards and venue screens for event-driven campaigns.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>` },
    ],
    highlights: [
      { title: 'Launch window coverage', description: 'Concentrate media in the short period when a title, tour, or release needs attention.' },
      { title: 'Multi-platform reach', description: 'Meet audiences across streaming, audio, and venue or out-of-home screens.' },
      { title: 'Tune-in and attendance', description: 'Point creative at a clear action such as watch, listen, buy tickets, or subscribe.' },
    ],
  },
  'travel-tourism': {
    slug: 'travel-tourism',
    title: 'Travel & Tourism',
    heroSubtitle: 'Turn Inspiration Into Booked Trips',
    heroDescription: 'Reach travelers while they research destinations, compare stays, and plan itineraries across streaming, audio, and digital channels.',
    painPoints: [
      { title: 'Seasonal Demand Windows', description: 'Travel interest rises and falls with seasons, holidays, and events. Media plans need to move with those booking windows.' },
      { title: 'Long Inspiration Cycles', description: 'Travelers often research for weeks across search, video, and social before they book. Campaigns must stay present through that journey.' },
      { title: 'Destination Competition', description: 'Hotels, attractions, and destinations compete for the same high-intent audiences. Clear positioning and precise targeting decide who gets the booking.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Destination and property video that reaches travelers on streaming platforms while they plan.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Digital Audio', description: 'Podcast and streaming ads that meet travelers during commutes, workouts, and trip planning.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },
      { name: 'Programmatic Display', description: 'Contextual ads on travel, lifestyle, and local discovery sites as people compare options.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>` },
    ],
  },
  'attorneys-legal': {
    slug: 'attorneys-legal',
    title: 'Attorneys & Legal Services',
    heroSubtitle: 'Reach Clients When Legal Help Matters Most',
    heroDescription: 'Connect law firms and legal practices with people searching for counsel, using brand-safe campaigns across streaming, audio, and digital channels.',
    painPoints: [
      { title: 'Trust Before the First Call', description: 'Legal clients choose firms they believe are credible. Advertising has to appear in professional, brand-safe environments.' },
      { title: 'High-Intent Local Demand', description: 'People looking for an attorney often need help quickly and locally. Campaigns must reach the right practice area in the right geography.' },
      { title: 'Practice-Area Competition', description: 'Personal injury, family law, estate planning, and business counsel each attract different audiences. Generic legal ads waste budget.' },
    ],
    channels: [
      { name: 'Connected TV', description: 'Premium video that builds firm recognition with households in your service area.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>` },
      { name: 'Digital Audio', description: 'Podcast and streaming ads that reach professionals and local listeners during daily routines.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },
      { name: 'Programmatic Display', description: 'Contextual placements on news, finance, and local information sites where legal questions arise.', icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>` },
    ],
  },
};
