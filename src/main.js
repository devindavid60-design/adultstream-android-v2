import './style.css';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { providers, getSearchUrl } from './providers/providers.js';

const STORAGE = {
  favourites: 'adultstream.favourites.v2',
  recent: 'adultstream.recent.v2',
  history: 'adultstream.history.v2',
  consent: 'adultstream.adult-confirmed.v2'
};

const readStore = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};
const writeStore = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

let favourites = readStore(STORAGE.favourites, []);
let recent = readStore(STORAGE.recent, []);
let history = readStore(STORAGE.history, []);
let activeCategory = 'All';
let activeView = 'discover';
let platformTerm = '';
let searchTerm = '';
let selectedProvider = null;

const categories = ['All', ...new Set(providers.map(p => p.category))];
const app = document.querySelector('#app');

app.innerHTML = `
  <header class="topbar">
    <a class="brand" href="#" aria-label="AdultStream home">ADULT<span>STREAM</span></a>
    <div class="top-actions">
      <span class="age-pill">18+</span>
      <button class="icon-button" id="settingsOpen" aria-label="Settings">⚙</button>
    </div>
  </header>

  <main class="shell">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">YOUR PRIVATE DISCOVERY SPACE</p>
        <h1>Find your next <span>watch.</span></h1>
        <p class="subtitle">One place to discover supported adult platforms.</p>
        <div class="hero-stats">
          <span><b>${providers.length}</b> platforms</span>
          <span><b>18+</b> adults only</span>
          <span><b>Private</b> local library</span>
        </div>
      </div>
      <div class="hero-mark" aria-hidden="true"><span>▶</span><i></i></div>
    </section>

    <nav class="main-nav" aria-label="Main navigation">
      <button class="nav-button active" data-view="discover">Discover</button>
      <button class="nav-button" data-view="favourites">Favourites <span id="favNavCount">0</span></button>
      <button class="nav-button" data-view="recent">Recently opened</button>
    </nav>

    <section class="search-panel">
      <div class="search-input-wrap">
        <span class="search-symbol">⌕</span>
        <input id="topicSearch" type="search" placeholder="Search a topic across a platform..." autocomplete="off">
      </div>
      <button id="topicSearchBtn" class="primary-button">SEARCH</button>
    </section>

    <section class="directory section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">EXPLORE</p>
          <h2 id="viewTitle">Platform directory</h2>
        </div>
        <span class="count-pill" id="platformCount">${providers.length} PLATFORMS</span>
      </div>

      <input id="platformSearch" class="directory-search" type="search" placeholder="Find a platform by name or category..." autocomplete="off">
      <div id="categories" class="category-filters"></div>
      <div id="platforms" class="platform-grid"></div>
      <div id="emptyState" class="empty-state" hidden>
        <span class="empty-icon">⌕</span>
        <h3>Nothing found</h3>
        <p>Try another platform name or category.</p>
      </div>
    </section>

    <section class="history-section section" id="historySection">
      <div class="section-heading">
        <div><p class="eyebrow">YOUR ACTIVITY</p><h2>Recent searches</h2></div>
        <button class="text-button" id="clearHistory">Clear history</button>
      </div>
      <div id="historyList" class="history-list"></div>
    </section>

    <footer>
      <span class="footer-brand">ADULT<span>STREAM</span></span>
      <p>18+ only · Respect local laws, age requirements and each platform's terms.</p>
      <p class="footer-small">Search results and playback availability are controlled by the destination platforms.</p>
    </footer>
  </main>

  <div class="modal-backdrop" id="settingsModal" hidden>
    <section class="modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
      <div class="modal-head"><div><p class="eyebrow">PREFERENCES</p><h2 id="settingsTitle">Settings & privacy</h2></div><button class="icon-button" data-close="settingsModal" aria-label="Close">×</button></div>
      <div class="settings-row"><div><b>Local favourites</b><p>Saved only in this app on this device.</p></div><span class="setting-value" id="settingsFavCount">0</span></div>
      <div class="settings-row"><div><b>Recently opened</b><p>Local list of platforms you opened.</p></div><span class="setting-value" id="settingsRecentCount">0</span></div>
      <div class="settings-row"><div><b>Search history</b><p>Stored locally and can be cleared below.</p></div><button class="text-button" id="clearAllData">Clear data</button></div>
      <p class="settings-note">This app does not host or verify third-party videos. Embedded playback is shown only for providers with an explicitly configured authorised embed URL. Other destinations open in the browser.</p>
    </section>
  </div>

  <div class="modal-backdrop" id="playerModal" hidden>
    <section class="modal player-modal" role="dialog" aria-modal="true" aria-labelledby="playerTitle">
      <div class="modal-head"><div><p class="eyebrow">SUPPORTED EMBED</p><h2 id="playerTitle">Video player</h2></div><button class="icon-button" data-close="playerModal" aria-label="Close">×</button></div>
      <div class="player-frame-wrap" id="playerFrameWrap"></div>
      <p class="settings-note" id="playerNote">Playback depends on the provider and its permissions.</p>
      <button class="secondary-button" id="openExternal">Open platform instead</button>
    </section>
  </div>

  <div class="consent-backdrop" id="ageGate" hidden>
    <section class="consent-card">
      <div class="consent-logo">AS<span>18+</span></div>
      <p class="eyebrow">ADULTSTREAM</p>
      <h1>Adults only.</h1>
      <p>Confirm that you are at least 18 years old (or the age of majority where you live) and that accessing adult content is lawful in your location.</p>
      <button class="primary-button full-button" id="confirmAge">I CONFIRM — ENTER</button>
      <p class="consent-foot">If you are under the required age, please leave this app.</p>
    </section>
  </div>
`;

