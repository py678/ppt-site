(() => {
  const products = window.getTVContent().products;
  if (!products.length) return;

  const desktop = matchMedia('(min-width: 801px)');
  const catalog = 'explore.html?view=catalog';
  const series = [...new Set(products.map(item => item.series))];
  const sizes = [...new Set(products.map(item => item.size))].sort((a, b) => a - b);

  function addLink(parent, label, url, className) {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = url;
    link.className = className;
    parent.append(link);
    return link;
  }

  function category(panel, name, title, values) {
    const group = document.createElement('div');
    group.className = 'tv-group tv-' + name;
    const heading = document.createElement('strong');
    heading.textContent = title;
    group.append(heading);
    for (const value of values) {
      const label = name === 'size' ? value + '″' :
        value === 'ambilight' ? 'Ambilight' : value.toUpperCase();
      const url = catalog + '&' + name + '=' + encodeURIComponent(value);
      const option = addLink(group, label, url, 'tv-option');
      if (name === 'size') {
        const largest = sizes[sizes.length - 1];
        option.style.setProperty('--size-ratio', Number(value) / Number(largest));
        option.setAttribute('aria-label', value + '-inch TVs');
      }
    }
    panel.append(group);
  }

  document.querySelectorAll('header nav').forEach((nav, index) => {
    const original = nav.querySelector('a[href="explore.html?view=catalog"]');
    if (!original) return;
    const root = document.createElement('div');
    root.className = 'tv-disclosure';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'tv-toggle';
    trigger.textContent = 'Televisions';
    const panel = document.createElement('div');
    panel.className = 'tv-panel';
    panel.id = 'tv-categories-' + index;
    panel.hidden = true;
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');

    const all = addLink(panel, 'View all TVs', catalog, 'tv-all');
    category(panel, 'series', 'By series', series);
    category(panel, 'size', 'By screen size', sizes);
    if (series.includes('ambilight')) {
      const feature = addLink(panel, 'Explore Ambilight', catalog + '&series=ambilight', 'tv-feature');
      const photo = document.createElement('img');
      photo.src = 'assets/ambilight-room.jpg';
      photo.alt = '';
      feature.prepend(photo);
    }
    root.append(trigger, panel);
    original.replaceWith(root);

    let timer;
    let hovering = false;
    function setOpen(open, hover = false) {
      clearTimeout(timer);
      hovering = hover;
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }

    root.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if (panel.hidden) timer = setTimeout(() => setOpen(true, true), 130);
    });
    root.addEventListener('pointerleave', () => {
      clearTimeout(timer);
      if (hovering && !panel.contains(document.activeElement)) {
        timer = setTimeout(() => setOpen(false), 220);
      }
    });
    trigger.addEventListener('click', () => setOpen(panel.hidden || hovering));
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setOpen(true);
        all.focus();
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || panel.hidden) return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      trigger.focus();
    }, true);
    document.addEventListener('pointerdown', event => {
      if (!root.contains(event.target)) setOpen(false);
    });
    document.addEventListener('focusin', event => {
      if (!root.contains(event.target)) setOpen(false);
    });
    desktop.addEventListener('change', () => setOpen(false));
    window.addEventListener('pageshow', () => setOpen(false));
  });
})();
