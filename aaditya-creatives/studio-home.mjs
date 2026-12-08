const studies = [
  {
    title: 'The consultation form', type: 'Website design', link: '/consultation/',
    description: 'I kept six fields before the first conversation. A visitor can introduce their business now and save the detailed questions for the call.',
    image: '/hero-aaditya.webp', alt: 'Aaditya seated at his workspace beside the message Let’s Build Something Great Together',
    action: 'Explore the form'
  },
  {
    title: 'A small-business marketing plan', type: 'Strategy guide', link: '/blog/simple-digital-marketing-strategy-small-business/',
    description: 'A planning exercise that starts with one business goal, then works backwards to the audience, channel, budget, and evidence that matter.',
    image: '/images/blog/simple-digital-marketing-strategy-960.webp', alt: 'A marketing strategy mapped out on a laptop', action: 'Read the guide'
  },
  {
    title: 'When an ad gets clicks', type: 'Campaign analysis', link: '/blog/why-facebook-ads-may-not-be-getting-results/',
    description: 'A diagnostic guide for tracing the gap between an ad click and an enquiry, one step in the customer journey at a time.',
    image: '/images/blog/facebook-ads-not-getting-results-960.webp', alt: 'An advertising dashboard at a workspace', action: 'Read the analysis'
  }
];

function studyEntry(study, index) {
  return `<details class="st-study" name="studio-studies" ${index === 0 ? 'open' : ''}>
    <summary><span><small>${study.type}</small><strong>${study.title}</strong></span></summary>
    <div class="st-study-body"><p>${study.description}</p><a class="st-link" href="${study.link}">${study.action}</a></div>
  </details>`;
}

export function studioHomepage(services, media) {
  const thumbnailBase = {
    'ai-powered-digital-marketing': 'ai-marketing',
    'paid-advertising': 'paid-advertising',
    'content-marketing': 'content-marketing',
    'email-marketing-and-lead-generation': 'email-lead-generation',
    'websites-landing-pages': 'websites-landing-pages',
    seo: 'seo'
  };
  const capabilities = services.map(service => {
    const photo = media[service.slug];
    const base = thumbnailBase[service.slug];
    const title = service.id === 'email-marketing-and-lead-generation' ? 'Email Marketing &amp; Lead Generation' : service.name;
    return `<a class="st-cap" id="home-${service.id}" href="/services/${service.slug}/">
      <span class="st-cap-thumb"><picture><source type="image/webp" srcset="/images/services/${base}-home-240.webp 240w, /images/services/${base}-home-360.webp 360w" sizes="(max-width: 420px) 92px, (max-width: 1024px) 112px, 116px"><img loading="lazy" decoding="async" src="/images/services/${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}"></picture></span>
      <span class="st-cap-title">${title}</span></a>`;
  }).join('');
  return `<div class="st-wrap">
    <section class="st-hero" aria-labelledby="st-name">
      <div class="st-intro">
        <p class="st-over">Aaditya Dahal &nbsp;/&nbsp; Personal portfolio</p>
        <h1 id="st-name">Digital Marketing<br>Expert in<br><em>Nepal.</em></h1>
        <p class="st-deck">Hi, I’m Aaditya Dahal, the digital marketer behind Aaditya Creatives. I provide practical, AI-integrated digital marketing services in Nepal for small and medium businesses, with consulting focused on visibility, relevant enquiries, and business growth.</p>
        <div class="st-actions"><a class="st-primary" href="#selected-work">Explore my work</a><a class="st-link" href="/consultation/">Book a free consultation</a></div>
      </div>
      <figure class="st-portrait">
        <div class="st-photo" role="img" aria-label="Studio portrait of Aaditya Dahal"></div>
        <figcaption><span>Aaditya Dahal</span><span>AI &amp; digital marketing</span></figcaption>
      </figure>
    </section>
    <nav class="st-index" aria-label="On this page"><span>On this page</span><a href="#approach">Approach</a><a href="#selected-work">Selected work</a><a href="#capabilities">Capabilities</a></nav>
    <section class="st-strategy" id="approach">
      <div class="st-ambient-art" aria-hidden="true"><span></span><span></span><span></span></div>
      <div><p class="st-over">My approach</p><h2>Digital marketing consulting for <em>business growth.</em></h2>
      <p>An ad gets clicks, but the inbox stays quiet. Here’s how I’d start looking for the missing connection.</p>
      <div class="st-lenses">
        <details name="studio-lenses" open><summary>Marketing strategy</summary><p>I’d compare the promise in the ad with the first thing a visitor sees on the landing page. Do they describe the same offer?</p></details>
        <details name="studio-lenses"><summary>AI &amp; technology</summary><p>I’d use AI to group anonymized customer questions, then check the groups against the original wording before revising the page.</p></details>
        <details name="studio-lenses"><summary>Business growth</summary><p>I’d follow the enquiry from click to conversation and measure the step that matters to the business.</p></details>
      </div></div>
    </section>
    <section class="st-work" id="selected-work">
      <p class="st-over">Selected work &amp; writing</p><h2>Selected <em>work.</em></h2>
      <div class="st-studies">${studies.map(studyEntry).join('')}
        <figure class="st-study-preview" data-study-preview><img src="${studies[0].image}" alt="${studies[0].alt}" loading="lazy" width="960" height="640" data-study-preview-image><figcaption class="st-form-caption"><strong data-study-preview-title>Before the first call</strong><span data-study-preview-type>Four essentials · Two optional details</span></figcaption></figure>
      </div>
    </section>
    <section class="st-services" id="capabilities"><p class="st-over">Capabilities</p><h2>What I work <em>on.</em></h2>
      <div class="st-caps">${capabilities}</div></section>
    <section class="st-story">
      <div><p class="st-over">About me</p><h2>Learning by <em>making.</em></h2><p>I’m developing my practice through websites, research, and marketing experiments. I like the moment a broad business question becomes something specific enough to test.</p><a class="st-link" href="/about/">My story</a></div>
    </section>
    <section class="st-close"><img src="/images/studio/studio-byline-420.jpg" alt="Portrait of Aaditya Dahal" width="420" height="420" loading="lazy">
      <div class="st-close-copy"><h2>What are you trying<br> to <em>improve?</em></h2><div class="st-actions"><a class="st-primary" href="/consultation/">Book a free consultation</a><a class="st-link" href="/contact/">Send a message</a></div></div>
    </section>
  </div>`;
}