const $ = selector => document.querySelector(selector);
const platformContainer = $('#platforms');
const categoryContainer = $('#categories');
const emptyState = $('#emptyState');

function safeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function providerById(id) {
  return providers.find(provider => provider.id === id);
}

function updateNav() {
  $('#favNavCount').textContent = favourites.length;
  $('#settingsFavCount').textContent = favourites.length;
  $('#settingsRecentCount').textContent = recent.length;
  document.querySelectorAll('.nav-button').forEach(button => {
    button.classList.toggle('active', button.dataset.view === activeView);
  });
}

function renderCategories() {
  categoryContainer.innerHTML = categories.map(category =>
    `<button class="category-button ${category === activeCategory ? 'active' : ''}" data-category="${safeText(category)}">${safeText(category)}</button>`
  ).join('');
}

function visibleProviders() {
  let list = [...providers];
  if (activeView === 'favourites') list = list.filter(p => favourites.includes(p.id));
  if (activeView === 'recent') list = recent.map(providerById).filter(Boolean);
  if (activeCategory !== 'All' && activeView === 'discover') {
    list = list.filter(p => p.category === activeCategory);
  }
  const term = platformTerm.toLowerCase();
  if (term) list = list.filter(p =>
    p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  );
  return list;
}

function renderPlatforms() {
  const list = visibleProviders();
  $('#platformCount').textContent = `${list.length} PLATFORM${list.length === 1 ? '' : 'S'}`;
  $('#viewTitle').textContent = activeView === 'favourites'
    ? 'Your favourites' : activeView === 'recent' ? 'Recently opened' : 'Platform directory';
  emptyState.hidden = list.length > 0;
  platformContainer.innerHTML = list.map(provider => {
    const isFav = favourites.includes(provider.id);
    const icon = provider.name.slice(0, 1).toUpperCase();
    return `
      <article class="platform-card">
        <div class="card-top">
          <div class="platform-icon">${safeText(icon)}</div>
          <button class="favourite-button ${isFav ? 'saved' : ''}" data-favourite="${safeText(provider.id)}" aria-label="${isFav ? 'Remove from' : 'Add to'} favourites">${isFav ? '★' : '☆'}</button>
        </div>
        <span class="platform-category">${safeText(provider.category)}</span>
        <h3>${safeText(provider.name)}</h3>
        <p>${provider.embedUrl ? 'Authorised embed configured' : 'Search and open on platform'}</p>
        <div class="card-actions">
          <button class="platform-button" data-open="${safeText(provider.id)}">DISCOVER</button>
          ${provider.embedUrl ? `<button class="embed-button" data-play="${safeText(provider.id)}">PLAY HERE</button>` : ''}
        </div>
      </article>`;
  }).join('');
  updateNav();
}

function renderHistory() {
  const list = history.slice(0, 6);
  $('#historyList').innerHTML = list.length ? list.map(item => `
    <button class="history-item" data-history="${safeText(item.query)}">
      <span class="history-search-icon">⌕</span>
      <span><b>${safeText(item.query)}</b><small>${safeText(item.platformName)} · ${safeText(item.date)}</small></span>
      <span class="history-arrow">↗</span>
    </button>`).join('') : '<p class="muted-copy">Your recent searches will appear here.</p>';
}

function rememberVisit(provider) {
  recent = [provider.id, ...recent.filter(id => id !== provider.id)].slice(0, 12);
  writeStore(STORAGE.recent, recent);
  updateNav();
}

function rememberSearch(provider, query) {
  const item = {
    query,
    platformId: provider.id,
    platformName: provider.name,
    date: new Date().toLocaleDateString()
  };
  history = [item, ...history.filter(old =>
    !(old.query === query && old.platformId === provider.id)
  )].slice(0, 20);
  writeStore(STORAGE.history, history);
  renderHistory();
}

