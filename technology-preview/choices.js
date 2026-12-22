const technology = document.querySelector('#technology');
const detailLink = technology.querySelector('.technology-link');
detailLink.insertAdjacentHTML('beforebegin', `
<div class="tech-features">
  <article>
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="4"/>
      <path d="M15 3v5m9-5v5m9-5v5M15 40v5m9-5v5m9-5v5M3 15h5m-5 9h5m-5 9h5m32-18h5m-5 9h5m-5 9h5"/>
      <path d="M15 31V17h5a4 4 0 010 8h-5m18-8h-6l-.6 6h3.9a4 4 0 110 8H26"/>
    </svg>
    <h3>Sharper pictures</h3>
    <p>See fine details in shadow and light with the Philips P5 picture engine.</p>
  </article>
  <article>
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M4 13h13M1 20h12M5 27h8M9 34h8"/>
      <circle cx="30" cy="24" r="15"/>
      <path d="M27 17l10 7-10 7z"/>
    </svg>
    <h3>Smoother motion</h3>
    <p>Follow the ball across the pitch as the camera sweeps past the crowd.</p>
  </article>
  <article>
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M4 20v8m5-14v20m5-16v12m5-22v32m5-25v18m5-21v24m5-17v10m5-14v18m5-13v8"/>
    </svg>
    <h3>Immersive sound</h3>
    <p>Hear the action move around you and overhead with Dolby Atmos.</p>
  </article>
</div>`);
function chooseDesign(name){
  technology.dataset.design = name;
  const banner = technology.firstElementChild;
  const immersive = name === 'immersive';
  banner.className = immersive ? 'technology-banner' : 'feature-strip technology-card';
  banner.querySelector('div').className = immersive ? 'technology-copy' : 'strip-copy';
  document.querySelectorAll('.switcher button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === name)));
}
document.querySelectorAll('.switcher button').forEach(b => b.addEventListener('click',()=> {
  chooseDesign(b.dataset.mode);
  technology.scrollIntoView({block:'center', behavior:'instant'});
}));
chooseDesign('immersive');
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
detailLink.onclick=()=>document.querySelector('#technology-dialog').showModal();
window.addEventListener('load',()=>technology.scrollIntoView({block:'center',behavior:'instant'}));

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

