const content=window.getTVContent();const products=content.products,articles=content.newsMode==='empty'?[]:content.newsIds.map(id=>content.articles.find(a=>a.id===id)).filter(Boolean);
const params=new URLSearchParams(location.search),view=params.get('view')||'catalog',main=document.querySelector('#explore-main');let market='Ecuador';try{market=sessionStorage.getItem('market')||market}catch(e){}const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const link=(v,id)=>'explore.html?view='+encodeURIComponent(v)+(id?'&id='+encodeURIComponent(id):'');
const crumb=(text)=>`<div class="explore-breadcrumb"><a href="index.html">Home</a><span>/</span><span>${esc(text)}</span><span class="market-label">${esc(market)} · DEMO</span></div>`;
const productCard=p=>`<article class="browse-card" data-product-id="${esc(p.id)}"><a class="browse-image" href="${link('product',p.id)}"><img src="${p.image.replaceAll('&','&amp;')}" alt="Philips ${esc(p.model)} television, US reference" loading="lazy"><span>US REFERENCE · LOCAL AVAILABILITY UNCONFIRMED</span></a><div class="browse-copy"><span class="eyebrow">${esc(p.model)} / US REFERENCE</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><a class="browse-link" aria-label="Explore Philips ${esc(p.model)} television" href="${link('product',p.id)}">Explore this TV ↗</a></div></article>`;
const articleCard=a=>`<article class="story-card"><a class="story-image" href="${link('article',a.id)}"><img src="${esc(a.image)}" alt="Television image from TP Vision news reference" loading="lazy"><span>INTERNATIONAL REFERENCE</span></a><div><span class="eyebrow">TP VISION / ${esc(a.date)}</span><h2>${esc(a.title)}</h2><p>${esc(a.summary)}</p><a class="browse-link" href="${link('article',a.id)}">Read story ↗</a></div></article>`;
function catalog(){document.title='Explore televisions | Philips TV concept';main.innerHTML=crumb('Televisions')+`<section class="explore-heading"><span class="eyebrow">PHILIPS TV / EXPLORE THE RANGE</span><h1>Find your kind of viewing.</h1><p>Explore Philips US reference models. Local range, features and availability in ${esc(market)} are subject to confirmation.</p></section><section class="catalog-layout"><aside class="filters"><h2>Find your TV</h2><label for="series">Series</label><select id="series"><option value="all">All series</option></select><label for="size">Screen size</label><select id="size"><option value="all">All sizes</option></select><button id="clear-filters" class="plain-button">Clear filters</button></aside><div><p id="result-count" class="result-count" aria-live="polite"></p><div id="results" class="browse-grid"></div></div></section>`;[...new Set(products.map(p=>p.series))].forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value==='ambilight'?'Ambilight':value.toUpperCase();document.querySelector('#series').append(option)});[...new Set(products.map(p=>p.size))].sort((a,b)=>Number(a)-Number(b)).forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value+'-inch class';document.querySelector('#size').append(option)});
  const series = document.querySelector('#series');
  const size = document.querySelector('#size');
  for (const select of [series, size]) {
    const value = params.get(select.id);
    if ([...select.options].some(option => option.value === value)) select.value = value;
    select.addEventListener('change', updateFilters);
  }

  function render() {
    const found = products.filter(p =>
      (series.value === 'all' || p.series === series.value) &&
      (size.value === 'all' || String(p.size) === size.value)
    );
    document.querySelector('#result-count').textContent = found.length
      ? `${found.length} reference ${found.length === 1 ? 'TV' : 'TVs'}`
      : 'No TVs match these filters.';
    document.querySelector('#results').innerHTML = found.map(productCard).join('');
  }

  function updateFilters() {
    render();
    const url = new URL(location.href);
    for (const select of [series, size]) {
      if (select.value === 'all') url.searchParams.delete(select.id);
      else url.searchParams.set(select.id, select.value);
    }
    // Local file previews can restrict changes to the query string.
    try {
      history.replaceState(history.state, '', url);
    } catch (error) {
      if (error.name !== 'SecurityError') throw error;
      location.replace(url);
    }
  }

  document.querySelector('#clear-filters').onclick = () => {
    series.value = size.value = 'all';
    updateFilters();
  };
  render();
}

