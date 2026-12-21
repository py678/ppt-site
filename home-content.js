(()=>{const content=window.getTVContent();const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const products=content.featuredIds.map(id=>content.products.find(p=>p.id===id)).filter(Boolean);
document.querySelector('.product-grid').innerHTML = products.map(p => {
  const name = esc(p.title.split(" · ").pop());
  const specs = [p.size && p.size + '″', p.features[1]].filter(Boolean).map(esc).join(' · ');
  return `
  <article class="product-card" data-product-id="${esc(p.id)}" data-series="${esc(p.series)}"
           data-size="${esc(p.size)}" data-model="${esc(p.model)}">
    <div class="product-art official-product">
      <img loading="lazy" decoding="async" src="${esc(p.homeImage || p.image)}" alt="Philips ${name}">
    </div>
    <div class="product-info">
      <h3>${name}</h3>
      <p>${specs}</p>
      <a class="product-detail" href="explore.html?view=product&amp;id=${encodeURIComponent(p.id)}"
         aria-label="Learn more about ${name}, ${esc(p.size)}-inch"><span class="sr-only">Learn more</span></a>
    </div>
  </article>`;
}).join('');

// A scrollable single row on mobile, with the current television reflected in the dots.
const grid = document.querySelector('.product-grid');
const dots = document.querySelector('.range-dots');
const cards = Array.from(grid.children);
if (cards.length > 1) {
  dots.hidden = false;
  cards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show ' + card.querySelector('h3').textContent);
    button.setAttribute('aria-current', String(index === 0));
    button.addEventListener('click', () => {
      grid.scrollTo({left: card.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
    dots.append(button);
  });
  grid.addEventListener('scroll', () => {
    const current = Math.round(grid.scrollLeft / grid.clientWidth);
    Array.from(dots.children).forEach((dot, index) => dot.setAttribute('aria-current', String(index === current)));
  });
}

const tabs = Array.from(document.querySelectorAll('.scenes [role="tab"]'));
function selectScene(active) {
  tabs.forEach(tab => {
    const selected = tab === active;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectScene(tab));
  tab.addEventListener('keydown', event => {
    const next = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const active = tabs[(next + tabs.length) % tabs.length];
    selectScene(active);
    active.focus();
  });
});

const selected=content.newsIds.map(id=>content.articles.find(a=>a.id===id)).filter(Boolean);document.querySelector('.news-grid').innerHTML=selected.map(a=>`<article class="news-card" data-article-id="${esc(a.id)}"><div class="news-art"><img src="${esc(a.image)}" alt="" loading="lazy" decoding="async" width="960" height="375"><span></span></div><div class="news-content"><span class="eyebrow">TP VISION · ${esc(a.date)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><a href="explore.html?view=article&amp;id=${encodeURIComponent(a.id)}">Read the story <span class="round-arrow" aria-hidden="true"></span></a></div></article>`).join('');if(!products.length)document.querySelector('.product-grid').innerHTML='<p class="content-pending">Featured televisions are awaiting confirmation for this market.</p>';document.querySelector('#news').dataset.newsMode=content.newsMode;document.querySelector('.film-link').hidden = !content.showVideo;

const videoLink=document.querySelector('#video-dialog a');if(content.videoId){videoLink.href='https://www.youtube.com/watch?v='+encodeURIComponent(content.videoId)}else{document.querySelector('#video-title').textContent='Philips TV video.';document.querySelector('#video-dialog > p').textContent='The television video is awaiting confirmation for this market.';document.querySelector('#video-consent p').textContent='The video is not available in this demo yet.';document.querySelector('#allow-video').hidden=true;videoLink.parentElement.textContent='The official video link is awaiting confirmation.';document.querySelector('.film-link').textContent='Brand film preview';}})();
