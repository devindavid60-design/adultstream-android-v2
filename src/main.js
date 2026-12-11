import './style.css';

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
      <p class="subtitle">
        Search and explore supported adult video platforms in one place.
      </p>
    </section>

    <section class="search-panel">
      <input id="search" type="search"
        placeholder="Search videos or topics..." />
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
        <p>Choose a platform or enter a search.</p>
        <p class="notice">
          Search and playback require an authorised provider integration.
        </p>
      </div>
    </section>

    <footer>
      <p>ADULTSTREAM · 18+ · Respect privacy and platform rules.</p>
    </footer>
  </main>
`;

const providers = [
  { name: 'XVideos', description: 'Video platform' },
  { name: 'xHamster', description: 'Video platform' },
  { name: 'Lesbify', description: 'Video platform' },
  { name: 'iPorn', description: 'Video platform' }
];

const platformContainer = document.querySelector('#platforms');

providers.forEach((provider) => {
  const card = document.createElement('article');
  card.className = 'platform-card';

  const heading = document.createElement('h3');
  heading.textContent = provider.name;

  const description = document.createElement('p');
  description.textContent = provider.description;

  const status = document.createElement('span');
  status.className = 'status';
  status.textContent = 'Integration pending';

  card.append(heading, description, status);
  platformContainer.appendChild(card);
});

document.querySelector('#searchBtn').addEventListener('click', () => {
  const query = document.querySelector('#search').value.trim();
  const results = document.querySelector('#results');

  results.innerHTML = '';

  const message = document.createElement('div');
  message.className = 'empty';

  const heading = document.createElement('h3');
  heading.textContent = query ? 'Search integration pending' : 'Enter a search';

  const paragraph = document.createElement('p');
  paragraph.textContent = query
    ? 'Live results will appear when an authorised provider API or approved search integration is connected.'
    : 'Type something in the search box to get started.';

  message.append(heading, paragraph);
  results.appendChild(message);
});

document.querySelector('#search').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    document.querySelector('#searchBtn').click();
  }
});
