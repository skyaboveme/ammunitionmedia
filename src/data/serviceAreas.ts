export interface Community {
  name: string;
  state: 'OH' | 'MI';
  county: string;
  note?: string;
}

export interface CountyGroup {
  county: string;
  state: 'Ohio' | 'Michigan';
  communities: Community[];
}

export interface ClusterFaq {
  question: string;
  answer: string;
}

export interface ClusterPage {
  slug: string;
  path: string;
  navLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  heroDescription: string;
  introLabel: string;
  introTitle: string;
  introAccent: string;
  introParagraphs: string[];
  communities: string[];
  industryTitle: string;
  industryAccent: string;
  industries: { title: string; description: string }[];
  buyerTitle: string;
  buyerAccent: string;
  buyerParagraphs: string[];
  aiWebsitesLabel: string;
  aiWebsitesTitle: string;
  aiWebsitesParagraphs: string[];
  aiWebsitesLinkLabel: string;
  faqs: ClusterFaq[];
  serviceName: string;
  serviceDescription: string;
  relatedServices: { href: string; label: string; description: string }[];
  aiWebsiteCityLinks?: { href: string; label: string }[];
}

export const communities: Community[] = [
  { name: 'Toledo', state: 'OH', county: 'Lucas County' },
  { name: 'Sylvania', state: 'OH', county: 'Lucas County' },
  { name: 'Maumee', state: 'OH', county: 'Lucas County' },
  { name: 'Monclova', state: 'OH', county: 'Lucas County' },
  { name: 'Berkey', state: 'OH', county: 'Lucas County' },
  { name: 'Perrysburg', state: 'OH', county: 'Wood County' },
  { name: 'Bowling Green', state: 'OH', county: 'Wood County' },
  { name: 'North Baltimore', state: 'OH', county: 'Wood County' },
  { name: 'Findlay', state: 'OH', county: 'Hancock County' },
  { name: 'Fremont', state: 'OH', county: 'Sandusky County' },
  { name: 'Defiance', state: 'OH', county: 'Defiance County' },
  { name: 'Napoleon', state: 'OH', county: 'Henry County' },
  { name: 'Wauseon', state: 'OH', county: 'Fulton County' },
  { name: 'Delta', state: 'OH', county: 'Fulton County' },
  { name: 'Swanton', state: 'OH', county: 'Fulton County', note: 'Primarily Fulton County, and the community also spans into Lucas County.' },
  { name: 'Archbold', state: 'OH', county: 'Fulton County' },
  { name: 'Fostoria', state: 'OH', county: 'Seneca County', note: 'Spans Seneca, Hancock, and Wood counties.' },
  { name: 'Tiffin', state: 'OH', county: 'Seneca County' },
  { name: 'Carey', state: 'OH', county: 'Wyandot County' },
  { name: 'Stryker', state: 'OH', county: 'Williams County' },
  { name: 'Ottawa', state: 'OH', county: 'Putnam County' },
  { name: 'Lima', state: 'OH', county: 'Allen County' },
  { name: 'Temperance', state: 'MI', county: 'Monroe County' },
  { name: 'Lambertville', state: 'MI', county: 'Monroe County' },
  { name: 'Erie', state: 'MI', county: 'Monroe County' },
  { name: 'Bedford Township', state: 'MI', county: 'Monroe County' },
  { name: 'Ottawa Lake', state: 'MI', county: 'Monroe County' },
  { name: 'Blissfield', state: 'MI', county: 'Lenawee County' },
  { name: 'Adrian', state: 'MI', county: 'Lenawee County' },
  { name: 'Tecumseh', state: 'MI', county: 'Lenawee County' },
];

export const countyGroups: CountyGroup[] = [
  {
    county: 'Lucas County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Lucas County'),
  },
  {
    county: 'Wood County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Wood County'),
  },
  {
    county: 'Hancock County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Hancock County'),
  },
  {
    county: 'Sandusky County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Sandusky County'),
  },
  {
    county: 'Defiance County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Defiance County'),
  },
  {
    county: 'Henry County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Henry County'),
  },
  {
    county: 'Fulton County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Fulton County'),
  },
  {
    county: 'Seneca County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Seneca County'),
  },
  {
    county: 'Wyandot County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Wyandot County'),
  },
  {
    county: 'Williams County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Williams County'),
  },
  {
    county: 'Putnam County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Putnam County'),
  },
  {
    county: 'Allen County',
    state: 'Ohio',
    communities: communities.filter((c) => c.county === 'Allen County'),
  },
  {
    county: 'Monroe County',
    state: 'Michigan',
    communities: communities.filter((c) => c.county === 'Monroe County'),
  },
  {
    county: 'Lenawee County',
    state: 'Michigan',
    communities: communities.filter((c) => c.county === 'Lenawee County'),
  },
];

