(()=>{const content=window.getTVContent();const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const products=content.featuredIds.map(id=>content.products.find(p=>p.id===id)).filter(Boolean);
const actionArrow = '<svg aria-hidden="true" viewBox="0 0 8 14" width="8" height="14" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M1.5 2l5 5-5 5"/></svg>';
document.querySelector('.product-grid').innerHTML = products.map(p => {
  const name = esc(p.title.split(" · ").pop());
  const specs = [p.size && p.size + '″', p.features[1]].filter(Boolean).map(esc).join(' · ');
  return `
  <article class="product-card" data-product-id="${esc(p.id)}" data-series="${esc(p.series)}"
           data-size="${esc(p.size)}" data-model="${esc(p.model)}">
    <div class="product-art official-product">
      <img loading="lazy" decoding="async" width="800" height="800" src="${esc(p.image)}" alt="Philips ${esc(p.model)} TV">
      <img class="product-reflection" aria-hidden="true" alt="" loading="lazy" width="800" height="800" src="${esc(p.image)}">
    </div>
    <div class="product-info">
      <h3>${name}</h3>
      <p>${specs}</p>
      <a class="product-detail" href="explore.html?view=product&amp;id=${encodeURIComponent(p.id)}"
         aria-label="Learn more about ${name}, ${esc(p.size)}-inch, ${esc(p.model)}">Learn more ${actionArrow}</a>
    </div>
  </article>`;
}).join('');
const selected=content.newsIds.map(id=>content.articles.find(a=>a.id===id)).filter(Boolean);document.querySelector('.news-grid').innerHTML=selected.map(a=>`<article class="news-card" data-article-id="${esc(a.id)}"><div class="news-art"><img src="${esc(a.id==='ifa-2026'?'assets/oled-color.jpg':a.image)}" alt="" loading="lazy" decoding="async" width="960" height="375"><span></span></div><div class="news-content"><span class="eyebrow">TP VISION · ${esc(a.date)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><a href="explore.html?view=article&amp;id=${encodeURIComponent(a.id)}">Read the story <span class="round-arrow" aria-hidden="true"></span></a></div></article>`).join('');if(!products.length)document.querySelector('.product-grid').innerHTML='<p class="content-pending">Featured televisions are awaiting confirmation for this market.</p>';document.querySelector('#news').dataset.newsMode=content.newsMode;document.querySelector('.film-link').hidden = !content.showVideo;

const videoLink=document.querySelector('#video-dialog a');if(content.videoId){videoLink.href='https://www.youtube.com/watch?v='+encodeURIComponent(content.videoId)}else{document.querySelector('#video-title').textContent='Philips TV video.';document.querySelector('#video-dialog > p').textContent='The television video is awaiting confirmation for this market.';document.querySelector('#video-consent p').textContent='The video is not available in this demo yet.';document.querySelector('#allow-video').hidden=true;videoLink.parentElement.textContent='The official video link is awaiting confirmation.';document.querySelector('.film-link').textContent='Brand film preview';}})();
