import './style.css';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { providers, getSearchUrl } from './providers/providers.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="topbar">
    <div class="brand">ADULT<span>STREAM</span></div>
    <div class="age">18+</div>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">YOUR PRIVATE DISCOVERY SPACE</p>
      <h1>Discover your <span>next video.</span></h1>
      <p class="subtitle">Explore 30 platforms from one place.</p>
    </section>

    <section class="search-panel">
      <input id="search" type="search"
        placeholder="Enter a search topic..." />
      <button id="searchBtn">SEARCH</button>
    </section>

    <section class="section">
      <div class="section-heading">
        <h2>Platform Directory</h2>
        <span class="muted" id="platformCount">30 PLATFORMS</span>
      </div>

      <input
        id="platformSearch"
        class="directory-search"
        type="search"
        placeholder="Find a platform..."
      />

      <div id="categories" class="category-filters"></div>
      <div id="platforms" class="platform-grid"></div>
      <p id="noPlatforms" class="empty" hidden>
        No matching platforms found.
      </p>
    </section>

    <section id="results" class="results">
      <div class="empty">
        <div class="empty-icon">▶</div>
        <h3>Ready to explore?</h3>
        <p>Enter a topic and choose a platform.</p>
      </div>
    </section>

    <footer>
      <p>ADULTSTREAM · 18+ · Respect privacy and platform rules.</p>
    </footer>
  </main>
`;

const platformContainer = document.querySelector('#platforms');
const categoryContainer = document.querySelector('#categories');
const results = document.querySelector('#results');
const platformSearch = document.querySelector('#platformSearch');
const platformCount = document.querySelector('#platformCount');
const noPlatforms = document.querySelector('#noPlatforms');

let activeCategory = 'All';

const categories = [
  'All',
  ...new Set(providers.map(provider => provider.category))
];

function renderCategories() {
  categoryContainer.innerHTML = '';

  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = 'category-button';
    button.textContent = category;

    if (category === activeCategory) {
      button.classList.add('active');
    }

    button.addEventListener('click', () => {
      activeCategory = category;
      renderCategories();
      renderPlatforms();
    });

    categoryContainer.appendChild(button);
  });
}

function renderPlatforms() {
  const term = platformSearch.value.trim().toLowerCase();

  const filtered = providers.filter(provider => {
    const matchesCategory =
      activeCategory === 'All' ||
      provider.category === activeCategory;

    const matchesName =
      provider.name.toLowerCase().includes(term) ||
      provider.category.toLowerCase().includes(term);

    return matchesCategory && matchesName;
  });

  platformContainer.innerHTML = '';
  platformCount.textContent = `${filtered.length} PLATFORMS`;
  noPlatforms.hidden = filtered.length !== 0;

  filtered.forEach(provider => {
    const card = document.createElement('article');
    card.className = 'platform-card';

    const category = document.createElement('span');
    category.className = 'platform-category';
    category.textContent = provider.category;

    const heading = document.createElement('h3');
    heading.textContent = provider.name;

    const description = document.createElement('p');
    description.textContent = 'Discover this platform';

    const button = document.createElement('button');
    button.className = 'platform-button';
    button.textContent = 'OPEN SEARCH';

    button.addEventListener('click', () => searchProvider(provider));

    card.append(category, heading, description, button);
    platformContainer.appendChild(card);
  });
}

async function searchProvider(provider) {
  const query = document.querySelector('#search').value.trim();

  if (!query) {
    results.innerHTML = `
      <div class="empty">
        <h3>Enter a search topic first</h3>
        <p>Type a topic before selecting a platform.</p>
      </div>
    `;
    return;
  }

  const url = getSearchUrl(provider, query);

  results.innerHTML = `
    <div class="empty">
      <h3>Opening ${provider.name}</h3>
      <p>Your discovery search is ready.</p>
    </div>
  `;

  try {
    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url });
    } else {
      window.open(url, '_blank');
    }
  } catch (error) {
    results.innerHTML = `
      <div class="empty">
        <h3>Unable to open search</h3>
        <p>Please try again.</p>
      </div>
    `;
  }
}

platformSearch.addEventListener('input', renderPlatforms);

document.querySelector('#searchBtn').addEventListener('click', () => {
  const query = document.querySelector('#search').value.trim();

  results.innerHTML = query
    ? `<div class="empty"><h3>Choose a platform</h3><p>Select a platform card to search.</p></div>`
    : `<div class="empty"><h3>Enter a search topic</h3><p>Type something before searching.</p></div>`;
});

document.querySelector('#search').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    document.querySelector('#searchBtn').click();
  }
});

renderCategories();
renderPlatforms();
