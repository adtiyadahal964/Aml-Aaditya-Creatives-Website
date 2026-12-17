import { studioHomepage } from './studio-home.mjs';
import { access, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep } from 'node:path';

const out = new URL('./dist/', import.meta.url);
const siteOrigin = 'https://www.aadityadahal1.com.np';
const identityStructuredData = JSON.stringify({
  '@context':'https://schema.org',
  '@graph':[
    {'@type':'Person','@id':`${siteOrigin}/#aaditya-dahal`,name:'Aaditya Dahal',url:`${siteOrigin}/`,jobTitle:'AI-Powered Digital Marketer and Digital Marketing Consultant',description:'Aaditya Dahal is the person behind Aaditya Creatives, developing practical AI-integrated digital marketing and consulting for businesses.',image:`${siteOrigin}/about-portrait-orange.png`,worksFor:{'@id':`${siteOrigin}/#aaditya-creatives`},sameAs:['https://www.linkedin.com/in/aadityadahal/','https://www.instagram.com/aaditya_creatives1/','https://www.facebook.com/aditya.dahal.984','https://www.youtube.com/@Aditya16362']},
    {'@type':'ProfessionalService','@id':`${siteOrigin}/#aaditya-creatives`,name:'Aaditya Creatives',url:`${siteOrigin}/`,description:'AI-integrated digital marketing services and consulting for small and medium-sized businesses in Nepal, including Kathmandu Valley.',founder:{'@id':`${siteOrigin}/#aaditya-dahal`},areaServed:[{'@type':'Country','name':'Nepal'},{'@type':'Place','name':'Kathmandu Valley'}],sameAs:['https://www.linkedin.com/in/aadityadahal/','https://www.instagram.com/aaditya_creatives1/','https://www.facebook.com/aditya.dahal.984','https://www.youtube.com/@Aditya16362']},
    {'@type':'WebSite','@id':`${siteOrigin}/#website`,url:`${siteOrigin}/`,name:'Aaditya Creatives',publisher:{'@id':`${siteOrigin}/#aaditya-creatives`},about:{'@id':`${siteOrigin}/#aaditya-dahal`}}
  ]
}).replaceAll('<','\\u003c');
await mkdir(out, { recursive: true });

const nav = [
  ['Home', '/'], ['About Me', '/about/'], ['Services', '/services/'],
  ['Blog', '/blog/'], ['Contact', '/contact/']
];
const servicesData = [
  {id:'ai-marketing',slug:'ai-powered-digital-marketing',n:'01',tag:'AI-POWERED MARKETING',name:'AI-Powered Digital Marketing',short:'Use practical AI tools and a clear marketing strategy to understand your audience, improve your marketing, and work more efficiently.',intro:'Marketing can take a lot of time, especially when you are running a business without a dedicated marketing team. AI-powered digital marketing can help make research, planning, content creation, and everyday marketing tasks more efficient.',what:'AI-powered digital marketing combines useful AI tools with practical marketing strategy. AI can support the work, but every recommendation should still be based on your business, audience, goals, and available resources.',problems:['You do not have a clear marketing plan.','Marketing tasks take too much time.','You are unsure which AI tools are useful.','Your content and marketing activities are inconsistent.','You have information but find it difficult to turn it into action.'],help:'I first look at your business, customers, current marketing, and challenges. I then identify where AI and digital marketing tools may help you research, plan, create, organize, and improve your marketing work.',includes:['Review of your current marketing','Audience and competitor research','Marketing plan recommendations','AI tool recommendations','Content planning support','Practical AI-assisted workflows','Campaign and channel recommendations'],closing:'The goal is to give your business a clearer marketing direction and help you use AI in a practical, manageable way.',icon:'spark'},
  {id:'paid-advertising',slug:'paid-advertising',n:'02',tag:'PAID ADVERTISING',name:'Paid Advertising',short:'Reach potential customers through focused paid advertising campaigns built around your audience, offer, budget, and business goals.',intro:'Paid advertising helps businesses reach potential customers by placing focused advertisements on suitable online platforms. This service focuses on matching the campaign goal, audience, message, creative content, and budget.',what:'Paid advertising connects a clear campaign objective with the people you want to reach, the message they see, and the page or action that follows. Suitable campaigns may include Facebook and Instagram advertising.',problems:['You are not reaching enough potential customers.','Your audience targeting is unclear.','Advertising does not have a clear objective.','Campaign messages are weak or unfocused.','Campaign performance is difficult to understand.'],help:'A structured paid advertising approach connects the campaign goal, target audience, offer, message, creative content, budget, and destination. This gives each campaign a clearer purpose and makes performance easier to review.',includes:['Campaign objective planning','Audience research','Offer and message development','Advertising copy','Creative direction','Campaign structure','Landing-page recommendations','Performance review'],closing:'Every paid campaign should be based on your business goal, available budget, and the customers you want to reach.',icon:'target'},
  {id:'content-marketing',slug:'content-marketing',n:'03',tag:'CONTENT MARKETING',name:'Content Marketing',short:'Plan and create useful content that communicates your value, builds trust, and keeps your business visible to potential customers.',intro:'Posting content without a plan can consume time without helping potential customers understand your business.',what:'Content marketing means creating useful information that answers customer questions, explains your services, and helps people understand why your business may be right for them.',problems:['You do not know what to post.','Your content is inconsistent.','Your message is unclear.','People see your business but do not understand its value.','Your content is not connected to a business goal.'],help:'A clear content plan gives your business useful topics, consistent messages, suitable formats, and a regular publishing direction. It helps every piece of content serve a purpose.',includes:['Content topic research','Content pillars','Content calendar planning','Post and article ideas','Caption and message development','Website content recommendations','AI-assisted content workflows','Calls to action'],closing:'Useful and consistent content can help your business remain visible, communicate clearly, and build trust over time.',icon:'content'},
  {id:'email-marketing-and-lead-generation',slug:'email-marketing-and-lead-generation',n:'04',tag:'EMAIL MARKETING AND LEAD GENERATION',name:'Email Marketing and Lead Generation',short:'Create a clearer process for capturing interest, collecting enquiries, and following up through useful email communication.',intro:'Generating interest is only the beginning. Businesses also need a clear way to collect enquiries, communicate with potential customers, and follow up with people who are not ready to make an immediate decision.',what:'Email marketing and lead generation connect the process of attracting potential customers, capturing their information, and continuing the conversation through useful and focused email communication.',problems:['Website visitors are not becoming enquiries.','Potential customers have no clear next step.','Leads are not followed up consistently.','Email communication is irregular.','Forms are too long or confusing.','The business depends too much on social media.'],help:'A connected approach brings together the offer, lead-capture journey, forms, landing pages, calls to action, and email follow-up so interested people have a clear next step and useful communication after they enquire.',includes:['Lead offer planning','Lead-capture forms','Landing-page recommendations','Welcome emails','Lead follow-up sequences','Newsletter planning','Email campaign copy','Calls to action','Basic conversion tracking recommendations'],closing:'The goal is to create a clearer journey from initial interest to a business enquiry and maintain useful communication without guaranteeing a specific number of leads, sales, or email results.',icon:'mail-funnel'},
  {id:'websites-landing-pages',slug:'websites-landing-pages',n:'05',tag:'WEBSITES &amp; LANDING PAGES',name:'Websites &amp; Landing Pages',short:'Present your business clearly with responsive websites and focused landing pages designed to guide visitors toward taking action.',intro:'A confusing, outdated, or poorly structured website can make potential customers leave before they understand what your business offers.',what:'A business website explains who you are, what you offer, and how visitors can contact you. A landing page focuses on one offer or campaign and guides visitors toward one clear action.',problems:['Visitors do not understand what your business offers.','Your website is difficult to use on mobile devices.','Important information is hard to find.','Your pages do not contain clear calls to action.','Advertising traffic is being sent to an unfocused page.','Visitors are not becoming enquiries.'],help:'A clear page structure, simple message, responsive layout, and focused call to action can help visitors find the information they need and decide what to do next.',includes:['Website structure planning','Landing-page planning','Content hierarchy','Responsive page design','Calls to action','Contact and lead forms','Conversion-focused sections','Basic SEO structure','Analytics and tracking preparation'],closing:'The goal is to create a clear online experience that presents your business professionally and guides visitors toward a useful next step.',icon:'window'},
  {id:'seo',slug:'seo',n:'06',tag:'SEO',name:'SEO',pageName:'Search Engine Optimization',short:'Improve your website’s visibility in search results through clearer content, stronger page structure, and practical search optimization.',intro:'A website cannot support your business if potential customers struggle to find it or search engines cannot clearly understand its pages.',what:'SEO improves the structure, content, and relevance of a website so search engines can better understand it and people can more easily discover useful pages.',problems:['Your website receives little search traffic.','Page titles and descriptions are unclear.','Website content does not match what customers search for.','Important services do not have focused pages.','The website structure is difficult to understand.','Useful content is missing.'],help:'SEO starts by understanding what potential customers search for and then improving the website’s pages, content, headings, links, and technical basics.',includes:['Keyword and topic research','Page-title recommendations','Meta-description recommendations','Heading and content structure','On-page SEO','Internal linking','Service-page recommendations','Blog topic planning','Basic technical review'],closing:'SEO is a long-term process that can improve how clearly your website communicates with both people and search engines. Specific rankings cannot be guaranteed.',icon:'search'}
];

const serviceSummaryCopy = {
  'ai-powered-digital-marketing': {
    intro:'Use practical AI tools with a clear marketing strategy to improve planning, understand your audience, and make everyday marketing work more efficient.',
    what:'AI-powered digital marketing combines practical marketing methods with useful AI tools for research, planning, content development, audience understanding, and repetitive tasks.',
    help:'It can help organize ideas, speed up research, improve content planning, and identify practical opportunities based on your business and customers.',
    purpose:'The purpose is to help your business use AI responsibly while building a clearer and more manageable marketing direction.'
  },
  'paid-advertising': {
    intro:'Reach potential customers through focused paid campaigns built around your audience, offer, campaign goal, and available budget.',
    what:'Paid advertising places focused advertisements in front of selected online audiences, including suitable campaigns on Facebook and Instagram.',
    help:'It can help your business reach relevant people, promote an offer, generate interest, and understand which audiences and messages respond more effectively.',
    purpose:'The purpose is to create advertising campaigns with a clear objective, audience, message, creative direction, and next step.',
    detailWhat:'Facebook Ads management connects campaign objectives with audiences, ad creative, offers, and relevant landing pages or lead forms. Campaigns may support enquiries, awareness, leads, or sales depending on the business goal.',
    detailHelp:'For businesses in Nepal, Facebook and Instagram campaigns can be planned around relevant audiences and a practical budget. Performance should be reviewed using suitable measures such as qualified enquiries, cost per result, and landing-page actions; outcomes are not guaranteed.',
    process:['Agree the objective, audience, offer, budget, and measurement approach.','Plan campaign structure, creative messages, and the landing page or lead form.','Review campaign evidence and adjust focused elements where useful.'],
    suitable:['Small and medium businesses considering Facebook or Instagram advertising','Businesses with a clear offer and a workable enquiry process','Owners who want a structured approach to campaign planning'],
    benefits:['Clearer connection between campaign goals and creative','A more relevant destination for ad traffic','Practical review of campaign performance'],
    faqs:[['How do Facebook Ads help small businesses?','They can help a business reach selected audiences and test a relevant offer. Results depend on the offer, audience, creative, budget, destination, and follow-up.'],['What is Facebook Ads management?','It is the planning, setup, monitoring, and review of campaigns, including objectives, audiences, creatives, budget, and destinations.'],['Are Facebook Ads suitable for small businesses in Nepal?','They may be suitable when the intended audience uses the platform and the business can respond to enquiries and fund a considered test.'],['What is the difference between Facebook Ads and boosted posts?','Boosting promotes an existing post with simplified controls. Ads Manager offers more campaign objectives, audience options, placements, and reporting.'],['What is needed before a campaign starts?','A clear goal, audience, offer, budget, creative materials, landing page or lead form, and a way to review enquiries.'],['Can Meta Ads generate enquiries?','Lead campaigns can invite people to submit a form or visit a page. Lead quality and volume vary, so follow-up and measurement matter.']]
  },
  'content-marketing': {
    intro:'Create useful content that explains your value, answers customer questions, and keeps your business visible to the right audience.',
    what:'Content marketing involves planning and creating useful social content, articles, website copy, and educational information for your audience.',
    help:'It can improve communication, answer customer questions, build familiarity, and give potential customers a reason to continue engaging with your business.',
    purpose:'The purpose is to create consistent content that supports a clear marketing and business goal.'
  },
  'email-marketing-and-lead-generation': {
    intro:'Capture interest, communicate with potential customers, and follow up through clear lead-generation and email-marketing activities.',
    what:'Lead generation captures interest from potential customers, while email marketing continues the conversation through welcome messages, follow-ups, newsletters, and campaigns.',
    help:'It can help turn website or campaign interest into enquiries and keep your business connected with people who are not ready to act immediately.',
    purpose:'The purpose is to connect lead capture and follow-up so interested people receive a clear next step and useful communication.'
  },
  'websites-landing-pages': {
    intro:'Present your business clearly through responsive websites and focused landing pages designed around a meaningful visitor action.',
    what:'A business website explains who you are and what you offer. A landing page focuses on one service, campaign, offer, or conversion goal.',
    help:'It can help visitors understand your business, find important information, trust your presentation, and take a clear next step.',
    purpose:'The purpose is to create a professional online experience that communicates clearly and supports enquiries or consultation bookings.'
  },
  'seo': {
    intro:'Improve how clearly search engines and potential customers understand the content, structure, and purpose of your website.',
    what:'SEO improves website content, headings, metadata, internal links, and technical basics so search engines can understand the site more effectively.',
    help:'It can make important pages easier to discover and connect website content with the topics potential customers search for.',
    purpose:'The purpose is to create a stronger foundation for long-term search visibility without promising specific rankings or traffic.',
    detailWhat:'SEO services can include keyword research and mapping, page titles and descriptions, headings, useful content, descriptive image alt text, internal links, crawlability, indexability, canonical URLs, XML sitemaps, robots.txt, structured data, mobile usability, and performance considerations.',
    detailHelp:'For Nepal businesses, local SEO can improve the clarity of location-relevant service information and business details. Where applicable and authorized, support may include recommendations for a Google Business Profile. No address or ranking is assumed, and search visibility takes time.',
    process:['Review key pages, customer search topics, and available Search Console information.','Map relevant phrases to pages and prioritize on-page, local, and technical improvements.','Implement or document changes and review impressions, clicks, queries, and page performance over time.'],
    suitable:['Small businesses improving organic discovery in Nepal','Businesses needing clearer service pages or local search information','Owners seeking practical on-page SEO and technical recommendations'],
    benefits:['More relevant page topics and metadata','Clearer connections between service pages and customer searches','An actionable foundation for continued SEO improvement'],
    faqs:[['What are SEO services?','SEO services improve page content, structure, and technical accessibility so people and search engines can better understand a website.'],['Why does a small business need SEO?','Useful SEO can help potential customers discover relevant pages through organic search. It does not guarantee rankings or enquiries.'],['How does local SEO help businesses in Nepal?','Local SEO organizes location-relevant service information and accurate business details so nearby searchers can understand what a business offers.'],['What is the difference between on-page and technical SEO?','On-page SEO improves content and page elements. Technical SEO addresses crawlability, indexability, canonicalization, structured data, mobile usability, and related site foundations.'],['How long does SEO take to show progress?','Timing varies with competition, site condition, content, and search demand. Search performance should be reviewed over time.'],['What does an SEO consultant do?','An SEO consultant reviews a website and search goals, prioritizes improvements, and may implement or guide changes within the agreed scope.'],['Can SEO help a small business generate enquiries?','Relevant organic visits may lead to enquiries when pages answer customer needs and provide a clear next step; no specific outcome is guaranteed.']]
  }
};

