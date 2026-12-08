const items = [
  {id:'ayyappa-pooja',title:'Ayyappa Pooja Vidhanam',type:'pooja',subtitle:'Our first pooja collection · Content to be added',symbol:'🪔'},
  {id:'daily-mantras',title:'Daily Prarthana & Mantras',type:'mantra',subtitle:'A growing collection of daily prayers',symbol:'🙏'},
  {id:'bhajana-library',title:'Bhajana Lyrics',type:'bhajan',subtitle:'Telugu, Sanskrit and more languages',symbol:'🎶'},
  {id:'bhagavad-gita',title:'Bhagavad Gita',type:'scripture',subtitle:'Verses, translations and explanations',symbol:'📖'},
  {id:'daily-sadhana',title:'Daily Sadhana',type:'practice',subtitle:'Japa, meditation and personal practice',symbol:'🧘'}
];

const categoryNames = {
  pooja:'Pooja Vidhanams',
  mantra:'Mantras & Stotrams',
  bhajan:'Bhajana Lyrics',
  scripture:'Scriptures',
  practice:'Daily Sadhana',
  favourites:'My Favourites'
};

function readSavedItems() {
  try {
    const value = JSON.parse(localStorage.getItem('tattva-saved') || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

const saved = readSavedItems();
let active = 'all';

const list = document.getElementById('collectionList');
const title = document.getElementById('collectionTitle');
const empty = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const categoryButtons = [...document.querySelectorAll('.category-card')];
const navItems = [...document.querySelectorAll('[data-nav]')];

function setNavigation(current) {
  navItems.forEach(item => item.classList.toggle('active', item.dataset.nav === current));
}

function setCategorySelection() {
  categoryButtons.forEach(button => {
    button.classList.toggle('selected', button.dataset.category === active);
  });
}

function render(query = '') {
  const q = query.trim().toLocaleLowerCase();
  const visible = items.filter(item => {
    const inCategory = active === 'all'
      || (active === 'favourites' && saved.has(item.id))
      || item.type === active;
    const searchable = `${item.title} ${item.subtitle} ${categoryNames[item.type] || ''}`.toLocaleLowerCase();
    return inCategory && (!q || searchable.includes(q));
  });

  title.textContent = active === 'all' ? 'Featured collections' : (categoryNames[active] || 'Search results');
  list.replaceChildren();

  visible.forEach(item => {
    const row = document.createElement('article');
    row.className = 'collection-item';

    const symbol = document.createElement('div');
    symbol.className = 'item-symbol';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = item.symbol;

    const copy = document.createElement('div');
    copy.className = 'item-copy';

    const name = document.createElement('strong');
    name.textContent = item.title;

    const subtitle = document.createElement('small');
    subtitle.textContent = item.subtitle;
    copy.append(name, subtitle);

    const saveButton = document.createElement('button');
    saveButton.className = 'save-button';
    saveButton.type = 'button';
    saveButton.textContent = saved.has(item.id) ? '♥' : '♡';
    saveButton.setAttribute('aria-label', saved.has(item.id) ? `Remove ${item.title} from favourites` : `Save ${item.title} to favourites`);
    saveButton.title = saved.has(item.id) ? 'Remove from favourites' : 'Save to favourites';
    saveButton.addEventListener('click', () => {
      if (saved.has(item.id)) saved.delete(item.id);
      else saved.add(item.id);
      localStorage.setItem('tattva-saved', JSON.stringify([...saved]));
      render(searchInput.value);
    });

    row.append(symbol, copy, saveButton);
    list.appendChild(row);
  });

  empty.hidden = visible.length !== 0;
}

function showCollection(category = 'all', nav = 'library') {
  active = category;
  setCategorySelection();
  setNavigation(nav);
  render(searchInput.value);
  document.querySelector('.collection-section').scrollIntoView({behavior:'smooth', block:'start'});
}

categoryButtons.forEach(button => {
  button.addEventListener('click', () => showCollection(button.dataset.category, 'library'));
});

searchInput.addEventListener('input', event => {
  active = 'all';
  setCategorySelection();
  setNavigation('library');
  render(event.target.value);
});

document.getElementById('showAll').addEventListener('click', () => {
  active = 'all';
  searchInput.value = '';
  setCategorySelection();
  setNavigation('library');
  render();
});

document.getElementById('navLibrary').addEventListener('click', () => showCollection('all', 'library'));
document.getElementById('navSaved').addEventListener('click', () => showCollection('favourites', 'saved'));

document.querySelector('[data-nav="home"]').addEventListener('click', () => {
  active = 'all';
  searchInput.value = '';
  setCategorySelection();
  setNavigation('home');
  render();
});

document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('tattva-dark', document.body.classList.contains('dark'));
});

if (localStorage.getItem('tattva-dark') === 'true') {
  document.body.classList.add('dark');
}

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}