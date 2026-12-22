const $ = s => document.querySelector(s); const $$ = s => document.querySelectorAll(s);
let returnFocus = null;
function openDialog(id){const d=$(id);returnFocus=document.activeElement;d.showModal();(id==='#search-dialog'?$('#search-input'):d.querySelector('.close'))?.focus()}
function closeDialog(d){d.close();returnFocus?.focus()}
$$('.close').forEach(b=>b.addEventListener('click',()=>closeDialog(b.closest('dialog'))));
$$('dialog').forEach(d=>d.addEventListener('cancel',()=>setTimeout(()=>returnFocus?.focus(),0)));
$$('.country-open').forEach(b=>b.addEventListener('click',()=>openDialog('#country-dialog')));
$('.technology-link').addEventListener('click', () => openDialog('#technology-dialog'));
$$('[data-country]').forEach(b=>b.addEventListener('click',()=>{const country=b.dataset.country;$$('.country-name').forEach(el=>el.textContent=country);try{sessionStorage.setItem('market',country)}catch(e){}closeDialog($('#country-dialog'));const menu=$('#mobile-menu');menu.hidden=true;$('.menu-open').setAttribute('aria-expanded','false');$('.menu-open').setAttribute('aria-label','Open menu');$('.menu-open').textContent='☰';const notice=$('#market-notice');notice.textContent=country+' selected. Local products, service information and links are awaiting confirmation.';notice.hidden=false;document.title='Philips TV | '+country+' — Design concept';location.href='index.html?market_changed=1'}));
try{const country=sessionStorage.getItem('market');if(country)$$('.country-name').forEach(el=>el.textContent=country)}catch(e){}
$$('.search-open').forEach(b=>b.addEventListener('click',()=>openDialog('#search-dialog')));
const searchEntries=[{title:'Explore televisions',description:'Browse the TV catalogue',url:'explore.html?view=catalog',terms:'tv televisions television products models qled ambilight'},...window.getTVContent().products.map(p=>({title:'Philips '+p.model,description:p.title+' · reference product',url:'explore.html?view=product&id='+encodeURIComponent(p.id),terms:p.model+' '+p.title+' '+p.series})),
  {title:'Events',description:'Local events and international highlights',terms:'events launches',url:'explore.html?view=events'},
  {title:'About us',description:'Discover Philips TV',terms:'about philips brand our story',url:'explore.html?view=about'},
  {title:'Contact us',description:'Get in touch with your local team',terms:'contact enquiry support',url:'support.html?view=contact'},
  {title:'Support',description:'Warranty, manuals, service and contact',url:'support.html?view=home',terms:'support help warranty manual service contact'},{title:'News & stories',description:'TV reference stories',url:'explore.html?view=news',terms:'news stories'}];
