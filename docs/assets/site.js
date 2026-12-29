'use strict';
const menu = document.querySelector('.lang');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

// Offer the browser language first, leaving shared links in the language chosen by the sender.
const choices = Array.from(menu.querySelectorAll('a'));
const language = (navigator.languages || [navigator.language]).map(value => {
  const code = value.toLowerCase();
  if (/^zh-(hk|tw|mo|hant)/.test(code)) return 'zh-TW';
  return choices.find(a => a.lang.split('-')[0] === code.split('-')[0])?.lang;
}).find(Boolean);
const suggestion = choices.find(a => a.lang === language && !a.hasAttribute('aria-current'));
if (suggestion) {
  suggestion.classList.add('suggested');
  suggestion.parentElement.prepend(suggestion);
  if (document.documentElement.lang === 'en-US') {
    const quickLink = suggestion.cloneNode(true);
    quickLink.className = 'suggestion';
    menu.before(quickLink);
  }
}

const gallery = document.querySelector('.gallery');
if (gallery) {
  const screens = Array.from(gallery.querySelectorAll('.slide'));
  const tabs = Array.from(gallery.querySelectorAll('.switches a'));
  function setScreen(id) {
    const i = Math.max(0, screens.findIndex(s => s.id === id));
    screens.forEach((s, n) => s.hidden = n !== i);
    tabs.forEach((link, n) => {
      if (n === i) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    });
  }
  gallery.classList.add('enhanced');
  setScreen(location.hash.slice(1));
  tabs.forEach(tab => tab.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const focusY = tab.getBoundingClientRect().top;
    setScreen(tab.hash.slice(1));
    history.replaceState(null,'',tab.hash);
    if (Math.abs(tab.getBoundingClientRect().top - focusY) > 1) window.scrollBy({top:tab.getBoundingClientRect().top-focusY,behavior:'instant'});
  }));
  document.querySelectorAll('a[href="#calendar"]').forEach(link => link.addEventListener('click', () => setScreen('home')));
  window.addEventListener('hashchange', () => {
    if (['#calendar','#home','#notes','#overview'].includes(location.hash)) {
      setScreen(location.hash.slice(1));
      gallery.scrollIntoView();
    }
  });
}
const lightbox = document.querySelector('dialog');
if (lightbox.showModal) {
  const view = lightbox.querySelector('img');
  for (const link of document.querySelectorAll('.enlarge')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      view.alt = link.querySelector('img').alt;
      view.src = link.href;
      lightbox.showModal();
    });
  }
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
}

// Keep the normal GitHub release page as a fallback, even without scripting.
const downloads = document.getElementById('download');
async function resolveRelease() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(),6000);
  try {
    const repo = 'hejibin20/look_at_me-releases';
    const response = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
      credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal
    });
    if (!response.ok) return;
    const release = await response.json();
    if (!/^v\d+\.\d+\.\d+$/.test(release.tag_name) || release.draft || release.prerelease) return;
    const tag = release.tag_name;
    const n = tag.slice(1);
    const suffixes = {windows:'_'+n+'_x64-setup.exe',ubuntu:'-'+n+'-linux-amd64.deb'};
    for (const [os, suffix] of Object.entries(suffixes)) {
      const installer = downloads.querySelector('[data-os='+os+']');
      if (!installer) continue;
      for (const brand of ['Effidots', 'Mirror']) {
        const file = brand + suffix;
        const link = 'https://github.com/' + repo + '/releases/download/' + tag + '/' + file;
        if (release.assets.some(a => a.name === file && a.browser_download_url === link && a.state === 'uploaded' && a.size > 0)) {
          installer.href = link;
          break;
        }
      }
    }
    document.getElementById('version').textContent = tag;
  } catch { /* Direct release page links stay usable. */ }
  finally { clearTimeout(timer); }
}
let requested = false;
function prepareDownload() {
  if (requested) return;
  requested = true;
  resolveRelease();
}
document.querySelectorAll('a[href="#download"]').forEach(a => a.addEventListener('click',prepareDownload));
if ('IntersectionObserver' in window) {
  const watch = new IntersectionObserver(items => {
    if (items.some(item => item.isIntersecting)) {
      watch.disconnect();
      prepareDownload();
    }
  },{rootMargin:'200px'});
  watch.observe(downloads);
}
