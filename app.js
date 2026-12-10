/* ===== Game data grouped by category ===== */
const games = [
  { title: 'Pixel Realm', emoji: '🏰', tag: 'Adventure', players: '12.4k' },
  { title: 'Crystal Depths', emoji: '💎', tag: 'Adventure', players: '3.9k' },
  { title: 'Neon Drift', emoji: '🏎️', tag: 'Racing', players: '8.1k' },
  { title: 'Velocity Lane', emoji: '🚦', tag: 'Racing', players: '2.7k' },
  { title: 'Orbital Siege', emoji: '🚀', tag: 'Strategy', players: '5.6k' },
  { title: 'Empire Nodes', emoji: '🗺️', tag: 'Strategy', players: '4.1k' },
  { title: 'Shadow Deck', emoji: '🃏', tag: 'Card', players: '9.2k' },
  { title: 'Rune Duel', emoji: '✨', tag: 'Card', players: '6.3k' },
  { title: 'Void Runners', emoji: '👾', tag: 'Arcade', players: '15.7k' },
  { title: 'Hyper Dash', emoji: '⚡', tag: 'Arcade', players: '7.8k' },
  { title: 'Block Logic', emoji: '🧩', tag: 'Puzzle', players: '5.2k' },
  { title: 'Path Weaver', emoji: '🧵', tag: 'Puzzle', players: '3.4k' },
  { title: 'Sky Arena', emoji: '⚔️', tag: 'PvP', players: '11.0k' },
  { title: 'Clash Zone', emoji: '🛡️', tag: 'PvP', players: '8.9k' },
];

const categoryOrder = ['Adventure', 'Racing', 'Strategy', 'Card', 'Arcade', 'Puzzle', 'PvP'];

let activeCategory = 'all';
let searchQuery = '';

function gameMatches(g) {
  const catOk = activeCategory === 'all' || g.tag === activeCategory;
  const q = searchQuery.toLowerCase().trim();
  const searchOk = !q || g.title.toLowerCase().includes(q) || g.tag.toLowerCase().includes(q);
  return catOk && searchOk;
}

function renderCategories() {
  const root = document.getElementById('categoriesRoot');
  const filtered = games.filter(gameMatches);

  if (filtered.length === 0) {
    root.innerHTML = '<div class="empty-state">No games match your search.</div>';
    return;
  }

  // When filtering by one category or searching, show a single flat grid
  if (activeCategory !== 'all' || searchQuery.trim()) {
    root.innerHTML = `
      <section class="section">
        <div class="section-header">
          <h2>${activeCategory === 'all' ? 'Results' : activeCategory}</h2>
          <span class="section-meta">${filtered.length} game${filtered.length === 1 ? '' : 's'}</span>
        </div>
        <div class="games-grid">
          ${filtered.map(cardHTML).join('')}
        </div>
      </section>
    `;
    return;
  }

  // Home view: one section per category
  root.innerHTML = categoryOrder.map(cat => {
    const list = games.filter(g => g.tag === cat);
    if (list.length === 0) return '';
    return `
      <section class="section" data-category="${cat}">
        <div class="section-header">
          <h2>${cat}</h2>
          <span class="section-meta">${list.length} game${list.length === 1 ? '' : 's'}</span>
        </div>
        <div class="games-grid">
          ${list.map(cardHTML).join('')}
        </div>
      </section>
    `;
  }).join('');
}

function cardHTML(g) {
  return `
    <article class="game-card" data-title="${g.title}">
      <div class="game-thumb">
        <span class="emoji">${g.emoji}</span>
      </div>
      <div class="game-body">
        <div class="game-title">${g.title}</div>
        <div class="game-meta">
          <span class="game-tag">${g.tag}</span>
          <span>${g.players} playing</span>
        </div>
      </div>
    </article>
  `;
}

function setupEvents() {
  // Nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Category chips
  document.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.cat;
      renderCategories();
    });
  });

  // Search
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCategories();
  });

  // Featured button (placeholder)
  document.getElementById('playFeatured').addEventListener('click', () => {
    alert('Pixel Realm — coming soon');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  setupEvents();
});
