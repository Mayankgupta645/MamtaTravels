(function () {
  var storageKey = 'mamta-travels-theme';
  var root = document.documentElement;
  var theme;

  try {
    theme = localStorage.getItem(storageKey);
  } catch (error) {
    console.warn('Theme preference could not be read from local storage.', error);
  }

  if (theme !== 'dark' && theme !== 'light') {
    theme = 'light';
  }

  root.setAttribute('data-theme', theme);

  var sunIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>';
  var moonIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"></path></svg>';
  var buttons = [];

  function addToggle(target) {
    if (!target || target.querySelector('[data-theme-toggle]')) {
      return;
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-theme-toggle';
    button.setAttribute('data-theme-toggle', '');
    target.appendChild(button);
    buttons.push(button);
  }

  document.querySelectorAll('header').forEach(function (header) {
    var target = header.querySelector('.primary-menu') || header;
    var menuToggle = target.querySelector('.navbar-toggler-custom');

    if (menuToggle && menuToggle.parentElement) {
      target = menuToggle.parentElement;
    }

    addToggle(target);
  });
  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    if (buttons.indexOf(button) === -1) {
      buttons.push(button);
    }
  });

  function renderToggles() {
    var nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    buttons.forEach(function (button) {
      button.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
      button.setAttribute('aria-label', nextLabel);
      button.setAttribute('title', nextLabel);
    });
  }

  function setTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    renderToggles();

    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn('Theme preference could not be saved to local storage.', error);
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    });
  });

  renderToggles();
}());
