(function () {
  var overlay = document.querySelector('[data-page-transition-overlay]');
  if (!overlay) {
    return;
  }

  var image = overlay.querySelector('[data-transition-image]');
  var message = overlay.querySelector('[data-transition-copy]');

  function nextImageIndex(images, direction) {
    var key = 'mamta-page-transition-image-' + direction;

    try {
      var index = Number(window.sessionStorage.getItem(key));
      if (!Number.isInteger(index) || index < 0 || index >= images.length) {
        index = 0;
      }
      window.sessionStorage.setItem(key, String((index + 1) % images.length));
      return index;
    } catch (error) {
      console.warn('Transition image rotation could not be saved.', error);
      return Math.floor(Math.random() * images.length);
    }
  }

  document.addEventListener('click', function (event) {
    var clickedElement = event.target;
    var link = clickedElement && clickedElement.closest
      ? clickedElement.closest('a[data-page-transition]')
      : null;

    if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (link.target && link.target !== '_self') || link.hasAttribute('download') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var destination = new URL(link.href, window.location.href);
    var images = (overlay.dataset.transitionImages || '').split('|').filter(Boolean);
    if (destination.origin !== window.location.origin || !images.length || !image || !message) {
      return;
    }

    event.preventDefault();
    if (document.body.classList.contains('is-transitioning-page')) {
      return;
    }

    var direction = link.dataset.transitionDirection || 'default';
    image.src = new URL(images[nextImageIndex(images, direction)], document.baseURI).href;
    image.classList.add('is-visible');
    message.textContent = link.dataset.transitionMessage || '';

    var bounds = link.getBoundingClientRect();
    overlay.style.setProperty('--portal-x', (bounds.left + bounds.width / 2) + 'px');
    overlay.style.setProperty('--portal-y', (bounds.top + bounds.height / 2) + 'px');
    document.body.classList.add('is-transitioning-page');

    window.setTimeout(function () {
      window.location.assign(destination.href);
    }, 1200);
  }, true);
}());