const serviceDetailExtras = {
  'ai-powered-digital-marketing': {
    detailWhat:'This service begins with the marketing work your business already does. The aim is to identify where AI can save time or make a task clearer without replacing business judgment. That may include organizing research, shaping a content brief, comparing ideas, documenting a repeatable workflow, or preparing a first draft for human review.',
    detailHelp:'A practical setup gives each tool a defined role and keeps the final decisions with you. Recommendations consider the information you can provide, the time available, the people responsible for the work, and the channels that matter to your audience.',
    process:['Review your goals, audience, current channels, and recurring marketing tasks.','Identify useful AI-supported opportunities and the information each workflow needs.','Create a manageable plan, test the process, and document clear review steps.'],
    suitable:['Owners managing marketing without a large internal team','Businesses with useful ideas but an inconsistent process','Teams that want to explore AI with clear human review'],
    benefits:['A clearer weekly marketing workflow','More organized research and planning','Practical guidance on where AI is useful and where careful human judgment is required'],
    faqs:[['Do I need experience with AI tools?','No. The recommendations can start with simple tools and workflows that match your current confidence and resources.'],['Will AI create all of my marketing?','No. AI can support selected tasks, while your knowledge, review, brand voice, and business decisions remain central.'],['Can the approach work with my existing tools?','Where practical, the plan can build around tools you already use so the workflow remains manageable.']]
  },
  'paid-advertising': {
    detailWhat:'Meta Ads services connect a defined audience with a focused message and a useful destination across Facebook and Instagram. Before a campaign is prepared, the business goal, offer, budget, creative requirements, and next visitor action should be clear.',
    detailHelp:'For businesses in Nepal, Facebook and Instagram (Meta Ads) campaigns can be planned around relevant audiences and a practical budget. The advertisement, landing page, contact method, and follow-up should support the same promise. Results are reviewed as evidence for future decisions, not treated as a guarantee.',
    process:['Clarify the campaign objective, offer, audience, budget, and measurement plan.','Prepare the campaign structure, messages, creative direction, and destination page.','Launch carefully, review available data, and make measured adjustments.'],
    suitable:['Businesses with a clear offer and realistic test budget','Campaigns that need focused reach on suitable social platforms','Owners who want a structured approach to creative, audience, and follow-up'],
    benefits:['A campaign with a defined purpose and audience','Clearer alignment between advertisement and destination page','A practical review process for learning from campaign data'],
    faqs:[['Do you guarantee leads or sales?','No. Advertising performance depends on many factors, including the offer, audience, budget, competition, creative work, website, and follow-up.'],['Is Google Ads included?','Google Ads is not automatically presented as part of this service. Platform recommendations depend on the business and campaign.'],['How much budget do I need?','The suitable budget depends on the audience, platform, campaign period, and learning goal. It should be agreed before launch.']]
  },
  'content-marketing': {
    detailWhat:'Content marketing turns customer questions, business knowledge, and useful ideas into material people can understand. The work may include social posts, articles, educational resources, service-page copy, or email content. Each format should support a purpose rather than filling a publishing schedule.',
    detailHelp:'A content system can reduce the pressure to invent a new topic every day. Clear themes, audience questions, suitable formats, and calls to action create a repeatable direction while leaving room for timely ideas and business updates.',
    process:['Review your audience, offers, existing content, and common customer questions.','Define useful content themes, formats, messages, and a realistic publishing rhythm.','Create or refine content, review audience response, and improve future planning.'],
    suitable:['Businesses that struggle to decide what to publish','Brands whose value is difficult to explain quickly','Owners who want content connected to a clear marketing purpose'],
    benefits:['A more consistent and useful content direction','Clearer messages across marketing channels','A reusable bank of topics based on real customer needs'],
    faqs:[['Which content formats can be included?','The plan may include social content, articles, web copy, email content, or educational material when those formats suit your audience.'],['How often should I publish?','A realistic and consistent rhythm is usually more useful than a demanding schedule that cannot be maintained.'],['Can AI support content creation?','AI may assist research and drafting, but facts, tone, claims, and final quality should always be reviewed.']]
  },
  'email-marketing-and-lead-generation': {
    detailWhat:'Lead generation creates a clear opportunity for an interested person to enquire or share their details. Email marketing supports the next part of the journey with welcome messages, useful follow-ups, newsletters, or focused campaigns. The offer, form, permission, message, and next step need to work together.',
    detailHelp:'A connected journey can reduce missed enquiries and unclear follow-up. The process should collect only useful information, explain what the person will receive, and provide communication that respects their choice and remains relevant to their interest.',
    process:['Map the current enquiry journey and identify where interested visitors lose direction.','Plan the offer, form, confirmation, email sequence, and practical follow-up responsibility.','Prepare the content, test the journey, and review engagement without making outcome guarantees.'],
    suitable:['Businesses receiving interest but following up inconsistently','Websites that need a clearer enquiry or lead-capture route','Owners who want to communicate beyond social media'],
    benefits:['A clearer path from interest to enquiry','More consistent and useful follow-up','Better alignment between forms, landing pages, and email messages'],
    faqs:[['Do you guarantee a number of leads?','No. Lead volume and quality depend on the offer, audience, traffic, competition, page experience, and follow-up.'],['What emails might be included?','Depending on the goal, the work may include a welcome email, a short follow-up sequence, a newsletter plan, or campaign messages.'],['Will the forms collect unnecessary information?','The recommended form should request only the information needed for the next useful step.']]
  },
  'websites-landing-pages': {
    detailWhat:'A business website presents the main information people need across several connected pages. A landing page is narrower and supports one campaign, service, offer, or action. Both should use clear content hierarchy, responsive layouts, accessible controls, and an obvious route to contact or enquire.',
    detailHelp:'Good page planning reduces confusion before visual styling begins. The structure should answer the visitor’s main questions in a sensible order, explain the offer accurately, and make the next action easy to find on mobile and desktop.',
    process:['Clarify the audience, page goal, required content, and visitor action.','Plan the structure, write or organize the content, and create the responsive interface.','Test key pages and forms, review accessibility and performance, and prepare the site for launch.'],
    suitable:['Businesses that need a clear professional online presence','Campaigns that require a focused landing page','Existing sites that are difficult to understand or use on mobile'],
    benefits:['Clearer presentation of services and business information','Responsive pages with focused calls to action','A stronger base for content, advertising, analytics, and future improvements'],
    faqs:[['What is the difference between a website and a landing page?','A website covers the broader business across connected pages. A landing page concentrates on one offer or campaign action.'],['Will the design work on mobile devices?','Responsive behavior is planned and checked so important content and controls remain usable on common screen sizes.'],['Does a new website guarantee enquiries?','No. A website supports communication and conversion, while outcomes also depend on traffic, offer, trust, competition, and follow-up.']]
  },
  'seo': {
    detailWhat:'SEO services and SEO consulting for businesses in Nepal improve how a website is organized and explained. Work may cover page topics, titles, descriptions, headings, internal links, content quality, mobile usability, and technical signals, prioritized for the site and audience.',
    detailHelp:'Local SEO can clarify location-relevant service information for people and search engines. SEO consulting helps prioritize useful improvements based on customer searches and the website’s current structure. Progress takes ongoing review rather than a one-time adjustment.',
    process:['Review the website, important services, audience questions, and current search information.','Prioritize page topics, content, metadata, internal links, and practical technical fixes.','Implement or document improvements and review changes over time using available evidence.'],
    suitable:['Businesses with useful services that are difficult to find online','Websites with unclear page topics or duplicated content','Owners building a long-term foundation for search visibility'],
    benefits:['Clearer service pages and website structure','Content aligned with relevant customer questions','A prioritized foundation for ongoing search improvement'],
    faqs:[['Can you guarantee a first-page ranking?','No. Rankings depend on many changing factors outside any provider’s control, so specific positions cannot be guaranteed.'],['How quickly does SEO work?','Timelines vary by the website, competition, search demand, technical condition, and the work completed. SEO is generally a long-term process.'],['Does SEO include technical work?','The service can include a basic technical review and prioritized recommendations. The implementation scope depends on the website and access available.']]
  }
};

const serviceNavigation = servicesData.map(service => [service.name, `/services/${service.slug}/`]);
const footerServices = servicesData.map(service => [service.name, `/services/${service.slug}/`]);
const socialLinks = [
  {name:'LinkedIn',url:'https://www.linkedin.com/in/aadityadahal/',label:'Visit Aaditya on LinkedIn',icon:'linkedin'},
  {name:'Facebook',url:'https://www.facebook.com/aditya.dahal.984',label:'Visit Aaditya on Facebook',icon:'facebook'},
  {name:'Instagram',url:'https://www.instagram.com/aaditya_creatives1/',label:'Visit Aaditya on Instagram',icon:'instagram'},
  {name:'YouTube',url:'https://www.youtube.com/@Aditya16362',label:'Visit Aaditya on YouTube',icon:'youtube'},
  {name:'WhatsApp',url:'https://wa.me/9779846701009',label:'Contact Aaditya on WhatsApp',icon:'whatsapp'}
];

function icon(name) {
  const icons = {
    spark:'<path d="M12 2l1.5 5.2L19 9l-5.5 1.8L12 16l-1.5-5.2L5 9l5.5-1.8L12 2Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3m10 7h-3M12 22v-3M2 12h3"/>',
    content:'<path d="M6 3h9l3 3v15H6V3Z"/><path d="M15 3v4h4M9 11h6M9 15h6M9 19h4"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    'mail-funnel':'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="m4 6 8 6 8-6M7 18h10l-4 3v1h-2v-1l-4-3Z"/>',
    window:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5M15 9l2-2 2 2 3-3M22 6v4h-4"/>',
    users:'<path d="M4 4h16l-6 7v6l-4 3v-9L4 4Z"/><path d="M8 7h8"/>',
    linkedin:'<path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>',
    facebook:'<path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/>',
    instagram:'<path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>',
    whatsapp:'<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z"/>',
    youtube:'<path d="M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z"/>'
  };
  const isSocialBrand = ['linkedin','facebook','instagram','youtube','whatsapp'].includes(name);
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${isSocialBrand ? 'currentColor' : 'none'}"${isSocialBrand ? '' : ' stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${icons[name] || icons.spark}</svg>`;
}

function socialGroup(className='social-icons') {
  return `<div class="${className}">${socialLinks.map(item=>`<a href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}" title="${item.name}">${icon(item.icon)}<span class="sr-only">${item.label}</span></a>`).join('')}</div>`;
}

function header(active) {
  return `<header class="site-header"><div class="shell header-inner">
    <a class="brand" href="/" aria-label="Aaditya Creatives home"><picture style="display:block;width:100%;height:100%"><source type="image/webp" srcset="/aaditya-logo-600.webp"><img class="brand-logo" src="/aaditya-logo.png" width="1635" height="577" alt="Aaditya Creatives logo" decoding="async"></picture></a>
    <nav id="site-nav" class="site-nav" aria-label="Main navigation">${nav.map(([label,href])=>label === 'Services' ? `<div class="nav-dropdown" data-nav-dropdown><a class="nav-dropdown-link" href="/services/"${active.startsWith('/services/')?' aria-current="page"':''}><span class="nav-label">${label}</span></a><button class="nav-dropdown-trigger" type="button" aria-label="Toggle services menu" aria-expanded="false" aria-controls="services-dropdown" aria-haspopup="true"><svg class="dropdown-arrow" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5"/></svg></button><div id="services-dropdown" class="nav-dropdown-menu">${serviceNavigation.map(([name,url])=>`<a href="${url}"${active===url?' aria-current="page"':''}><span class="nav-label">${name}</span></a>`).join('')}</div></div>` : `<a href="${href}"${active===href?' aria-current="page"':''}><span class="nav-label">${label}</span></a>`).join('')}<a class="nav-cta header-consultation-cta" href="/consultation/"${active==='/consultation/'?' aria-current="page"':''}>Book a Free Consultation</a></nav>
    <div class="header-controls"><button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme" aria-pressed="false"><svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.6 8.6 1 0 0 20.2 15.4Z"/></svg><svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><span class="sr-only">Switch to dark theme</span></button><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button></div>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer refined-footer">
    <div class="shell">
      <nav class="footer-nav" aria-label="Footer navigation"><a href="/">Home</a><a href="/about/">About Me</a><a href="/services/">Services</a><a href="/blog/">Blog</a><a href="/contact/">Contact</a></nav>
      <div class="footer-main">
        <div class="footer-identity"><img class="footer-portrait" src="/images/studio/footer-portrait.png" alt="Portrait of Aaditya Dahal" width="1024" height="1024" loading="lazy"><div><a class="brand footer-brand" href="/" aria-label="Aaditya Creatives home"><picture style="display:block;width:100%;height:100%"><source type="image/webp" srcset="/aaditya-logo-600.webp"><img class="brand-logo" src="/aaditya-logo.png" width="1635" height="577" alt="Aaditya Creatives logo" decoding="async"></picture></a><p class="footer-role">AI &amp; Digital Marketing</p><p>Helping businesses explore practical opportunities for digital growth through AI and digital marketing.</p><a class="footer-consultation" href="/consultation/">Book a Free Consultation</a></div></div>
        <div class="footer-contact"><h2>Get in touch</h2><a href="mailto:adtiyadahal964@gmail.com">adtiyadahal964@gmail.com</a><a href="tel:+9779846701009">+977 9846701009</a></div>
        <div class="footer-social"><h2>Connect</h2>${socialGroup()}</div>
      </div>
      <nav class="footer-service-nav" aria-label="Service pages">${footerServices.map(([name,url])=>`<a href="${url}">${name}</a>`).join('')}</nav>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Aaditya Creatives. All rights reserved.</span><div><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a><button type="button" class="footer-analytics-settings" data-analytics-settings>Analytics settings</button></div></div>
      <a class="footer-whatsapp" href="https://wa.me/9779846701009" target="_blank" rel="noopener noreferrer" aria-label="Contact Aaditya on WhatsApp">${icon('whatsapp')}<span>WhatsApp</span></a>
    </div>
  </footer>`;
}

function cta(text='Ready to Build a Clearer Marketing Plan?', detail='Book a free consultation to discuss your business, marketing challenges, and growth opportunities. You’ll receive a customized Digital Marketing Plan with practical actions you can start implementing immediately.', button='Book a Free Consultation', note='Free • No obligation • Tailored to your business') {
  return `<section class="cta-band"><div class="shell cta-inner"><div><span class="eyebrow light">FREE CONSULTATION</span><h2>${text}</h2><p>${detail}</p><p class="cta-note">${note}</p></div><a class="button button-light" href="/consultation/">${button}</a></div></section>`;
}

function page({title,description,active='/',body,canonical='',ogImage='',ogType='website',headExtra='',bodyClassExtra=''}) {
  const bodyClass = active === '/' ? 'page-home' : active === '/about/' ? 'page-about' : active === '/services/' ? 'page-services' : active.startsWith('/services/') ? 'page-service-detail' : active === '/blog/' ? 'page-blog' : active === '/contact/' ? 'page-contact' : active === '/consultation/' ? 'page-consultation consultation-page' : 'page-standard';
  const canonicalMarkup = canonical ? `<link rel="canonical" href="${canonical}">` : '';
  const imageMarkup = ogImage ? `<meta property="og:image" content="${ogImage}"><meta name="twitter:card" content="summary_large_image">` : '';
  const readingProgress = bodyClassExtra.includes('page-blog-article') ? '<div class="article-reading-progress" data-reading-progress aria-hidden="true"><span></span></div>' : '';
  return `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#101211"><meta name="description" content="${description}"><meta property="og:type" content="${ogType}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">${imageMarkup}${canonicalMarkup}${headExtra}<title>${title}</title><script>try{const savedTheme=localStorage.getItem('aaditya-theme-v2');const theme=savedTheme==='dark'||savedTheme==='light'?savedTheme:savedTheme==='mixed'?'light':'dark';document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#101211':'#F2E8DA'}catch{document.documentElement.dataset.theme='dark'}</script><link rel="icon" type="image/png" href="/aaditya-logo.png"><link rel="stylesheet" href="/style.css?v=20261210-palette"><link rel="stylesheet" href="/studio-home.css?v=20261210-palette"><script src="/site.js?v=20261201-fixed-portrait-preview" defer></script><script src="/analytics.js?v=20261204-ga4-consent" defer></script></head><body class="${bodyClass}${bodyClassExtra ? ` ${bodyClassExtra}` : ''}">${header(active)}${readingProgress}<main id="main">${body}</main>${footer()}</body></html>`
    .replace(/class="([^"]*)" href="\/consultation\/"/g, 'class="$1 consultation-action" href="/consultation/"')
    .replaceAll('href="/consultation/"', 'href="/consultation/" data-conversion="consultation-intent"')
    .replaceAll('class="button button-primary" href="#booking"', 'class="button button-primary consultation-action" href="#booking"')
    .replace(/(<(?:a|button)\b[^>]*class="[^"]*consultation-action[^"]*"[^>]*>)([^<]+)(<\/(?:a|button)>)/g, '$1<span class="consultation-action-label">$2</span>$3')
    .replace(/(<(?:a|button)\b[^>]*class="[^"]*\bbutton\b[^"]*"[^>]*>)([^<]+)(<\/(?:a|button)>)/g, '$1<span class="button-label">$2</span>$3')
    .replaceAll('/style.css?v=20261028-blog-article1', '/style.css?v=20261204-footer2');
}

const serviceMedia = {
  'ai-powered-digital-marketing':{src:'ai-marketing-new.jpg',width:612,height:383,alt:'Digital marketing tools and analytics visualized above a laptop workspace.',fit:'cover',position:'center'},
  'paid-advertising':{src:'paid-advertising-new.jpg',width:612,height:408,alt:'Marketing professionals reviewing paid advertising performance on a laptop.',fit:'cover',position:'center'},
  'content-marketing':{src:'content-marketing-pexels.jpg',width:1600,height:1067,alt:'A social media marketing plan beside a notebook and creative tools.',fit:'cover',position:'center 58%'},
  'email-marketing-and-lead-generation':{src:'email-lead-generation-new.jpg',width:612,height:408,alt:'A professional managing email messages and lead communication from a phone and laptop.',fit:'cover',position:'center'},
  'websites-landing-pages':{src:'websites-landing-pages-new.jpg',width:612,height:362,alt:'Website and user-interface design elements displayed above a laptop.',fit:'cover',position:'center'},
  'seo':{src:'seo-new.jpg',width:612,height:375,alt:'SEO growth chart and search visibility concept displayed above a tablet.',fit:'cover',position:'center'}
};

const consultationMedia = {base:'consultation',width:736,height:1104,widths:[360,640,736],alt:'Business professionals discussing goals during a consultation.',fit:'cover',position:'center'};