async function openUrl(url) {
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url });
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

async function discover(provider, query = $('#topicSearch').value.trim()) {
  if (!query) {
    $('#topicSearch').focus();
    showMessage('Add a topic first', 'Enter a search topic, then choose a platform.');
    return;
  }
  rememberVisit(provider);
  rememberSearch(provider, query);
  try {
    await openUrl(getSearchUrl(provider, query));
  } catch {
    showMessage('Unable to open search', 'Please check your connection and try again.');
  }
}

function showMessage(title, message) {
  const box = document.createElement('div');
  box.className = 'toast';
  box.innerHTML = `<b>${safeText(title)}</b><span>${safeText(message)}</span>`;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3200);
}

function toggleFavourite(id) {
  favourites = favourites.includes(id)
    ? favourites.filter(item => item !== id)
    : [id, ...favourites];
  writeStore(STORAGE.favourites, favourites);
  renderPlatforms();
}

function openPlayer(provider) {
  if (!provider?.embedUrl) {
    showMessage('No authorised embed available', 'This platform must be opened on its own website.');
    return;
  }
  selectedProvider = provider;
  $('#playerTitle').textContent = provider.name;
  $('#playerFrameWrap').innerHTML = '';
  const frame = document.createElement('iframe');
  frame.src = provider.embedUrl;
  frame.title = `${provider.name} authorised video player`;
  frame.loading = 'lazy';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = 'autoplay; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  frame.sandbox = 'allow-scripts allow-same-origin allow-presentation allow-forms';
  $('#playerFrameWrap').appendChild(frame);
  $('#playerModal').hidden = false;
}

function closeModal(id) {
  
  const modal = $(`#${id}`);
  if (modal) modal.hidden = true;
  if (id === 'playerModal') {
    $('#playerFrameWrap').innerHTML = '';
  }
}

function openModal(id) {
  const modal = $(`#${id}`);
  if (modal) modal.hidden = false;
}

document.querySelectorAll('.nav-button').forEach(button => {
  button.addEventListener('click', () => {
    activeView = button.dataset.view;
    activeCategory = 'All';
    renderCategories();
    renderPlatforms();
  });
});

categoryContainer.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderPlatforms();
});

platformContainer.addEventListener('click', event => {
  const fav = event.target.closest('[data-favourite]');
  const open = event.target.closest('[data-open]');
  const play = event.target.closest('[data-play]');

  if (fav) toggleFavourite(fav.dataset.favourite);
  if (open) {
    const provider = providerById(open.dataset.open);
    if (provider) discover(provider);
  }
  if (play) {
    const provider = providerById(play.dataset.play);
    if (provider) openPlayer(provider);
  }
});

$('#platformSearch').addEventListener('input', event => {
  platformTerm = event.target.value.trim();
  renderPlatforms();
});

$('#topicSearchBtn').addEventListener('click', () => {
  const query = $('#topicSearch').value.trim();
  if (!query) {
    showMessage('Add a topic first', 'Enter a search topic.');
    return;
  }
  const firstProvider = visibleProviders()[0] || providers[0];
  if (firstProvider) discover(firstProvider, query);
});

$('#topicSearch').addEventListener('keydown', event => {
  if (event.key === 'Enter') $('#topicSearchBtn').click();
});

$('#historyList').addEventListener('click', event => {
  const item = event.target.closest('[data-history]');
  if (!item) return;
  const entry = history.find(h => h.query === item.dataset.history);
  const provider = entry && providerById(entry.platformId);
  if (provider) discover(provider, entry.query);
});

$('#clearHistory').addEventListener('click', () => {
  history = [];
  writeStore(STORAGE.history, history);
  renderHistory();
});

$('#settingsOpen').addEventListener('click', () => openModal('settingsModal'));

document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => closeModal(button.dataset.close));
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', event => {
    if (event.target === backdrop) closeModal(backdrop.id);
  });
});

$('#clearAllData').addEventListener('click', () => {
  Object.values(STORAGE).forEach(key => localStorage.removeItem(key));
  favourites = [];
  recent = [];
  history = [];
  renderPlatforms();
  renderHistory();
  closeModal('settingsModal');
  $('#ageGate').hidden = false;
});

$('#openExternal').addEventListener('click', () => {
  if (selectedProvider?.website) openUrl(selectedProvider.website);
});

$('#confirmAge').addEventListener('click', () => {
  writeStore(STORAGE.consent, true);
  $('#ageGate').hidden = true;
});

renderCategories();
renderPlatforms();
renderHistory();

if (!readStore(STORAGE.consent, false)) {
  $('#ageGate').hidden = false;
}

  
