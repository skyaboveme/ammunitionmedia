export interface CityFaq {
  question: string;
  answer: string;
}

export interface CitySection {
  label: string;
  title: string;
  accent?: string;
  paragraphs: string[];
}

export interface CityCard {
  title: string;
  description: string;
}

export interface CityLink {
  href: string;
  label: string;
  description: string;
}

export interface AiWebsiteCity {
  slug: string;
  path: string;
  cityName: string;
  county: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  heroDescription: string;
  intro: CitySection;
  focus: CitySection;
  cardsTitle: string;
  cardsAccent?: string;
  cards: CityCard[];
  practical: CitySection;
  nearby: CitySection;
  faqs: CityFaq[];
  related: CityLink[];
  serviceName: string;
  serviceDescription: string;
  finalTitle: string;
  finalAccent: string;
  finalBody: string;
}

export const aiWebsiteCities: AiWebsiteCity[] = [
  {
    slug: 'toledo',
    path: '/ai-websites/toledo/',
    cityName: 'Toledo',
    county: 'Lucas County',
    seoTitle: 'AI Website for Toledo, Ohio Businesses | Ammunition Media',
    seoDescription:
      'Custom-coded AI websites for Toledo businesses. Pages that name Toledo, state the offer in plain language, and help AI search tools cite the company. Request a free quote on the form. Or call 419-494-8450.',
    heroTitle: 'AI Websites',
    heroAccent: 'in Toledo',
    heroSubtitle: 'Lucas County sites for companies that need to be found in Toledo searches',
    heroDescription:
      'Ammunition Media builds custom-coded AI websites for Toledo businesses so people and AI tools can read the company, the services, and the city without guessing.',
    intro: {
      label: 'Toledo, Ohio',
      title: 'A Toledo search needs',
      accent: 'city facts',
      paragraphs: [
        'A Toledo buyer often starts with the city name. The search may be a provider in Toledo, a firm that serves Toledo, or a plain question about who to call. An AI assistant may ask the same thing in a full sentence. If the website only says Northwest Ohio, or never names Toledo at all, that search is harder to match.',
        'This page is about AI websites for businesses in Toledo. Streaming media, suburb targeting, and broader Toledo-area coverage live on the Greater Toledo service area page. The job here is a website that can be cited when someone asks about a Toledo company.',
        'Ammunition Media is based in Bowling Green, Ohio. There is no Toledo office. Consultations happen by phone, video, or an arranged meeting. Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. Call 419-494-8450.',
      ],
    },
    focus: {
      label: 'What the site has to do',
      title: 'Toledo pages need city facts a machine can',
      accent: 'quote',
      paragraphs: [
        'Toledo is a larger local market than a single suburb. A downtown professional firm, a neighborhood service company, and a supplier that sells across Lucas County can all be Toledo businesses and still need different pages. The common requirement is the same: name Toledo, Ohio, state the offer, and make the next step obvious.',
        'If the company also serves Sylvania, Maumee, or another nearby town, those places belong on the site too. If the work stays inside Toledo, the copy should say that. A metro list copied onto every page does not help a buyer who asked about Toledo specifically.',
      ],
    },
    cardsTitle: 'What a Toledo AI website should',
    cardsAccent: 'make clear',
    cards: [
      {
        title: 'Name Toledo in crawlable copy',
        description:
          'Put Toledo, Ohio, in headings and body text that a person and a crawler can read. A logo, a map pin, or a footer line is not enough if the main pages never say the city.',
      },
      {
        title: 'Separate Toledo from the suburb list',
        description:
          'Sylvania, Maumee, Monclova, and Perrysburg are real nearby markets. Name each place only when the business actually serves it, and keep Toledo named when Toledo is the market.',
      },
      {
        title: 'Keep the offer in plain language',
        description:
          'Say what the company does, who it is for, and how to make contact. AI tools cite pages that state facts. They have less to work with when the copy stays vague.',
      },
      {
        title: 'Match schema to the visible page',
        description:
          'Organization, service, FAQ, and breadcrumb markup should repeat the same city, services, and contact details the page already shows. Schema should not invent a second version of the business.',
      },
    ],
    practical: {
      label: 'How the work runs',
      title: 'A Toledo site still starts with the',
      accent: 'business facts',
      paragraphs: [
        'The build is a custom-coded website. Pages use semantic HTML, JSON-LD schema, and copy written so ChatGPT, Perplexity, Google AI Overviews, and similar tools can read the company. The package covers up to 10 pages, with 30-day post-launch support and typical delivery in 4 to 6 weeks.',
        'For a Toledo business, the first conversation is about the services, the customers, and whether the company serves Toledo only or also nearby towns. The site then uses those facts. It does not add a Toledo office, a local storefront, or claims the business cannot support.',
        'Read the main AI websites page for the full package, or the Greater Toledo service area page if the need is advertising across the metro rather than a city-focused website.',
      ],
    },
    nearby: {
      label: 'Nearby pages',
      title: 'Toledo, Perrysburg, and Bowling Green are',
      accent: 'separate searches',
      paragraphs: [
        'A person looking for an AI website in Toledo is not asking the same question as a person looking in Perrysburg or Bowling Green. Those cities have their own pages. The Greater Toledo service area page covers Toledo with Sylvania, Maumee, Monclova, Perrysburg, and Berkey for broader local media and search context.',
      ],
    },
    faqs: [
      {
        question: 'Who builds AI websites for Toledo businesses?',
        answer:
          'Ammunition Media builds custom-coded AI websites for Toledo businesses. The agency is based in Bowling Green, Ohio. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Does Ammunition Media have an office in Toledo?',
        answer:
          'No. Ammunition Media is based in Bowling Green, Ohio, and serves Toledo as a service area. Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. Consultations happen by phone, video, or an arranged meeting.',
      },
      {
        question: 'Is this the same as the Greater Toledo service area page?',
        answer:
          'No. This page is about AI websites for Toledo businesses. The Greater Toledo service area page covers Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey for advertising and AI search visibility across that cluster.',
      },
      {
        question: 'What should a Toledo website say for AI search?',
        answer:
          'Name the business, the services, Toledo, Ohio, and a reliable phone number in plain language. If the company also serves nearby towns, name those towns too. Schema and crawl files help, but the page copy still has to state those facts.',
      },
      {
        question: 'How much does an AI website cost for a Toledo business?',
        answer:
          'Request a free quote on the form. Or call 419-494-8450. The package covers up to 10 pages, custom-coded architecture, SEO and GEO optimization, 30-day post-launch support, and 4 to 6 week delivery. Use the contact form for a larger site.',
      },
      {
        question: 'How can a Toledo business start?',
        answer:
          'Call 419-494-8450 or use the contact form. Share that the business is in Toledo, the services offered, and whether nearby towns are also served.',
      },
    ],
    related: [
      {
        href: '/ai-websites/',
        label: 'AI Websites',
        description: 'AI website design for U.S. businesses. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        href: '/service-areas/greater-toledo/',
        label: 'Greater Toledo and Suburbs',
        description: 'Metro coverage for Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey.',
      },
      {
        href: '/ai-websites/perrysburg/',
        label: 'AI Websites in Perrysburg',
        description: 'A separate Wood County page for Perrysburg businesses.',
      },
      {
        href: '/ai-websites/bowling-green/',
        label: 'AI Websites in Bowling Green',
        description: 'Home-market AI website work in Bowling Green.',
      },
      {
        href: '/geo-website/',
        label: 'AI Search Visibility',
        description: 'Request an audit of an existing site before a rewrite or rebuild.',
      },
      {
        href: '/contact/',
        label: 'Contact',
        description: 'Call 419-494-8450 or send a note about a Toledo website.',
      },
    ],
    serviceName: 'AI Websites in Toledo',
    serviceDescription:
      'Custom-coded AI websites for Toledo, Ohio businesses, engineered so people and AI search tools can read the company, the services, and the city.',
    finalTitle: 'Need an AI website for a',
    finalAccent: 'Toledo business?',
    finalBody:
      'Share the services, whether the company serves Toledo only or nearby towns too, and the current website if one exists. I will outline a practical next step.',
  },
  {
    slug: 'bowling-green',
    path: '/ai-websites/bowling-green/',
    cityName: 'Bowling Green',
    county: 'Wood County',
    seoTitle: 'AI Website Developer in Bowling Green, Ohio | Ammunition Media',
    seoDescription:
      'Custom-coded AI websites from Bowling Green, Ohio. Sites for local businesses that need clear services, Wood County context, and AI search visibility. Request a free quote on the form. Or call 419-494-8450.',
    heroTitle: 'AI Websites',
    heroAccent: 'in Bowling Green',
    heroSubtitle: 'Home-market websites for Bowling Green businesses in Wood County',
    heroDescription:
      'Ammunition Media is based in Bowling Green and builds custom-coded AI websites for Bowling Green businesses that need to be understood by people and AI search tools.',
    intro: {
      label: 'Bowling Green, Ohio',
      title: 'The home market still needs a site that',
      accent: 'states the facts',
      paragraphs: [
        'Ammunition Media is based in Bowling Green. That is a mailing and operating fact. Bowling Green businesses serve students, staff, families, and year-round residents. Those groups search in different ways, and a useful site has to work for more than one of them.',
        'This page is about AI websites for Bowling Green businesses. The Wood County and Findlay service area page covers Bowling Green with Perrysburg, North Baltimore, and Findlay for broader local media and search context. The job here is a website that names Bowling Green and states the offer in language a person or an AI tool can cite.',
        'Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. That mailing address is not a walk-in storefront. Call 419-494-8450 or use the contact form to schedule a consultation by phone, video, or an arranged meeting.',
      ],
    },
    focus: {
      label: 'Local search context',
      title: 'Bowling Green buyers often search the',
      accent: 'city name',
      paragraphs: [
        'A Bowling Green buyer may search the city name, Wood County, or a plain question about a nearby provider. The site should name Bowling Green in that search language. Bowling Green is its own city, with its own local buyers.',
        'Some local organizations need copy that works during the academic year and during the rest of the year. Others sell to households, employers, or other businesses with little campus connection. The website should follow the actual customers, then name Bowling Green in ordinary language.',
      ],
    },
    cardsTitle: 'What a Bowling Green AI website should',
    cardsAccent: 'make clear',
    cards: [
      {
        title: 'Name Bowling Green and Wood County',
        description:
          'State Bowling Green, Ohio, in crawlable copy. Add Wood County when that geography is accurate. Do not rely on a regional phrase if buyers search the city.',
      },
      {
        title: 'Write for more than one local audience',
        description:
          'Students, staff, families, and year-round residents may all use the same business. The pages should explain the offer without assuming every visitor is on campus.',
      },
      {
        title: 'Keep contact facts consistent',
        description:
          'Use the same business name, phone number, and mailing details on the website, LinkedIn, and other public profiles. Mixed contact facts make the company harder to verify.',
      },
      {
        title: 'Build for citation',
        description:
          'Custom-coded pages, semantic HTML, and JSON-LD schema help AI tools read the business. A generic theme with thin copy does not do that job.',
      },
    ],
    practical: {
      label: 'How the work runs',
      title: 'Home-market work still follows the',
      accent: 'same build standard',
      paragraphs: [
        'The package is the same custom-coded AI website offered on the main AI websites page: up to 10 pages, structured schema, SEO and GEO copy, 30-day post-launch support, and typical delivery in 4 to 6 weeks. Request a free quote on the form. Or call 419-494-8450. Being based in Bowling Green does not change that scope. It does make the local contact path shorter.',
        'The first conversation covers the services, the customers, and whether the business also serves Perrysburg, Findlay, or other nearby towns. The site then names those places only when they are real. It does not invent reviews, rankings, or a walk-in office.',
        'If the current website already exists and only needs a review, the AI search visibility audit is a separate option. A new build is the path when the site cannot state the business cleanly.',
      ],
    },
    nearby: {
      label: 'Nearby pages',
      title: 'Bowling Green is distinct from',
      accent: 'Toledo and Perrysburg',
      paragraphs: [
        'Use the Bowling Green page when the search is about an AI website in Bowling Green. Use the Toledo or Perrysburg pages when those cities are the market. The Wood County service area page remains the broader local page for Bowling Green, Perrysburg, North Baltimore, and Findlay.',
      ],
    },
    faqs: [
      {
        question: 'Who builds AI websites in Bowling Green?',
        answer:
          'Ammunition Media, based in Bowling Green, Ohio, builds custom-coded AI websites for Bowling Green businesses. Request a free quote on the form. Or call 419-494-8450. Mail: P.O. Box 1271, Bowling Green, Ohio 43402.',
      },
      {
        question: 'Is the Bowling Green mailing address a walk-in office?',
        answer:
          'No. Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. Call 419-494-8450 or use the contact form to schedule a consultation.',
      },
      {
        question: 'Does a Bowling Green AI website need to mention the university?',
        answer:
          'Only if that is accurate for the business. Some Bowling Green organizations serve students and staff. Others serve year-round residents, employers, or nearby towns. The site should follow the real customers.',
      },
      {
        question: 'How is this page different from the Wood County service area page?',
        answer:
          'This page is about AI websites for Bowling Green businesses. The Bowling Green, Wood County, and Findlay service area page covers Bowling Green, Perrysburg, North Baltimore, and Findlay for advertising and AI search visibility across that cluster.',
      },
      {
        question: 'Can a Bowling Green business hire Ammunition Media for a website without buying ads?',
        answer:
          'Yes. AI website work is separate from media buying. Some organizations start with a website. Others need advertising, an AI search audit, or both.',
      },
      {
        question: 'How can a Bowling Green business start?',
        answer:
          'Call 419-494-8450 or use the contact form. Share the services, the customers, and whether the current website needs a rebuild or a review.',
      },
    ],
    related: [
      {
        href: '/ai-websites/',
        label: 'AI Websites',
        description: 'AI website design for U.S. businesses. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        href: '/service-areas/bowling-green-wood-county-findlay/',
        label: 'Bowling Green, Wood County, and Findlay',
        description: 'Cluster coverage for Bowling Green, Perrysburg, North Baltimore, and Findlay.',
      },
      {
        href: '/ai-websites/perrysburg/',
        label: 'AI Websites in Perrysburg',
        description: 'A separate Wood County page for Perrysburg businesses.',
      },
      {
        href: '/ai-websites/toledo/',
        label: 'AI Websites in Toledo',
        description: 'A city page for Toledo businesses, distinct from this home-market page.',
      },
      {
        href: '/about/',
        label: 'About',
        description: 'Ammunition Media is led by John Mark Rankins and based in Bowling Green.',
      },
      {
        href: '/contact/',
        label: 'Contact',
        description: 'Call 419-494-8450 or send a note about a Bowling Green website.',
      },
    ],
    serviceName: 'AI Websites in Bowling Green',
    serviceDescription:
      'Custom-coded AI websites for Bowling Green, Ohio businesses, built by an agency based in Bowling Green so people and AI search tools can read the company and the city.',
    finalTitle: 'Need an AI website for a',
    finalAccent: 'Bowling Green business?',
    finalBody:
      'Share the services, the customers, and whether the current site needs a rebuild or a review. I will outline a practical next step.',
  },
  {
    slug: 'perrysburg',
    path: '/ai-websites/perrysburg/',
    cityName: 'Perrysburg',
    county: 'Wood County',
    seoTitle: 'AI Website for Perrysburg, Ohio Businesses | Ammunition Media',
    seoDescription:
      'Custom-coded AI websites for Perrysburg businesses in Wood County. Pages that name Perrysburg clearly for local buyers and AI search tools. Request a free quote on the form. Or call 419-494-8450.',
    heroTitle: 'AI Websites',
    heroAccent: 'in Perrysburg',
    heroSubtitle: 'Wood County websites for a city next to the Toledo metro',
    heroDescription:
      'Ammunition Media builds custom-coded AI websites for Perrysburg businesses that need the city named in plain language for buyers and AI search tools.',
    intro: {
      label: 'Perrysburg, Ohio',
      title: 'Perrysburg is a',
      accent: 'Wood County city',
      paragraphs: [
        'Perrysburg is in Wood County. It also sits in the daily Toledo commute pattern, so some buyers compare Perrysburg and Toledo options in the same search. A useful website still has to name Perrysburg. Calling the business a Toledo company when the work is in Perrysburg makes the public record harder to trust.',
        'This page is about AI websites for Perrysburg businesses. The Greater Toledo service area page and the Wood County cluster page cover broader local media and search context. This page stays on the website a Perrysburg company needs when someone searches the city.',
        'There is no Perrysburg office. Ammunition Media is based in Bowling Green, Ohio. Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. Call 419-494-8450. Consultations happen by phone, video, or an arranged meeting.',
      ],
    },
    focus: {
      label: 'Two nearby markets',
      title: 'Perrysburg copy has to say which side of the',
      accent: 'line the offer covers',
      paragraphs: [
        'A Perrysburg firm may serve Perrysburg households, Toledo-area customers, or both. Those are different facts. If the site only says Toledo, a Perrysburg buyer has less reason to treat the company as local. If the site only says Perrysburg and the company also sells into Toledo, the Toledo search is harder to match.',
        'The website should list the cities the business actually serves. It should not flatten Perrysburg into a Toledo suburb slogan, and it should not ignore Toledo if Toledo customers are real. AI tools compare those public facts. Mixed geography is a common reason a local company is hard to cite.',
      ],
    },
    cardsTitle: 'What a Perrysburg AI website should',
    cardsAccent: 'make clear',
    cards: [
      {
        title: 'Name Perrysburg and Wood County',
        description:
          'Put Perrysburg, Ohio, in crawlable copy. Wood County is the county fact. Toledo can appear when the business also serves Toledo.',
      },
      {
        title: 'Say whether Toledo is in the service area',
        description:
          'Some Perrysburg companies sell across the metro. Others stay local. The site should state that plainly so buyers and machines do not have to guess.',
      },
      {
        title: 'Keep Perrysburg distinct from Bowling Green',
        description:
          'Both cities are in Wood County. They are separate searches. A Perrysburg page uses Perrysburg facts, geography, and buyer context.',
      },
      {
        title: 'Publish contact facts that can be checked',
        description:
          'Use a real phone number and the public mailing address. Do not invent a Perrysburg storefront. Ammunition Media does not claim an office in Perrysburg.',
      },
    ],
    practical: {
      label: 'How the work runs',
      title: 'A Perrysburg build starts with',
      accent: 'service geography',
      paragraphs: [
        'The website package is the same custom-coded AI website described on the main AI websites page. Request a free quote on the form. Or call 419-494-8450. What changes for Perrysburg is the copy brief: name Perrysburg, name Wood County, and list Toledo or other nearby towns only when the business serves them.',
        'The first conversation covers the services, the customers, and whether the company is a Perrysburg business, a Toledo-area business with Perrysburg customers, or both. The pages then follow that answer. Schema, FAQs, and internal links repeat the same geography.',
        'If the need is streaming advertising across the Toledo metro, start with the Greater Toledo service area page. If the need is a website that can be cited for Perrysburg, stay on this page and the main AI websites page.',
      ],
    },
    nearby: {
      label: 'Nearby pages',
      title: 'Perrysburg sits between two other',
      accent: 'city searches',
      paragraphs: [
        'Toledo and Bowling Green each have their own AI website pages. Perrysburg also appears on the Greater Toledo cluster because of the commute pattern, and on the Wood County cluster because of the county. Those cluster pages stay broader. This page stays on AI websites for Perrysburg.',
      ],
    },
    faqs: [
      {
        question: 'Who builds AI websites for Perrysburg businesses?',
        answer:
          'Ammunition Media builds custom-coded AI websites for Perrysburg businesses. The agency is based in Bowling Green, Ohio. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Is Perrysburg treated as part of Toledo on this page?',
        answer:
          'No. Perrysburg is in Wood County. Some buyers compare Perrysburg and Toledo options, and this page still names Perrysburg as its own city. Toledo belongs on the page only when the business also serves Toledo.',
      },
      {
        question: 'Does Ammunition Media have an office in Perrysburg?',
        answer:
          'No. Ammunition Media is based in Bowling Green, Ohio, and serves Perrysburg as a service area. Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. There is no Perrysburg office.',
      },
      {
        question: 'Why does Perrysburg appear on both Greater Toledo and Wood County pages?',
        answer:
          'Perrysburg is in Wood County and is also part of the daily Toledo metro pattern. The cluster pages use that geography for broader local coverage. This page is the AI website page for Perrysburg itself.',
      },
      {
        question: 'What should a Perrysburg website say for AI search?',
        answer:
          'Name the business, the services, Perrysburg, Ohio, and a reliable phone number in plain language. If the company also serves Toledo or other nearby towns, name those places too. Do not replace Perrysburg with a Toledo-only label.',
      },
      {
        question: 'How can a Perrysburg business start?',
        answer:
          'Call 419-494-8450 or use the contact form. Share that the business is in Perrysburg, the services offered, and whether Toledo or other nearby towns are also served.',
      },
    ],
    related: [
      {
        href: '/ai-websites/',
        label: 'AI Websites',
        description: 'AI website design for U.S. businesses. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        href: '/service-areas/greater-toledo/',
        label: 'Greater Toledo and Suburbs',
        description: 'Metro coverage that includes Perrysburg with Toledo and nearby suburbs.',
      },
      {
        href: '/service-areas/bowling-green-wood-county-findlay/',
        label: 'Bowling Green, Wood County, and Findlay',
        description: 'Wood County coverage that includes Perrysburg with Bowling Green and Findlay.',
      },
      {
        href: '/ai-websites/toledo/',
        label: 'AI Websites in Toledo',
        description: 'A separate city page for Toledo businesses.',
      },
      {
        href: '/ai-websites/bowling-green/',
        label: 'AI Websites in Bowling Green',
        description: 'A separate city page for Bowling Green businesses.',
      },
      {
        href: '/contact/',
        label: 'Contact',
        description: 'Call 419-494-8450 or send a note about a Perrysburg website.',
      },
    ],
    serviceName: 'AI Websites in Perrysburg',
    serviceDescription:
      'Custom-coded AI websites for Perrysburg, Ohio businesses, written so people and AI search tools can read the company, the services, and the Wood County city.',
    finalTitle: 'Need an AI website for a',
    finalAccent: 'Perrysburg business?',
    finalBody:
      'Share the services, whether the company serves Perrysburg only or also Toledo, and the current website if one exists. I will outline a practical next step.',
  },
];

export function getAiWebsiteCity(slug: string): AiWebsiteCity {
  const city = aiWebsiteCities.find((item) => item.slug === slug);
  if (!city) {
    throw new Error(`Unknown AI website city: ${slug}`);
  }
  return city;
}