function product(){const p=products.find(x=>x.id===params.get('id'));if(!p){notFound();return}document.title=p.model+' | Philips TV concept';main.innerHTML=crumb('Televisions / '+p.model)+`<section class="product-page"><div class="product-page-image"><span class="eyebrow">PHILIPS TV / US REFERENCE</span><img src="${p.image.replaceAll('&','&amp;')}" alt="Philips ${esc(p.model)} television, US reference"><span class="image-status">TEMPORARY REFERENCE IMAGE · RIGHTS PENDING</span></div><div class="product-page-copy"><span class="eyebrow">${esc(p.model)} · US REFERENCE</span><h1>${esc(p.title)}</h1><p class="product-tagline">${esc(p.headline)}</p><p>${esc(p.description)}</p><div class="feature-chips">${p.features.map(x=>`<span>${esc(x)}</span>`).join('')}</div><p class="reference-box">This is a US reference model. Availability, features and buying options in ${esc(market)} are not confirmed.</p><button class="button dark" id="buy">Where to buy ↗</button><div class="purchase-result" id="purchase-result" role="status" hidden><strong>Local buying options are not yet available.</strong><p>When confirmed, a retailer link will open an external third-party website.</p></div><a class="browse-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View official US product details ↗ <span>(opens external site)</span></a></div></section><section class="product-story"><div><span class="eyebrow">THE DETAILS</span><h2>Made for the moments you choose.</h2></div><div><p>Explore the listed features of this specific reference model. Product details and local configurations may differ by market.</p><a class="browse-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">See specifications on Philips US ↗ <span>(external site)</span></a></div></section><section class="related"><div class="related-head"><div><span class="eyebrow">EXPLORE MORE</span><h2>More to discover.</h2></div><a class="browse-link" href="${link('catalog')}">View all reference TVs ↗</a></div><div class="browse-grid">${products.filter(x=>x.id!==p.id).map(productCard).join('')}</div></section>`;document.querySelector('#buy').onclick=()=>{document.querySelector('#purchase-result').hidden=false}}
function experience(){document.title='Philips TV experience | Philips TV concept';main.innerHTML=crumb('Our story')+`<section class="experience-page"><div><span class="eyebrow light">THE PHILIPS TV EXPERIENCE</span><h1>Stay in the moment.</h1><p>Great stories are better when we experience them together. Explore a Philips TV experience through an official international reference film.</p><button id="open-film" class="button white">Watch the film ▶</button><p class="experience-note">Temporary reference film. Usage rights, captions and local model availability are subject to confirmation.</p></div><div class="experience-poster"><img src="https://eu-images.contentstack.com/v3/assets/blte23630023bb36e19/blta745dc9e653cb1d0/69a751bfe087ce17c3123edd/9095cb510af640f08252b402015f692c.png?branch=prod&amp;enable=upscale&amp;format=auto&amp;quality=65&amp;crop=16:9,smart&amp;fit=crop&amp;width=1180&amp;height=664" alt="Philips TV experience from the Philips US reference page"><span>PHILIPS TV / TEMPORARY REFERENCE</span></div></section><section id="film-section" class="film-section" hidden><div class="film-heading"><span class="eyebrow">PHILIPS TV & SOUND / OFFICIAL VIDEO</span><button class="plain-button" id="close-film">Close player ×</button></div><h2>Philips Ambilight TV.</h2><p>This reference film is hosted by YouTube. Loading it shares information with YouTube.</p><div id="film-consent"><button class="button dark" id="allow-film">Allow external media and load video ↗</button></div><div id="film-player" hidden><p id="film-status" role="status">Loading the player…</p><div class="film-frame"></div><button type="button" class="outline-dark video-retry" id="film-retry">Retry player</button><p>If the player is unavailable, <a href="https://www.youtube.com/watch?v=${encodeURIComponent(content.videoId)}" target="_blank" rel="noopener noreferrer">watch on YouTube (external site)</a>.</p></div></section><section class="product-story"><div><span class="eyebrow">A WORLD OF ENTERTAINMENT</span><h2>Make space for the stories you love.</h2></div><p>From movie nights to shared moments, discover the televisions and experiences that bring people together. The technologies shown in this reference film apply only to supported models.</p></section>`;const section=document.querySelector('#film-section'),frame=document.querySelector('.film-frame');if(!content.videoId){const button=document.querySelector('#open-film');button.disabled=true;button.textContent='Video awaiting confirmation';document.querySelector('.experience-note').textContent='The television video and captions are awaiting confirmation.';return}document.querySelector('#open-film').onclick=()=>{section.hidden=false;section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelector('#close-film').focus({preventScroll:true})};document.querySelector('#close-film').onclick=()=>{frame.replaceChildren();document.querySelector('#film-player').hidden=true;document.querySelector('#film-consent').hidden=false;section.hidden=true;document.querySelector('#open-film').focus()};function loadFilm(){frame.replaceChildren();document.querySelector('#film-status').textContent='Loading the player…';const iframe=document.createElement('iframe');iframe.title='Philips Ambilight TV — official Philips TV & Sound video';iframe.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(content.videoId)+'?rel=0';iframe.allow='encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.addEventListener('load',()=>{document.querySelector('#film-status').textContent='Use the player controls to play. If playback fails, retry or use the official link below.'});iframe.addEventListener('error',()=>{document.querySelector('#film-status').textContent='The player could not load. Retry or use the official link below.'});frame.append(iframe);document.querySelector('#film-consent').hidden=true;document.querySelector('#film-player').hidden=false}document.querySelector('#allow-film').onclick=()=>{let consent={};try{consent=JSON.parse(localStorage.getItem('concept-consent')||'{}');localStorage.setItem('concept-consent',JSON.stringify({analytics:!!consent.analytics,media:true}))}catch(e){}loadFilm()};document.querySelector('#film-retry').onclick=loadFilm}
function events() {
  document.title = 'Events | Philips TV';
  const highlights = articles.filter(article => ['ifa-2026', 'range-2025'].includes(article.id));
  const localEvents = content.events || [];
  const localCards = localEvents.map(event => `<article class="story-card">
    <div>
      <span class="eyebrow">${esc(event.date)} / ${esc(event.location)}</span>
      <h2>${esc(event.title)}</h2>
      <p>${esc(event.description)}</p>
      <a class="browse-link" href="${esc(event.url)}">How to participate ↗</a>
    </div>
  </article>`).join('');
  main.innerHTML = crumb('Events') + `
    <section class="explore-heading">
      <span class="eyebrow">PHILIPS TV / ${esc(market)}</span>
      <h1>Events in ${market === 'Dominican Republic' ? 'the ' : ''}${esc(market)}</h1>
      ${localCards ? '' : '<p>There are no upcoming local events at the moment.</p>'}
    </section>
    ${localCards ? `<section class="stories-grid" aria-label="Local events">${localCards}</section>` : ''}
    ${highlights.length ? `<section class="related">
      <div class="related-head">
        <h2>International highlights</h2>
        <a class="browse-link" href="${link('news')}">All news &amp; stories ↗</a>
      </div>
      <div class="stories-grid event-highlights">${highlights.map(articleCard).join('')}</div>
    </section>` : ''}`;
}

function about() {
  document.title = 'About us | Philips TV';
  main.innerHTML = crumb('About us') + `
    <section class="experience-page about-page">
      <div>
        <span class="eyebrow light">ABOUT PHILIPS TV</span>
        <h1>There’s always a way to make life better.</h1>
        <p>For over 130 years, Philips has put people at the heart of innovation. With Philips TV, that starts with the moments you share at home, from family film nights to the last minutes of a match.</p>
        <a class="button white" href="${link('experience')}">Our story ↗</a>
      </div>
      <div class="experience-poster">
        <img src="assets/philips-headquarters.jpg" alt="Philips offices">
      </div>
    </section>
    <section class="product-story">
      <div><span class="eyebrow">PHILIPS TV</span><h2>Beyond the screen</h2></div>
      <div>
        <p>On selected Philips TVs, Ambilight brings the colours on screen to the wall behind the television. Explore the range to see which features each model offers.</p>
        <a class="browse-link" href="${link('catalog')}">Explore TVs ↗</a>
      </div>
    </section>`;
}

function news(){document.title='News & stories | Philips TV concept';main.innerHTML=crumb('News & stories')+`<section class="explore-heading"><span class="eyebrow">THE LATEST / PHILIPS TV</span><h1>News & stories.</h1><p>Explore international Philips TV reference stories. Local relevance and publishing rights are subject to confirmation.</p></section><section class="stories-grid">${articles.length?articles.map(articleCard).join(''):`<div class="empty-news"><div><h2>More stories coming soon.</h2><p>News and events for ${esc(market)} will appear here when available.</p></div></div>`}</section><div class="source-strip"><span>MORE FROM THE PRESS ROOM</span><a href="https://www.tpvision.com/press-releases/" target="_blank" rel="noopener noreferrer">Visit TP Vision press releases ↗ (external site)</a></div>`}
function article(){const a=articles.find(x=>x.id===params.get('id'));if(!a){notFound();return}document.title=a.title+' | Philips TV concept';main.innerHTML=crumb('News & stories')+`<article class="article-page"><div class="article-heading"><a class="browse-link" href="${link('news')}">← All news & stories</a><p class="eyebrow">TP VISION / ${esc(a.date)} / INTERNATIONAL REFERENCE</p><h1>${esc(a.title)}</h1><p>${esc(a.summary)}</p></div><div class="article-image"><img src="${esc(a.image)}" alt="TV image from TP Vision reference article"><span>TP VISION / TEMPORARY REFERENCE IMAGE</span></div><div class="article-body"><p>${esc(a.summary)}</p><p>This story is an international reference for the demo. The models and announcements in the original source are not confirmed for ${esc(market)}.</p><a class="button dark" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Read the original article ↗ <span class="sr-only">(opens external site)</span></a></div></article>`}
function notFound(){main.innerHTML=crumb('Not found')+`<section class="explore-heading"><h1>We couldn’t find that page.</h1><p>Please return to the television catalogue or the homepage.</p><a class="button dark" href="${link('catalog')}">Explore televisions ↗</a></section>`}({catalog,product,experience,events,about,news,article}[view]||notFound)();
