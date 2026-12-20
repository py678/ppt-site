(() => {
  // External reference images can be unavailable or blocked for hotlinking.
  function showFallback(image) {
    if (!image.matches('.news-art img, .story-image img, .article-image img')) return;
    const frame = image.parentElement;
    image.hidden = true;
    frame.classList.add('image-unavailable');
    const label = frame.querySelector('span');
    if (label) label.textContent = 'REFERENCE IMAGE UNAVAILABLE · SEE ORIGINAL STORY';
  }
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) showFallback(event.target);
  }, true);
  document.querySelectorAll('.news-art img, .story-image img, .article-image img').forEach(image => {
    if (image.complete && image.currentSrc && !image.naturalWidth) showFallback(image);
  });
})();