export const ohioCount = communities.filter((c) => c.state === 'OH').length;
export const michiganCount = communities.filter((c) => c.state === 'MI').length;

export const clusters: ClusterPage[] = [
  {
    slug: 'greater-toledo',
    path: '/service-areas/greater-toledo/',
    navLabel: 'Greater Toledo and Suburbs',
    title: 'Greater Toledo and Suburbs',
    seoTitle: 'Greater Toledo AI Websites and Advertising | Ammunition Media',
    seoDescription: 'Ammunition Media serves Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey with custom-coded AI websites, programmatic streaming advertising, and AI search visibility.',
    heroTitle: 'Greater Toledo',
    heroAccent: 'and Suburbs',
    heroSubtitle: 'Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey',
    heroDescription: 'Media planning and AI-ready websites for businesses that sell across the Toledo metro, not just one ZIP code.',
    introLabel: 'Lucas County and nearby suburbs',
    introTitle: 'A metro market with',
    introAccent: 'several distinct towns',
    introParagraphs: [
      'Greater Toledo is not one audience. A household in Sylvania, a plant supplier in Maumee, and a downtown professional firm can share a media market and still search, commute, and buy in different ways.',
      'Ammunition Media plans programmatic streaming advertising and AI search visibility for organizations that need to be found across Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey. The work starts with who you serve, which towns matter, and which questions buyers actually ask.',
      'Perrysburg sits in Wood County and is part of the same daily Toledo commute pattern, so it belongs in this cluster as well as the Wood County pages.',
    ],
    communities: ['Toledo', 'Sylvania', 'Maumee', 'Monclova', 'Perrysburg', 'Berkey'],
    industryTitle: 'Local industries that',
    industryAccent: 'show up in this market',
    industries: [
      {
        title: 'Healthcare and specialty practices',
        description: 'Hospitals, clinics, and specialty practices around Toledo often need household-level reach plus a website that states services, locations, and insurance facts clearly.',
      },
      {
        title: 'Manufacturing and industrial suppliers',
        description: 'Maumee, Toledo, and nearby industrial corridors include B2B firms that sell to plants and contractors. Those buyers often research vendors before a sales call.',
      },
      {
        title: 'Professional services',
        description: 'Law, accounting, finance, and consulting firms in the metro compete on trust. Clear entity details and service pages help both people and AI tools name the right firm.',
      },
      {
        title: 'Retail and home services',
        description: 'Suburban retail and home service companies in Sylvania, Perrysburg, and Monclova often need local awareness without wasting spend outside the towns they can actually serve.',
      },
    ],
    buyerTitle: 'How buyers in this',
    buyerAccent: 'cluster tend to decide',
    buyerParagraphs: [
      'Toledo-area buyers often compare several nearby options. They may hear a streaming ad at night, then ask an AI assistant which provider covers their suburb the next morning.',
      'That means the media plan and the website have to agree. If ads mention the Toledo area but the site never names Sylvania, Maumee, or Perrysburg, both people and models have less to work with.',
      'Campaigns are planned around the towns you can serve, then those same places are made easy to quote on the site.',
    ],
    aiWebsitesLabel: 'AI websites',
    aiWebsitesTitle: 'AI websites for Toledo area businesses',
    aiWebsitesParagraphs: [
      'Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey businesses often need a site that names those towns and states the offer in plain language. Ammunition Media builds custom-coded AI websites for that job. Request a free quote on the form. Or call 419-494-8450.',
      'The agency is based in nearby Bowling Green. A Toledo-area site should still name the suburbs the business actually serves, so people and AI tools can match the company to the right market.',
    ],
    aiWebsitesLinkLabel: 'AI website design for U.S. businesses',
    aiWebsiteCityLinks: [
      { href: '/ai-websites/toledo/', label: 'AI websites for Toledo businesses' },
      { href: '/ai-websites/perrysburg/', label: 'AI websites for Perrysburg businesses' },
    ],
    faqs: [
      {
        question: 'Do you build AI websites for Toledo area businesses?',
        answer: 'Yes. Ammunition Media builds custom-coded AI websites for businesses in Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Do you only work with businesses located in Toledo?',
        answer: 'No. This cluster covers Toledo plus Sylvania, Maumee, Monclova, Perrysburg, and Berkey. Ammunition Media also works with organizations elsewhere in Northwest Ohio, Southeast Michigan, and nationwide.',
      },
      {
        question: 'Why is Perrysburg listed with Greater Toledo if it is in Wood County?',
        answer: 'Perrysburg is in Wood County and is also part of the daily Toledo metro pattern. It is included here for buyer geography and on the Bowling Green and Wood County page for county context.',
      },
      {
        question: 'Can streaming ads target specific Toledo suburbs?',
        answer: 'Programmatic CTV and related channels can be planned around geography, audience, and inventory. The right footprint depends on the offer, the towns you serve, and the budget.',
      },
      {
        question: 'What should a Toledo-area website say for AI search?',
        answer: 'Name the business, the services, the towns served, and a reliable phone number in plain language. Schema and crawl files help, but the page copy still has to state those facts.',
      },
      {
        question: 'How do we start a conversation?',
        answer: 'Call 419-494-8450 or use the contact form. Share the towns you serve and whether you need media, a website review, or both.',
      },
    ],
    serviceName: 'Greater Toledo Advertising and AI Search Visibility',
    serviceDescription: 'Programmatic streaming advertising and AI search visibility for organizations serving Toledo, Sylvania, Maumee, Monclova, Perrysburg, and Berkey.',
    relatedServices: [
      { href: '/services/ctv-ott/', label: 'CTV and OTT', description: 'Streaming TV plans for metro households across the Toledo area.' },
      { href: '/services/programmatic-streaming/', label: 'Programmatic Streaming', description: 'The hub for CTV, audio, and supporting display.' },
      { href: '/industries/healthcare/', label: 'Healthcare', description: 'Advertising context for providers and healthcare organizations.' },
      { href: '/ai-websites/toledo/', label: 'AI Websites in Toledo', description: 'City page for custom-coded AI websites for Toledo businesses.' },
      { href: '/ai-websites/perrysburg/', label: 'AI Websites in Perrysburg', description: 'City page for custom-coded AI websites for Perrysburg businesses.' },
    ],
  },
  {
    slug: 'bowling-green-wood-county-findlay',
    path: '/service-areas/bowling-green-wood-county-findlay/',
    navLabel: 'Bowling Green, Wood County, and Findlay',
    title: 'Bowling Green, Wood County, and Findlay',
    seoTitle: 'Bowling Green and Findlay AI Websites | Ammunition Media',
    seoDescription: 'Ammunition Media is based in Bowling Green and serves Wood County, Findlay, Perrysburg, and North Baltimore with custom-coded AI websites, streaming advertising, and AI search visibility.',
    heroTitle: 'Bowling Green, Wood County,',
    heroAccent: 'and Findlay',
    heroSubtitle: 'Bowling Green, Perrysburg, North Baltimore, and Findlay',
    heroDescription: 'Home-base coverage for Wood County and Hancock County organizations that sell locally and still compete for attention across Northwest Ohio.',
    introLabel: 'Wood County and Hancock County',
    introTitle: 'County seats, a university town,',
    introAccent: 'and a manufacturing hub',
    introParagraphs: [
      'Ammunition Media is based in Bowling Green. That does not make every campaign a campus campaign. Wood County includes a university community, a growing Perrysburg suburb, and smaller towns such as North Baltimore. Findlay, in Hancock County, has its own employer base and buyer patterns.',
      'This page is for organizations that need to be understood in those places: local service firms, regional employers, healthcare providers, and B2B companies that sell into plants, offices, and households.',
      'Mail for the agency goes to P.O. Box 1271 in Bowling Green. Consultations happen by phone, video, or arranged meeting. The mailing address is not a walk-in storefront.',
    ],
    communities: ['Bowling Green', 'Perrysburg', 'North Baltimore', 'Findlay'],
    industryTitle: 'Work that fits',
    industryAccent: 'this corridor',
    industries: [
      {
        title: 'Education-adjacent and local services',
        description: 'Bowling Green organizations often serve students, staff, families, and year-round residents. Messaging has to work for more than one of those groups.',
      },
      {
        title: 'Findlay employers and suppliers',
        description: 'Findlay companies and the firms that sell to them often need B2B reach, recruiting support, or a website that explains specialized services without jargon walls.',
      },
      {
        title: 'Healthcare and family services',
        description: 'Wood County and Findlay households look for nearby care, home services, and professional help. Geography and trust both matter.',
      },
      {
        title: 'Perrysburg growth businesses',
        description: 'Perrysburg firms often sell into both Wood County and the Toledo metro. Plans should say which side of that line the offer actually covers.',
      },
    ],
    buyerTitle: 'What local buyers',
    buyerAccent: 'need to see',
    buyerParagraphs: [
      'People in Bowling Green, North Baltimore, and Findlay often want a provider who understands the town, not a generic Ohio pitch. Perrysburg buyers may compare Toledo options in the same search.',
      'A useful site names the communities, explains the offer, and makes the next step obvious. Streaming ads can introduce the brand. The website has to finish the explanation.',
      'If AI tools are asked for a provider in Findlay or Bowling Green, they need crawlable pages that state those places in ordinary language.',
    ],
    aiWebsitesLabel: 'AI websites',
    aiWebsitesTitle: 'AI websites for Bowling Green and Findlay businesses',
    aiWebsitesParagraphs: [
      'Ammunition Media is based in Bowling Green and builds custom-coded AI websites for Bowling Green, Perrysburg, North Baltimore, and Findlay businesses. Request a free quote on the form. Or call 419-494-8450.',
      'Mail goes to P.O. Box 1271, Bowling Green, Ohio 43402. The mailing address is not a walk-in storefront. Call 419-494-8450 to talk through a site for Wood County or Findlay.',
    ],
    aiWebsitesLinkLabel: 'AI-optimized websites for U.S. businesses',
    aiWebsiteCityLinks: [
      { href: '/ai-websites/bowling-green/', label: 'AI websites for Bowling Green businesses' },
      { href: '/ai-websites/perrysburg/', label: 'AI websites for Perrysburg businesses' },
    ],
    faqs: [
      {
        question: 'Who builds AI websites in Bowling Green?',
        answer: 'Ammunition Media, based in Bowling Green, Ohio, builds custom-coded AI websites for Bowling Green, Perrysburg, North Baltimore, and Findlay businesses. Request a free quote on the form. Or call 419-494-8450. Mail: P.O. Box 1271, Bowling Green, Ohio 43402.',
      },
      {
        question: 'Is Ammunition Media a Bowling Green agency?',
        answer: 'Yes. The agency is based in Bowling Green, Ohio, with mailing address P.O. Box 1271, Bowling Green, Ohio 43402. Ammunition Media serves Wood County, Findlay, the Toledo area, and clients nationwide.',
      },
      {
        question: 'Do you treat Findlay as part of Wood County?',
        answer: 'No. Findlay is in Hancock County. It is grouped with this page because many Wood County and Findlay organizations share regional media and search patterns, while keeping the county facts accurate.',
      },
      {
        question: 'Can a small North Baltimore business use the same services as a Findlay firm?',
        answer: 'The channels can be similar. The geography, offer, and budget should match the towns you actually serve. A metro-wide plan is not recommended if the business only covers one community.',
      },
      {
        question: 'Do you offer AI website work as well as advertising?',
        answer: 'Yes. AI search visibility audits and custom-coded AI websites are separate from media buying. Some organizations start with one. Others need both.',
      },
    ],
    serviceName: 'Bowling Green, Wood County, and Findlay Advertising',
    serviceDescription: 'Streaming advertising and AI search visibility for organizations in Bowling Green, Perrysburg, North Baltimore, and Findlay.',
    relatedServices: [
      { href: '/ai-websites/', label: 'AI Websites', description: 'Custom-coded sites that state services and locations clearly.' },
      { href: '/geo-website/', label: 'AI Search Visibility', description: 'Audit an existing site before a rewrite or rebuild.' },
      { href: '/industries/automotive/', label: 'Automotive', description: 'Reach for auto intenders and related local businesses.' },
      { href: '/ai-websites/bowling-green/', label: 'AI Websites in Bowling Green', description: 'City page for custom-coded AI websites for Bowling Green businesses.' },
      { href: '/ai-websites/perrysburg/', label: 'AI Websites in Perrysburg', description: 'City page for custom-coded AI websites for Perrysburg businesses.' },
    ],
  },
  {
    slug: 'west-northwest-ohio',
    path: '/service-areas/west-northwest-ohio/',
    navLabel: 'West and Rural Northwest Ohio',
    title: 'West and Rural Northwest Ohio',
    seoTitle: 'West Northwest Ohio AI Websites | Ammunition Media',
    seoDescription: 'Ammunition Media serves Defiance, Napoleon, Wauseon, Delta, Swanton, Archbold, Stryker, and Ottawa with custom-coded AI websites, streaming advertising, and AI search visibility.',
    heroTitle: 'West and Rural',
    heroAccent: 'Northwest Ohio',
    heroSubtitle: 'Defiance, Napoleon, Wauseon, Delta, Swanton, Archbold, Stryker, and Ottawa',
    heroDescription: 'County-seat and small-town coverage for organizations that serve western Northwest Ohio without a Toledo-only message.',
    introLabel: 'Defiance, Henry, Fulton, Williams, and Putnam counties',
    introTitle: 'Smaller markets still need',
    introAccent: 'clear local facts',
    introParagraphs: [
      'West and rural Northwest Ohio is a set of county seats and smaller communities, not a leftover Toledo suburb list. Defiance, Napoleon, Wauseon, and Ottawa each have their own employers, schools, and shopping patterns. Stryker, Delta, Swanton, and Archbold are smaller still, and buyers there notice when a website never names their town.',
      'Swanton is primarily in Fulton County and also spans into Lucas County. Plans and pages should not force it into a single label if the business serves both sides.',
      'These markets often reward precise geography. A campaign that blankets all of Northwest Ohio can waste spend if the business only serves two counties. A website that only says "Northwest Ohio" can be too vague for a buyer in Stryker or Archbold.',
    ],
    communities: ['Defiance', 'Napoleon', 'Wauseon', 'Delta', 'Swanton', 'Archbold', 'Stryker', 'Ottawa'],
    industryTitle: 'Typical local',
    industryAccent: 'business contexts',
    industries: [
      {
        title: 'Agriculture and agribusiness suppliers',
        description: 'Equipment, inputs, and rural services often sell across county lines. The site should say which counties and towns the business actually covers.',
      },
      {
        title: 'Small manufacturing and trades',
        description: 'Shops in Archbold, Napoleon, Defiance, and nearby towns often sell to other businesses. Buyers may search by town or county before they call.',
      },
      {
        title: 'Healthcare and community services',
        description: 'Clinics, senior services, and local practices need trust and proximity. Naming the towns served is more useful than a broad regional slogan.',
      },
      {
        title: 'Main Street retail and home services',
        description: 'Wauseon, Ottawa, and similar communities support local retail and home services that depend on nearby households, not a statewide audience.',
      },
    ],
    buyerTitle: 'How rural and county-seat',
    buyerAccent: 'buyers look for help',
    buyerParagraphs: [
      'A buyer in Defiance or Ottawa may start with a town name, a county name, or a plain question such as who serves this area. If the website never uses those names, the business is harder to match.',
      'Streaming and audio can still work in smaller markets when the geography is honest. The creative should not pretend the company is a Toledo storefront if the work happens in Fulton or Williams County.',
      'The copy stays specific: town names, county names, and a phone number that rings.',
    ],
    aiWebsitesLabel: 'AI websites',
    aiWebsitesTitle: 'AI websites for west Northwest Ohio businesses',
    aiWebsitesParagraphs: [
      'Defiance, Napoleon, Wauseon, Delta, Swanton, Archbold, Stryker, and Ottawa businesses need pages that name the town, not only Northwest Ohio. Ammunition Media builds custom-coded AI websites for those communities. Request a free quote on the form. Or call 419-494-8450.',
      'The agency is based in Bowling Green and serves this western cluster as part of the current 30-community local focus. Call 419-494-8450 to talk through a site that matches the towns you cover.',
    ],
    aiWebsitesLinkLabel: 'AI website design for U.S. businesses',
    faqs: [
      {
        question: 'Do you build AI websites for Defiance and Napoleon businesses?',
        answer: 'Yes. Ammunition Media builds custom-coded AI websites for Defiance, Napoleon, Wauseon, Delta, Swanton, Archbold, Stryker, and Ottawa businesses. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Do you serve Stryker, Ohio?',
        answer: 'Yes. Stryker is in Williams County and is part of this west Northwest Ohio cluster. The spelling is Stryker.',
      },
      {
        question: 'Is Swanton treated as Lucas County or Fulton County?',
        answer: 'Swanton is primarily in Fulton County and also spans into Lucas County. It is listed with the Fulton County communities and the Lucas overlap is noted.',
      },
      {
        question: 'Can a business that only serves two of these towns still work with you?',
        answer: 'Yes. The media footprint and website copy should match the towns you serve. This page describes the cluster. It does not require every client to cover every town on the list.',
      },
      {
        question: 'Are these pages doorway pages for each town?',
        answer: 'No. Ammunition Media publishes one hub and five regional cluster pages. A thin page is not created for every community name.',
      },
      {
        question: 'How can a rural business improve AI search visibility?',
        answer: 'State the business name, services, towns, and phone number in crawlable copy. Then review schema, headings, and internal links. The AI search audit guide walks through that checklist.',
      },
    ],
    serviceName: 'West and Rural Northwest Ohio Advertising',
    serviceDescription: 'Streaming advertising and AI search visibility for Defiance, Napoleon, Wauseon, Delta, Swanton, Archbold, Stryker, and Ottawa.',
    relatedServices: [
      { href: '/services/streaming-audio/', label: 'Streaming Audio', description: 'Audio plans that can follow listeners across smaller markets.' },
      { href: '/services/addressable-display/', label: 'Addressable Display', description: 'Display support planned around defined audiences and geography.' },
      { href: '/insights/ai-search-website-audit-guide/', label: 'AI Search Audit Guide', description: 'A practical checklist for crawlability, schema, and citable copy.' },
    ],
  },
  {
    slug: 'fremont-tiffin-fostoria-carey-lima',
    path: '/service-areas/fremont-tiffin-fostoria-carey-lima/',
    navLabel: 'Fremont, Fostoria, Tiffin, Carey, and Lima',
    title: 'Fremont, Fostoria, Tiffin, Carey, and Lima Corridor',
    seoTitle: 'Fremont and Sandusky AI Websites | Ammunition Media',
    seoDescription: 'Ammunition Media serves Fremont, Sandusky, Fostoria, Tiffin, Carey, and Lima with custom-coded AI websites, programmatic streaming advertising, and AI search visibility.',
    heroTitle: 'Fremont to Lima',
    heroAccent: 'Corridor',
    heroSubtitle: 'Fremont, Sandusky, Fostoria, Tiffin, Carey, and Lima',
    heroDescription: 'Eastern and southern Northwest Ohio coverage for organizations that sit outside the Toledo suburb story, including Sandusky.',
    introLabel: 'Sandusky, Seneca, Wyandot, and Allen counties',
    introTitle: 'A corridor of county seats',
    introAccent: 'and a larger Lima market',
    introParagraphs: [
      'Fremont, Tiffin, Fostoria, Carey, and Lima are often skipped when a plan only talks about Toledo and Bowling Green. They should not be. Fremont is the Sandusky County seat. Tiffin anchors Seneca County. Carey is a smaller Wyandot County community. Lima is the Allen County market with a wider retail and healthcare draw.',
      'Sandusky, Ohio, sits on Lake Erie in Erie County, next to this Fremont corridor. Businesses that serve Sandusky should name Sandusky on the website, even when the rest of the plan is grouped with Fremont and nearby towns.',
      'Fostoria spans Seneca, Hancock, and Wood counties. A Fostoria business may draw customers from more than one county, so the website and media geography should say that plainly.',
      'This cluster is for organizations that need to be found in these communities, including Sandusky, whether they are local firms or regional companies covering the corridor.',
    ],
    communities: ['Fremont', 'Fostoria', 'Tiffin', 'Carey', 'Lima'],
    industryTitle: 'Industries that',
    industryAccent: 'fit this corridor',
    industries: [
      {
        title: 'Lima healthcare and retail',
        description: 'Lima draws patients and shoppers from surrounding towns. Providers and retailers often need both local trust and a clear service area.',
      },
      {
        title: 'Manufacturing in Fremont, Tiffin, and Fostoria',
        description: 'These communities include plants and suppliers. B2B firms benefit from pages that explain capabilities without hiding the locations they serve.',
      },
      {
        title: 'County-seat professional services',
        description: 'Legal, financial, and civic-adjacent services in Fremont and Tiffin compete on reputation. Citable facts matter as much as ads.',
      },
      {
        title: 'Carey and smaller-town services',
        description: 'Carey businesses often serve a tight local radius. Copy should name Carey and nearby towns instead of only saying Northwest Ohio.',
      },
    ],
    buyerTitle: 'Buyer context along',
    buyerAccent: 'the corridor',
    buyerParagraphs: [
      'A Lima household and a Carey household are not the same media problem. Lima has a larger local market. Carey buyers may travel for some services and stay local for others.',
      'Fostoria buyers may live in one county and work in another. If a business serves Fostoria, the site should not imply a single-county limit unless that limit is real.',
      'Media and website language are planned around the actual draw of the business, then the corridor facts stay consistent across pages.',
    ],
    aiWebsitesLabel: 'AI websites',
    aiWebsitesTitle: 'AI websites for Fremont, Sandusky, and Lima businesses',
    aiWebsitesParagraphs: [
      'Fremont, Sandusky, Fostoria, Tiffin, Carey, and Lima businesses need pages that name those communities. Ammunition Media builds custom-coded AI websites for this corridor. Request a free quote on the form. Or call 419-494-8450.',
      'Sandusky is covered on this Fremont corridor page. There is no separate thin town page. The agency is based in Bowling Green. Call 419-494-8450 to talk through a site for Fremont, Sandusky, or Lima.',
    ],
    aiWebsitesLinkLabel: 'AI search optimized websites for U.S. businesses',
    faqs: [
      {
        question: 'Do you build AI websites for Fremont and Sandusky businesses?',
        answer: 'Yes. Ammunition Media builds custom-coded AI websites for Fremont, Sandusky, Fostoria, Tiffin, Carey, and Lima businesses. Sandusky is covered on this corridor page. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Why group Lima with Fremont and Tiffin?',
        answer: 'They form an eastern and southern Northwest Ohio corridor that is distinct from Greater Toledo and from the western rural counties. Each town still keeps its own county facts on the hub page.',
      },
      {
        question: 'How do you handle Fostoria spanning three counties?',
        answer: 'Fostoria is listed under Seneca County on the hub, and the city spans Seneca, Hancock, and Wood counties. Campaign geography should follow the customers you serve.',
      },
      {
        question: 'Can Lima campaigns stay inside Allen County?',
        answer: 'Yes, if that matches the business. Some Lima organizations also serve nearby towns. The plan should follow the real service area.',
      },
      {
        question: 'Do you build a separate page for every town in this corridor?',
        answer: 'No. This cluster page covers Fremont, Fostoria, Tiffin, Carey, and Lima together, with distinct local context. The hub lists every community.',
      },
      {
        question: 'What is the phone number for a consultation?',
        answer: 'Call 419-494-8450 or use the contact form. Mention the towns you serve so the conversation starts with the right geography.',
      },
    ],
    serviceName: 'Fremont, Fostoria, Tiffin, Carey, and Lima Advertising',
    serviceDescription: 'Streaming advertising and AI search visibility for organizations serving Fremont, Fostoria, Tiffin, Carey, and Lima.',
    relatedServices: [
      { href: '/industries/healthcare/', label: 'Healthcare', description: 'Advertising context for providers serving corridor communities.' },
      { href: '/industries/retail-ecommerce/', label: 'Retail and E-Commerce', description: 'Omnichannel planning for local and regional retail.' },
      { href: '/services/ctv-ott/', label: 'CTV and OTT', description: 'Streaming TV plans that can follow household geography.' },
    ],
  },
  {
    slug: 'southeast-michigan',
    path: '/service-areas/southeast-michigan/',
    navLabel: 'Southeast Michigan',
    title: 'Southeast Michigan',
    seoTitle: 'Southeast Michigan AI Websites and Advertising | Ammunition Media',
    seoDescription: 'Ammunition Media serves Temperance, Lambertville, Erie, Bedford Township, Blissfield, Adrian, Tecumseh, and Ottawa Lake with custom-coded AI websites, streaming advertising, and AI search visibility.',
    heroTitle: 'Southeast',
    heroAccent: 'Michigan',
    heroSubtitle: 'Monroe County and Lenawee County communities',
    heroDescription: 'Cross-border coverage for Michigan communities that sit next to the Toledo area and still need Michigan-specific copy.',
    introLabel: 'Monroe County and Lenawee County',
    introTitle: 'Michigan towns with',
    introAccent: 'their own buyer context',
    introParagraphs: [
      'Temperance, Lambertville, Erie, Bedford Township, and Ottawa Lake sit in Monroe County, close to the Ohio line. Blissfield, Adrian, and Tecumseh sit farther into Lenawee County. These are Michigan communities. They are not Toledo neighborhoods with a different ZIP code.',
      'Some households commute toward Toledo. Others live, work, and shop in Adrian, Tecumseh, or Monroe County towns. A website that only says Northwest Ohio can miss Michigan buyers who search by township or city name.',
      'Ammunition Media serves these eight communities as part of the current regional focus, alongside Northwest Ohio and clients nationwide.',
    ],
    communities: ['Temperance', 'Lambertville', 'Erie', 'Bedford Township', 'Blissfield', 'Adrian', 'Tecumseh', 'Ottawa Lake'],
    industryTitle: 'Local contexts in',
    industryAccent: 'Monroe and Lenawee',
    industries: [
      {
        title: 'Bedford Township and border communities',
        description: 'Bedford Township, Temperance, and Lambertville include households that may compare Ohio and Michigan providers. Pages should name the Michigan communities clearly.',
      },
      {
        title: 'Adrian and Tecumseh employers and services',
        description: 'Adrian and Tecumseh have their own civic, education, healthcare, and employer base. Copy should not treat them as Toledo suburbs.',
      },
      {
        title: 'Agriculture and small-town services',
        description: 'Blissfield, Erie, and Ottawa Lake include rural and small-town businesses that need honest geography and a reachable phone number.',
      },
      {
        title: 'Cross-border professional services',
        description: 'Some firms serve both Southeast Michigan and the Toledo area. The site should list both sides instead of implying a single-state footprint.',
      },
    ],
    buyerTitle: 'How Michigan buyers',
    buyerAccent: 'read local pages',
    buyerParagraphs: [
      'A person in Bedford Township may ask for a provider near Temperance or Lambertville. A person in Adrian may never use the word Toledo. Both searches are local, and they are not interchangeable.',
      'Streaming ads can be planned across the state line when the offer truly covers both sides. The landing page still has to name the Michigan communities.',
      'Michigan spellings and township names stay exact, including Bedford Township and Ottawa Lake.',
    ],
    aiWebsitesLabel: 'AI websites',
    aiWebsitesTitle: 'AI websites for Southeast Michigan businesses',
    aiWebsitesParagraphs: [
      'Temperance, Lambertville, Erie, Bedford Township, Blissfield, Adrian, Tecumseh, and Ottawa Lake businesses need pages that name the Michigan community. Ammunition Media builds custom-coded AI websites for those towns. Request a free quote on the form. Or call 419-494-8450.',
      'The agency is based in Bowling Green, Ohio, and serves these eight Southeast Michigan communities as part of the current 30-community local focus. Call 419-494-8450 to talk through a Michigan site.',
    ],
    aiWebsitesLinkLabel: 'AI website agency for U.S. businesses',
    faqs: [
      {
        question: 'Do you build AI websites for Southeast Michigan businesses?',
        answer: 'Yes. Ammunition Media builds custom-coded AI websites for Temperance, Lambertville, Erie, Bedford Township, Blissfield, Adrian, Tecumseh, and Ottawa Lake. The agency is based in Bowling Green, Ohio. Request a free quote on the form. Or call 419-494-8450.',
      },
      {
        question: 'Do you serve Bedford Township, Michigan?',
        answer: 'Yes. Bedford Township is in Monroe County and is one of the eight Southeast Michigan communities on this page. The full name Bedford Township is used.',
      },
      {
        question: 'Are Temperance and Lambertville treated as Ohio towns?',
        answer: 'No. Temperance and Lambertville are in Monroe County, Michigan. Some residents commute toward Toledo, and the communities remain Michigan places.',
      },
      {
        question: 'Can a Michigan business hire you if the agency is based in Ohio?',
        answer: 'Yes. Ammunition Media is based in Bowling Green, Ohio, and serves Southeast Michigan communities listed here, plus clients nationwide.',
      },
      {
        question: 'Should a cross-border business list both Ohio and Michigan towns?',
        answer: 'Yes, if that is accurate. Name the communities you serve. Do not rely on a vague regional phrase if buyers search by town or township.',
      },
      {
        question: 'Where can I see the full community list?',
        answer: 'The service areas hub lists all 30 Northwest Ohio and Southeast Michigan communities, grouped by county, plus the nationwide service note.',
      },
    ],
    serviceName: 'Southeast Michigan Advertising and AI Search Visibility',
    serviceDescription: 'Streaming advertising and AI search visibility for Temperance, Lambertville, Erie, Bedford Township, Blissfield, Adrian, Tecumseh, and Ottawa Lake.',
    relatedServices: [
      { href: '/service-areas/', label: 'All Service Areas', description: 'The full 30-community hub for Northwest Ohio and Southeast Michigan.' },
      { href: '/white-label/', label: 'White-Label Access', description: 'Programmatic support for agencies that keep the client relationship.' },
      { href: '/contact/', label: 'Contact', description: 'Call or send a note about the Michigan towns you serve.' },
    ],
  },
];

export function getCluster(slug: string): ClusterPage {
  const cluster = clusters.find((item) => item.slug === slug);
  if (!cluster) {
    throw new Error(`Unknown service area cluster: ${slug}`);
  }
  return cluster;
}

export function areaServedSchema() {
  return [
    { '@type': 'Country', name: 'United States' },
    ...countyGroups.map((group) => ({
      '@type': 'AdministrativeArea',
      name: `${group.county}, ${group.state}`,
      containsPlace: group.communities.map((community) => ({
        '@type': community.name === 'Bedford Township' ? 'AdministrativeArea' : 'City',
        name: community.name,
        addressRegion: community.state,
        addressCountry: 'US',
      })),
    })),
  ];
}