function mediaFrame(media, {className='',card=false,eager=false,caption=''}={}) {
  const classes = `media-frame ${className}${card ? ' service-card-media' : ''}`;
  if (media.placeholder) {
    return `<figure class="${classes} media-placeholder" data-reveal-media role="img" aria-label="${media.alt}"><span class="service-icon">${icon('search')}</span><strong>SEO image placeholder</strong><small>Clean licensed image needed</small></figure>`;
  }
  if (media.src) {
    return `<figure class="${classes} media-fit-${media.fit}" data-reveal-media style="--media-position:${media.position}"><img src="/images/services/${media.src}" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  }
  const srcset = media.widths.map(width=>`/images/services/${media.base}-${width}.webp ${width}w`).join(', ');
  const sizes = card ? '(max-width:600px) calc(100vw - 5rem), (max-width:850px) 45vw, 29vw' : '(max-width:950px) calc(100vw - 2rem), 45vw';
  return `<figure class="${classes} media-fit-${media.fit}" data-reveal-media style="--media-position:${media.position}"><picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><img src="/images/services/${media.base}-fallback.jpg" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

const serviceCardBullets = {
  'ai-powered-digital-marketing':['Audience and competitor research','Repeatable AI-supported workflows'],
  'paid-advertising':['Campaign objective and audience planning','Ad message and landing-page alignment'],
  'content-marketing':['Content themes and publishing direction','Social, article, and website copy planning'],
  'email-marketing-and-lead-generation':['Lead-capture journey and forms','Welcome and follow-up email sequences'],
  'websites-landing-pages':['Responsive content hierarchy','Landing pages with one clear action'],
  'seo':['Keyword and on-page review','Headings, metadata, and internal links']
};

function serviceOverviewCard(service, extraClass='') {
  const bullets = serviceCardBullets[service.slug];
  const image = extraClass ? '' : mediaFrame(serviceMedia[service.slug],{className:'service-overview-media',card:true});
  return `<article${extraClass ? '' : ` id="${service.id}"`} class="service-overview-card service-overview-card--${service.slug}${extraClass ? ` ${extraClass}` : ''}" data-reveal-card><div class="service-overview-top"><span class="service-index">SERVICE ${service.n}</span><span class="service-icon">${icon(service.icon)}</span></div>${image}<h3>${service.name}</h3><p class="service-card-summary">${service.short}</p><ul>${bullets.map(item=>`<li>${item}</li>`).join('')}</ul><a class="service-overview-arrow" href="/services/${service.slug}/" aria-label="Learn more about ${service.name}"><span class="sr-only">Learn more about ${service.name}</span><span aria-hidden="true">↗</span></a></article>`;
}

function serviceCards() {
  return servicesData.map((service,index)=>{
    const bullets = serviceCardBullets[service.slug];
    const image = mediaFrame(serviceMedia[service.slug],{className:'service-art-image',eager:index===0});
    const copy = `<div class="service-editorial-copy"><span class="service-index">${service.n} / 06 &nbsp; ${service.tag}</span><h3>${service.name}</h3><p>${service.short}</p><ul>${bullets.map(item=>`<li>${item}</li>`).join('')}</ul><a class="button button-primary" href="/services/${service.slug}/">Explore this service</a></div>`;
    return `<article id="${service.id}" class="service-feature service-feature--${service.slug}" data-reveal-card><div class="service-art">${image}</div>${copy}</article>`;
  }).join('');
}

function homeServiceAccordion(service) {
  const copy = serviceSummaryCopy[service.slug];
  const items = [['What the Service Is',copy.what],['How It Can Help',copy.help],['Purpose of This Service',copy.purpose]];
  return `<div class="service-accordion">${items.map(([label,content],index)=>{const id=`home-${service.slug}-accordion-${index+1}`;return `<div class="service-accordion-item"><h4><button class="service-accordion-trigger" type="button" aria-expanded="false" aria-controls="${id}"><span>${label}</span><span class="service-accordion-icon" aria-hidden="true">+</span></button></h4><div class="service-accordion-panel" id="${id}" aria-hidden="true"><div><p>${content}</p></div></div></div>`;}).join('')}</div>`;
}

function homeServiceShowcase(service) {
  const copy = serviceSummaryCopy[service.slug];
  return `<article id="home-${service.id}" class="service-showcase service-showcase--${service.slug}" data-reveal-card><div class="service-showcase-top"><div class="service-showcase-meta"><span class="service-index">SERVICE ${service.n}</span><span class="service-icon">${icon(service.icon)}</span></div><h3>${service.name}</h3><p>${copy.intro}</p></div>${mediaFrame(serviceMedia[service.slug],{className:'service-showcase-media'})}<div class="service-showcase-bottom">${homeServiceAccordion(service)}<a class="service-learn-more" href="/services/${service.slug}/" aria-label="Learn more about ${service.name}"><span>Learn More</span><span aria-hidden="true">↗</span></a></div></article>`;
}

function homeServiceShowcases() {
  return servicesData.map(service=>homeServiceShowcase(service)).join('');
}

function otherServiceCards(selectedSlug) {
  return servicesData.filter(service=>service.slug !== selectedSlug).map(service=>serviceOverviewCard(service, 'explore-service-card')).join('');
}

const home = page({
  title: 'Digital Marketing Services in Nepal | Aaditya Creatives',
  description: 'AI-powered digital marketing services in Nepal for small businesses. Get support with Meta Ads, SEO, lead generation and marketing strategy.',
  body: studioHomepage(servicesData, serviceMedia),
  canonical:`${siteOrigin}/`,
  headExtra: `<meta name="keywords" content="Aaditya Dahal, Aaditya Creatives, digital marketing consultant Nepal, digital marketing services Nepal, AI-powered digital marketing"><script type="application/ld+json">${identityStructuredData}</script>`,
  bodyClassExtra: 'studio'
});

function innerHero(kicker, heading, lead, extra='', className='', textExtra='') {
  return `<section class="inner-hero ${className}"><div class="shell inner-hero-grid"><div><span class="eyebrow"><span class="eyebrow-line"></span> ${kicker}</span><h1>${heading}</h1><p>${lead}</p>${textExtra}</div>${extra}</div></section>`;
}

const aboutServiceCards = [
  {title:'AI-Powered Digital Marketing',description:'Explore how AI and digital marketing can work together to support smarter marketing activities and business growth.',icon:'spark',links:[['Explore the service','/services/ai-powered-digital-marketing/']]},
  {title:'Paid Advertising',description:'Plan digital advertising through platforms such as Meta Ads and Google Ads, with a focus on reaching relevant audiences.',icon:'target',links:[['Explore the service','/services/paid-advertising/']]},
  {title:'Content & Email Marketing',description:'Develop content and email activities that help businesses communicate with their audiences and maintain meaningful connections.',icon:'content',links:[['Content Marketing','/services/content-marketing/'],['Email Marketing','/services/email-marketing-and-lead-generation/']]},
  {title:'Website Design',description:'Create responsive, professional websites that communicate a business’s value and provide a clear experience for visitors.',icon:'window',links:[['Explore the service','/services/websites-landing-pages/']]},
  {title:'Digital Marketing Strategy',description:'Understand business objectives and identify suitable digital marketing channels, priorities, and next steps.',icon:'search',links:[['Read the strategy guide','/blog/simple-digital-marketing-strategy-small-business/']]}
];

const about = page({
  title:'About Aaditya | Aaditya Creatives',
  description:'Meet Aaditya Dahal and learn about his practical, research-led approach to AI and digital marketing for growing businesses.',
  active:'/about/',
  body:`${innerHero('ABOUT ME', 'Hi, I’m <em>Aaditya Dahal.</em>', 'I bring AI, marketing, and creativity together to explore better digital experiences for growing businesses.', '<figure class="about-hero-photo"><img src="/about-portrait-orange.png" width="1024" height="1536" alt="Portrait of Aaditya Dahal wearing a burnt-orange shirt" fetchpriority="high" decoding="async"></figure>', 'about-image-hero')}
  <section class="section about-story-section"><div class="shell story-grid"><div><span class="eyebrow">MY JOURNEY</span><h2 class="display-title">Learning, building, and <em>thinking practically.</em></h2></div><div class="rich-copy"><p>I’m Aaditya, developing my professional skills in AI and digital marketing with a growing interest in helping businesses make better use of technology and creative ideas.</p><p>Through AADITYA CREATIVES, I’m building a professional platform focused on helping small and medium-sized businesses strengthen their digital presence, connect with their audiences, and explore practical opportunities for growth.</p><p>My journey brings together digital marketing, AI-powered tools, and website design. I’m continuously learning, experimenting, and developing my skills to make digital work thoughtful, useful, and connected to real business goals.</p><p>I believe effective marketing begins with understanding the business. Every business has different goals, customers, and challenges; its digital strategy should reflect that.</p></div></div></section>
  <section class="section about-principles-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">MY APPROACH</span><h2 class="display-title">Start with understanding. <em>Keep improving.</em></h2></div><p class="section-head-note">A practical process shaped by business needs, useful tools, and what we learn along the way.</p></div><div class="about-principles about-approach-cards"><article><span class="about-card-icon">${icon('target')}</span><span class="about-card-number">01</span><h3>Understand the Business</h3><p>I begin by understanding a business’s goals, audience, current marketing, and challenges.</p></article><article><span class="about-card-icon">${icon('search')}</span><span class="about-card-number">02</span><h3>Find Practical Opportunities</h3><p>I explore marketing strategies, digital channels, and AI tools that may support the business’s objectives.</p></article><article><span class="about-card-icon">${icon('window')}</span><span class="about-card-number">03</span><h3>Build and Improve</h3><p>I focus on creating useful digital experiences and improving marketing activities through learning, testing, and refinement.</p></article></div></div></section>
  <section class="section tint-section about-services-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">WHAT I WORK ON</span><h2 class="display-title">Digital work with a <em>clear purpose.</em></h2></div><p class="section-head-note">Explore the areas I’m developing and the ways they may support your business.</p></div><div class="about-services-grid">${aboutServiceCards.map((service,index)=>`<article class="about-service-card"><div class="about-service-top"><span class="about-card-icon">${icon(service.icon)}</span><span class="about-card-number">0${index+1}</span></div><h3>${service.title}</h3><p>${service.description}</p><div class="about-service-links">${service.links.map(([label,url])=>`<a href="${url}">${label} <span aria-hidden="true">↗</span></a>`).join('')}</div></article>`).join('')}</div></div></section>
  <section class="section about-contact-section"><div class="shell about-contact-grid"><div><span class="eyebrow">LET'S CONNECT</span><h2 class="display-title">Have a project, a question, <em>or an idea?</em></h2></div><div><p>I’d be happy to hear from you. Whether you’re exploring a digital marketing project, need a website, or simply want to discuss an idea, feel free to get in touch.</p><a class="button button-primary" href="/contact/">Contact Me</a></div></div></section>`
});

const services = page({
  title:'AI & Digital Marketing Services | Aaditya Creatives',
  description:'AI-powered digital marketing, paid advertising, content marketing, email marketing and lead generation, websites and landing pages, and SEO for growing businesses.',
  active:'/services/',
  body:`${innerHero('SERVICES', 'Services Designed Around <em>Your Business Goals</em>', 'Explore practical digital marketing services that can help your business communicate clearly, reach potential customers, and create a stronger marketing direction.')}
  <section class="section services-directory-section"><div class="shell"><div class="service-overview-head"><span class="eyebrow">EXPLORE ALL SERVICES</span><h2 class="display-title">Six practical ways to support your <em>marketing direction.</em></h2><p class="section-lead">Choose a service to learn what it covers, which marketing problems it may address, and how it could support your business.</p></div><div class="service-overview-grid">${serviceCards()}</div><div class="section-cta"><a class="button button-primary" href="/consultation/">Book a Free Consultation</a></div></div></section>
  ${cta()}`
});

function serviceDetailPage(service) {
  const heading = service.pageName || service.name;
  const summary = serviceSummaryCopy[service.slug];
  const extra = serviceDetailExtras[service.slug];
  const targeted = service.slug === 'paid-advertising' || service.slug === 'seo';
  const seoTitle = service.slug === 'paid-advertising' ? 'Facebook Ads Management in Nepal | Aaditya Creatives' : 'SEO Services in Nepal | Aaditya Creatives';
  const seoDescription = service.slug === 'paid-advertising' ? 'Get practical Facebook and Instagram Ads support in Nepal. Discuss campaign goals, creatives, lead forms, and follow-up in a free consultation.' : 'Improve your website’s search visibility with practical SEO support, on-page optimization, content improvements, and local SEO for Nepal businesses.';
  const mainHeading = service.slug === 'paid-advertising' ? 'Facebook and Instagram Ads Management for Businesses in Nepal' : service.slug === 'seo' ? 'SEO Services to Improve Your Website’s Visibility in Nepal' : heading;
  const serviceSchema = targeted ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Service','@id':`${siteOrigin}/services/${service.slug}/#service`,'name':service.slug === 'paid-advertising' ? 'Facebook and Instagram Ads Management' : 'SEO Services','serviceType':service.slug === 'paid-advertising' ? 'Paid social advertising management' : 'Search engine optimization','provider':{'@id':`${siteOrigin}/#aaditya-creatives`},areaServed:{'@type':'Country',name:'Nepal'},url:`${siteOrigin}/services/${service.slug}/`,'mainEntityOfPage':`${siteOrigin}/services/${service.slug}/`,description:seoDescription}).replaceAll('<','\\u003c')}</script>` : '';
  return page({
    title:targeted ? seoTitle : `${heading} | Aaditya Creatives`,
    description:targeted ? seoDescription : service.short,
    active:`/services/${service.slug}/`,
    canonical:`${siteOrigin}/services/${service.slug}/`,
    headExtra:`${targeted ? `<meta name="keywords" content="${service.slug === 'paid-advertising' ? 'Facebook ads management Nepal, Facebook Ads services Nepal, Meta Ads management Nepal, Instagram Ads management Nepal, Facebook lead generation ads Nepal' : 'SEO services Nepal, local SEO Nepal, SEO services Kathmandu, on-page SEO, SEO for small businesses Nepal'}">${serviceSchema}` : ''}`,
    bodyClassExtra:`service-theme-${service.slug}`,
    body:`${innerHero(`SERVICE ${service.n}`, mainHeading, targeted ? (service.slug === 'paid-advertising' ? 'Facebook Ads management for businesses in Nepal, planned around campaign goals, audiences, creative, budget, and useful follow-up.' : 'Practical SEO services for Nepal businesses, covering relevant page topics, on-page improvements, local visibility, and technical foundations.') : summary.intro, mediaFrame(serviceMedia[service.slug],{className:'service-hero-media',eager:true}), 'service-detail-hero', '<a class="button button-primary" href="/consultation/">Book a Free Consultation</a>')}
    <section class="section"><div class="shell service-detail-grid"><div class="service-detail-main"><article><span class="eyebrow">WHAT THE SERVICE IS</span><h2>${service.name}, in practical terms</h2><p>${summary.what}</p><p>${extra.detailWhat}</p></article><article><span class="eyebrow">HOW IT MAY HELP</span><h2>How this supports your marketing</h2><p>${summary.help}</p><p>${extra.detailHelp}</p></article><article><span class="eyebrow">THE PURPOSE</span><h2>A clearer, manageable next step</h2><p>${summary.purpose}</p></article></div><aside class="service-detail-side" aria-label="Service scope and practical details"><section><span class="mini-label">COMMON MARKETING PROBLEMS</span><ul class="benefit-list">${service.problems.map(item=>`<li>${item}</li>`).join('')}</ul></section><section><span class="mini-label">POSSIBLE DELIVERABLES</span><ul class="benefit-list">${service.includes.map(item=>`<li>${item}</li>`).join('')}</ul></section><section><span class="mini-label">WHO IT IS SUITABLE FOR</span><ul class="benefit-list">${extra.suitable.map(item=>`<li>${item}</li>`).join('')}</ul></section><section><span class="mini-label">PRACTICAL BENEFITS</span><ul class="benefit-list">${extra.benefits.map(item=>`<li>${item}</li>`).join('')}</ul></section></aside></div></section>
    <section class="section tint-section"><div class="shell faq-wrap"><div><span class="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2 class="display-title">Helpful details before <em>we begin.</em></h2></div><div class="faq-list">${extra.faqs.map(([question,answer])=>`<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></div></section>
    <section class="section other-services-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">MORE WAYS I CAN HELP</span><h2 class="display-title">Explore More Services</h2><p class="section-lead">Discover other practical services that may support your business goals.</p></div></div><div class="other-services-grid">${otherServiceCards(service.slug)}</div></div></section>
    ${cta('Let’s Find the Right Approach for Your Business','Book a free consultation to discuss your current marketing, business goals, and practical next steps.','Book a Free Consultation','Free • No obligation • Tailored to your business')}`
  });
}

const servicePages = servicesData.map(service => [
  `services/${service.slug}`,
  serviceDetailPage(service)
]);

const facebookAdsArticle = {
  slug:'why-facebook-ads-may-not-be-getting-results',
  author:'Aaditya Dahal',
  publishedAt:'2026-10-30',
  title:'Why Your Facebook Ads May Not Be Getting Results',
  description:'A practical guide to diagnosing Facebook and Instagram ads that receive impressions or clicks but do not generate enough meaningful business results.',
  category:'PAID ADVERTISING',
  readingTime:'12 min read',
  image:'/images/blog/facebook-ads-not-getting-results-1440.webp',
  imageAlt:'A marketer reviewing Facebook Ads campaign performance on a laptop beside a handwritten campaign checklist.'
};

const aiMarketingArticle = {
  slug:'how-small-businesses-can-use-ai-in-digital-marketing',
  author:'Aaditya Dahal',
  publishedAt:'2026-10-30',
  title:'How Small Businesses Can Use AI in Digital Marketing',
  description:'Six practical, responsible ways small businesses can use AI to support research, content, email, advertising, SEO, and marketing analysis.',
  category:'AI & DIGITAL MARKETING',
  readingTime:'10 min read',
  image:'/images/blog/ai-digital-marketing-small-business-1440.webp',
  imageAlt:'A small-business marketer using an AI marketing dashboard on a laptop beside a handwritten marketing plan.'
};

const strategyArticle = {
  slug:'simple-digital-marketing-strategy-small-business',
  author:'Aaditya Dahal',
  publishedAt:'2026-10-30',
  title:'How to Create a Simple Digital Marketing Strategy for Your Small Business',
  description:'A practical seven-step guide to setting goals, understanding customers, choosing channels, planning a budget, and measuring small-business marketing.',
  category:'DIGITAL MARKETING STRATEGY',
  readingTime:'10 min read',
  image:'/images/blog/simple-digital-marketing-strategy-1440.webp',
  imageAlt:'A small-business owner planning a digital marketing strategy beside a laptop showing goals, audience, channels, content, and measurement.'
};

function blogThumbnail({className='',eager=false }={}) {
  return `<picture class="blog-thumbnail-picture ${className}"><source type="image/webp" srcset="/images/blog/facebook-ads-not-getting-results-640.webp 640w, /images/blog/facebook-ads-not-getting-results-960.webp 960w, /images/blog/facebook-ads-not-getting-results-1440.webp 1440w" sizes="(max-width:700px) calc(100vw - 2rem), (max-width:1000px) 90vw, 1200px"><img src="/images/blog/facebook-ads-not-getting-results-fallback.jpg" width="1440" height="810" alt="${facebookAdsArticle.imageAlt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
}

function aiMarketingThumbnail({className='',eager=false }={}) {
  return `<picture class="blog-thumbnail-picture ${className}"><source type="image/webp" srcset="/images/blog/ai-digital-marketing-small-business-640.webp 640w, /images/blog/ai-digital-marketing-small-business-960.webp 960w, /images/blog/ai-digital-marketing-small-business-1440.webp 1440w" sizes="(max-width:700px) calc(100vw - 2rem), (max-width:1000px) 90vw, 1200px"><img src="/images/blog/ai-digital-marketing-small-business-fallback.jpg" width="1440" height="810" alt="${aiMarketingArticle.imageAlt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
}

function strategyThumbnail({className='',eager=false }={}) {
  return `<picture class="blog-thumbnail-picture ${className}"><source type="image/webp" srcset="/images/blog/simple-digital-marketing-strategy-640.webp 640w, /images/blog/simple-digital-marketing-strategy-960.webp 960w, /images/blog/simple-digital-marketing-strategy-1440.webp 1440w" sizes="(max-width:700px) calc(100vw - 2rem), (max-width:1000px) 90vw, 1200px"><img src="/images/blog/simple-digital-marketing-strategy-fallback.jpg" width="1440" height="810" alt="${strategyArticle.imageAlt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
}

const escapeHtml = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const blogContentDirectory = new URL('./content/blog/', import.meta.url);
async function loadNewBlogArticles(directory = blogContentDirectory) {
  let files;
  try { files = (await readdir(directory)).filter(file => file.endsWith('.json')).sort(); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const articles = [];
  for (const file of files) {
    const article = JSON.parse(await readFile(new URL(file, directory), 'utf8'));
    if (!['draft', 'published'].includes(article.status)) throw new Error(`${file}: status must be draft or published`);
    if (article.status === 'draft') continue;
    const slug = file.slice(0, -5);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || article.slug !== slug) throw new Error(`${file}: slug must match filename and use lowercase words`);
    for (const field of ['title','author','publishedAt','image','imageAlt','description','category','seoTitle','metaDescription']) {
      if (typeof article[field] !== 'string' || !article[field].trim()) throw new Error(`${file}: missing ${field}`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt) || Number.isNaN(Date.parse(`${article.publishedAt}T00:00:00Z`)) || new Date(`${article.publishedAt}T00:00:00Z`).toISOString().slice(0,10) !== article.publishedAt) throw new Error(`${file}: invalid publishedAt`);
    if (!/^\/images\/blog\/[a-z0-9_-]+\.(?:webp|jpg|png)$/.test(article.image)) throw new Error(`${file}: image must be in /images/blog/`);
    await access(new URL(`./dist${article.image}`, import.meta.url));
    article.content = (await readFile(new URL(`${slug}.html`, directory), 'utf8')).trim();
    if (!article.content) throw new Error(`${file}: article HTML is empty`);
    article.readingTime = 'Read article';
    articles.push(article);
  }
  return articles;
}
const fileArticles = await loadNewBlogArticles();
const publishedArticles = [...fileArticles, strategyArticle, aiMarketingArticle, facebookAdsArticle].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt));
if (new Set(publishedArticles.map(article => article.slug)).size !== publishedArticles.length) throw new Error('Duplicate published blog slug');
if (new Set(publishedArticles.map(article => article.seoTitle || `${article.title} | Aaditya Creatives`)).size !== publishedArticles.length) throw new Error('Duplicate published blog SEO title');
if (new Set(publishedArticles.map(article => article.metaDescription || article.description)).size !== publishedArticles.length) throw new Error('Duplicate published blog meta description');

function articleThumbnail(article, options={}) {
  if (article.slug === strategyArticle.slug) return strategyThumbnail(options);
  if (article.slug === aiMarketingArticle.slug) return aiMarketingThumbnail(options);
  if (article.slug === facebookAdsArticle.slug) return blogThumbnail(options);
  const dimensions = article.slug === 'generate-leads-small-business-nepal' ? [640,480] : [2528,1696];
  return `<picture class="blog-thumbnail-picture ${escapeHtml(options.className || '')}"><img src="${escapeHtml(article.image)}" width="${dimensions[0]}" height="${dimensions[1]}" alt="${escapeHtml(article.imageAlt)}" loading="${options.eager ? 'eager' : 'lazy'}" decoding="async"${options.eager ? ' fetchpriority="high"' : ''}></picture>`;
}

function articleCard(article, {featured=false, related=false}={}) {
  const classes = related ? 'related-article-card' : `editorial-article-card${featured ? ' is-featured' : ''}`;
  return `<article class="${classes}" data-blog-article data-category="${escapeHtml(article.category)}" data-article-slug="${article.slug}" data-reveal-card>${articleThumbnail(article,{className:related ? 'related-article-image' : 'editorial-card-image',eager:featured})}<div class="${related ? 'related-article-copy' : 'editorial-card-copy'}"><span class="article-card-meta"><span>${escapeHtml(article.category)}</span><time datetime="${article.publishedAt}">${formatArticleDate(article.publishedAt)}</time><span data-reading-time="${article.slug}">${escapeHtml(article.readingTime)}</span></span><h3><a href="/blog/${article.slug}/">${escapeHtml(article.title)}</a></h3><p>${escapeHtml(article.description)}</p><a class="blog-read-link" href="/blog/${article.slug}/" aria-label="Read ${escapeHtml(article.title)}">Read Article <span aria-hidden="true">↗</span></a></div></article>`;
}

function formatArticleDate(date) { return new Intl.DateTimeFormat('en', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(`${date}T00:00:00Z`)); }

function relatedArticles(currentSlug) {
  return `<section class="article-related" aria-labelledby="related-articles-title"><div class="article-related-head"><span class="eyebrow">KEEP LEARNING</span><h2 id="related-articles-title">Related Articles</h2></div><div class="related-article-grid">${publishedArticles.filter(article=>article.slug !== currentSlug).map(article=>articleCard(article,{related:true})).join('')}</div></section>`;
}

function articleBreadcrumb(article) {
  return `<nav class="article-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(article.category)}</span></nav>`;
}

function articleSidebar() {
  return `<aside class="article-toc" aria-label="Article navigation"><details open data-article-toc-disclosure><summary>In this article</summary><ol data-article-toc></ol></details><div class="article-sidebar-meta"><span>Estimated reading time</span><strong data-current-reading-time>Calculating…</strong><span data-reading-percent>0% read</span></div><a class="article-sidebar-cta" href="/consultation/">Discuss this topic <span aria-hidden="true">↗</span></a></aside>`;
}

function articleBackToTop() {
  return `<button class="article-back-to-top" type="button" data-back-to-top aria-label="Back to top"><span aria-hidden="true">↑</span><span>Top</span></button>`;
}

function blogDirectoryContent(articles) {
  if (!articles.length) return '<p class="blog-empty-state">No articles are published yet. Please check back for new insights.</p>';
  const categoryLabels = { 'DIGITAL MARKETING STRATEGY':'Digital Marketing Strategy', 'LEAD GENERATION':'Lead Generation', 'AI & DIGITAL MARKETING':'AI & Marketing', 'PAID ADVERTISING':'Paid Advertising' };
  const categories = ['DIGITAL MARKETING STRATEGY','LEAD GENERATION','AI & DIGITAL MARKETING','PAID ADVERTISING'];
  const filters = categories.map(category => `<button type="button" data-blog-filter="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(categoryLabels[category])}<span>${articles.filter(article => article.category === category).length}</span></button>`).join('');
  return `<div class="blog-directory-layout"><aside class="blog-category-nav" aria-label="Article categories"><span class="eyebrow">BROWSE BY TOPIC</span><div class="blog-filter" role="group" aria-label="Filter articles by category"><button type="button" class="is-active" data-blog-filter="all" aria-pressed="true">All Articles<span>${articles.length}</span></button>${filters}</div></aside><div class="blog-directory-results"><p class="sr-only" data-blog-filter-status aria-live="polite">Showing all ${articles.length} articles.</p><div class="blog-editorial-list" data-blog-list>${articles.map(article=>articleCard(article)).join('')}</div><p class="blog-empty-state" data-blog-empty hidden>No articles are available in this category yet.</p></div></div>`;
}

const blog = page({
  title:'Blog | Aaditya Creatives',
  description:'Simple insights about AI, digital marketing, and business growth to help business owners make better marketing decisions.',
  active:'/blog/',
  body:`<section class="blog-editorial-hero"><div class="shell"><span class="eyebrow"><span class="eyebrow-line"></span> BLOG / INSIGHTS</span><h1>Ideas for Smarter <em>Digital Growth.</em></h1><p>Practical insights on digital marketing, AI and business growth for small businesses.</p></div></section>
  <section class="blog-directory"><div class="shell"><div class="blog-directory-head"><div><span class="eyebrow">LATEST ARTICLES</span><h2>Practical guidance for <em>better decisions.</em></h2></div><p>Clear explanations, responsible AI guidance, and useful marketing frameworks for small-business owners.</p></div>${blogDirectoryContent(publishedArticles)}</div></section>
  ${cta('Reading About Marketing Is a Good Start.', 'Understanding how it applies to your specific business is even more valuable. Book a free consultation and get a customized digital marketing plan based on your business, goals, and current situation.')}`
});

const facebookAdsStructuredData = JSON.stringify({
  '@context':'https://schema.org',
  '@type':'BlogPosting',
  headline:facebookAdsArticle.title,
  description:facebookAdsArticle.description,
  image:`${siteOrigin}${facebookAdsArticle.image}`,
  author:{'@type':'Person',name:'Aaditya Dahal'},
  datePublished:facebookAdsArticle.publishedAt,
  publisher:{'@type':'Organization',name:'Aaditya Creatives'},
  mainEntityOfPage:`${siteOrigin}/blog/${facebookAdsArticle.slug}/`
}).replaceAll('<','\\u003c');

const facebookAdsArticlePage = page({
  title:'Why Your Facebook Ads May Not Be Getting Results | Guide',
  description:facebookAdsArticle.description,
  active:'/blog/',
  canonical:`${siteOrigin}/blog/${facebookAdsArticle.slug}/`,
  ogImage:`${siteOrigin}${facebookAdsArticle.image}`,
  ogType:'article',
  headExtra:`<meta property="article:published_time" content="${facebookAdsArticle.publishedAt}"><meta name="keywords" content="Facebook Ads, Meta Ads, paid advertising, ad performance, lead generation, campaign audit"><script type="application/ld+json">${facebookAdsStructuredData}</script>`,
  bodyClassExtra:'page-blog-article',
  body:`<article class="blog-article" data-article-root data-article-slug="${facebookAdsArticle.slug}"><header class="article-hero"><div class="shell article-hero-grid"><div class="article-hero-copy">${articleBreadcrumb(facebookAdsArticle)}<span class="eyebrow">${facebookAdsArticle.category}</span><h1>${facebookAdsArticle.title}</h1><p class="article-deck">A practical guide to finding where an advertising campaign is losing momentum—and deciding what to investigate before increasing the budget or rebuilding everything.</p><div class="article-meta"><span>By Aaditya Dahal</span><time datetime="${facebookAdsArticle.publishedAt}">${formatArticleDate(facebookAdsArticle.publishedAt)}</time><span data-current-reading-time>${facebookAdsArticle.readingTime}</span></div></div>${blogThumbnail({className:'article-hero-image',eager:true})}</div></header>
  <div class="shell article-layout">${articleSidebar()}<div class="article-content" data-article-content>
  <p class="article-intro">You launch a Facebook or Instagram campaign, watch the impressions and clicks arrive, and wait for enquiries or sales. A few days later, the advertising account shows activity—but the business results you expected are missing. It is tempting to increase the budget, change the audience, or replace the creative immediately.</p>
  <p>That reaction is understandable, but advertising performance rarely depends on one setting. The campaign objective, offer, audience, creative, landing page, tracking, budget, and follow-up process all form one customer journey. A weakness at any stage can reduce the value of the stages before it.</p>
  <p>This guide explains how those parts connect, which warning signs to look for, and how to investigate underperformance systematically. The examples are illustrations, not guaranteed explanations for every campaign.</p>

  <h2 id="what-success-means">What does a successful Facebook Ad campaign mean?</h2>
  <p>Success begins with the outcome the campaign is intended to support. Awareness, reach, engagement, website traffic, leads, and sales describe different stages of a customer journey. A campaign can perform well against one goal while contributing little to another.</p>
  <ul><li><strong>Awareness and reach</strong> focus on exposing an audience to the business or message.</li><li><strong>Engagement</strong> focuses on interactions such as reactions, comments, shares, messages, or video activity, depending on the setup.</li><li><strong>Traffic</strong> focuses on sending people to a destination such as a website or landing page.</li><li><strong>Leads</strong> focus on enquiries or information submitted through a form, message, or other lead action.</li><li><strong>Sales</strong> focus on purchase-related actions that can be measured and communicated back to the platform.</li></ul>
  <p>Meta advises advertisers to choose an objective that aligns with the business goal because its delivery system uses that choice to find people who are more likely to take the related action. Review the current <a href="https://www.facebook.com/business/ads/ad-objectives" target="_blank" rel="noopener noreferrer">Meta campaign objective guidance</a> when setting up or reassessing a campaign.</p>
  <p>If the goal is qualified enquiries, a low cost per click is not enough by itself. The useful measure is what happens after the click: landing-page visits, completed forms, lead quality, response time, appointments, and eventually the business outcomes that can be measured responsibly.</p>

  <h2 id="why-ads-underperform">Why your Facebook Ads may not be getting results</h2>
  <h3>1. The campaign objective does not match the desired outcome</h3>
  <p><strong>What the problem is:</strong> The campaign asks Meta to optimize for an action that is easier to produce but different from the result the business actually needs.</p><p><strong>Why it matters:</strong> Delivery is influenced by the selected objective and optimization event. A traffic campaign may find people likely to visit a page, but that does not automatically mean they are the people most likely to submit a form or purchase.</p><p><strong>Illustration:</strong> A local consultancy wants discovery calls but runs a campaign optimized mainly for link clicks. The account records inexpensive visits, yet few visitors complete the consultation form.</p><p><strong>Check:</strong> Compare the selected objective, conversion location, performance goal, and tracked event with the real business outcome.</p><p><strong>Action:</strong> Choose the closest appropriate objective and ensure the desired action can be measured reliably before drawing conclusions from cost-per-click data.</p>

  <h3>2. The offer or value proposition is unclear</h3>
  <p><strong>What the problem is:</strong> The advertisement describes the business but gives the audience no clear reason to act now.</p><p><strong>Why it matters:</strong> A well-targeted advertisement cannot compensate for an offer people do not understand, do not value, or do not trust.</p><p><strong>Illustration:</strong> A fitness studio promotes “quality personal training” without explaining who the sessions are for, what is included, or what the first step involves.</p><p><strong>Check:</strong> Ask whether a new visitor can quickly understand the audience, problem, value, conditions, and next step.</p><p><strong>Action:</strong> Rewrite the offer in customer language. Clarify what is available, who it may help, and what happens after the click without adding exaggerated promises.</p>

  <h3>3. The audience and message do not fit each other</h3>
  <p><strong>What the problem is:</strong> The audience may be too broad, too narrow, poorly defined, or presented with a message that does not match its situation.</p><p><strong>Why it matters:</strong> Relevance comes from the combination of audience, offer, and creative—not targeting controls alone.</p><p><strong>Illustration:</strong> A bookkeeping service uses the same technical message for new sole traders and established companies with finance teams, even though their concerns differ.</p><p><strong>Check:</strong> Review geography, customer stage, exclusions, existing-customer data, and whether the creative speaks to a recognizable problem.</p><p><strong>Action:</strong> Group audiences only when the same message and offer make sense for them. Avoid narrowing without evidence; a small audience can also limit delivery and learning.</p>

  <h3>4. The creative, headline, or copy does not earn attention</h3>
  <p><strong>What the problem is:</strong> The advertisement may look generic, communicate too much, hide the main benefit, or fail to make sense without additional context.</p><p><strong>Why it matters:</strong> The creative is the first part of the campaign most people experience. If it does not communicate relevance quickly, the rest of the journey receives fewer opportunities.</p><p><strong>Illustration:</strong> A restaurant uses a dark, text-heavy poster containing its full menu instead of a clear visual and one specific reason to visit.</p><p><strong>Check:</strong> View the advertisement on a phone. Is the main idea obvious? Does the first line support the visual? Is the branding recognizable without dominating the message?</p><p><strong>Action:</strong> Test meaningfully different concepts rather than tiny cosmetic changes. Keep the offer and evaluation method consistent so the comparison is useful.</p>

  <h3>5. The call to action is weak or mismatched</h3>
  <p><strong>What the problem is:</strong> The advertisement attracts attention but leaves the visitor unsure what to do next—or asks for a commitment that feels too large for their level of awareness.</p><p><strong>Why it matters:</strong> The call to action connects interest with the next step. It should match both the offer and the destination.</p><p><strong>Illustration:</strong> An unfamiliar software provider uses “Buy now” for a complex service that normally requires a demonstration and internal approval.</p><p><strong>Check:</strong> Confirm that the button, copy, landing-page heading, and form all describe the same action.</p><p><strong>Action:</strong> Use one clear next step, such as requesting information, booking a consultation, starting a trial, or purchasing—whichever fits the decision.</p>

  <h3>6. The landing page creates friction</h3>
  <p><strong>What the problem is:</strong> The page may load slowly, look different from the advertisement, hide essential information, use an unnecessarily long form, or work poorly on mobile.</p><p><strong>Why it matters:</strong> An ad click is only a transition. The landing page must continue the same promise and make the next step easy to understand.</p><p><strong>Illustration:</strong> A home-services ad promotes a free assessment, but the destination is a general homepage where visitors must search for the relevant service.</p><p><strong>Check:</strong> Test the complete journey on a mobile device. Compare link clicks with landing-page views, inspect loading speed, and check whether the offer and CTA remain consistent.</p><p><strong>Action:</strong> Send visitors to the most relevant page, remove avoidable form fields, add genuine trust information, and optimize the hero image and page speed. Google’s <a href="https://web.dev/articles/optimize-lcp" target="_blank" rel="noopener noreferrer">Largest Contentful Paint guidance</a> explains why the main content should load promptly.</p>

  <h3>7. Conversion tracking is incomplete or incorrect</h3>
  <p><strong>What the problem is:</strong> Important actions may not be recorded, may fire on the wrong page, or may be counted more than once.</p><p><strong>Why it matters:</strong> Incomplete data makes diagnosis difficult and can prevent the delivery system from receiving useful outcome signals.</p><p><strong>Illustration:</strong> A thank-you-page event fires whenever the page is refreshed, while phone calls and messaging enquiries are not recorded at all.</p><p><strong>Check:</strong> Test the journey yourself. Confirm that events fire only when intended, the domain and event setup are correct, and Ads Manager, analytics, and business records can be reconciled.</p><p><strong>Action:</strong> Review the <a href="https://www.facebook.com/business/tools/meta-pixel" target="_blank" rel="noopener noreferrer">Meta Pixel</a> and, where suitable, the <a href="https://www.facebook.com/business/m/conversions-api" target="_blank" rel="noopener noreferrer">Conversions API</a>. Tracking must also respect applicable privacy and consent requirements.</p>

  <h3>8. Budget, bidding, or delivery conditions limit useful data</h3>
  <p><strong>What the problem is:</strong> The campaign may have too little opportunity to reach and learn from relevant actions, or delivery may be constrained by audience size, schedule, bid controls, eligibility, or competition.</p><p><strong>Why it matters:</strong> A campaign cannot produce stable evidence if it rarely delivers or receives too few meaningful events.</p><p><strong>Illustration:</strong> A business divides a modest budget across many ad sets, audiences, and creatives. Each receives only a small amount of delivery, so comparisons remain uncertain.</p><p><strong>Check:</strong> Review delivery status, warnings, spend, reach, frequency, event volume, audience overlap, schedule, and how the budget is divided.</p><p><strong>Action:</strong> Simplify unnecessary fragmentation and align the setup with the available budget and volume. There is no universal minimum budget; the appropriate level depends on the market, objective, offer, and expected action cost.</p>

  <h3>9. Too many changes prevent useful evaluation</h3>
  <p><strong>What the problem is:</strong> Budgets, audiences, creative, and optimization settings are changed repeatedly before enough relevant evidence accumulates.</p><p><strong>Why it matters:</strong> When several variables change together, it becomes difficult to understand which change influenced the result. Significant edits may also affect delivery and learning.</p><p><strong>Illustration:</strong> A retailer replaces the creative, doubles the budget, changes the audience, and rewrites the landing page on the same day, then attributes the next result to one of those changes.</p><p><strong>Check:</strong> Review the account history and record what changed, when, and why.</p><p><strong>Action:</strong> Form a hypothesis, prioritize one or two changes, define the meaningful measure, and evaluate using enough relevant data for the business context. Avoid applying a fixed waiting period to every campaign.</p>

  <h3>10. Leads are not followed up effectively</h3>
  <p><strong>What the problem is:</strong> The advertising campaign generates enquiries, but response time, qualification, communication, or the sales process prevents them from progressing.</p><p><strong>Why it matters:</strong> Advertising can begin a conversation; it cannot replace the experience after the form is submitted.</p><p><strong>Illustration:</strong> A potential customer submits an enquiry on Monday but receives a generic reply several days later, after contacting another provider.</p><p><strong>Check:</strong> Measure response time, contact rate, qualified-lead rate, appointment attendance, reasons for rejection, and the outcome of follow-up attempts.</p><p><strong>Action:</strong> Agree on ownership, use a clear response process, acknowledge enquiries promptly, and feed lead-quality information back into campaign decisions.</p>

  <h2 id="diagnose">How to identify where your campaign is failing</h2>
  <p>Read campaign data as clues along a journey rather than isolated scores. Multiple issues may occur at the same time.</p>
  <div class="diagnostic-table" role="region" aria-label="Facebook Ads diagnostic clues" tabindex="0"><table><thead><tr><th>What you observe</th><th>What to investigate</th></tr></thead><tbody><tr><td>Few impressions or limited delivery</td><td>Campaign status, eligibility, audience size, schedule, budget, bid controls, placement availability, and delivery warnings.</td></tr><tr><td>Impressions but few clicks</td><td>Creative clarity, offer strength, headline, audience-message alignment, placement, and whether the CTA is understandable.</td></tr><tr><td>Clicks but fewer landing-page visits</td><td>Page speed, accidental clicks, tracking definitions, redirects, broken links, mobile compatibility, and the transition from ad to page.</td></tr><tr><td>Visitors but few enquiries or purchases</td><td>Offer continuity, page usability, form length, trust signals, price or conditions, tracking, and conversion friction.</td></tr><tr><td>Leads but few suitable opportunities</td><td>Audience, message, qualification questions, offer expectations, lead source, and how “qualified” is defined.</td></tr><tr><td>Suitable leads but few customers</td><td>Response speed, follow-up consistency, sales conversation, availability, pricing, customer fit, and offline outcomes.</td></tr></tbody></table></div>
  <p>For example, high click volume with low landing-page visits points to a different investigation than strong landing-page traffic with weak form completion. Start where the largest loss appears, but verify the surrounding data before assuming one metric proves the cause.</p>

  <h2 id="audit-checklist">Facebook Ads audit checklist</h2>
  <ul class="article-checklist"><li>The business outcome is written clearly.</li><li>The campaign objective and optimization event match that outcome as closely as practical.</li><li>The offer is understandable, relevant, and free from unsupported promises.</li><li>The audience and message make sense together.</li><li>The visual, headline, primary text, and CTA communicate one coherent idea.</li><li>The advertisement and landing page present the same offer and next step.</li><li>The landing page is usable and reasonably fast on mobile.</li><li>Pixel, server-side, form, call, or offline tracking is tested where applicable.</li><li>Success is evaluated using meaningful costs and outcomes, not impressions or clicks alone.</li><li>The budget and structure provide enough opportunity to collect useful evidence.</li><li>Changes are documented and based on a clear hypothesis.</li><li>Lead quality, response time, follow-up, and sales outcomes are reviewed with campaign data.</li></ul>

  <h2 id="next-steps">What should you do next?</h2>
  <ol class="article-steps"><li><strong>Define the business outcome.</strong> Decide whether the immediate goal is awareness, qualified enquiries, appointments, purchases, or another measurable step.</li><li><strong>Review the available campaign and conversion data.</strong> Include Ads Manager, website analytics, form records, calls, messages, and sales information where appropriate.</li><li><strong>Identify the weakest part of the journey.</strong> Look for the transition where the largest or most important loss occurs.</li><li><strong>Prioritize one or two evidence-based changes.</strong> Choose changes that address the suspected cause and can be evaluated clearly.</li><li><strong>Allow an appropriate evaluation period.</strong> Base it on the objective, event volume, buying cycle, budget, and amount of usable data—not a universal number of days.</li><li><strong>Compare meaningful results.</strong> Review lead quality, cost per meaningful action, and downstream outcomes before deciding what to keep or change next.</li></ol>
  <p>Do not increase spending simply because a campaign is underperforming. More budget may produce more of the same activity if the objective, offer, page, tracking, or follow-up remains weak.</p>

  <h2>Diagnose before you rebuild</h2>
  <p>Facebook and Instagram advertising performance is the result of connected decisions. The objective guides delivery. The offer and creative earn attention. The landing page continues the promise. Tracking provides evidence. Follow-up determines what happens to the opportunity.</p>
  <p>A campaign may need a new creative, a clearer offer, better tracking, a simpler landing page, a different objective, or a stronger follow-up process. The responsible way to find out is to examine the whole journey, identify the weakest point, and make focused changes instead of random edits.</p>
  <p>If you would like support reviewing the complete journey, learn more about the <a href="/services/paid-advertising/">Paid Advertising service</a> and the practical areas it may cover.</p>
  <aside class="article-cta"><span class="eyebrow">FREE CONSULTATION</span><h2>Not sure why your ads are not generating the results you expected?</h2><p>Book a free consultation to discuss your business goals, current marketing challenges, and practical next steps. The conversation can help you organize what to review without promising guaranteed leads, sales, or revenue.</p><a class="button button-primary" href="/consultation/">Book a Free Consultation</a></aside>
  <div class="article-sources"><h2>Helpful official resources</h2><ul><li><a href="https://www.facebook.com/business/ads/ad-objectives" target="_blank" rel="noopener noreferrer">Meta: Campaign objectives</a></li><li><a href="https://www.facebook.com/business/tools/meta-pixel" target="_blank" rel="noopener noreferrer">Meta: Meta Pixel</a></li><li><a href="https://www.facebook.com/business/m/conversions-api" target="_blank" rel="noopener noreferrer">Meta: Conversions API</a></li><li><a href="https://web.dev/articles/optimize-lcp" target="_blank" rel="noopener noreferrer">web.dev: Optimize Largest Contentful Paint</a></li></ul></div>
  <a class="article-back article-back-bottom" href="/blog/">← Return to all articles</a>
  </div></div>${relatedArticles(facebookAdsArticle.slug)}${articleBackToTop()}</article>`
});

const formEndpoint = '/api/submit-form';
const productionOrigin = 'https://aadityadahal1.com.np';
const formBackendFields = (sourcePath, formType) => `<input type="hidden" name="form_type" value="${formType}"><input type="hidden" name="submission_id" value=""><input type="hidden" name="source_page" value="${productionOrigin}${sourcePath}" data-source-url><input type="hidden" name="submission_date_time" value="" data-submission-time><input type="text" name="_honey" tabindex="-1" autocomplete="off" class="form-honeypot" aria-hidden="true">`;
const formFallback = (subject) => `<p class="form-fallback" data-form-fallback hidden>The form service is temporarily unavailable. Your information is still here. <a href="mailto:adtiyadahal964@gmail.com?subject=${encodeURIComponent(subject)}">Email Aaditya directly</a> or try again shortly.</p>`;

const inquiryForm = (kind) => `<form class="inquiry-form" data-submit-form="${kind}" data-ajax-action="${formEndpoint}" action="${formEndpoint}" method="POST" novalidate>
  ${formBackendFields('/contact/','contact')}
  <div data-form-content>
  <p class="required-help">Fields marked <span aria-hidden="true">*</span> are required.</p>
  <div class="field-row">
    <div class="form-field"><label for="contact-full-name"><span class="field-title">Full Name <b aria-hidden="true">*</b></span></label><input id="contact-full-name" name="full_name" type="text" autocomplete="name" required minlength="2" aria-describedby="contact-full-name-error"><span class="field-error" id="contact-full-name-error" aria-live="polite"></span></div>
    <div class="form-field"><label for="contact-email"><span class="field-title">Email Address <b aria-hidden="true">*</b></span></label><input id="contact-email" name="email" type="email" autocomplete="email" required aria-describedby="contact-email-error"><span class="field-error" id="contact-email-error" aria-live="polite"></span></div>
  </div>
  <div class="form-field"><label for="contact-enquiry-type"><span class="field-title">Subject or Enquiry Type <b aria-hidden="true">*</b></span></label><select id="contact-enquiry-type" name="enquiry_type" required aria-describedby="contact-enquiry-type-error"><option value="">Choose an enquiry type</option><option>General question</option><option>Service enquiry</option><option>Partnership idea</option><option>Other</option></select><span class="field-error" id="contact-enquiry-type-error" aria-live="polite"></span></div>
  <div class="form-field"><label for="contact-message"><span class="field-title">Message <b aria-hidden="true">*</b></span></label><textarea id="contact-message" name="message" rows="6" required minlength="10" placeholder="How can I help?" aria-describedby="contact-message-error"></textarea><span class="field-error" id="contact-message-error" aria-live="polite"></span></div>
  <button class="button button-primary" type="submit"><span class="button-label">Send Message</span></button>
  <p class="form-note privacy-note">Your information will only be used to respond to your enquiry or consultation request. <a href="/privacy/">Read the Privacy Policy.</a></p>
  <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  ${formFallback('New Contact Message — Aaditya Creatives')}
  </div>
  <section class="form-success" data-form-success hidden tabindex="-1" role="status" aria-live="polite"><p data-success-message></p><button class="button button-secondary" type="button" data-form-reset>Send Another Enquiry</button></section>
</form>`;

const consultationForm = () => `<form class="inquiry-form consultation-form" data-submit-form="consultation" data-ajax-action="${formEndpoint}" action="${formEndpoint}" method="POST" novalidate>
  ${formBackendFields('/consultation/','consultation')}
  <div data-form-content>
  <p class="required-help">Fields marked <span aria-hidden="true">*</span> are required.</p>
  <p class="progress-status" data-progress-status role="status" aria-live="polite">0 required fields complete.</p>
  <div class="consultation-fields" data-consultation-fields>
  <span class="progress-rail" aria-hidden="true"><span></span></span>
  <div class="field-row">
    <div class="form-field"><label for="consultation-full-name"><span class="field-title">Full Name <b aria-hidden="true">*</b></span></label><input id="consultation-full-name" name="full_name" type="text" autocomplete="name" required minlength="2" placeholder="Enter your full name" aria-describedby="consultation-full-name-error"><span class="field-error" id="consultation-full-name-error" aria-live="polite"></span></div>
    <div class="form-field"><label for="consultation-business"><span class="field-title">Business Name <b aria-hidden="true">*</b></span></label><input id="consultation-business" name="business_name" type="text" autocomplete="organization" required minlength="2" placeholder="Enter your business name" aria-describedby="consultation-business-error"><span class="field-error" id="consultation-business-error" aria-live="polite"></span></div>
  </div>
  <div class="field-row">
    <div class="form-field"><label for="consultation-email"><span class="field-title">Email Address <b aria-hidden="true">*</b></span></label><input id="consultation-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" aria-describedby="consultation-email-error"><span class="field-error" id="consultation-email-error" aria-live="polite"></span></div>
    <div class="form-field"><label for="consultation-phone"><span class="field-title">Phone / WhatsApp Number <b aria-hidden="true">*</b></span></label><input id="consultation-phone" name="phone_number" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+977 98XXXXXXXX" aria-describedby="consultation-phone-help consultation-phone-error"><span class="field-help" id="consultation-phone-help">Include your country code.</span><span class="field-error" id="consultation-phone-error" aria-live="polite"></span></div>
  </div>
  <div class="form-field"><label for="consultation-website"><span class="field-title">Website or Social Media Link <span class="optional-indicator">Optional</span></span></label><input id="consultation-website" name="website_social" type="url" inputmode="url" placeholder="https://yourwebsite.com" aria-describedby="consultation-website-help consultation-website-error"><span class="field-help" id="consultation-website-help">Share a website or social profile if available.</span><span class="field-error" id="consultation-website-error" aria-live="polite"></span></div>
  <div class="form-field"><label for="consultation-challenge"><span class="field-title">Briefly Describe Your Main Business Challenge <span class="optional-indicator">Optional</span></span></label><textarea id="consultation-challenge" name="business_challenge" rows="3" maxlength="1000" placeholder="Tell me briefly what is getting in the way of your business growth" aria-describedby="consultation-challenge-help consultation-challenge-error"></textarea><span class="field-help" id="consultation-challenge-help">A short overview is enough—we can discuss the details during the call.</span><span class="field-error" id="consultation-challenge-error" aria-live="polite"></span></div>
  </div>
  <button class="button button-primary consultation-action" type="submit"><span class="consultation-action-label">Book My Free Consultation</span></button>
  <p class="form-note privacy-note">Your information will only be used to respond to your consultation request. <a href="/privacy/">Read the Privacy Policy.</a></p>
  <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  ${formFallback('New Free Consultation Request — Aaditya Creatives')}
  </div>
  <section class="form-success" data-form-success hidden tabindex="-1" role="status" aria-live="polite"><p data-success-message></p><button class="button button-secondary" type="button" data-form-reset>Send Another Enquiry</button></section>
</form>`;

const aiMarketingStructuredData = JSON.stringify({
  '@context':'https://schema.org',
  '@type':'BlogPosting',
  headline:aiMarketingArticle.title,
  description:aiMarketingArticle.description,
  image:`${siteOrigin}${aiMarketingArticle.image}`,
  author:{'@type':'Person',name:'Aaditya Dahal'},
  datePublished:aiMarketingArticle.publishedAt,
  publisher:{'@type':'Organization',name:'Aaditya Creatives'},
  mainEntityOfPage:`${siteOrigin}/blog/${aiMarketingArticle.slug}/`
}).replaceAll('<','\\u003c');

const aiMarketingArticlePage = page({
  title:'How Small Businesses Can Use AI in Digital Marketing',
  description:aiMarketingArticle.description,
  active:'/blog/',
  canonical:`${siteOrigin}/blog/${aiMarketingArticle.slug}/`,
  ogImage:`${siteOrigin}${aiMarketingArticle.image}`,
  ogType:'article',
  headExtra:`<meta property="article:published_time" content="${aiMarketingArticle.publishedAt}"><meta name="keywords" content="AI in digital marketing for small businesses, AI marketing tools, social media planning, content creation, customer research"><script type="application/ld+json">${aiMarketingStructuredData}</script>`,
  bodyClassExtra:'page-blog-article',
  body:`<article class="blog-article" data-article-root data-article-slug="${aiMarketingArticle.slug}"><header class="article-hero"><div class="shell article-hero-grid"><div class="article-hero-copy">${articleBreadcrumb(aiMarketingArticle)}<span class="eyebrow">${aiMarketingArticle.category}</span><h1>${aiMarketingArticle.title}</h1><p class="article-deck">A practical guide to using AI for research, planning, content, email, websites, and analysis—without replacing human judgment or exposing sensitive information.</p><div class="article-meta"><span>By Aaditya Dahal</span><time datetime="${aiMarketingArticle.publishedAt}">${formatArticleDate(aiMarketingArticle.publishedAt)}</time><span data-current-reading-time>${aiMarketingArticle.readingTime}</span></div></div>${aiMarketingThumbnail({className:'article-hero-image',eager:true})}</div></header>
  <div class="shell article-layout">${articleSidebar()}<div class="article-content" data-article-content>
  <p class="article-intro">Small-business marketing often has to happen between customer work, administration, sales, and everyday operations. Researching an audience, planning content, writing emails, creating advertisements, and reviewing performance all require time that may not be available.</p>
  <p>AI can support parts of that workload. It can organize notes, suggest starting points, create first drafts, and help a business owner ask better questions about marketing data. It cannot automatically understand every customer, create a complete strategy, verify every fact, or guarantee sales.</p>
  <p>The most sensible approach is to give AI one clearly defined job, provide relevant non-sensitive context, review the output carefully, and measure whether the workflow improves quality or saves useful time. Current <a href="https://aws.amazon.com/smart-business/resources-for-smb/ai-in-marketing/" target="_blank" rel="noopener noreferrer">AWS guidance for small and medium businesses</a> similarly recommends starting with a small, measurable use case and expanding only when it is working.</p>

  <h2 id="what-ai-can-do">What can AI actually do in digital marketing?</h2>
  <p>Most widely available generative AI tools predict and produce text, images, summaries, or classifications from the instructions and information they receive. In marketing, that makes them useful assistants for brainstorming, organizing, drafting, adapting, and reviewing material.</p>
  <p>AI is generally strongest when the task has a clear input and output: turn interview notes into themes, suggest ten headline directions, organize a monthly content plan, or summarize a campaign report. Human judgment remains essential for strategy, factual accuracy, brand positioning, legal or platform requirements, customer empathy, approval, and final publication.</p>
  <p>Google’s <a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" target="_blank" rel="noopener noreferrer">guidance on generative AI content</a> emphasizes accuracy, quality, relevance, and value. Producing large volumes of pages without adding value can conflict with its spam policies. AI assistance is not the problem; publishing weak, inaccurate, or unhelpful material is.</p>

  <h2 id="six-practical-uses">Six practical ways small businesses can use AI</h2>
  <p>You do not need all six. Choose the application connected to your most important current bottleneck and a result you can reasonably observe.</p>

  <h3>1. Customer and audience research</h3>
  <p><strong>The problem:</strong> Customer comments, enquiry notes, reviews, and sales conversations contain useful information, but a small team may not have time to organize it.</p>
  <p><strong>Practical workflow:</strong> Remove personal or confidential details, combine genuine feedback, and ask AI to group repeated questions, objections, desired outcomes, and language customers use. Treat the result as a set of hypotheses to verify through interviews, surveys, search data, or further conversations.</p>
  <p><strong>Hypothetical example:</strong> A local accounting firm summarizes anonymized enquiry notes and discovers that many prospects ask about bookkeeping deadlines and pricing clarity. It validates those themes before planning FAQs.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Group these anonymized customer questions into recurring themes. Quote the exact wording where useful, flag anything uncertain, and suggest five interview questions that could verify the patterns.”</blockquote>
  <p><strong>Verify:</strong> Check that every theme is supported by real evidence and that the input contains no sensitive information. <strong>Measure:</strong> Track whether the resulting interviews or content answer more genuine questions and reduce repeated enquiries.</p>

  <h3>2. Social media content planning</h3>
  <p><strong>The problem:</strong> Publishing becomes inconsistent when every post begins with a blank page.</p>
  <p><strong>Practical workflow:</strong> Give the tool a clear audience, offer, customer questions, brand voice, and publishing capacity. Ask it to organize themes into a realistic calendar, then add original experience, examples, photography, and final editing.</p>
  <p><strong>Hypothetical example:</strong> A café uses real customer questions about ingredients, ordering, and events to plan two useful posts each week rather than producing daily generic captions.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Create a four-week plan with two posts per week for [audience]. Use these verified customer questions. Include the purpose, format, key message, and CTA for each post. Do not invent claims or testimonials.”</blockquote>
  <p><strong>Verify:</strong> Confirm facts, tone, dates, prices, and ownership of media. <strong>Measure:</strong> Compare planning time, consistency, relevant replies, saves, enquiries, or website actions—not post volume alone.</p>

  <h3>3. Marketing copy and advertising ideas</h3>
  <p><strong>The problem:</strong> A business may know its offer but struggle to express it clearly or develop different creative directions.</p>
  <p><strong>Practical workflow:</strong> Supply a factual offer brief, audience problem, proof available, restrictions, and desired action. Use AI to brainstorm distinct angles, headlines, or first drafts. Select and rewrite the strongest options before checking the platform’s current requirements.</p>
  <p><strong>Hypothetical example:</strong> A tutoring business asks for headline directions focused separately on confidence, exam preparation, and parent communication, then chooses the angle best supported by its actual service.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Using only this approved offer information, draft five distinct headline and primary-text concepts for [audience]. Keep claims factual, explain the idea behind each concept, and use [action] as the CTA.”</blockquote>
  <p><strong>Verify:</strong> Review every claim, price, condition, targeting assumption, and platform rule. <strong>Measure:</strong> Test a small number of meaningfully different concepts against the same goal rather than assuming the first draft is effective.</p>

  <h3>4. Email marketing</h3>
  <p><strong>The problem:</strong> Welcome emails, newsletters, and follow-ups are valuable but easy to postpone.</p>
  <p><strong>Practical workflow:</strong> Define the reader, reason for the email, one useful message, and next action. Ask for a structured draft, then personalize it with genuine information and review consent, unsubscribe, privacy, and sender requirements applicable to your business.</p>
  <p><strong>Hypothetical example:</strong> A small workshop drafts a three-email welcome sequence explaining what subscribers will receive, a useful maintenance tip, and how to request help.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Draft a three-email welcome sequence for people who voluntarily joined [list]. Use this approved information, include one purpose and CTA per email, and mark where a real example or business detail is needed.”</blockquote>
  <p><strong>Verify:</strong> Do not paste customer records into a tool without understanding its data practices and having a lawful basis. <strong>Measure:</strong> Review delivery, unsubscribes, relevant clicks, replies, and completed actions alongside the time required to prepare the sequence.</p>

  <h3>5. Website and SEO content</h3>
  <p><strong>The problem:</strong> Useful website pages and articles require structure, clarity, and repeated editing.</p>
  <p><strong>Practical workflow:</strong> Start from genuine customer questions and your own verified knowledge. Use AI to organize an outline, identify missing explanations, improve readability, or draft titles and descriptions. Add original value and fact-check the final page.</p>
  <p><strong>Hypothetical example:</strong> A home-services business turns real pre-booking questions into an FAQ outline, then has a qualified person confirm the answers before publication.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Organize these verified customer questions into a helpful page outline. Identify gaps that require an expert answer. Do not invent facts, prices, guarantees, or local regulations.”</blockquote>
  <p><strong>Verify:</strong> Confirm expertise, accuracy, authorship, internal links, metadata, and whether the page genuinely helps the intended reader. Google’s <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">people-first content guidance</a> recommends useful original information rather than content created mainly to attract search traffic. <strong>Measure:</strong> Look at useful search queries, engaged visits, consultation paths, and whether customers find answers.</p>

  <h3>6. Marketing performance analysis</h3>
  <p><strong>The problem:</strong> Reports can contain many metrics without explaining what should be investigated next.</p>
  <p><strong>Practical workflow:</strong> Export only appropriate, non-sensitive summary data; define each metric and campaign goal; ask AI to describe patterns and questions—not to declare a final cause. Compare its observations with analytics, campaign setup, customer feedback, and business records.</p>
  <p><strong>Hypothetical example:</strong> An online retailer provides weekly totals for reach, visits, enquiries, and orders. AI notices that visits remained stable while completed checkouts declined, prompting a manual review of the checkout experience.</p>
  <blockquote class="article-prompt"><strong>Starting prompt:</strong> “Summarize the patterns in this anonymized weekly report. Separate observations from possible explanations, list missing information, and suggest five checks. Do not claim causation.”</blockquote>
  <p><strong>Verify:</strong> Confirm definitions, date ranges, tracking quality, external factors, and whether enough data exists. <strong>Measure:</strong> Judge whether the analysis produces faster, better-supported questions and decisions—not whether it generates a longer report.</p>

  <h2 id="choosing-tools">Practical tools and how to choose them</h2>
  <p>Tool categories may include general writing assistants, design assistants, email or CRM features, social scheduling tools, analytics assistants, and automation platforms. The best category is the one that fits a defined workflow; no single product is universally best.</p>
  <ul><li><strong>Cost:</strong> Compare the free plan, paid limits, usage caps, and the value of time saved.</li><li><strong>Ease of use:</strong> Prefer a tool the responsible person can use consistently without creating another complicated process.</li><li><strong>Integration:</strong> Start with safe AI features already available in tools you use before purchasing a new stack.</li><li><strong>Privacy:</strong> Review what data is collected, retained, used for training, shared, or controlled by administrators.</li><li><strong>Output quality:</strong> Test the tool on your actual task and check accuracy, tone, usefulness, and edit time.</li><li><strong>Business relevance:</strong> Define the result before subscribing. A tool that produces more content is not valuable if that content does not help customers or the team.</li></ul>
  <p>The New Zealand National Cyber Security Centre’s <a href="https://www.ncsc.govt.nz/protect-your-organisation/ai-guide-for-small-businesses/" target="_blank" rel="noopener noreferrer">AI guide for small businesses</a> highlights data leaks, privacy breaches, unreliable or manipulated outputs, and supply-chain risks. Review settings, terms, privacy policies, and internal rules before allowing business information into any AI service.</p>

  <h2 id="seven-day-plan">A simple 7-day getting-started plan</h2>
  <ol class="article-steps"><li><strong>Identify one bottleneck.</strong> Choose a recurring marketing task that consumes time and has a clear purpose.</li><li><strong>Gather safe inputs.</strong> Collect approved business information and anonymized customer evidence without sensitive data.</li><li><strong>Brainstorm and organize.</strong> Ask AI for options, themes, or a first structure—not a final answer.</li><li><strong>Review manually.</strong> Correct facts, add original expertise, improve the brand voice, and remove unsupported claims.</li><li><strong>Use one suitable output.</strong> Publish, send, or test only after the responsible person approves it.</li><li><strong>Review feedback.</strong> Record time spent, quality issues, customer response, and the most relevant performance measure.</li><li><strong>Decide what to do next.</strong> Improve, repeat, pause, or stop the workflow based on evidence.</li></ol>
  <p>Seven days is enough to test a small workflow, not to promise business growth. Some channels and buying decisions require longer evaluation periods.</p>

  <h2 id="mistakes">Common mistakes to avoid</h2>
  <ul><li>Publishing unchecked AI output or treating confident wording as proof.</li><li>Producing high volumes of generic content with little original value.</li><li>Sharing private customer, employee, financial, contractual, or strategic information without appropriate safeguards.</li><li>Treating AI-generated audience descriptions as verified customer research.</li><li>Automating every customer interaction and removing the option for human help.</li><li>Buying several tools before defining the actual business problem.</li><li>Measuring words, posts, or drafts instead of quality, time saved, enquiries, or another meaningful outcome.</li></ul>

  <h2 id="action-checklist">A practical action checklist</h2>
  <ul class="article-checklist"><li>Choose one real marketing bottleneck.</li><li>Define what a useful result would look like.</li><li>Use approved, relevant, non-sensitive information.</li><li>Ask AI for a draft, structure, or questions—not unquestioned truth.</li><li>Fact-check and edit every customer-facing output.</li><li>Keep final strategy and publication decisions with a responsible person.</li><li>Measure quality, useful time saved, and a relevant business signal.</li><li>Document what worked, what failed, and what should change.</li></ul>
  <p>AI is most useful when it supports a clear process. Start with one problem, one appropriate workflow, human review, and one way to evaluate the result. If that small test is useful and safe, you can expand gradually.</p>
  <p>For more context, explore the <a href="/services/ai-powered-digital-marketing/">AI-Powered Digital Marketing service</a> or read <a href="/blog/${facebookAdsArticle.slug}/">why Facebook Ads may not be getting results</a>.</p>

  <section class="article-cta"><span class="eyebrow">FREE CONSULTATION</span><h2>Not sure where AI could fit into your marketing?</h2><p>Book a free consultation to discuss your business goals, current challenges, and practical next steps—without assuming that every task needs AI.</p><a class="button button-primary" href="/consultation/">Book a Free Consultation</a></section>
  <section class="article-sources"><h2>Further reading</h2><ul><li><a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" target="_blank" rel="noopener noreferrer">Google Search: Guidance on generative AI content</a></li><li><a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">Google Search: Creating helpful, reliable, people-first content</a></li><li><a href="https://www.ncsc.govt.nz/protect-your-organisation/ai-guide-for-small-businesses/" target="_blank" rel="noopener noreferrer">New Zealand NCSC: Artificial intelligence guide for small businesses</a></li><li><a href="https://aws.amazon.com/smart-business/resources-for-smb/ai-in-marketing/" target="_blank" rel="noopener noreferrer">AWS: AI marketing strategies for SMB growth and risk management</a></li></ul></section>
  <p class="article-back-bottom"><a href="/blog/">← Return to all articles</a></p>
  </div></div>${relatedArticles(aiMarketingArticle.slug)}${articleBackToTop()}</article>`
});

const strategyStructuredData = JSON.stringify({
  '@context':'https://schema.org',
  '@type':'BlogPosting',
  headline:strategyArticle.title,
  description:strategyArticle.description,
  image:`${siteOrigin}${strategyArticle.image}`,
  author:{'@type':'Person',name:'Aaditya Dahal'},
  datePublished:strategyArticle.publishedAt,
  publisher:{'@type':'Organization',name:'Aaditya Creatives'},
  mainEntityOfPage:`${siteOrigin}/blog/${strategyArticle.slug}/`
}).replaceAll('<','\\u003c');

const strategyArticlePage = page({
  title:'Simple Digital Marketing Strategy for Small Business',
  description:strategyArticle.description,
  active:'/blog/',
  canonical:`${siteOrigin}/blog/${strategyArticle.slug}/`,
  ogImage:`${siteOrigin}${strategyArticle.image}`,
  ogType:'article',
  headExtra:`<meta property="article:published_time" content="${strategyArticle.publishedAt}"><meta name="keywords" content="digital marketing strategy for small businesses, marketing plan, target audience, digital marketing channels, marketing budget, marketing goals"><script type="application/ld+json">${strategyStructuredData}</script>`,
  bodyClassExtra:'page-blog-article',
  body:`<article class="blog-article" data-article-root data-article-slug="${strategyArticle.slug}"><header class="article-hero"><div class="shell article-hero-grid"><div class="article-hero-copy">${articleBreadcrumb(strategyArticle)}<span class="eyebrow">${strategyArticle.category}</span><h1>${strategyArticle.title}</h1><p class="article-deck">A practical seven-step framework for deciding what to prioritize, how to use a limited budget, and how to learn from real customer and performance evidence.</p><div class="article-meta"><span>By Aaditya Dahal</span><time datetime="${strategyArticle.publishedAt}">${formatArticleDate(strategyArticle.publishedAt)}</time><span data-current-reading-time>${strategyArticle.readingTime}</span></div></div>${strategyThumbnail({className:'article-hero-image',eager:true})}</div></header>
  <div class="shell article-layout">${articleSidebar()}<div class="article-content" data-article-content>
  <p class="article-intro">A small business can spend weeks posting on social media, updating its website, trying advertisements, and testing new tools without knowing whether those activities support the same goal. The problem is not always a lack of effort. It is often a lack of direction.</p>
  <p>A simple digital marketing strategy connects the business goal, customer, offer, message, channels, budget, activities, and measurement. It helps a business decide what deserves attention now—and what can wait.</p>
  <p>A strategy cannot guarantee leads, sales, rankings, or revenue. Markets, competitors, customer needs, pricing, execution, and timing all affect outcomes. Its value is that it gives the business a reason for each action and a way to learn from results.</p>

  <h2 id="what-strategy-means">What is a digital marketing strategy?</h2>
  <p>A strategy is not a list such as “post on Instagram, run ads, improve SEO, and send emails.” Those are possible activities. A strategy explains why certain activities were chosen, who they are intended to reach, what message they should communicate, what resources they require, and how progress will be judged.</p>
  <p>The U.S. Small Business Administration’s <a href="https://www.sba.gov/counseling/manage-your-business/" target="_blank" rel="noopener noreferrer">marketing-plan guidance</a> separates strategy from action: a business plan contains the central marketing strategy, while a marketing plan turns that strategy into actions. It recommends defining a target market, competitive advantage, sales process, goals, channels, budget, and measurement.</p>
  <p>A useful digital marketing strategy therefore answers seven questions:</p>
  <ol><li>What business result are we trying to support?</li><li>Which customers are most relevant?</li><li>What are we offering and why should they consider it?</li><li>Which channels fit their behaviour and our resources?</li><li>What will we do consistently?</li><li>What can we reasonably spend in money and time?</li><li>How will we know what to improve?</li></ol>

  <h2 id="seven-steps">Seven steps for a simple small-business strategy</h2>

  <h3>Step 1: Define one clear business goal</h3>
  <p>Begin with the result the business needs, not the platform you want to use. A goal should be specific enough to guide a decision and measurable enough to review.</p>
  <p>Examples include increasing relevant website enquiries, generating qualified consultation requests, improving online purchases, strengthening local awareness, or growing a permission-based email list. Define the timeframe, current baseline, intended change, and what qualifies as a meaningful result.</p>
  <p><strong>Hypothetical illustration:</strong> A local accounting firm changes “get more followers” to “increase suitable bookkeeping enquiries from local small businesses over the next three months.” That goal points toward local discovery, useful service information, a clear enquiry path, and qualified-enquiry tracking—not follower count alone.</p>
  <p>The goal should determine the metrics. If the objective is qualified enquiries, record suitable form submissions, calls, response time, appointment bookings, and eventual outcomes where attribution is reliable.</p>

  <h3>Step 2: Understand the target audience</h3>
  <p>Identify the people most likely to need and value the offer. Useful audience understanding includes their problem, location, buying situation, motivations, objections, decision criteria, information sources, and questions.</p>
  <p>A small business can begin without expensive research:</p>
  <ul><li>Review real enquiries, reviews, support questions, and sales notes.</li><li>Ask recent customers what prompted them to look for help and what nearly stopped them.</li><li>Record frequently asked questions and the words customers use.</li><li>Review website search queries, page behaviour, local-search activity, and campaign data where available.</li><li>Study competitors to understand market expectations—not to copy their message.</li></ul>
  <p>Start with a focused audience rather than “everyone.” The UK Government’s <a href="https://www.business.gov.uk/export-from-uk/learn/categories/prepare-sell-new-country/digital-marketing/how-to-create-a-digital-marketing-strategy/" target="_blank" rel="noopener noreferrer">digital marketing strategy guidance</a> recommends understanding the market, focusing on a specific audience, setting targets, and testing before expanding.</p>
  <p>Audience profiles created from assumptions or AI are hypotheses, not customer evidence. Verify them through actual conversations, behaviour, and results.</p>

  <h3>Step 3: Clarify the offer and marketing message</h3>
  <p>A useful message communicates what the business offers, who it is for, which problem it addresses, why it may be worth considering, and what the visitor should do next.</p>
  <p><strong>Unclear:</strong> “We provide innovative solutions to help your business succeed.”</p>
  <p><strong>Clearer hypothetical version:</strong> “Monthly bookkeeping support for local service businesses that need organized records and a clearer view of their finances. Request an introductory call to discuss your current process.”</p>
  <p>The clearer version identifies the service, audience, problem, and next step without promising a financial result. Support messages with genuine details such as process, scope, qualifications, policies, demonstrations, or accurately labelled examples.</p>

  <h3>Step 4: Choose the right digital marketing channels</h3>
  <p>Do not select a channel only because it is popular. Choose it because the audience uses it during the relevant part of the buying journey and the business can maintain it properly.</p>
  <ul><li><strong>Website and landing pages:</strong> Explain the offer, build credibility, answer questions, and make enquiries or purchases easier.</li><li><strong>SEO and local search:</strong> Help relevant people discover useful pages and accurate business information when they search. Google’s <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO Starter Guide</a> explains that SEO helps search engines understand content and users decide whether to visit; it does not guarantee rankings.</li><li><strong>Social media and content:</strong> Answer questions, demonstrate knowledge, share useful updates, and remain visible where the audience already spends time.</li><li><strong>Paid advertising:</strong> Reach selected audiences and test offers when the objective, destination, tracking, creative, and budget are suitable.</li><li><strong>Email marketing:</strong> Continue permission-based communication with customers and people who have chosen to hear from the business.</li><li><strong>AI-assisted marketing:</strong> Support research, planning, drafting, and analysis while keeping facts, privacy, brand decisions, and publication under human review.</li></ul>
  <p>Begin with one or two priorities. A local emergency service may prioritize local search, accurate service pages, and call handling. A specialist consultant with a longer buying cycle may prioritize useful articles, LinkedIn, email follow-up, and consultation pages. The right mix depends on the customer, goal, resources, and ability to measure.</p>

  <h3>Step 5: Create a realistic content and campaign plan</h3>
  <p>Turn the strategy into a sustainable weekly rhythm. Content should help customers understand a problem, evaluate the offer, or take an appropriate next step.</p>
  <div class="diagnostic-table" role="region" aria-label="Illustrative one-week digital marketing plan" tabindex="0"><table><thead><tr><th>Day</th><th>Illustrative activity</th></tr></thead><tbody><tr><td>Monday</td><td>Review one customer question and improve the relevant website answer.</td></tr><tr><td>Tuesday</td><td>Publish one educational post using that question and link to useful information.</td></tr><tr><td>Wednesday</td><td>Share a clear service explanation or accurately labelled work example.</td></tr><tr><td>Thursday</td><td>Follow up with permission-based subscribers or recent enquiries where appropriate.</td></tr><tr><td>Friday</td><td>Review enquiries, engagement quality, website actions, and what customers asked next.</td></tr></tbody></table></div>
  <p>This is an illustration, not a required posting schedule. One useful weekly piece may be more sustainable than daily generic content. Use Google’s <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">people-first content guidance</a>: create original, accurate information for an intended audience instead of producing content mainly for search traffic.</p>

  <h3>Step 6: Set a sensible budget and priorities</h3>
  <p>A marketing budget includes more than advertising spend. It may include website hosting and maintenance, design, photography, content creation, email or CRM tools, professional support, analytics, advertising, and the owner’s or team’s time.</p>
  <p>Separate three questions:</p>
  <ol><li>What does it cost to create and maintain the marketing assets?</li><li>What does it cost to distribute or promote them?</li><li>What happens operationally when an enquiry or sale arrives?</li></ol>
  <p>There is no responsible universal budget for every small business. A suitable amount depends on margins, cash flow, market competition, customer value, buying cycle, existing assets, risk tolerance, and measurement quality.</p>
  <p>Prioritize foundations before scale. If the offer is unclear, the website is difficult to use, or enquiries are not answered, increasing advertising may simply send more people into a weak journey. Establish a manageable test budget and decision rules: what will be tested, which metric matters, what evidence is needed, and what would cause the business to continue, revise, or stop.</p>

  <h3>Step 7: Measure results and improve</h3>
  <p>Match measurement to the goal. Possible metrics include relevant website visits, qualified enquiries, consultation bookings, conversion rate, cost per qualified lead, attributed sales, email sign-ups, meaningful email engagement, and appropriate local-search actions.</p>
  <p>Clicks, impressions, views, and followers can describe activity, but they are not automatically business outcomes. A small campaign with fewer but more suitable enquiries may be more useful than a large campaign producing low-quality traffic.</p>
  <p>Record a baseline before making changes. Review the customer journey from exposure to click, landing page, enquiry, response, qualification, and outcome. Identify where the most important loss occurs. Then change one or two relevant factors and document what happened. The UK guidance recommends benchmarks, testing, analytics, and varying one factor at a time when conducting an A/B test.</p>

  <h2 id="common-mistakes">Common digital marketing mistakes</h2>
  <ul><li><strong>Trying every platform:</strong> Choose channels connected to audience behaviour and available capacity.</li><li><strong>Posting without purpose:</strong> Give each piece a customer question, message, and appropriate next action.</li><li><strong>Targeting everyone:</strong> Start with a defined problem, location, or buying situation that can be tested.</li><li><strong>Using a confusing destination:</strong> Send visitors to the page that continues the same offer and CTA.</li><li><strong>Advertising without measurement:</strong> Confirm the goal, tracking, form, and follow-up process before increasing spend.</li><li><strong>Reacting to too little evidence:</strong> Define an evaluation approach that reflects volume, budget, and buying cycle.</li><li><strong>Ignoring enquiries:</strong> Assign responsibility and establish a clear response process.</li><li><strong>Copying competitors:</strong> Learn from market expectations but base the strategy on your customers and capabilities.</li><li><strong>Expecting immediate results:</strong> Separate short campaigns from longer-term trust, content, email, and search work.</li></ul>

  <h2 id="thirty-day-plan">A simple 30-day starter plan</h2>
  <div class="article-month-plan"><h3>Week 1: Direction and customer evidence</h3><p>Define one business goal, record a baseline, review the offer, collect genuine customer questions, and identify the most relevant audience.</p><h3>Week 2: Channels and foundations</h3><p>Select one or two priorities, review the website or landing page, confirm the CTA and tracking, and plan a small set of useful content.</p><h3>Week 3: Execute a focused activity</h3><p>Publish useful content, improve an important page, begin a permission-based email activity, or launch a controlled campaign only if the foundations are ready.</p><h3>Week 4: Review and prioritize</h3><p>Compare results with the baseline, review enquiry quality and customer feedback, locate the weakest step, and choose the next improvement.</p></div>
  <p>Thirty days creates a starting framework. It does not promise meaningful growth within one month; many customer decisions and channels require longer observation.</p>

  <h2 id="strategy-checklist">Digital marketing strategy checklist</h2>
  <ul class="article-checklist"><li>Define one clear business and marketing goal.</li><li>Record the current baseline and timeframe.</li><li>Use real customer questions and evidence.</li><li>Clarify the audience, offer, message, and next step.</li><li>Choose one or two suitable priority channels.</li><li>Create a sustainable activity plan.</li><li>Budget for creation, tools, distribution, and time.</li><li>Confirm tracking and enquiry follow-up.</li><li>Measure meaningful outcomes, not activity alone.</li><li>Test focused changes and document what you learn.</li></ul>
  <p>A useful strategy does not need to be complicated. It needs to connect a real customer need with a clear goal, a relevant offer, appropriate channels, consistent execution, and evidence-based improvement.</p>
  <p>Explore related guidance on <a href="/services/ai-powered-digital-marketing/">AI-Powered Digital Marketing</a>, <a href="/services/websites-landing-pages/">Websites &amp; Landing Pages</a>, and <a href="/services/seo/">SEO</a>. You can also read <a href="/blog/${aiMarketingArticle.slug}/">how small businesses can use AI in digital marketing</a> and <a href="/blog/${facebookAdsArticle.slug}/">why Facebook Ads may not be getting results</a>.</p>

  <section class="article-cta"><span class="eyebrow">FREE CONSULTATION</span><h2>Need help deciding where to focus your digital marketing?</h2><p>Book a free consultation to discuss your business goals, current challenges, and practical next steps.</p><a class="button button-primary" href="/consultation/">Book a Free Consultation</a></section>
  <section class="article-sources"><h2>Further reading</h2><ul><li><a href="https://www.sba.gov/counseling/manage-your-business/" target="_blank" rel="noopener noreferrer">U.S. Small Business Administration: Manage your business and make a marketing plan</a></li><li><a href="https://www.business.gov.uk/export-from-uk/learn/categories/prepare-sell-new-country/digital-marketing/how-to-create-a-digital-marketing-strategy/" target="_blank" rel="noopener noreferrer">UK Government: How to create a digital marketing strategy</a></li><li><a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">Google Search: Creating helpful, reliable, people-first content</a></li><li><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google Search: SEO Starter Guide</a></li></ul></section>
  <p class="article-back-bottom"><a href="/blog/">← Return to all articles</a></p>
  </div></div>${relatedArticles(strategyArticle.slug)}${articleBackToTop()}</article>`
});

const contact = page({
  title:'Contact Aaditya | Aaditya Creatives',
  description:'Contact Aaditya with a general question, project enquiry, or partnership idea.',
  active:'/contact/',
  body:`${innerHero('CONTACT', 'Contact <em>Aaditya.</em>', "Have a general question, project enquiry, or partnership idea? Send me a message and I’ll get back to you.")}
  <section class="section"><div class="shell contact-grid"><div><figure class="contact-portrait"><img src="/images/contact-portrait.png" width="1122" height="1402" alt="Portrait of Aaditya Dahal" loading="lazy" decoding="async"></figure><span class="eyebrow">GENERAL ENQUIRIES</span><h2 class="display-title">Let’s start a <em>conversation.</em></h2><p class="section-lead">Use this page for general questions, project enquiries, and partnership ideas. The form is intentionally short and separate from the consultation request.</p><a class="button button-primary" href="#message">Send Message</a><div class="contact-social"><strong>Connect with Aaditya</strong>${socialGroup('social-icons contact-social-icons')}</div></div><div class="form-card" id="message"><span class="mini-label">CONTACT AADITYA</span><h3>Send a general message</h3><p>Share your question or enquiry and include the details needed for a useful reply.</p>${inquiryForm('contact')}</div></div></section>
  <section class="section tint-section"><div class="shell consultation-invite"><div><span class="eyebrow">MARKETING SUPPORT</span><h2 class="display-title">Looking for a <em>Marketing Plan?</em></h2><p>Book a free consultation to discuss your business, current marketing, and possible next steps.</p></div><a class="button button-primary" href="/consultation/">Book a Free Consultation</a></div></section>`
});

const consultation = page({
  title:'Book a Free Consultation | Aaditya Creatives',
  description:'Book a free consultation and receive a customized digital marketing plan with practical recommendations for your business.',
  active:'/consultation/',
  body:`${innerHero('FREE CONSULTATION', 'Get a Clearer <em>Digital Marketing Plan</em>', 'Book a free consultation to discuss your business goals, identify marketing opportunities, and receive practical next steps you can start implementing.', mediaFrame(consultationMedia,{className:'consultation-hero-media',eager:true,caption:'A practical conversation focused on your business, marketing challenges, and next steps.'}), 'consultation-image-hero', '<div class="consultation-hero-action"><span class="aside-label">FREE · NO OBLIGATION</span><p>A focused conversation about your business and the next steps that make sense for you.</p><a class="button button-primary" href="#booking">Book a Free Consultation</a></div>')}
  <section class="section consultation-value"><div class="shell consultation-grid"><div><span class="eyebrow">A PRACTICAL CONVERSATION</span><h2 class="display-title">Clear direction for your <em>next marketing steps.</em></h2></div><p class="section-lead">You’ll have a practical conversation about your business, current marketing, and growth goals. Together, we’ll identify useful opportunities and outline clear next steps.</p></div></section>
  <section class="section consultation-booking-section" id="booking"><div class="shell booking-grid"><div><span class="eyebrow">BOOK A FREE CONSULTATION</span><h2 class="display-title">Let’s discuss your <em>business growth.</em></h2><p>Free • No obligation • Focused on your business</p><p>Share only the essentials before the call. I’ll use them to understand your business and prepare for a useful conversation about your goals, marketing direction, and practical next steps.</p></div><div class="form-card consultation-card"><span class="mini-label">CONSULTATION REQUEST</span><h3>Let's Discuss Your Business Growth</h3><p>Complete this short form to begin a focused, practical conversation about your business.</p>${consultationForm()}</div></div></section>
  <section class="section tint-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">WHAT HAPPENS NEXT?</span><h2 class="display-title">Three simple <em>steps.</em></h2></div></div><div class="solution-steps consultation-process"><article><span>01</span><h3>Share the essentials</h3><p>Send the key contact and business details needed to begin.</p></article><article><span>02</span><h3>Discuss your goals</h3><p>We’ll talk through your priorities, current marketing, and the challenges affecting growth.</p></article><article><span>03</span><h3>Find practical next steps</h3><p>The conversation will focus on useful actions and a clearer marketing direction.</p></article></div></div></section>`
});

const thankYou = page({
  title:'Thank You | Aaditya Creatives',
  description:'Your message has been received by Aaditya Creatives.',
  body:`<section class="thank-you-hero"><div class="shell thank-you-wrap"><div class="success-indicator" aria-hidden="true"><span>✓</span></div><span class="eyebrow">SUBMISSION RECEIVED</span><h1 data-thank-you-heading>Thank you! <em>Your consultation request has been received successfully.</em></h1><p data-thank-you-message>I’ll review the business information you shared and contact you using the details provided to discuss your goals and a customized digital marketing direction.</p><div class="thank-you-actions"><a class="button button-primary" href="/">Return to Home</a><a class="button button-secondary" href="/services/">Explore My Services</a></div></div></section>
  <section class="section thank-you-next"><div class="shell"><div class="section-head"><div><span class="eyebrow">WHAT HAPPENS NEXT?</span><h2 class="display-title">A thoughtful review, then a <em>focused conversation.</em></h2></div><p class="section-head-note">No automatic promises—just a clear next step based on the information you provided.</p></div><div class="thank-you-steps"><article><span>01</span><h3>I review your details</h3><p>I’ll look through your business information and the challenge you shared.</p></article><article><span>02</span><h3>I contact you directly</h3><p>I’ll use the email address or phone number you provided to continue the conversation.</p></article><article><span>03</span><h3>We discuss your direction</h3><p>We’ll explore your business goals and practical digital marketing opportunities together.</p></article></div></div></section>`
});

function legalPage({route, title, description, heading, introduction, sections, relatedLabel, relatedRoute}) {
  const contents = sections.map(({id,heading})=>`<a href="#${id}">${heading}</a>`).join('');
  const articles = sections.map(({id,heading,content},index)=>`<section class="legal-article" id="${id}" aria-labelledby="${id}-heading"><span class="legal-number">${String(index+1).padStart(2,'0')}</span><div><h2 id="${id}-heading">${heading}</h2>${content}</div></section>`).join('');
  return page({
    title, description, active:`/${route}/`, canonical:`${siteOrigin}/${route}/`,
    bodyClassExtra:'page-legal',
    body:`${innerHero('LEGAL INFORMATION', heading, introduction, '', 'legal-hero')}
    <section class="section legal-section"><div class="shell legal-layout"><nav class="legal-toc" aria-label="On this page"><span class="eyebrow">ON THIS PAGE</span>${contents}</nav><div class="legal-content">${articles}<div class="legal-crosslink"><p>Questions about this page? Email <a href="mailto:contact@aadityadahal1.com.np">contact@aadityadahal1.com.np</a>.</p><a class="underlined-link" href="${relatedRoute}">Read the ${relatedLabel} <span aria-hidden="true">↗</span></a></div></div></div></section>`
  });
}

const privacy = legalPage({
  route:'privacy',
  title:'Privacy Policy | Aaditya Creatives',
  description:'Learn how Aaditya Creatives handles contact and consultation details, email delivery, optional analytics, and privacy requests.',
  heading:'Privacy <em>Policy.</em>',
  introduction:'This policy explains what happens to information you share with Aaditya Creatives through this website and how optional analytics works.',
  relatedLabel:'Terms &amp; Conditions', relatedRoute:'/terms/',
  sections:[
    {id:'who-we-are',heading:'Who we are and when this policy applies',content:`<p>Aaditya Creatives is the website and professional practice of Aaditya Dahal in Nepal. This policy applies to visits to aadityadahal1.com.np and to information sent through its contact and free consultation forms. For a privacy enquiry, email <a href="mailto:contact@aadityadahal1.com.np">contact@aadityadahal1.com.np</a>.</p>`},
    {id:'information-you-provide',heading:'Information you choose to provide',content:`<p>The contact form asks for your name, email address, enquiry type, and message. The consultation form asks for your name, business name, email address, and phone or WhatsApp number. You may also provide a website or social media link and a short description of your business challenge.</p><p>A form submission also includes the page it came from, a submission time, and a submission identifier used to process the request. Please avoid sending sensitive information that is not needed for your enquiry.</p>`},
    {id:'how-we-use-information',heading:'How your information is used',content:`<p>The information you submit is used to read and respond to your enquiry, discuss a requested consultation, and keep the related correspondence. Form data is not used to subscribe you to a marketing mailing list. Basic submission details may also be used to identify failed delivery or misuse of the forms.</p>`},
    {id:'form-delivery',heading:'Form delivery and service providers',content:`<p>The forms send submissions to a Vercel-hosted endpoint. The endpoint uses Resend to deliver the enquiry by email to the address configured for Aaditya Creatives. Vercel and Resend may process technical and message information as part of hosting and email delivery. Their own terms and privacy information govern their services.</p><p>Service providers may process information outside Nepal. This website does not publish a fixed location or storage period for their systems.</p>`},
    {id:'analytics-and-storage',heading:'Optional analytics and browser storage',content:`<p>Google Analytics 4 is optional. Its script is loaded only after you select “Accept analytics” in the site's consent prompt. If accepted, Google may receive usage information such as pages visited and browser or device details and may set analytics identifiers or cookies. The site does not send the contents of contact or consultation forms to Google Analytics.</p><p>Your analytics choice is saved in your browser's local storage. You can open “Analytics settings” in the footer to change it; declining after earlier acceptance reloads the page to stop the loaded analytics script. A separate local-storage setting remembers your light or dark theme. Blocking or clearing browser storage may remove these preferences.</p>`},
    {id:'sharing',heading:'When information may be shared',content:`<p>Submitted information is used for the requested correspondence and processed by the hosting and email services described above. It may also be disclosed when required by applicable law or to address misuse or security concerns. This policy does not describe a sale of form submissions or a general marketing-data sharing program.</p>`},
    {id:'retention-and-security',heading:'Retention and security',content:`<p>Enquiry emails and related correspondence may remain in the recipient mailbox and service-provider systems while they are reasonably needed to respond, maintain the conversation, or meet applicable obligations. There is no fixed deletion period stated for all enquiries. You can ask about or request deletion of your information using the address below, subject to applicable requirements.</p><p>The site uses HTTPS and server-side configuration for its form delivery. No internet transmission or storage method can be guaranteed completely secure.</p>`},
    {id:'your-requests',heading:'Access, correction, and deletion requests',content:`<p>You may email <a href="mailto:contact@aadityadahal1.com.np">contact@aadityadahal1.com.np</a> to ask what personal information is held in relation to your enquiry, request a correction, or request deletion. We may need to confirm that the request relates to you and may retain information where applicable law requires or permits it.</p>`},
    {id:'external-sites',heading:'External websites',content:`<p>The website links to social platforms and other external resources. If you follow those links, the destination site's own privacy practices apply. A link does not mean Aaditya Creatives controls that site's data handling.</p>`},
    {id:'policy-changes',heading:'Changes and questions',content:`<p>This policy may be updated when the website, service providers, or information-handling practices change. The revised wording will be posted on this page. For questions about this policy or your information, email <a href="mailto:contact@aadityadahal1.com.np">contact@aadityadahal1.com.np</a>.</p>`}
  ]
});

const terms = legalPage({
  route:'terms',
  title:'Terms & Conditions | Aaditya Creatives',
  description:'Read the terms for using the Aaditya Creatives website, educational content, digital marketing services, and free consultations.',
  heading:'Terms &amp; <em>Conditions.</em>',
  introduction:'These terms explain how to use the Aaditya Creatives website and what to expect from its information and free consultations.',
  relatedLabel:'Privacy Policy', relatedRoute:'/privacy/',
  sections:[
    {id:'acceptance',heading:'Using this website',content:`<p>By accessing or using aadityadahal1.com.np, you agree to these website terms. If you do not agree, please do not use the site. These terms concern the website and its public content; a separate written agreement may be needed for any paid work.</p>`},
    {id:'permitted-use',heading:'Permitted conduct',content:`<p>Use the site lawfully and in a way that does not interfere with its operation or other visitors. Do not attempt unauthorized access, submit malicious material, misuse the forms, or present another person's information without a proper basis.</p>`},
    {id:'content-ownership',heading:'Website content and intellectual property',content:`<p>Unless otherwise stated, original text, branding, graphics, layouts, and other materials created for Aaditya Creatives belong to Aaditya Dahal or are used with permission. Third-party names, logos, platforms, and materials remain with their respective owners. You may read and share links to the site, but please do not republish substantial original content or present it as your own without permission.</p>`},
    {id:'educational-information',heading:'Educational information',content:`<p>Articles and service information are provided for general educational purposes. They describe possible approaches to marketing and technology, not a guarantee that any method will suit your circumstances. Review important business decisions against your own goals, resources, and professional advice where needed.</p>`},
    {id:'services-and-consultations',heading:'Services and free consultations',content:`<p>Aaditya Creatives describes digital marketing, AI-supported marketing, advertising, SEO, content, email, lead generation, websites, and landing-page services. A free consultation is an introductory discussion about your business, questions, and possible next steps. Booking or submitting a form does not itself create a paid-service agreement, require either party to proceed, or promise a particular plan or deliverable.</p><p>Any paid scope, deliverables, timing, and other project terms would need to be agreed separately before work begins.</p>`},
    {id:'outcomes',heading:'No guaranteed business results',content:`<p>Marketing outcomes depend on factors such as the offer, audience, budget, competition, platform decisions, website, and follow-up. The website and an introductory conversation do not guarantee advertising performance, search rankings, leads, revenue, or other business results.</p>`},
    {id:'third-party-platforms',heading:'Third-party platforms and links',content:`<p>Services may involve external platforms such as Google, Meta, hosting providers, and email tools. Their availability, rules, pricing, and decisions are outside this website's control. Links to external websites are provided for context or convenience; their content and practices are governed by their own operators.</p>`},
    {id:'availability',heading:'Website availability',content:`<p>Reasonable efforts may be made to keep the website accessible and accurate, but pages or features can be interrupted for maintenance, provider outages, technical faults, or updates. Content may be corrected, updated, or removed without advance notice.</p>`},
    {id:'liability',heading:'Responsibility and liability',content:`<p>Use of general website information is at your discretion. To the extent permitted by applicable law, Aaditya Creatives is not responsible for losses arising solely from reliance on general website content or interruptions outside its reasonable control. Nothing in these terms excludes or limits a responsibility that applicable law does not allow to be excluded or limited.</p>`},
    {id:'changes-and-law',heading:'Changes and applicable law',content:`<p>These terms may be updated by posting revised wording on this page. They are intended to be read under the applicable laws of Nepal, and any dispute is subject to the jurisdiction provided by those laws. This statement does not replace legal advice or a separate agreement for a specific project.</p>`},
    {id:'contact',heading:'Contact',content:`<p>For questions about these terms or the website, email <a href="mailto:contact@aadityadahal1.com.np">contact@aadityadahal1.com.np</a>. For an enquiry about information submitted through the forms, please also see the <a href="/privacy/">Privacy Policy</a>.</p>`}
  ]
});

async function writeRoute(route, html) {
  const englishDirectory = route ? new URL(`${route}/`, out) : out;
  await mkdir(englishDirectory, {recursive:true});
  await writeFile(new URL('index.html', englishDirectory), html);
}

function redirectPage(destination) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${destination}"><title>Page moved | Aaditya Creatives</title><script>location.replace(${JSON.stringify(destination)}+location.search)</script></head><body><p>This page has moved. <a href="${destination}">Continue to the updated page</a>.</p></body></html>`;
}

async function writeRedirect(route, destination) {
  const directory = new URL(`${route}/`, out);
  await mkdir(directory, {recursive:true});
  await writeFile(new URL('index.html', directory), redirectPage(destination));
}
function fileArticlePage(article) {
  const canonical = `${siteOrigin}/blog/${article.slug}/`;
  if (article.canonical && article.canonical !== canonical) throw new Error(`${article.slug}: canonical must match its public URL`);
  const schema = JSON.stringify({
    '@context':'https://schema.org', '@type':'BlogPosting', headline:article.title,
    description:article.metaDescription, image:`${siteOrigin}${article.image}`,
    author:{'@type':'Person',name:article.author}, publisher:{'@type':'Organization',name:'Aaditya Creatives'},
    datePublished:article.publishedAt, mainEntityOfPage:canonical
  }).replaceAll('<','\\u003c');
  return page({
    title:escapeHtml(article.seoTitle), description:escapeHtml(article.metaDescription), active:'/blog/',
    canonical, ogImage:`${siteOrigin}${article.image}`, ogType:'article',
    headExtra:`<meta property="article:published_time" content="${article.publishedAt}"><script type="application/ld+json">${schema}</script>`,
    bodyClassExtra:'page-blog-article',
    body:`<article class="blog-article" data-article-root data-article-slug="${article.slug}"><header class="article-hero"><div class="shell article-hero-grid"><div class="article-hero-copy">${articleBreadcrumb(article)}<span class="eyebrow">${escapeHtml(article.category)}</span><h1>${escapeHtml(article.title)}</h1><p class="article-deck">${escapeHtml(article.description)}</p><div class="article-meta"><span>By ${escapeHtml(article.author)}</span><time datetime="${article.publishedAt}">${formatArticleDate(article.publishedAt)}</time><span data-current-reading-time>${article.readingTime}</span></div></div>${articleThumbnail(article,{className:'article-hero-image',eager:true})}</div></header><div class="shell article-layout">${articleSidebar()}<div class="article-content" data-article-content>${article.content}<p class="article-back-bottom"><a href="/blog/">← Return to all articles</a></p></div></div>${relatedArticles(article.slug)}${articleBackToTop()}</article>`
  });
}
const routes = [
  ['', home], ['about', about], ['services', services],
  ['blog', blog], [`blog/${strategyArticle.slug}`, strategyArticlePage], [`blog/${aiMarketingArticle.slug}`, aiMarketingArticlePage], [`blog/${facebookAdsArticle.slug}`, facebookAdsArticlePage], ['contact', contact], ['consultation', consultation], ['thank-you', thankYou], ['privacy', privacy], ['terms', terms],
  ...fileArticles.map(article => [`blog/${article.slug}`, fileArticlePage(article)]),
  ...servicePages
];

function calculateReadingMinutes(html) {
  const contentStart = html.indexOf('data-article-content>');
  if (contentStart < 0) return null;
  const contentEnd = html.indexOf('</div></div><section class="article-related"', contentStart);
  const articleHtml = html.slice(contentStart, contentEnd > contentStart ? contentEnd : undefined);
  const plainText = articleHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ');
  const words = plainText.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) || [];
  return Math.max(1, Math.ceil(words.length / 220));
}

