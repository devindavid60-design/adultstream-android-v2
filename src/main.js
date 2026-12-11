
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
      <p class="subtitle">Search supported platforms from one place.</p>
    </section>

    <section class="search-panel">
      <input id="search" type="search"
        placeholder="Enter a search topic..." />
      <button id="searchBtn">SEARCH</button>
    </section>

    <section class="section">
      <div class="section-heading">
        <h2>Platforms</h2>
        <span class="muted">18+ ONLY</span>
      </div>
      <div id="platforms" class="platform-grid"></div>
    </section>

    <section id="results" class="results">
      <div class="empty">
        <div class="empty-icon">▶</div>
        <h3>Ready to explore?</h3>
        <p>Enter a topic and select a platform.</p>
      </div>
    </section>

    <footer>
      <p>ADULTSTREAM · 18+ · Respect privacy and platform rules.</p>
    </footer>
  </main>
`;

const platformContainer = document.querySelector('#platforms');
const results = document.querySelector('#results');

providers.forEach(provider => {
  const card = document.createElement('article');
  card.className = 'platform-card';

  const heading = document.createElement('h3');
  heading.textContent = provider.name;

  const description = document.createElement('p');
  description.textContent = 'Search this platform';

  const button = document.createElement('button');
  button.className = 'platform-button';
  button.textContent = 'OPEN SEARCH';

  button.addEventListener('click', () => searchProvider(provider));

  card.append(heading, description, button);
  platformContainer.appendChild(card);
});

async function searchProvider(provider) {
  const query = document.querySelector('#search').value.trim();

  if (!query) {
    results.innerHTML = `
      <div class="empty">
        <h3>Enter a search topic first</h3>
        <p>Type something in the search box.</p>
      </div>
    `;
    return;
  }

  const url = getSearchUrl(provider, query);

  results.innerHTML = `
    <div class="empty">
      <h3>Opening ${provider.name}</h3>
      <p>Your search is ready.</p>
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

document.querySelector('#searchBtn').addEventListener('click', () => {
  const query = document.querySelector('#search').value.trim();

  if (!query) {
    results.innerHTML = `
      <div class="empty">
        <h3>Enter a search topic</h3>
        <p>Type something before searching.</p>
      </div>
    `;
    return;
  }

  results.innerHTML = `
    <div class="empty">
      <h3>Choose a platform</h3>
      <p>Select one of the platform cards above to search.</p>
    </div>
  `;
});

document.querySelector('#search').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    document.querySelector('#searchBtn').click();
  }
});