$('#search-form').addEventListener('submit',e=>{e.preventDefault();const q=$('#search-input').value.trim();if(!q)return;const result=$('#search-result');result.replaceChildren();const matches=searchEntries.filter(x=>(x.title+' '+x.terms).toLowerCase().includes(q.toLowerCase()));const heading=document.createElement('p');heading.textContent=matches.length?'Concept results for “'+q+'”':'No results for “'+q+'”. Try another product or support term.';result.append(heading);matches.forEach(item=>{const a=document.createElement('a');a.className='search-result-link';a.href=item.url;if(item.url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}else a.addEventListener('click',()=>closeDialog($('#search-dialog')));const title=document.createElement('strong');title.textContent=item.title;const desc=document.createElement('span');desc.textContent=item.description;a.append(title,desc);result.append(a)})});
function loadVideo(){if(!window.getTVContent().videoId)return;const frame=$('#video-frame');if(frame.firstChild)return;$('#video-consent').hidden=true;$('#video-player').hidden=false;$('#video-status').textContent='Loading the YouTube player…';const player=document.createElement('iframe');player.title='Philips Ambilight TV — official Philips TV & Sound video';player.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(window.getTVContent().videoId)+'?rel=0';player.allow='encrypted-media; picture-in-picture; fullscreen';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';player.addEventListener('load',()=>{$('#video-status').textContent='Use the player controls to play. If playback fails, retry or use the official YouTube link below.'});player.addEventListener('error',()=>{$('#video-status').textContent='The player could not load. Use the official YouTube link below.'});frame.append(player)}
$$('.video-open').forEach(b=>b.addEventListener('click',()=>{openDialog('#video-dialog');if($('#media').checked)loadVideo()}));
$('#allow-video').addEventListener('click',()=>{$('#media').checked=true;saveCookies($('#analytics').checked,true);loadVideo()});
$('#video-retry').addEventListener('click',()=>{$('#video-frame').replaceChildren();loadVideo()});
$('#video-dialog').addEventListener('close',()=>{$('#video-frame').replaceChildren();$('#video-player').hidden=true;$('#video-consent').hidden=false});
const supportReferences={'Warranty registration':{url:'https://www.usa.philips.com/myphilips',text:'An example registration entry is available on the Philips US site. Local registration and warranty terms require confirmation.'},'Manuals and downloads':{url:'https://www.usa.philips.com/c-s/support',text:'Use the Philips US support reference to find product information. Local manuals and availability require confirmation.'},'Service centres':{url:'https://www.usa.philips.com/c-s/support',text:'This US support reference is provided for demonstration. A service centre list for your selected country has not been verified.'},'Contact support':{url:'https://www.usa.philips.com/c-s/support/contact',text:'This is a Philips US contact reference. Contact information for your selected country has not been verified.'}};
$$('.pending').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.target;const ref=supportReferences[name];$('#pending-title').textContent=name;$('#pending-description').textContent=ref?ref.text:'This destination is a design placeholder. The local page or link will be connected after the relevant content is confirmed.';const link=$('#pending-reference');link.hidden=!ref;if(ref)link.href=ref.url;openDialog('#pending-dialog')}));
$('.close-action').addEventListener('click',()=>closeDialog($('#pending-dialog')));
$$('.cookie-open').forEach(b=>b.addEventListener('click',()=>openDialog('#cookie-dialog')));
function saveCookies(a,m){try{localStorage.setItem('concept-consent',JSON.stringify({analytics:a,media:m}))}catch(e){}$('#cookie-banner').hidden=true;if($('#cookie-dialog').open)closeDialog($('#cookie-dialog'))}
try{const saved=JSON.parse(localStorage.getItem('concept-consent'));if(saved){$('#cookie-banner').hidden=true;$('#analytics').checked=saved.analytics;$('#media').checked=saved.media}}catch(e){}
$('#save-cookies').onclick=()=>saveCookies($('#analytics').checked,$('#media').checked);$('#reject-cookies').onclick=()=>{ $('#analytics').checked=false;$('#media').checked=false;saveCookies(false,false)};$('#accept-cookies').onclick=()=>{$('#analytics').checked=true;$('#media').checked=true;saveCookies(true,true)};$('#banner-essential').onclick=()=>{$('#analytics').checked=false;$('#media').checked=false;saveCookies(false,false)};
function setMobileMenu(open,moveFocus=false){const menu=$('#mobile-menu'),toggle=$('.menu-open');menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');toggle.textContent=open?'×':'☰';if(moveFocus)(open?menu.querySelector('a,button'):toggle)?.focus()}
$('.menu-open').onclick=()=>setMobileMenu($('#mobile-menu').hidden,true);
$('#mobile-menu').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();setMobileMenu(false,true)}});
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-menu').hidden=true;$('.menu-open').setAttribute('aria-expanded','false');$('.menu-open').setAttribute('aria-label','Open menu');$('.menu-open').textContent='☰'}));


const heroSlides = window.getTVContent().heroSlides || [];
const hero = $('.hero');
const heroSlider = $('#hero-slider');
const heroFilm = $('.hero-film');

