const items = [
  {id:'ayyappa-pooja',title:'Ayyappa Pooja Vidhanam',type:'pooja',subtitle:'Our first pooja collection · Content to be added',symbol:'🪔'},
  {id:'daily-mantras',title:'Daily Prarthana & Mantras',type:'mantra',subtitle:'A growing collection of daily prayers',symbol:'🙏'},
  {id:'bhajana-library',title:'Bhajana Lyrics',type:'bhajan',subtitle:'Telugu, Sanskrit and more languages',symbol:'🎶'},
  {id:'bhagavad-gita',title:'Bhagavad Gita',type:'scripture',subtitle:'Verses, translations and explanations',symbol:'📖'},
  {id:'daily-sadhana',title:'Daily Sadhana',type:'practice',subtitle:'Japa, meditation and personal practice',symbol:'🧘'}
];
const categoryNames={pooja:'Pooja Vidhanams',mantra:'Mantras & Stotrams',bhajan:'Bhajana Lyrics',scripture:'Scriptures',practice:'Daily Sadhana',favourites:'My Favourites'};
const saved=new Set(JSON.parse(localStorage.getItem('tattva-saved')||'[]'));
let active='all';
const list=document.getElementById('collectionList'),title=document.getElementById('collectionTitle'),empty=document.getElementById('emptyState');
function render(query=''){
  const q=query.trim().toLocaleLowerCase();
  const visible=items.filter(x=>(active==='all'||active==='favourites'&&saved.has(x.id)||x.type===active)&&(!q||`${x.title} ${x.subtitle} ${categoryNames[x.type]}`.toLocaleLowerCase().includes(q)));
  title.textContent=active==='all'?'Featured collections':categoryNames[active]||'Search results';
  list.innerHTML='';
  visible.forEach(x=>{const row=document.createElement('article');row.className='collection-item';row.innerHTML=`<div class="item-symbol" aria-hidden="true">${x.symbol}</div><div class="item-copy"><strong></strong><small></small></div><button class="save-button" aria-label="Save ${x.title}" title="Save to favourites">${saved.has(x.id)?'♥':'♡'}</button>`;row.querySelector('strong').textContent=x.title;row.querySelector('small').textContent=x.subtitle;row.querySelector('button').addEventListener('click',()=>{saved.has(x.id)?saved.delete(x.id):saved.add(x.id);localStorage.setItem('tattva-saved',JSON.stringify([...saved]));render(document.getElementById('searchInput').value)});list.appendChild(row)});
  empty.hidden=visible.length!==0;
}
document.querySelectorAll('.category-card').forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.category;document.querySelectorAll('.category-card').forEach(b=>b.classList.toggle('selected',b===btn));render(document.getElementById('searchInput').value);document.querySelector('.collection-section').scrollIntoView({behavior:'smooth'})}));
document.getElementById('searchInput').addEventListener('input',e=>{active='all';render(e.target.value)});
document.getElementById('showAll').addEventListener('click',()=>{active='all';document.querySelectorAll('.category-card').forEach(b=>b.classList.remove('selected'));render()});
document.getElementById('navLibrary').addEventListener('click',()=>{active='all';render();document.querySelector('.collection-section').scrollIntoView({behavior:'smooth'})});
document.getElementById('navSaved').addEventListener('click',()=>{active='favourites';render();document.querySelector('.collection-section').scrollIntoView({behavior:'smooth'})});
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('tattva-dark',document.body.classList.contains('dark'))});
if(localStorage.getItem('tattva-dark')==='true')document.body.classList.add('dark');
render();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