const articleReadingTimes = new Map(
  routes
    .filter(([route]) => route.startsWith('blog/') && route.split('/').length === 2)
    .map(([route, html]) => [route.slice(5), calculateReadingMinutes(html)])
    .filter(([, minutes]) => minutes)
);

const hydratedRoutes = routes.map(([route, html]) => {
  let hydratedHtml = html;
  articleReadingTimes.forEach((minutes, slug) => {
    hydratedHtml = hydratedHtml.replace(
      new RegExp(`(<span data-reading-time="${slug}">)[^<]*(</span>)`, 'g'),
      `$1${minutes} min read$2`
    );
    if (route === `blog/${slug}`) {
      hydratedHtml = hydratedHtml.replace(/(<span data-current-reading-time>)[^<]*(<\/span>)/g, `$1${minutes} min read$2`);
    }
  });
  if (!/<link\s+rel="canonical"/i.test(hydratedHtml)) {
    const canonical = `${siteOrigin}/${route ? `${route}/` : ''}`;
    hydratedHtml = hydratedHtml.replace('</head>', `<link rel="canonical" href="${canonical}"></head>`);
  }
  return [route, hydratedHtml];
});
const sitemapExcludedRoutes = new Set(['thank-you']);
const hasNoindex = html => [...html.matchAll(/<meta\b[^>]*>/gi)].some(([tag]) => /\bname=["']robots["']/i.test(tag) && /\bnoindex\b/i.test(tag));
const sitemapUrls = [...new Set(hydratedRoutes
  .filter(([route, html]) => {
    if (sitemapExcludedRoutes.has(route) || hasNoindex(html)) return false;
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    return canonical === `${siteOrigin}/${route ? `${route}/` : ''}`;
  })
  .map(([route]) => `${siteOrigin}/${route ? `${route}/` : ''}`))];
const escapeXml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(url => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
await Promise.all([
  rm(new URL('ne/', out), {recursive:true, force:true}),
  rm(new URL('services/google-ads/', out), {recursive:true, force:true}),
  rm(new URL('services/digital-marketing/', out), {recursive:true, force:true}),
  rm(new URL('services/website-design/', out), {recursive:true, force:true}),
  rm(new URL('services/meta-ads/', out), {recursive:true, force:true}),
  rm(new URL('services/email-marketing/', out), {recursive:true, force:true}),
  rm(new URL('services/lead-generation/', out), {recursive:true, force:true}),
  rm(new URL('projects/', out), {recursive:true, force:true})
]);
const blogOutputDirectory = new URL('blog/', out);
await mkdir(blogOutputDirectory, {recursive:true});
const blogOutputPath = resolve(fileURLToPath(blogOutputDirectory));
const activeBlogSlugs = new Set(publishedArticles.map(article => article.slug));
for (const entry of await readdir(blogOutputDirectory, {withFileTypes:true})) {
  if (!entry.isDirectory() || activeBlogSlugs.has(entry.name)) continue;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name)) throw new Error(`Unexpected blog route directory: ${entry.name}`);
  const staleRoutePath = resolve(blogOutputPath, entry.name);
  if (!staleRoutePath.startsWith(`${blogOutputPath}${sep}`)) throw new Error('Refusing to remove a blog route outside dist/blog');
  await rm(staleRoutePath, {recursive:true, force:true});
}
await Promise.all(hydratedRoutes.map(([route, html]) => writeRoute(route, html)));
await writeFile(new URL('sitemap.xml', out), sitemap);
await writeFile(new URL('_redirects', out), [
  '/ne/* /:splat 301',
  '/services/google-ads/* /services/ 301',
  '/services/digital-marketing/* /services/#ai-marketing 301',
  '/services/website-design/* /services/#websites-landing-pages 301',
  '/services/meta-ads/* /services/paid-advertising/ 301',
  '/services/email-marketing/* /services/email-marketing-and-lead-generation/ 301',
  '/services/lead-generation/* /services/email-marketing-and-lead-generation/ 301',
  '/projects/* /#selected-work 301'
].join('\n'));
await Promise.all([
  writeRedirect('ne', '/'),
  writeRedirect('services/google-ads', '/services/'),
  writeRedirect('services/digital-marketing', '/services/#ai-marketing'),
  writeRedirect('services/website-design', '/services/#websites-landing-pages'),
  writeRedirect('services/meta-ads', '/services/paid-advertising/'),
  writeRedirect('services/email-marketing', '/services/email-marketing-and-lead-generation/'),
  writeRedirect('services/lead-generation', '/services/email-marketing-and-lead-generation/'),
  writeRedirect('projects', '/#selected-work')
]);
console.log(`Built ${routes.length} English pages and legacy redirects`);
export { blogDirectoryContent, loadNewBlogArticles };