let currentSlide = 0;
function showSlide(i) {
  currentSlide = (i + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentSlide];
  hero.dataset.slideIndex = String(currentSlide);
  const heading = $('.hero h1');
  heading.textContent = slide.title;
  if (slide.em) {
    const emphasis = document.createElement('em');
    emphasis.textContent = slide.em;
    heading.append(' ', emphasis);
  }
  const description = $('.hero-copy > p');
  description.hidden = !slide.description;
  description.textContent = slide.description || '';
  if (slide.image) {
    $('.hero-photo').alt = slide.alt;
    $('.hero-photo').src = slide.image;
  }
  const cta = $('.hero-copy .button');
  cta.href = slide.ctaHref || '#products';
  cta.textContent = slide.ctaLabel || 'Explore TVs';
  // Restart the copy entrance when the story changes.
  $('.hero-copy').getAnimations({subtree:true}).forEach(animation => {
    if (animation.animationName === 'hero-enter') animation.currentTime = 0;
  });
  Array.from(heroSlider.children).forEach((button, index) => {
    button.setAttribute('aria-current', String(index === currentSlide));
  });
}
if (heroSlides.length) {
  if (heroSlides.length > 1) {
    heroSlider.hidden = false;
    // Load the next photos before the first rotation.
    for (const slide of heroSlides.slice(1)) {
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = slide.image;
    }
    let rotation;
    function syncRotation() {
      clearTimeout(rotation);
      if (document.hidden || (heroSlides[currentSlide].video && !heroFilm.error)) return;
      rotation = setTimeout(advance, 5000);
    }
    function advance() {
      showSlide(currentSlide + 1);
      syncRotation();
    }
    heroFilm.addEventListener('ended', () => {
      if (heroSlides[currentSlide].video) advance();
    });
    heroFilm.addEventListener('error', syncRotation);
    heroSlides.forEach((slide, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Slide ${index + 1} of ${heroSlides.length}, ${[slide.title, slide.em].filter(Boolean).join(' ')}`);
      button.addEventListener('click', () => {
        if (index !== currentSlide) showSlide(index);
        syncRotation();
      });
      heroSlider.append(button);
    });
    heroSlider.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = event.key === 'ArrowRight'
        ? event.target.nextElementSibling || heroSlider.firstElementChild
        : event.target.previousElementSibling || heroSlider.lastElementChild;
      next.focus();
      next.click();
    });
    document.addEventListener('visibilitychange', syncRotation);
    syncRotation();
  }
  showSlide(0);
} else {document.querySelector('.hero h1').textContent='Philips TV';document.querySelector('.hero-copy > p:not(.hero-note)').textContent='Featured television content is awaiting confirmation for this market.';document.querySelector('.hero-note').textContent='Main visual awaiting confirmation.';const image=document.querySelector('.hero-photo');image.removeAttribute('srcset');image.removeAttribute('src');image.hidden=true;document.querySelector('.hero-art .asset-label').textContent='MAIN VISUAL AWAITING CONFIRMATION';heroSlider.hidden=true}



try{const savedMarket=sessionStorage.getItem('market');if(savedMarket)document.title='Philips TV | '+savedMarket+' — Design concept'}catch(e){}


function renderCatalog(){const filter=$('#catalog-filter').value;const size=$('#catalog-size').value;const list=$('#catalog-list');list.replaceChildren();let count=0;$$('.product-card').forEach(card=>{const title=card.querySelector('h3').textContent;const kind=card.dataset.series;const modelSize=card.dataset.size;if((filter!=='all'&&filter!==kind)||(size!=='all'&&size!==modelSize))return;count++;const row=document.createElement('div');row.className='catalog-row';const thumb=document.createElement('img');thumb.src=card.querySelector('img').currentSrc||card.querySelector('img').src;thumb.alt='';thumb.loading='lazy';const info=document.createElement('div');const name=document.createElement('strong');name.textContent=title;const model=document.createElement('span');model.textContent=card.dataset.model;info.append(name,model);const button=document.createElement('button');button.className='product-detail';button.textContent='Explore this TV ↗';button.addEventListener('click',()=>{closeDialog($('#catalog-dialog'));card.querySelector('.product-detail').click()});row.append(thumb,info,button);list.append(row)});$('#catalog-count').textContent=count?count+(count===1?' reference TV':' reference TVs'):'No reference TVs match these filters.'}$('#catalog-filter').addEventListener('change',renderCatalog);$('#catalog-size').addEventListener('change',renderCatalog);

// Set data-news-mode="empty" on #news to review the no-articles state.
function renderNewsState(){const section=$('#news');const showArticles=section.dataset.newsMode!=='empty'&&section.querySelectorAll('.news-card').length>0;section.querySelector('.news-grid').hidden=!showArticles;section.querySelector('.news-reference-note').hidden=!showArticles;section.querySelector('.news-actions').hidden=!showArticles;$('#news-empty').hidden=showArticles}renderNewsState();


if(new URLSearchParams(location.search).has('market_changed')){const name=document.querySelector('.country-name').textContent;const notice=document.querySelector('#market-notice');notice.textContent=name+' selected. Local products, service information and links are awaiting confirmation.';notice.hidden=false}
