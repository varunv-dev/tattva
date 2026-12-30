const categories = {
  pooja: {
    title: 'Pooja Vidhanam',
    subtitle: 'Traditional worship, explained step by step.',
    symbol: '🪔',
    intro: 'Explore the preparations, procedures, mantras and offerings used in traditional poojas.',
    items: [
      {id:'ayyappa-pooja',title:'Ayyappa Pooja Vidhanam',subtitle:'A devotional worship guide',symbol:'🪔',icon:'assets/tattva-hero.jpeg',status:'Being prepared'}
    ]
  },
  mantra: {
    title: 'Mantras & Stotrams',
    subtitle: 'Sacred chants, prayers and their meanings.',
    symbol: '🙏',
    intro: 'A growing collection of mantras and stotrams with transliteration, meaning and chanting guidance.',
    items: [
      {id:'daily-mantras',title:'Daily Prarthanas & Mantras',subtitle:'Achamanam, food prayers and Vishnu names',symbol:'🙏',status:'4 collections'},
      {id:'daily-gayatri',title:'Devata Gayatri Mantras',subtitle:'Individual Gayatri mantras for different deities',symbol:'🕉',status:'9 mantras'},
      {id:'hanuman-stotrams',title:'Hanuman Stotrams',subtitle:'Hanuman Chalisa and Anjaneya Dandakam',symbol:'🙏',status:'2 prayers'}
    ]
  },
  bhajan: {
    title: 'Bhajana Lyrics',
    subtitle: 'Sing with devotion. Understand every verse.',
    symbol: '🎶',
    intro: 'Find devotional songs by deity and language, with lyrics presented in a clear, readable format.',
    items: [
      {id:'ayyappa-bhajans',title:'Ayyappa Bhajanalu',subtitle:'Telugu devotional songs and lyrics',symbol:'🙏',status:'Telugu lyrics'},
      {id:'shiva-bhajans',title:'Shiva Bhajanalu',subtitle:'Telugu devotional songs to Lord Shiva',symbol:'🔱',status:'Telugu lyrics'},
      {id:'ganesh-bhajans',title:'Ganesha Bhajanalu',subtitle:'Telugu devotional songs to Lord Ganesha',symbol:'🐘',status:'Telugu lyrics'},
      {id:'subramanya-bhajans',title:'Subramanya Bhajanalu',subtitle:'Telugu devotional songs to Lord Subramanya',symbol:'🦚',status:'Telugu lyrics'},
      {id:'ammavari-bhajans',title:'Ammavari Bhajanalu',subtitle:'Telugu devotional songs to the Divine Mother',symbol:'🌺',status:'Telugu lyrics'},
      {id:'rama-bhajans',title:'Rama Bhajanalu',subtitle:'Telugu devotional songs to Lord Rama',symbol:'🏹',status:'Telugu lyrics'},
      {id:'venkanna-bhajans',title:'Venkanna Bhajanalu',subtitle:'Telugu devotional songs to Lord Venkateshwara',symbol:'🙏',status:'Telugu lyrics'}
    ]
  },
  scripture: {
    title: 'Scriptures',
    subtitle: 'Timeless teachings for thoughtful living.',
    symbol: '📖',
    intro: 'Explore sacred texts with verses, translations, explanations and references.',
    items: [
      {id:'bhagavad-gita',title:'Bhagavad Gita',subtitle:'Verses, translations and explanations',symbol:'📖',status:'Being prepared'}
    ]
  },
  practice: {
    title: 'Daily Sadhana',
    subtitle: 'Make space for a steady spiritual practice.',
    symbol: '🧘',
    intro: 'Simple practices for japa, meditation, reflection and a mindful daily routine.',
    items: [
      {id:'daily-sadhana',title:'Daily Sadhana',subtitle:'Japa, meditation and personal practice',symbol:'🧘',status:'Being prepared'}
    ]
  }
};

const allItems = Object.values(categories).flatMap(category => category.items);
const categoryNames = Object.fromEntries(Object.entries(categories).map(([key, value]) => [key, value.title]));

function readSavedItems() {
  try {
    const value = JSON.parse(localStorage.getItem('tattva-saved') || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}


const COLLECTIONS_KEY='tattva-user-collections-v1',COLLECTION_TAB_KEY='tattva-saved-tab';
function readUserCollections(){try{const x=JSON.parse(localStorage.getItem(COLLECTIONS_KEY)||'[]');return Array.isArray(x)?x:[]}catch(_){return []}}
let userCollections=readUserCollections(),collectionSheetItem=null,activeCollectionId=null;
let collectionSelectionMode=false,selectedCollectionIds=new Set(),collectionArrangeMode=false;
function persistUserCollections(){localStorage.setItem(COLLECTIONS_KEY,JSON.stringify(userCollections))}
function cEsc(v){return String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function cKey(x){return [x.type,x.source,x.id,x.index??''].join(':')}
function addCollectionAction(x){return '<button type="button" class="content-collection-action" data-add-collection="'+cEsc(JSON.stringify(x))+'" aria-label="Add to Collection">＋ <span>Add to Collection</span></button>'}
function collectionIconMarkup(icon){return window.TattvaIcons.render(icon)}
let collectionIconCategory='all';
function renderCollectionIconPicker(root){const form=root.querySelector('form');if(!form)return;const selected=form.querySelector('[name="icon"]')?.value||'om',query=(form.querySelector('[data-collection-icon-search]')?.value||'').trim().toLowerCase(),grid=form.querySelector('.collection-icon-grid');if(!grid)return;const entries=TattvaIcons.collectionDefinitions.filter(x=>(collectionIconCategory==='all'||x[1]===collectionIconCategory)&&(!query||(x[2]+' '+x[1]+' '+x[0]).toLowerCase().includes(query)));grid.innerHTML=entries.map(x=>'<button type="button" class="collection-icon-option'+(x[0]===selected?' is-selected':'')+'" data-collection-icon="'+x[0]+'" aria-label="'+x[2]+'" aria-pressed="'+(x[0]===selected?'true':'false')+'"><span class="collection-icon-option-art">'+collectionIconMarkup(x[0])+'</span><small>'+x[2]+'</small></button>').join('')||'<p class="collection-icon-empty">No matching icons.</p>';form.querySelectorAll('[data-collection-icon-category]').forEach(b=>{const active=b.dataset.collectionIconCategory===collectionIconCategory;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))})}

function ensureCollectionSheet(){let e=document.getElementById('tattvaCollectionSheet');if(e)return e;e=document.createElement('div');e.id='tattvaCollectionSheet';e.className='collection-sheet-overlay';e.hidden=true;e.innerHTML='<button class="collection-sheet-backdrop" data-collection-close aria-label="Close"></button><section class="collection-sheet" role="dialog" aria-modal="true"><header><h2 id="collectionSheetTitle">Add to Collection</h2><button type="button" data-collection-close aria-label="Close">×</button></header><div id="collectionSheetList"></div><button type="button" class="collection-primary" data-collection-confirm>Add to Selected</button><form class="collection-create-form" id="collectionCreateForm" hidden><label>Collection name<input name="name" maxlength="48" required placeholder="My Daily Sadhana"></label><label>Description (optional)<input name="description" maxlength="100" placeholder="A short description"></label><div class="collection-icon-field"><span class="collection-icon-field-label">Choose icon</span><input type="search" data-collection-icon-search placeholder="Search devotional icons" aria-label="Search devotional icons"><div class="collection-icon-categories">'+TattvaIcons.collectionGroups.map(x=>'<button type="button" data-collection-icon-category="'+x[0]+'" class="'+(x[0]==='all'?'is-active':'')+'">'+x[1]+'</button>').join('')+'</div><div class="collection-icon-grid" id="collectionIconGrid"></div><input type="hidden" name="icon" value="om"></div><button class="collection-primary" type="submit">Create Collection</button></form></section>';document.body.append(e);e.addEventListener('input',event=>{if(event.target.matches('[data-collection-icon-search]'))renderCollectionIconPicker(e)});renderCollectionIconPicker(e);return e}
function showCollectionSheet(item){collectionSheetItem=item;const e=ensureCollectionSheet(),list=e.querySelector('#collectionSheetList');list.innerHTML=userCollections.map(x=>'<label class="collection-select-row"><input type="checkbox" value="'+cEsc(x.id)+'" '+(x.items.some(y=>cKey(y)===cKey(item))?'checked':'')+'><span>▣</span><span><strong>'+cEsc(x.name)+'</strong><small>'+x.items.length+' items</small></span></label>').join('')||'<p class="page-note">Create a collection to save this item.</p>';e.hidden=false;e.classList.add('is-open')}

let activeCollectionAction=null;
function ensureCollectionActionDialog(){
  let overlay=document.getElementById('tattvaCollectionActionDialog');if(overlay)return overlay;
  overlay=document.createElement('div');overlay.id='tattvaCollectionActionDialog';overlay.className='collection-action-dialog-overlay';overlay.hidden=true;
  overlay.innerHTML='<button type="button" class="collection-action-dialog-backdrop" data-collection-dialog-cancel aria-label="Close dialog"></button><section class="collection-action-dialog" role="dialog" aria-modal="true" aria-labelledby="collectionActionDialogTitle"><form id="collectionActionDialogForm"><h2 id="collectionActionDialogTitle"></h2><p id="collectionActionDialogMessage"></p><label id="collectionActionNameField" hidden>Collection name<input id="collectionActionNameInput" name="name" maxlength="48" autocomplete="off"></label><div class="collection-icon-field collection-action-icon-field" id="collectionActionIconField" hidden><span class="collection-icon-field-label">Choose icon</span><input type="search" data-collection-icon-search placeholder="Search devotional icons" aria-label="Search devotional icons"><div class="collection-icon-categories">'+TattvaIcons.collectionGroups.map(x=>'<button type="button" data-collection-icon-category="'+x[0]+'" class="'+(x[0]==='all'?'is-active':'')+'">'+x[1]+'</button>').join('')+'</div><div class="collection-icon-grid"></div><input type="hidden" name="icon" value="om"></div><footer><button type="button" data-collection-dialog-cancel>Cancel</button><button type="submit" class="collection-dialog-primary" id="collectionActionDialogConfirm">Confirm</button></footer></form></section>';
  document.body.append(overlay);
  overlay.addEventListener('input',event=>{if(event.target.matches('[data-collection-icon-search]'))renderCollectionIconPicker(overlay)});overlay.querySelector('form').addEventListener('submit',event=>{
    event.preventDefault();if(!activeCollectionAction)return;
    const state=activeCollectionAction,name=overlay.querySelector('#collectionActionNameInput').value.trim();
    if(state.type==='rename'&&!name){overlay.querySelector('#collectionActionNameInput').focus();return}
    if(state.type==='rename'){const c=userCollections.find(x=>x.id===state.id);if(!c)return closeCollectionActionDialog();c.name=name;c.icon=overlay.querySelector('#collectionActionIconField [name="icon"]')?.value||c.icon||'om';persistUserCollections();closeCollectionActionDialog();if(currentRoute.type==='collection-detail')renderCollectionDetail(c.id);else renderSaved();return}
    if(state.type==='delete'||state.type==='bulk-delete'){const ids=state.type==='bulk-delete'?new Set(state.ids):new Set([state.id]);userCollections=userCollections.filter(x=>!ids.has(x.id));persistUserCollections();if(ids.has(activeCollectionId)){activeCollectionId=null;collectionArrangeMode=false}collectionSelectionMode=false;selectedCollectionIds.clear();closeCollectionActionDialog();if(currentRoute.type==='collection-detail'&&state.type==='delete')navigate('#saved');else renderSaved();return}
    if(state.type==='remove'){const c=userCollections.find(x=>x.id===state.id),i=state.index;if(!c||!Number.isInteger(i)||i<0||i>=c.items.length)return closeCollectionActionDialog();c.items.splice(i,1);persistUserCollections();closeCollectionActionDialog();renderCollectionDetail(c.id)}
  });
  return overlay;
}
function openCollectionActionDialog(type,id,index){
  const overlay=ensureCollectionActionDialog(),c=userCollections.find(x=>x.id===id);if(type!=='bulk-delete'&&!c)return;
  activeCollectionAction={type,id,index,ids:type==='bulk-delete'?[...selectedCollectionIds]:[]};
  const title=overlay.querySelector('#collectionActionDialogTitle'),message=overlay.querySelector('#collectionActionDialogMessage'),field=overlay.querySelector('#collectionActionNameField'),input=overlay.querySelector('#collectionActionNameInput'),confirm=overlay.querySelector('#collectionActionDialogConfirm');
  field.hidden=type!=='rename';const iconField=overlay.querySelector('#collectionActionIconField');iconField.hidden=type!=='rename';
  if(type==='rename'){title.textContent='Rename Collection';message.textContent='Update the collection name or choose a different icon.';input.value=c.name;iconField.querySelector('[name="icon"]').value=c.icon||'om';iconField.querySelector('[data-collection-icon-search]').value='';collectionIconCategory='all';confirm.textContent='Save';renderCollectionIconPicker(overlay)}
  else if(type==='delete'){title.textContent='Delete Collection?';message.textContent='Delete “'+c.name+'”? Items in your libraries and Favorites will remain unchanged.';confirm.textContent='Delete'}
  else if(type==='remove'){title.textContent='Remove from Collection?';message.textContent='Remove “'+(c.items[index]?.title||'this item')+'” from “'+c.name+'”? The original library item will not be deleted.';confirm.textContent='Remove'}
  else{const count=selectedCollectionIds.size;title.textContent='Delete '+count+' collection'+(count===1?'?':'s?');message.textContent='The selected collections and their saved lists will be removed. Original library content and Favorites will remain unchanged.';confirm.textContent='Delete'}
  overlay.hidden=false;overlay.classList.add('is-open');if(type==='rename')requestAnimationFrame(()=>{input.focus();input.select()});
}
function closeCollectionActionDialog(){const overlay=document.getElementById('tattvaCollectionActionDialog');if(overlay){overlay.hidden=true;overlay.classList.remove('is-open')}activeCollectionAction=null}

function createUserCollection(name,description,icon){if(!String(name||'').trim())return null;const x={id:'c-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6),name:String(name).trim(),description:String(description||'').trim(),icon:icon||'sunrise',items:[],createdAt:Date.now()};userCollections.push(x);persistUserCollections();return x}
function renderSaved(){currentRoute={type:'saved'};setNavigation('saved');const tab=localStorage.getItem(COLLECTION_TAB_KEY)==='favorites'?'favorites':'collections';if(tab!=='collections'){collectionSelectionMode=false;selectedCollectionIds.clear()}const fav=allItems.filter(x=>saved.has(x.id));const collectionRows=userCollections.map(x=>'<div class="collection-list-row">'+(collectionSelectionMode?'<label class="collection-select-checkbox"><input type="checkbox" data-select-collection="'+cEsc(x.id)+'" '+(selectedCollectionIds.has(x.id)?'checked':'')+' aria-label="Select '+cEsc(x.name)+'"><span class="collection-select-checkmark"></span></label>':'')+(collectionSelectionMode?'<div class="collection-list-open collection-list-static">':'<button type="button" class="collection-list-open" data-open-collection="'+cEsc(x.id)+'">')+'<span class="collection-icon">'+collectionIconMarkup(x.icon)+'</span><span class="collection-list-copy"><strong>'+cEsc(x.name)+'</strong><small>'+x.items.length+' saved '+(x.items.length===1?'item':'items')+'</small></span>'+(collectionSelectionMode?'</div>':'</button>')+(collectionSelectionMode?'':'<details class="collection-list-actions"><summary class="collection-more" aria-label="Actions for '+cEsc(x.name)+'">⋯</summary><div class="collection-list-popover"><button type="button" data-collection-list-action="rename" data-collection-id="'+cEsc(x.id)+'">Rename Collection</button><button type="button" data-collection-list-action="delete" data-collection-id="'+cEsc(x.id)+'">Delete Collection</button></div></details>')+'</div>').join('');const selectionFooter=collectionSelectionMode?'<div class="collection-selection-footer"><div class="collection-selection-copy"><strong>Select collections</strong><span>'+(selectedCollectionIds.size?selectedCollectionIds.size+' selected':'Choose collections to delete')+'</span></div><button type="button" data-cancel-collection-selection>Cancel</button><button type="button" class="collection-delete-selected" data-delete-selected-collections '+(selectedCollectionIds.size?'':'disabled')+'>Delete'+(selectedCollectionIds.size?' ('+selectedCollectionIds.size+')':'')+'</button></div>':'';main.innerHTML='<section class="inner-page saved-page"><header class="saved-heading"><h1>Saved</h1><details class="saved-actions-menu"><summary class="icon-menu-button" aria-label="Saved options" title="Saved options">⋯</summary><div class="saved-actions-popover"><button type="button" data-saved-create>Create Collection</button><button type="button" data-saved-select>Select Collections</button></div></details></header><div class="saved-tabs" role="tablist"><button data-saved-tab="collections" class="'+(tab==='collections'?'active':'')+'">My Collections <span class="saved-tab-count">'+userCollections.length+'</span></button><button data-saved-tab="favorites" class="'+(tab==='favorites'?'active':'')+'">Favorites</button></div>'+(tab==='collections'?selectionFooter+'<div class="collections-list">'+(collectionRows||'<p class="page-note collection-empty">No collections yet. Tap ⋯ to create your first collection.</p>')+'</div>':'<div class="page-entry-list">'+fav.map(x=>{const k=Object.keys(categories).find(z=>categories[z].items.some(y=>y.id===x.id));return itemCard(x,k)}).join('')+'</div>'+(fav.length?'':'<p class="page-note">Items you mark as Favorites will appear here.</p>'))+'</section>';window.TattvaLanguage.applyInterfaceTranslations(main)}
function renderCollectionDetail(id){const x=userCollections.find(y=>y.id===id);if(!x)return renderSaved();if(activeCollectionId!==id)collectionArrangeMode=false;activeCollectionId=id;currentRoute={type:'collection-detail',id};setNavigation('saved');main.innerHTML='<section class="inner-page collection-detail-page"><header class="collection-detail-heading"><button class="back-link collection-detail-back" data-collection-back aria-label="Back to collections">‹</button><div class="collection-detail-identity"><span class="collection-cover">'+collectionIconMarkup(x.icon)+'</span><div class="collection-detail-copy"><h1>'+cEsc(x.name)+'</h1>'+(x.description?'<p>'+cEsc(x.description)+'</p>':'')+'</div></div><details class="collection-detail-actions"><summary class="icon-menu-button collection-detail-menu" aria-label="Collection actions">⋯</summary><div class="collection-detail-popover"><button type="button" data-detail-collection-action="arrange">Arrange Items</button><button type="button" data-detail-collection-action="rename">Rename Collection</button><button type="button" data-detail-collection-action="delete">Delete Collection</button></div></details></header><div class="collection-items-heading"><strong>Items <span class="saved-tab-count">'+x.items.length+'</span></strong>'+(collectionArrangeMode?'<button type="button" class="collection-arrange-toggle" data-collection-arrange-toggle>Done</button>':'')+'</div><div class="collection-items-list'+(collectionArrangeMode?' is-arranging':'')+'">'+x.items.map((y,i)=>'<div class="collection-item-row'+(collectionArrangeMode?' is-arranging':'')+'" data-collection-drag-row="'+i+'"><button class="collection-item-open" data-collection-item="'+i+'"><span><strong>'+cEsc(y.title)+'</strong><small>'+cEsc(y.subtitle||y.type)+'</small></span></button>'+(collectionArrangeMode?'<button type="button" class="collection-drag-handle" aria-label="Drag to reorder '+cEsc(y.title)+'" data-collection-drag-handle>⠿</button>':'<details class="collection-item-actions"><summary class="collection-item-more" aria-label="Item options">⋯</summary><div class="collection-item-popover"><button type="button" data-collection-item-action="remove" data-item-index="'+i+'">Remove from Collection</button></div></details>')+'</div>').join('')+'</div>'+(x.items.length?'':'<p class="page-note">Add individual mantras, bhajans and Pooja Vidhanam items from their libraries.</p>')+'</section>'}
const saved = readSavedItems();
const main = document.querySelector('main');

// One shared loading screen for real asynchronous content waits. The short delay
// prevents a flash when content is already in memory or the service-worker cache.
let tattvaLoadingTasks=0;
let tattvaLoadingTimer=null;
let tattvaStartupReady=false;
function hideTattvaLoadingScreen(){
  if(tattvaLoadingTasks)return;
  const screen=document.getElementById('tattvaLoadingScreen');
  if(screen)screen.hidden=true;
}
function finishTattvaStartup(){
  // Keep the branded splash visible until the app styles, initial route and icon are ready.
  const finishAfterStyles=()=>{
    const icon=document.querySelector('#tattvaLoadingScreen .tattva-loading-icon');
    const iconLoaded=icon
      ? (icon.complete?Promise.resolve():new Promise(resolve=>{
          icon.addEventListener('load',resolve,{once:true});
          icon.addEventListener('error',resolve,{once:true});
        }))
      : Promise.resolve();
    iconLoaded
      .then(()=>icon?.decode?.().catch(()=>{}))
      .then(()=>new Promise(resolve=>window.requestAnimationFrame(()=>window.requestAnimationFrame(resolve))))
      .then(()=>{
        tattvaStartupReady=true;
        if(!tattvaLoadingTasks)hideTattvaLoadingScreen();
      });
  };
  if(document.documentElement.classList.contains('tattva-styles-ready')){
    finishAfterStyles();
  }else{
    document.addEventListener('tattva-styles-ready',finishAfterStyles,{once:true});
  }
}
function trackTattvaLoading(task){
  const promise=Promise.resolve(task);
  tattvaLoadingTasks++;
  if(tattvaLoadingTasks===1){
    tattvaLoadingTimer=window.setTimeout(()=>{
      if(!tattvaLoadingTasks)return;
      const screen=document.getElementById('tattvaLoadingScreen');
      if(screen)screen.hidden=false;
    },140);
  }
  let finished=false;
  return promise.finally(()=>{
    if(finished)return;
    finished=true;
    tattvaLoadingTasks=Math.max(0,tattvaLoadingTasks-1);
    if(!tattvaLoadingTasks){
      if(tattvaLoadingTimer!==null)window.clearTimeout(tattvaLoadingTimer);
      tattvaLoadingTimer=null;
      if(tattvaStartupReady)hideTattvaLoadingScreen();
    }
  });
}
window.TattvaLoading={track:trackTattvaLoading};
const CONTENT_LANGUAGE_KEY = window.TattvaLanguage.STORAGE_KEY;
function getContentLanguage(){return window.TattvaLanguage.getLanguage();}
function setContentLanguage(language){return window.TattvaLanguage.setLanguage(language);}

const CONTENT_FONT_SIZE_KEY = 'tattva-content-font-size';
const CONTENT_FONT_SCALES = {default:1, medium:1.08, large:1.16};
function getContentFontSize(){
  const value=localStorage.getItem(CONTENT_FONT_SIZE_KEY);
  return Object.prototype.hasOwnProperty.call(CONTENT_FONT_SCALES,value)?value:'default';
}
function setContentFontSize(value){
  const safeValue=Object.prototype.hasOwnProperty.call(CONTENT_FONT_SCALES,value)?value:'default';
  localStorage.setItem(CONTENT_FONT_SIZE_KEY,safeValue);
  applyContentFontSize(document.body);
}
let contentFontSizeStylesReady=document.documentElement.classList.contains('tattva-styles-ready');
document.addEventListener('tattva-styles-ready',()=>{
  contentFontSizeStylesReady=true;
  applyContentFontSize(document.body);
},{once:true});
function applyContentFontSize(root=document.body){
  if(!root||!contentFontSizeStylesReady)return;
  const scale=CONTENT_FONT_SCALES[getContentFontSize()];
  const textNodes=Array.from(root.querySelectorAll('*')).filter(node=>
    !node.closest('h1') &&
    !node.classList.contains('theme-glyph') &&
    Array.from(node.childNodes).some(child=>child.nodeType===Node.TEXT_NODE && child.nodeValue.trim())
  );
  // Capture every baseline before changing any font size, preventing nested text from compounding.
  textNodes.forEach(node=>{
    if(!node.dataset.tattvaOriginalFontSize){
      const original=getComputedStyle(node).fontSize;
      if(original)node.dataset.tattvaOriginalFontSize=original;
    }
  });
  textNodes.forEach(node=>{
    const original=parseFloat(node.dataset.tattvaOriginalFontSize);
    if(Number.isFinite(original))node.style.fontSize=(original*scale)+'px';
  });
}
const contentFontSizeObserver=new MutationObserver(()=>applyContentFontSize(document.body));
contentFontSizeObserver.observe(document.body,{childList:true,subtree:true});
applyContentFontSize(document.body);
function localizedText(telugu,english,hybrid=telugu){
  const language=getContentLanguage();
  const value=language==='en'?english:language==='hybrid'?hybrid:telugu;
  return typeof value==='string'?value:'';
}
function applyContentLanguage(root=document){
  const language=getContentLanguage();
  const textNodes=root.querySelectorAll('[data-content-te][data-content-en]');
  const htmlNodes=root.querySelectorAll('[data-content-html-te][data-content-html-en]');
  if(language==='hybrid'){
    textNodes.forEach(node=>{
      if(node.dataset.tattvaHybridReady==='true')node.textContent=node.dataset.tattvaHybridText;
      else{node.dataset.tattvaHybridText=node.textContent;node.dataset.tattvaHybridReady='true';}
    });
    htmlNodes.forEach(node=>{
      if(node.dataset.tattvaHybridReady==='true')node.innerHTML=node.dataset.tattvaHybridHtml;
      else{node.dataset.tattvaHybridHtml=node.innerHTML;node.dataset.tattvaHybridReady='true';}
    });
  }else{
    textNodes.forEach(node=>{
      if(node.dataset.tattvaHybridReady!=='true'){node.dataset.tattvaHybridText=node.textContent;node.dataset.tattvaHybridReady='true';}
      node.textContent=localizedText(node.dataset.contentTe,node.dataset.contentEn);
    });
    htmlNodes.forEach(node=>{
      if(node.dataset.tattvaHybridReady!=='true'){node.dataset.tattvaHybridHtml=node.innerHTML;node.dataset.tattvaHybridReady='true';}
      node.innerHTML=localizedText(node.dataset.contentHtmlTe,node.dataset.contentHtmlEn);
    });
  }
  document.documentElement.lang=window.TattvaLanguage.PROFILES[language].documentLanguage;
}

window.addEventListener('tattva:languagechange',()=>{
  navigate(currentRouteHash||'#home',false);
  applyContentLanguage(document);
  window.TattvaLanguage.applyInterfaceTranslations(document);
});

function enhanceScreenBackButtons() {
  main.querySelectorAll('.back-link:not(.back-arrow-ready)').forEach(button => {
    button.classList.add('back-arrow-ready');
    button.textContent = '‹';
    button.setAttribute('aria-label', 'Go back to previous screen');
    button.removeAttribute('title');
    const heading = button.nextElementSibling;
    if (!heading || !/^(page-intro|detail-heading|pc-page-heading|mantra-page-heading)$/.test(heading.className.split(' ')[0])) return;
    const content = document.createElement('div');
    content.className = 'screen-heading-content';
    while (heading.firstChild) content.append(heading.firstChild);
    heading.append(button, content);
    heading.classList.add('with-back-arrow');
  });
}
const screenBackObserver = new MutationObserver(enhanceScreenBackButtons);
screenBackObserver.observe(main, {childList:true,subtree:true});

const homeMarkup = main.innerHTML;
let currentRoute = {type:'home'};
let currentRouteHash = window.location.hash || '#home';

// Curated daily content. Selection is deterministic by the India calendar date.
const dailyWisdomEntries = [
  {
    id:'gita-2-47',
    reflection:"ఈ శ్లోకం ఫలితాలపై అతిగా ఆసక్తి పెట్టకుండా, మన కర్తవ్యాన్ని శ్రద్ధతో మరియు వివేకంతో చేయమని బోధిస్తుంది. మన చేతిలో ఉన్నది నిజాయితీగా ప్రయత్నించడం; ఫలితం అనేక కారణాలపై ఆధారపడి ఉంటుంది. ప్రతిఫలమే లక్ష్యంగా పని చేయకూడదని, అలాగే ఫలితం గురించి ఆలోచిస్తూ కర్తవ్యాన్ని వదిలేయకూడదని ఈ బోధ గుర్తుచేస్తుంది. కాబట్టి ఫలితంపై మమకారం లేకుండా, మన వంతు కృషిని సంపూర్ణంగా చేయాలి.",
    reflectionEn:"This verse teaches us to fulfil our responsibilities with care and discernment, without becoming overly attached to the outcome. We can offer an honest effort, while recognising that results depend on many factors. We should neither work only for reward nor abandon our responsibilities out of worry about the result. The teaching invites us to give our best without clinging to the fruits of action."
  },
  {
    id:'gita-2-48',
    reflection:"ఆందోళన, గర్వం లేదా భయానికి లోనుకాకుండా అంతరంగ సమతతో కర్తవ్యాన్ని నిర్వహించమని శ్రీకృష్ణుడు అర్జునునికి ఉపదేశిస్తున్నాడు. విజయం, అపజయం రెండూ జీవితంలో సహజమే; వాటి వల్ల మన ధర్మబుద్ధి, స్పష్టత దెబ్బతినకూడదు. సమత్వం అంటే నిర్లక్ష్యం కాదు. ఫలితం ఏదైనా మన శక్తిమేరకు న్యాయంగా, నిబద్ధతతో పని చేస్తూ మనశ్శాంతిని నిలుపుకోవడం.",
    reflectionEn:"Krishna asks Arjuna to act with inner balance rather than being carried away by anxiety, pride or fear. Success and failure are both part of life; neither should unsettle our sense of responsibility or clarity. Equanimity is not indifference. It means doing what is right with sincerity and commitment, while preserving steadiness whatever the outcome."
  },
  {
    id:'gita-6-5',
    reflection:"మనసును సరిగ్గా మార్గనిర్దేశం చేసుకుంటే అది మన ఎదుగుదలకు తోడ్పడుతుంది; అదుపు లేకుండా అల్లకల్లోలంగా ఉంటే మనకే అడ్డంకిగా మారుతుంది. ఆత్మోన్నతి కోసం మన ఆలోచనలు, అలవాట్లు, చర్యలపై అవగాహనతో బాధ్యత తీసుకోవాలి. మనల్ని మనం నిరుత్సాహపరచకుండా, నిజాయితీతో మరియు కరుణతో చూసుకుంటూ, మనలో స్పష్టతను పెంచే మార్గాన్ని ఎంచుకోవాలని ఈ శ్లోకం ప్రోత్సహిస్తుంది.",
    reflectionEn:"When we guide the mind wisely, it can support our growth; when it is left unsettled, it can become an obstacle. This verse encourages us to take responsibility for our thoughts, habits and actions. Rather than discouraging ourselves, we can respond with honesty and compassion and choose habits that bring greater clarity."
  },
  {
    id:'gita-2-14',
    reflection:"ఇంద్రియాలు, బాహ్య ప్రపంచం కలిసినప్పుడు సుఖదుఃఖాలు, చలి వేడి వంటి అనుభవాలు కలుగుతాయి. అవి శాశ్వతం కావు; సుఖం ఎప్పటికీ ఉండదు, కష్టమూ అలాగే నిలవదు. తాత్కాలిక అనుభవాల వల్ల మన వివేకం, ధైర్యం, ధర్మబద్ధమైన నిర్ణయం దెబ్బతినకుండా సహనంతో వాటిని ఎదుర్కోవాలని శ్రీకృష్ణుడు బోధిస్తున్నాడు. ఇది బాధను అణచివేయడం కాదు; మార్పును అర్థం చేసుకుని స్థిరంగా నిలవడం.",
    reflectionEn:"Contact with the world brings changing experiences such as heat and cold, pleasure and pain. None of these lasts forever. Krishna teaches us to meet temporary experiences with patience so they do not take away our discernment, courage or ability to act rightly. This is not about suppressing pain; it is about understanding change and remaining steady."
  }
];

const dailySankalpamEntries = [
  {te:'ఈ రోజు నా ఆలోచనలు ప్రశాంతంగా, నా మాటలు మధురంగా, నా చేతలు ధర్మబద్ధంగా ఉండుగాక.',en:'May my thoughts be peaceful, my words kind and my actions guided by dharma.'},
  {te:'ప్రతి కార్యాన్ని శ్రద్ధతో, ప్రతి మనిషిని గౌరవంతో, ప్రతి పరిస్థితిని వివేకంతో ఎదుర్కొందును.',en:'May I act with care, treat everyone with respect and meet each situation with wisdom.'},
  {te:'కృతజ్ఞతతో నా రోజును ప్రారంభించి, సేవాభావంతో నా బాధ్యతలను నిర్వహించెదను.',en:'May I begin with gratitude and fulfil my responsibilities with a spirit of service.'},
  {te:'కోపానికి బదులుగా సహనాన్ని, తొందరపాటుకు బదులుగా వివేకాన్ని ఎంచుకొందును.',en:'May I choose patience over anger and discernment over haste.'},
  {te:'నా మాటలు సత్యంగా, నా నిర్ణయాలు న్యాయంగా, నా ప్రయత్నాలు నిరంతరంగా ఉండుగాక.',en:'May my words be truthful, my decisions fair and my efforts steady.'},
  {te:'నాలోని మంచితనాన్ని పెంపొందిస్తూ, ఇతరులకు మేలు చేసే మార్గంలో నడచెదను.',en:'May I nurture the goodness within and walk a path that benefits others.'},
  {te:'విజయంలో వినయాన్ని, కష్టంలో ధైర్యాన్ని, ప్రతి రోజులో ఒక పాఠాన్ని గుర్తించెదను.',en:'May I remain humble in success, courageous in difficulty and open to each day’s lesson.'}
];

const dailyPracticeEntries = [
  {
    symbol:'ॐ',
    title:'Pause. Breathe. Remember.',titleTe:'ఆగండి. శ్వాసను గమనించండి. స్మరించండి.',
    description:'Sit quietly for five minutes. Follow your natural breath and gently bring your attention back whenever the mind wanders.',descriptionTe:'ఐదు నిమిషాలు ప్రశాంతంగా కూర్చోండి. సహజమైన శ్వాసను గమనించండి. మనసు చెదిరినప్పుడు మెల్లగా మళ్లీ శ్వాసపై దృష్టి పెట్టండి.'
  },
  {
    symbol:'🙏',
    title:'Begin with gratitude.',titleTe:'కృతజ్ఞతతో ప్రారంభించండి.',
    description:'Recall three things you are grateful for. Offer a quiet prayer of thanks before beginning your day.',descriptionTe:'మీకు కృతజ్ఞత కలిగించే మూడు విషయాలను గుర్తు చేసుకోండి. రోజును ప్రారంభించే ముందు మనసులో కృతజ్ఞతా ప్రార్థన చేయండి.'
  },
  {
    symbol:'🕉',
    title:'Make time for japa.',titleTe:'జపానికి కొంత సమయం కేటాయించండి.',
    description:'Choose a mantra you know and repeat it mindfully for five minutes, giving your attention to each repetition.',descriptionTe:'మీకు తెలిసిన మంత్రాన్ని ఎంచుకుని ఐదు నిమిషాలు శ్రద్ధగా జపించండి. ప్రతి పునరావృతిపై ప్రశాంతంగా దృష్టి ఉంచండి.'
  }
];

function getIndiaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA',{
    timeZone:PANCHANGA_ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type,part.value]));
  return values.year + '-' + values.month + '-' + values.day;
}

function getDailyIndex(dateKey, length, offset = 0) {
  const [year,month,day] = dateKey.split('-').map(Number);
  const utcDay = Math.floor(Date.UTC(year,month-1,day) / 86400000);
  return ((utcDay + offset) % length + length) % length;
}

function renderDailyContent(date = new Date()) {
  const dateKey = getIndiaDateKey(date);
  const wisdom = dailyWisdomEntries[getDailyIndex(dateKey,dailyWisdomEntries.length)];
  const practice = dailyPracticeEntries[getDailyIndex(dateKey,dailyPracticeEntries.length,1)];
  const set = (id,value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };
  const passage=window.TattvaSharedScripturePassages?.[wisdom.id];
  set('dailyWisdomReference',passage?.reference||'');
  set('dailyWisdomVerse',passage?.verse||'');
  set('dailyWisdomMeaning',passage?.iast||'');
  set('dailyWisdomReflection',localizedText(wisdom.reflection,wisdom.reflectionEn||'',wisdom.reflection));
  const dailyWisdomButton=document.getElementById('dailyWisdomOpenScripture');
  if(dailyWisdomButton)dailyWisdomButton.dataset.dailyScripture=wisdom.id;
  set('dailyWisdomBhavamLabel',localizedText('భావం','Reflection','భావం'));
  set('dailyPracticeSymbol',practice.symbol);
  set('dailyPracticeTitle',localizedText(practice.titleTe||practice.title,practice.title,practice.title));
  set('dailyPracticeDescription',localizedText(practice.descriptionTe||practice.description,practice.description,practice.description));
  const sankalpam = dailySankalpamEntries[getDailyIndex(dateKey,dailySankalpamEntries.length,2)];
  const englishPrimary=getContentLanguage()==='en';
  set('homeSankalpamTelugu',englishPrimary?sankalpam.en:sankalpam.te);
  set('homeSankalpamEnglish',englishPrimary?sankalpam.te:sankalpam.en);
  set('homeSankalpamTitle',localizedText('నేటి సంకల్పం',"Today's Sankalpam","Today's Sankalpam"));
}


function closeDrawer() {
  document.body.classList.remove('drawer-open');
  document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'false');
  document.getElementById('sideDrawer')?.setAttribute('aria-hidden', 'true');
}
function openDrawer() {
  document.body.classList.add('drawer-open');
  document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'true');
  document.getElementById('sideDrawer')?.setAttribute('aria-hidden', 'false');
}

function setNavigation(current) {
  document.querySelectorAll('[data-nav]').forEach(item => {
    item.classList.toggle('active', item.dataset.nav === current);
  });
}

function saveItems() {
  localStorage.setItem('tattva-saved', JSON.stringify([...saved]));
}

function itemIcon(item, className = 'entry-symbol') {
  return item.icon
    ? `<div class="${className} deity-icon"><img src="./${item.icon}" alt="${item.title} deity icon"></div>`
    : `<div class="${className}">${TattvaIcons.renderSymbol(item.symbol)}</div>`;
}

function itemCard(item, categoryKey) {
  const isSaved = saved.has(item.id);
  return `
    <article class="library-entry" data-open-item="${item.id}" data-category="${categoryKey}">
      ${itemIcon(item)}
      <div class="entry-copy">
        <strong>${item.title}</strong>
        <small>${item.subtitle}</small>
        <span class="entry-status">${item.status || 'Collection'}</span>
      </div>
      <button class="save-button" type="button" data-save-item="${item.id}" aria-label="${isSaved ? 'Remove from' : 'Add to'} favourites">${isSaved ? '♥' : '♡'}</button>
      <span class="entry-arrow">›</span>
    </article>`;
}

const PANCHANGA_ENGINE_URL = 'https://cdn.jsdelivr.net/npm/panchang-ts@5.4.0/+esm';
const PANCHANGA_ZONE = 'Asia/Kolkata';
const PANCHANGA_LOCATION = {latitude:17.3850,longitude:78.4867};
let panchangaEnginePromise = null;
let panchangaRenderToken = 0;
let homeDevotionalTimer = null;
let homeDevotionalIndex = 0;
let homeDevotionalTouchStartX = 0;

function hyderabadDateKey(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone:PANCHANGA_ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type,part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}
function dateForPanchanga(date) {
  return new Date(`${hyderabadDateKey(date)}T12:00:00+05:30`);
}
async function getPanchangaResult(date) {
  if (!panchangaEnginePromise) {
    panchangaEnginePromise = import(PANCHANGA_ENGINE_URL).then(module => {
      if (typeof module.getDailyPanchang !== 'function') throw new Error('Panchanga engine entry point is unavailable.');
      return module;
    }).catch(error => {
      panchangaEnginePromise = null;
      throw error;
    });
  }
  const engine = await panchangaEnginePromise;
  return engine.getDailyPanchang(dateForPanchanga(date), PANCHANGA_LOCATION, {
    timezone:PANCHANGA_ZONE,
    ayanamsa:'lahiri',
    language:'en',
    masaSystem:'amanta',
    region:'telangana',
    computeEndTimes:true
  });
}
function localClock(value) {
  return value ? value.slice(11,16) : '—';
}
function periodClock(period) {
  if (!period?.startLocal || !period?.endLocal) return '—';
  return `${localClock(period.startLocal)} – ${localClock(period.endLocal)}`;
}
function angaLabel(item) {
  if (!item) return '—';
  const end = localClock(item.endTimeLocal);
  return end === '—' ? item.name : `${item.name} · ${end}`;
}
function pcAngaValue(item,map,dateKey) {
  if (!item) return '—';
  const name=pcTe(map,item.name);
  const end=localClock(item.endTimeLocal);
  if(end==='—')return name;
  const endDate=item.endTimeLocal.slice(0,10);
  const nextDay=endDate&&dateKey&&endDate!==dateKey?' · '+new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',timeZone:PANCHANGA_ZONE}).format(new Date(item.endTimeLocal)):'';
  return name+' · '+end+nextDay+' వరకు';
}
function setText(id,value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value ?? '—';
}
function setHomePanchangaLanguage(){
  const english=getContentLanguage()==='en';
  const labels=[
    ['homeTithiLabel','homeTithiLabelEn','తిథి','Tithi'],
    ['homeNakshatraLabel','homeNakshatraLabelEn','నక్షత్రం','Nakshatra'],
    ['homeMasaLabel','homeMasaLabelEn','మాసం','Masa'],
    ['homeVaraLabel','homeVaraLabelEn','వారం','Vara']
  ];
  labels.forEach(([primaryId,secondaryId,te,en])=>{
    setText(primaryId,english?en:te);
    setText(secondaryId,english?te:en);
  });
}
function setHomePanchangaValue(primaryId,secondaryId,telugu,english){
  const englishPrimary=getContentLanguage()==='en';
  setText(primaryId,englishPrimary?english:telugu);
  setText(secondaryId,englishPrimary?telugu:english);
}
function renderHomePanchanga() {
  setHomePanchangaLanguage();
  const token = ++panchangaRenderToken;
  const system = localStorage.getItem('tattva-panchanga-system') || 'drik';
  if (system !== 'drik') {
    setText('homeDateTithi','సిద్ధమవుతోంది');
    setText('homeDateNakshatra','సిద్ధమవుతోంది');
    setText('homePanchangaNote','Traditional calculations are being prepared. Drik values are not mixed into this view.');
    return;
  }
  setText('homePanchangaNote','Calculating the sunrise-based Panchangam for Hyderabad…');
  (async () => {
    try {
      const now = new Date();
      let panchangaDate = now;
      let result = await getPanchangaResult(now);
      if (result?.sun?.rise && now < result.sun.rise) {
        panchangaDate = new Date(now.getTime() - 86400000);
        result = await getPanchangaResult(panchangaDate);
      }
      if (token !== panchangaRenderToken || currentRoute.type !== 'home') return;
      if (!result) throw new Error('No sunrise is available for this date and location.');
      const dateKey = hyderabadDateKey(panchangaDate);
      const tithi = result.angas.tithis[0];
      const nakshatra = result.angas.nakshatras[0];
      const masa = result.calendar.chandramasa.amantaName || result.calendar.chandramasa.name || '—';
      // The home card is explicitly labelled "Today's Panchangam", so keep
      // Vara aligned with the current Hyderabad calendar date even before sunrise.
      const varaEnglish = new Intl.DateTimeFormat('en-IN',{weekday:'long',timeZone:PANCHANGA_ZONE}).format(new Date());
      const varaIndex = new Date(hyderabadDateKey(new Date()) + 'T12:00:00+05:30').getDay();
      setHomePanchangaValue('homeTithi','homeTithiEnglish',pcAngaValue(tithi,PC_TE_TITHI,dateKey),angaLabel(tithi));
      setHomePanchangaValue('homeNakshatra','homeNakshatraEnglish',pcAngaValue(nakshatra,PC_TE_NAK,dateKey),angaLabel(nakshatra));
      setHomePanchangaValue('homeMasa','homeMasaEnglish',pcTe(PC_TE_MASA,masa),masa);
      setHomePanchangaValue('homeVara','homeVaraEnglish',PC_TE_WEEKDAYS[varaIndex] || '—',varaEnglish);
      setText('homePanchangaNote','Drik Ganita · panchang-ts v5.4.0 · Lahiri ayanamsa · Telugu Amanta month · Hyderabad local sunrise.');
    } catch (error) {
      if (token !== panchangaRenderToken || currentRoute.type !== 'home') return;
      setHomePanchangaValue('homeTithi','homeTithiEnglish','లభ్యం కాదు','Unavailable');
      setHomePanchangaValue('homeNakshatra','homeNakshatraEnglish','లభ్యం కాదు','Unavailable');
      setHomePanchangaValue('homeMasa','homeMasaEnglish','లభ్యం కాదు','Unavailable');
      setText('homeVara','—');
      setText('homeVaraEnglish','—');
      setText('homePanchangaNote','Panchangam could not be loaded. Connect to the internet and reopen this page; no estimated values are shown.');
    }
  })();
}


function stopHomeDevotionalTimer() {
  if (homeDevotionalTimer) clearTimeout(homeDevotionalTimer);
  homeDevotionalTimer = null;
}
function homeDevotionalSlideHeight() {
  const viewport = document.getElementById('devotionalCarouselViewport');
  const slides = document.querySelectorAll('[data-devotional-slide]');
  if (viewport && slides[homeDevotionalIndex]) viewport.style.height = slides[homeDevotionalIndex].scrollHeight + 'px';
}
function setHomeDevotionalSlide(index, userInitiated = false) {
  const track = document.getElementById('devotionalCarouselTrack');
  const slides = [...document.querySelectorAll('[data-devotional-slide]')];
  const dots = [...document.querySelectorAll('[data-devotional-dot]')];
  if (!track || !slides.length) return;
  homeDevotionalIndex = (index + slides.length) % slides.length;
  track.style.transform = 'translateX(-' + (homeDevotionalIndex * 100) + '%)';
  slides.forEach((slide,i) => {
    slide.setAttribute('aria-hidden',i === homeDevotionalIndex ? 'false' : 'true');
    slide.inert = i !== homeDevotionalIndex;
  });
  dots.forEach((dot,i) => {
    dot.classList.toggle('active',i === homeDevotionalIndex);
    dot.setAttribute('aria-current',i === homeDevotionalIndex ? 'true' : 'false');
  });
  const label = document.getElementById('devotionalSlideLabel');
  if (label) label.textContent = ['Ayyappa Darshan','Daily Wisdom',"Today's Practice"][homeDevotionalIndex];
  requestAnimationFrame(homeDevotionalSlideHeight);
  if (userInitiated) scheduleHomeDevotionalAdvance(9000);
}
function scheduleHomeDevotionalAdvance(delay) {
  stopHomeDevotionalTimer();
  if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  homeDevotionalTimer = setTimeout(() => {
    setHomeDevotionalSlide(homeDevotionalIndex + 1);
    scheduleHomeDevotionalAdvance(homeDevotionalIndex === 0 ? 4000 : 8500);
  },delay);
}
function initHomeDevotionalCarousel() {
  stopHomeDevotionalTimer();
  homeDevotionalIndex = 0;
  setHomeDevotionalSlide(0);
  const viewport = document.getElementById('devotionalCarouselViewport');
  if (!viewport) return;
  viewport.addEventListener('keydown',event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); setHomeDevotionalSlide(homeDevotionalIndex + 1,true); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); setHomeDevotionalSlide(homeDevotionalIndex - 1,true); }
  });
  viewport.addEventListener('touchstart',event => {
    homeDevotionalTouchStartX = event.changedTouches[0].clientX;
    stopHomeDevotionalTimer();
  },{passive:true});
  viewport.addEventListener('touchend',event => {
    const delta = event.changedTouches[0].clientX - homeDevotionalTouchStartX;
    if (Math.abs(delta) > 45) setHomeDevotionalSlide(homeDevotionalIndex + (delta < 0 ? 1 : -1),true);
    else scheduleHomeDevotionalAdvance(9000);
  },{passive:true});
  viewport.addEventListener('pointerdown',stopHomeDevotionalTimer,{passive:true});
  viewport.addEventListener('pointerup',() => scheduleHomeDevotionalAdvance(9000),{passive:true});
  viewport.addEventListener('focusin',stopHomeDevotionalTimer);
  viewport.addEventListener('focusout',() => scheduleHomeDevotionalAdvance(10000));
  scheduleHomeDevotionalAdvance(4000);
}
document.addEventListener('click',event => {
  const dot = event.target.closest('[data-devotional-dot]');
  if (dot) setHomeDevotionalSlide(Number(dot.dataset.devotionalDot),true);
});
// Daily Wisdom uses the shared adaptive Bhavam overlay; carousel timing resumes on close.
window.addEventListener('resize',homeDevotionalSlideHeight,{passive:true});
document.addEventListener('visibilitychange',() => {
  if (document.hidden) stopHomeDevotionalTimer();
  else if (currentRoute.type === 'home') scheduleHomeDevotionalAdvance(homeDevotionalIndex === 0 ? 4000 : 8500);
});

let homeFestivalCalendarPromise = null;

function renderHomeFestival(date = new Date()) {
  const dateKey = getIndiaDateKey(date);
  const summary = document.getElementById('homeFestivalSummary');
  if (!summary) return;
  const englishPrimary=getContentLanguage()==='en';
  setText('homeFestivalKicker','FESTIVAL');
  setText('homeFestivalTelugu',englishPrimary?'Loading calendar…':'—');
  setText('homeFestivalEnglish',englishPrimary?'పంచాంగం':'Loading calendar…');

  if (!homeFestivalCalendarPromise) {
    homeFestivalCalendarPromise = fetch('./data/festivals-2026-27.json')
      .then(response => {
        if (!response.ok) throw new Error('Festival calendar could not be loaded.');
        return response.json();
      })
      .catch(error => {
        homeFestivalCalendarPromise = null;
        throw error;
      });
  }

  homeFestivalCalendarPromise.then(calendar => {
    if (currentRoute.type !== 'home' || !document.getElementById('homeFestivalSummary')) return;
    const englishPrimary=getContentLanguage()==='en';
    const events = Array.isArray(calendar.events) ? calendar.events : [];
    const todayEvents = events.filter(event => event.date === dateKey);
    const nextEvent = todayEvents[0] || events
      .filter(event => event.date > dateKey)
      .sort((a,b) => a.date.localeCompare(b.date))[0];

    if (!nextEvent) {
      setText('homeFestivalKicker','FESTIVAL');
      setText('homeFestivalTelugu',englishPrimary?'Panchangam':'పంచాంగం');
      setText('homeFestivalEnglish',englishPrimary?'పంచాంగం':'No listing available');
      summary.title = 'No festival listing is available for this date in the current calendar.';
      return;
    }

    const isToday = todayEvents.length > 0;
    const teluguName = String(nextEvent.telugu || nextEvent.name || '').split('·')[0].trim();
    const englishName = String(nextEvent.name || '').split('·')[0].trim();
    const eventDate = new Date(nextEvent.date + 'T12:00:00+05:30');
    const shortDate = new Intl.DateTimeFormat('en-IN',{
      day:'numeric',month:'short',timeZone:PANCHANGA_ZONE
    }).format(eventDate).toUpperCase();

    setText('homeFestivalKicker',isToday ? "TODAY'S FESTIVAL" : 'UP NEXT · ' + shortDate);
    setText('homeFestivalTelugu',englishPrimary?englishName:teluguName);
    setText('homeFestivalEnglish',englishPrimary?teluguName:englishName);
    summary.title = nextEvent.telugu + ' · ' + nextEvent.name + ' · ' + nextEvent.date;
  }).catch(() => {
    if (currentRoute.type !== 'home' || !document.getElementById('homeFestivalSummary')) return;
    const englishPrimary=getContentLanguage()==='en';
    setText('homeFestivalKicker','FESTIVAL');
    setText('homeFestivalTelugu',englishPrimary?'Calendar unavailable':'పంచాంగం');
    setText('homeFestivalEnglish',englishPrimary?'పంచాంగం':'Calendar unavailable');
    summary.title = 'Festival calendar could not be loaded.';
  });
}

function renderHomeSadhanaProgress(){
 const selected=getSadhanaSelected(),progress=getSadhanaProgress(),today=sadhanaTodayKey();
 const entries=sadhanaGroups.flatMap(group=>group.practices.filter(practice=>selected.has(practice.id)));
 const done=new Set(progress.date===today?progress.done||[]:[]);
 const completed=entries.filter(practice=>done.has(practice.id)).length;
 const percent=entries.length?Math.round(completed/entries.length*100):0;
 const countText=entries.length?sadhanaUiText(completed+' / '+entries.length+' సాధనలు పూర్తయ్యాయి',completed+' of '+entries.length+' practices completed',completed+' of '+entries.length+' practices completed'):sadhanaUiText('మీ నిత్య సాధనను రూపొందించండి','Build your daily routine','Build your daily routine');
 const message=entries.length?(completed===entries.length?sadhanaUiText('అద్భుతం! ఈ రోజుకు ఎంచుకున్న సాధనలన్నీ పూర్తయ్యాయి.','Wonderful work. Your selected practices are complete for today.','Wonderful work. Your selected practices are complete for today.'):sadhanaUiText('మీ కోసం కొంత సమయం కేటాయించడం రోజును మరింత అవగాహనతో గడపడానికి సహాయపడుతుంది.','A little time for yourself can make the day more mindful.','A little time for yourself can make the day more mindful.')):sadhanaUiText('మీ రోజుకు అనుకూలమైన సాధనలను ఎంచుకుని మీ దినచర్యలో చేర్చుకోండి.','Choose practices that suit your day and make them your own.','Choose practices that suit your day and make them your own.');
 setText('homeSadhanaCount',countText);
 setText('homeSadhanaMessage',message);
 setText('homeSadhanaPercent',percent+sadhanaUiText('% పూర్తయ్యాయి','% completed','% completed'));
 const bar=document.getElementById('homeSadhanaProgressBar');if(bar)bar.style.width=percent+'%';
 const track=document.querySelector('.home-sadhana-progress-track');if(track)track.setAttribute('aria-valuenow',String(percent));
 const action=document.getElementById('homeSadhanaAction');
 if(action){
  action.innerHTML=(entries.length?sadhanaUiText('సాధన కొనసాగించండి','Continue Sadhana','Continue Sadhana'):sadhanaUiText('సాధనలను అన్వేషించండి','Explore Sadhana','Explore Sadhana'))+' <span>→</span>';
  if(entries.length){action.removeAttribute('data-open-sadhana');action.setAttribute('data-open-my-sadhana','');}
  else{action.removeAttribute('data-open-my-sadhana');action.setAttribute('data-open-sadhana','');}
 }
}
function renderHome() {
  currentRoute = {type:'home'};
  main.innerHTML = homeMarkup;
  const now = new Date();
  const weekday = new Intl.DateTimeFormat('te-IN',{weekday:'long',timeZone:PANCHANGA_ZONE}).format(now);
  const weekdayEnglish = new Intl.DateTimeFormat('en-IN',{weekday:'long',timeZone:PANCHANGA_ZONE}).format(now);
  const dayNumber = new Intl.DateTimeFormat('en-IN',{day:'numeric',timeZone:PANCHANGA_ZONE}).format(now);
  const monthShort = new Intl.DateTimeFormat('en-IN',{month:'short',timeZone:PANCHANGA_ZONE}).format(now).replace('.','').toUpperCase();
  const monthYear = new Intl.DateTimeFormat('te-IN',{month:'long',year:'numeric',timeZone:PANCHANGA_ZONE}).format(now);
  const monthYearEnglish = new Intl.DateTimeFormat('en-IN',{month:'long',year:'numeric',timeZone:PANCHANGA_ZONE}).format(now);
  const englishPrimary=getContentLanguage()==='en';
  const preferredSystem = localStorage.getItem('tattva-panchanga-system') || 'drik';
  const systemTag = document.querySelector('.panchanga-system-tag');
  if (systemTag) systemTag.textContent = preferredSystem === 'traditional' ? 'TRADITIONAL' : 'DRIK';
  setText('todayWeekday',englishPrimary?weekdayEnglish:weekday);
  setText('todayWeekdayEnglish',englishPrimary?weekday:weekdayEnglish);
  setText('todayDateDay',dayNumber);
  setText('todayDateMonthShort',monthShort);
  setText('todayDateMonthYear',englishPrimary?monthYearEnglish:monthYear);
  setText('todayDateMonthYearEnglish',englishPrimary?monthYear:monthYearEnglish);
  setNavigation('home');
  renderDailyContent(now);
  renderHomeSadhanaProgress();
  renderHomeFestival(now);
  renderHomePanchanga();
  initHomeDevotionalCarousel();
}

function templeLang(){return window.TattvaLanguage.getLanguage()==='te'?'te':'en';}
function templeCollectionData(c){if(templeLang()!=='te')return c;const x=window.TattvaTempleTranslationsTe.collections[c.id];return x?{...c,title:x[0],subtitle:x[1]}:c;}
function templeRecord(id){const t=window.TattvaTemples.temples[id];if(!t)return null;if(templeLang()!=='te')return t;const x=window.TattvaTempleTranslationsTe.temples[id];if(!x)return t;return {...t,...{history:x.history.map(([heading,body])=>({heading,body})),sthalaPurana:x.sthala.map(([heading,body])=>({heading,body}))},title:x.title,shortAddress:x.shortAddress,fullAddress:x.fullAddress,deity:x.deity,significance:x.significance};}
function templeInfo(label,description){return '<details class="temple-info"><summary aria-label="'+label+'" title="'+label+'">ⓘ</summary><div class="temple-info-content">'+description+'</div></details>';}
function templePageHeading(eyebrow,title,description,label,info){return '<div class="temple-heading-row"><div class="temple-heading-copy"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1>'+(description?'<p>'+description+'</p>':'')+'</div>'+templeInfo(label,info)+'</div>';}
function renderDevalayaalu(){const te=templeLang()==='te';currentRoute={type:'temple-home'};setNavigation('library');const title=te?'దేవాలయాలు':'Devalayaalu',sub=te?'ప్రసిద్ధ దేవాలయాలు మరియు విశిష్ట పవిత్ర సంప్రదాయాలు':'Important temples and celebrated sacred traditions',explore=te?'ఉపవిభాగాన్ని చూడండి':'Explore subsection',about=te?'దేవాలయాల గురించి':'About Devalayaalu',info=te?'దేవాలయాల స్థానం, ప్రధాన దైవం, చరిత్ర, స్థలపురాణం, ఆధ్యాత్మిక ప్రాముఖ్యతను తెలుసుకోండి. ఆలయం ఎక్కడ ఉందో మాత్రమే కాకుండా, అది ఎందుకు పవిత్రంగా భావించబడుతుందో, పూజలు మరియు యాత్రల ద్వారా సంప్రదాయాలు ఎలా కొనసాగుతున్నాయో అన్వేషించండి.':'Explore sacred temples through their locations, presiding deities, histories, traditional accounts and spiritual significance. Learn not only where a temple is, but why it is revered and how its traditions continue through worship and pilgrimage.';const heading='<div class="pooja-reader-heading temple-profile-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="'+(te?'వెనక్కి వెళ్లండి':'Go back')+'"><span aria-hidden="true">‹</span></button><header class="temple-profile-heading-copy"><p class="eyebrow">'+(te?'గ్రంథాలయం · పవిత్ర స్థలాలు':'LIBRARY · SACRED PLACES')+'</p><h1>'+title+'</h1></header>'+templeInfo(about,info)+'</div>';main.innerHTML='<section class="inner-page library-page temple-page">'+heading+'<section class="temple-collections-section"><div class="library-category-list"><button class="library-category-card temple-collection-card" type="button" data-open-prakhyata><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>'+(te?'ప్రఖ్యాత దేవాలయాలు':'Prakhyata Devalayaalu')+'</strong><small>'+sub+'</small><em>'+explore+'</em></span><span class="entry-arrow">›</span></button></div></section></section>';window.TattvaLanguage.applyInterfaceTranslations(main);}
function renderPrakhyataDevalayaalu(){const te=templeLang()==='te';currentRoute={type:'temple-prakhyata'};setNavigation('library');const cs=window.TattvaTemples.collections.map(templeCollectionData);const rows=cs.map(c=>'<button class="library-category-card temple-collection-card" type="button" data-temple-collection="'+c.id+'"><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>'+c.title+'</strong><small>'+c.subtitle+'</small><em>'+(c.templeIds.length?(te?c.templeIds.length+' దేవాలయాలు':c.templeIds.length+' temples'):(te?'విభాగాన్ని చూడండి':'Explore collection'))+'</em></span><span class="entry-arrow">›</span></button>').join('');const title=te?'ప్రఖ్యాత దేవాలయాలు':'Prakhyata Devalayaalu',desc=te?'సంప్రదాయం మరియు ప్రాంతం ఆధారంగా ప్రసిద్ధ దేవాలయాల విభాగాలు.':'Collections of celebrated temples arranged by tradition and region.',about=te?'ప్రఖ్యాత దేవాలయాల గురించి':'About Prakhyata Devalayaalu',info=te?'ఈ ఉపవిభాగంలో ముఖ్యమైన దేవాలయ సంప్రదాయాలు మరియు ఎంపిక చేసిన దేవాలయాల సమాహారాలు ఉన్నాయి. దేవాలయాల విభాగంలో వీటితో పాటు మరిన్ని ఉపవిభాగాలను చేర్చవచ్చు.':'This subsection groups important temple traditions and curated temple collections. Additional subsections can be added alongside it under Devalayaalu.';main.innerHTML='<section class="inner-page library-page temple-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button><header class="page-intro">'+templePageHeading(te?'దేవాలయాలు':'DEVALAYAALU',title,desc,about,info)+'</header><div class="library-category-list">'+rows+'</div></section>';window.TattvaLanguage.applyInterfaceTranslations(main);}
function renderTempleCollection(id){
 const raw=window.TattvaTemples.collections.find(x=>x.id===id);
 if(!raw)return renderPrakhyataDevalayaalu();
 const te=templeLang()==='te',c=templeCollectionData(raw);
 currentRoute={type:'temple-collection',id};setNavigation('library');
 const templeRows=c.templeIds.map(templeId=>({id:templeId,t:templeRecord(templeId)})).filter(x=>x.t).map(x=>'<button class="library-category-card temple-collection-card" type="button" data-temple-open="'+templeText(x.id)+'"><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>'+templeText(x.t.title)+'</strong></span><span class="entry-arrow">›</span></button>').join('');
 const info=te?'ఈ సంపుటిలో ఈ పవిత్ర సంప్రదాయానికి సంబంధించిన దేవాలయాలు మరియు ప్రత్యేక ఆలయ విజ్ఞాన ప్రాజెక్టులు ఉన్నాయి.':'This collection brings together temples and dedicated temple knowledge projects.';
 const renderRows=projectRows=>{
  if(currentRoute.type!=='temple-collection'||currentRoute.id!==id)return;
  const rows=templeRows+projectRows;
  const empty='<section class="temple-empty-state"><h2>'+(te?'దేవాలయ వివరాలు సేకరణలో ఉన్నాయి':'Temple entries are being curated')+'</h2><p>'+(te?'పేర్లు, ప్రాంతాల వర్గీకరణ, ప్రతి దేవాలయ వివరాలను ఆధారాలతో సరిపోల్చిన తర్వాత చేర్చుతాము.':'Names, regional groupings and individual temple details will be added after their references have been cross-checked.')+'</p></section>';
  main.innerHTML='<section class="inner-page library-page temple-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button><header class="page-intro">'+templePageHeading(te?'ప్రఖ్యాత దేవాలయాలు':'PRAKHYATA DEVALAYAALU',c.title,c.subtitle,(te?'ఈ సంపుటి గురించి':'About '+c.title),info)+'</header>'+(rows?'<div class="library-category-list">'+rows+'</div>':empty)+'</section>';
  window.TattvaLanguage.applyInterfaceTranslations(main);
 };
 if(Array.isArray(raw.projectIds)&&raw.projectIds.length){
  main.innerHTML='<section class="inner-page library-page temple-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button><header class="page-intro">'+templePageHeading(te?'ప్రఖ్యాత దేవాలయాలు':'PRAKHYATA DEVALAYAALU',c.title,c.subtitle,(te?'ఈ సంపుటి గురించి':'About '+c.title),info)+'</header><p class="page-note">'+(te?'విభాగాలు లోడ్ అవుతున్నాయి…':'Loading collections…')+'</p></section>';
  window.TattvaTempleProjects.loadRegistry().then(registry=>{
   const projectRows=(registry.projects||[]).filter(project=>project.collectionId===id&&project.status==='published').map(project=>{
    const title=project.title?.[te?'te':'en']||project.id;
    const status=te?'పరిశోధన కొనసాగుతోంది':'Research in progress';
    return '<button class="library-category-card temple-collection-card" type="button" data-temple-project-open="'+templeText(project.id)+'"><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>'+templeText(title)+'</strong><small>'+status+'</small><em>'+(te?'ప్రాజెక్ట్‌ను అన్వేషించండి':'Explore temple project')+'</em></span><span class="entry-arrow">›</span></button>';
   }).join('');
   renderRows(projectRows);
  }).catch(()=>renderRows(''));
 }else renderRows('');
}
function renderTempleProject(projectId,pagePath){
 const path=Array.isArray(pagePath)?pagePath:[];
 const requestedHash='#temple-project/'+projectId+(path.length?'/'+path.join('/'):'');
 const renderToken=(window.__tattvaTempleProjectRenderToken||0)+1;
 window.__tattvaTempleProjectRenderToken=renderToken;
 const te=templeLang()==='te',locale=te?'te':'en';
 currentRoute={type:'temple-project',projectId,pagePath:path.slice()};
 setNavigation('library');
 main.innerHTML='<section class="inner-page temple-page temple-project-page"><p class="page-note">'+(te?'దేవాలయ విజ్ఞాన ప్రాజెక్ట్ లోడ్ అవుతోంది…':'Loading temple knowledge project…')+'</p></section>';
 const isCurrent=()=>window.__tattvaTempleProjectRenderToken===renderToken&&currentRouteHash===requestedHash;
 const statusNote=te?'ఈ ప్రాజెక్ట్ పరిశోధన మరియు సంపాదకీయ సమీక్ష దశలో ఉంది. సమీక్ష పూర్తయ్యే వరకు వివరమైన విషయాలు ప్రచురించబడవు.':'This project is in research and editorial review. Detailed content will appear after it has been reviewed.';
 const renderChildren=async(project,manifest,parentId)=>{
  const nodes=(manifest.navigation||[]).filter(node=>node.parentId===parentId&&node.id!=='evidence-and-research').sort((a,b)=>(a.order||0)-(b.order||0));
  const pages=await Promise.all(nodes.map(async node=>{
   try{return {node,page:await window.TattvaTempleProjects.loadPage(projectId,node.pageId,locale)};}
   catch(_){return {node,page:null};}
  }));
  return pages.map(({node,page})=>{
   const title=page?.title||node.id;
   const summary=page?.summary||'';
   const route=window.TattvaTempleProjects.getPageRoute(projectId,manifest,node.pageId);
   return '<button class="library-category-card temple-collection-card" type="button" data-temple-project-route="'+templeText(route)+'"><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>'+templeText(title)+'</strong>'+(summary?'<small>'+templeText(summary)+'</small>':'')+'<em>'+(te?'విభాగాన్ని చూడండి':'Explore section')+'</em></span><span class="entry-arrow">›</span></button>';
  }).join('');
 };
 window.TattvaTempleProjects.loadProject(projectId).then(async project=>{
  if(!isCurrent())return;
  const manifest=project.manifest;
  const pageId=window.TattvaTempleProjects.getPageIdFromPath(manifest,path);
  if(pageId==='evidence-and-research'){
   main.innerHTML='<section class="inner-page temple-page temple-project-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button><p class="page-note">'+(te?'పరిశోధన రికార్డులు అంతర్గత సంపాదకీయ వనరుగా ఉంచబడ్డాయి.':'Research records are maintained as an internal editorial resource.')+'</p></section>';
   return;
  }
  const page=await window.TattvaTempleProjects.loadPage(projectId,pageId,locale);
  if(!isCurrent())return;
  const children=await renderChildren(project,manifest,pageId);
  if(!isCurrent())return;
  const isLanding=pageId===manifest.project.pageId;
  const title=templeText(page.title||project.entry.title?.[locale]||'Temple');
  const summary=page.summary?'<p class="temple-project-summary">'+templeText(page.summary)+'</p>':'';
  const draft=page.editorial?.status!=='published';
  const editorial=draft?'<section class="temple-empty-state temple-project-status"><h2>'+(te?'విషయాలు సిద్ధమవుతున్నాయి':'Content is being prepared')+'</h2><p>'+statusNote+'</p></section>':'';
  const blocks=!draft&&Array.isArray(page.blocks)?page.blocks.map(block=>{
   if(block.type==='paragraph')return '<p>'+templeText(block.text||'')+'</p>';
   if(block.type==='heading')return '<h2>'+templeText(block.text||block.title||'')+'</h2>';
   if(block.type==='quote')return '<blockquote>'+templeText(block.text||'')+'</blockquote>';
   if(block.type==='list')return '<ul>'+((block.items||[]).map(item=>'<li>'+templeText(item)+'</li>').join(''))+'</ul>';
   return '';
  }).join(''):'';
  const eyebrow=te?'దేవాలయ విజ్ఞాన ప్రాజెక్ట్':'TEMPLE KNOWLEDGE PROJECT';
  const sectionHeading='<header class="page-intro"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1>'+summary+'</header>';
  main.innerHTML='<article class="inner-page library-page temple-page temple-project-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button>'+sectionHeading+(isLanding?'<section class="temple-project-intro">'+editorial+'</section>':editorial)+(blocks?'<div class="temple-reading-content">'+blocks+'</div>':'')+(children?'<section class="temple-project-sections"><div class="library-category-list">'+children+'</div></section>':'')+'</article>';
  window.TattvaLanguage.applyInterfaceTranslations(main);
 }).catch(()=>{
  if(!isCurrent())return;
  main.innerHTML='<section class="inner-page temple-page temple-project-page"><button class="back-link" type="button" data-go-back><span>←</span> '+(te?'వెనక్కి':'Back')+'</button><p class="page-note">'+(te?'దేవాలయ విజ్ఞాన ప్రాజెక్ట్ ప్రస్తుతం లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్‌ను పరిశీలించి మళ్లీ ప్రయత్నించండి.':'The temple knowledge project could not be loaded. Check your connection and try again.')+'</p></section>';
 });
}
function templeText(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function renderTempleProfile(id){
 const t=templeRecord(id),te=templeLang()==='te';if(!t)return renderPrakhyataDevalayaalu();
 currentRoute={type:'temple-profile',id};setNavigation('library');
 const image=t.image?'<figure class="temple-profile-hero"><img src="'+templeText(t.image)+'" alt="'+templeText(t.title)+(te?' దేవాలయం':' temple')+'" loading="eager"></figure>':'<div class="temple-profile-hero temple-profile-hero-placeholder" aria-hidden="true"><span>ॐ</span></div>';
 const deityParts=String(t.deity||'').split(' — '),deityName=deityParts.shift()||'',deityDetail=deityParts.join(' — ');
 const labels=te?{deity:'ప్రధాన దైవం',aboutDeity:'ప్రధాన దైవం గురించి',deityInfo:'ఈ ఆలయంలో ప్రధానంగా పూజలందుకునే దైవ స్వరూపం మరియు ఆ దైవాన్ని భక్తులు కొలిచే నామాలు.',location:'స్థానం',locationInfo:'ఆలయం ఉన్న ప్రాంతం, పట్టణం, జిల్లా, రాష్ట్రం మరియు చిరునామా వివరాలు.',history:'చరిత్ర మరియు ఆవిర్భావం',sthala:'స్థలపురాణం',significance:'ఆధ్యాత్మిక ప్రాముఖ్యత',sigInfo:'ఆరాధన, యాత్రా సంప్రదాయాల్లో ఈ క్షేత్ర స్థానం మరియు దాని ఆధ్యాత్మిక భావాలు.',about:'ఈ దేవాలయం గురించి',profileInfo:'ఈ పరిచయంలో ఆలయ స్థానం, ప్రధాన దైవం, ఆధారాలతో తెలిసిన చరిత్ర, సంప్రదాయ స్థలపురాణం, ఆధ్యాత్మిక ప్రాముఖ్యత పొందుపరచబడ్డాయి. చారిత్రక ఆధారాలు మరియు పవిత్ర సంప్రదాయాలు వేర్వేరుగా వివరించబడ్డాయి.'}:{deity:'Presiding Deity',aboutDeity:'About Presiding Deity',deityInfo:'The principal form of the deity worshipped at this shrine and the names by which the deity is revered.',location:'Location',locationInfo:'The postal address and geographical location of the shrine, including its locality, district and state.',history:'History & Origin',sthala:'Sthala Purana',significance:'Spiritual Significance',sigInfo:'The place of this shrine in worship and pilgrimage, together with the spiritual ideas associated with its traditions.',about:'About '+t.title,profileInfo:'This profile brings together the temple’s location, presiding deity, documented history, traditional sthala account and spiritual significance. Historical evidence and sacred tradition are identified separately.'};
 const section=(title,body,info='')=>'<section class="temple-profile-section"><div class="temple-profile-section-heading"><h2>'+title+'</h2>'+(info?templeInfo((te?'దీని గురించి: ':'About ')+title,info):'')+'</div><p>'+templeText(body)+'</p></section>';
 const deitySection='<section class="temple-profile-section temple-deity-section"><div class="temple-profile-section-heading"><h2>'+labels.deity+'</h2>'+templeInfo(labels.aboutDeity,labels.deityInfo)+'</div><p class="temple-deity-name">'+templeText(deityName)+'</p>'+(deityDetail?'<p class="temple-deity-detail">'+templeText(deityDetail)+'</p>':'')+'</section>';
 const reading=(sectionId,title)=>'<button class="temple-reading-card" type="button" data-temple-reading="'+sectionId+'"><span>'+title+'</span><span class="temple-reading-arrow" aria-hidden="true">›</span></button>';
 const heading='<div class="pooja-reader-heading temple-profile-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="'+(te?'వెనక్కి వెళ్లండి':'Go back')+'"><span aria-hidden="true">‹</span></button><header class="temple-profile-heading-copy"><h1>'+templeText(t.title)+'</h1><p>'+templeText(t.shortAddress||'')+'</p></header>'+templeInfo(labels.about,labels.profileInfo)+'</div>';
 main.innerHTML='<article class="inner-page temple-page temple-profile">'+heading+image+'<div class="temple-profile-content">'+deitySection+section(labels.location,t.fullAddress||t.location,labels.locationInfo)+reading('history',labels.history)+reading('sthala',labels.sthala)+section(labels.significance,t.significance,labels.sigInfo)+'</div></article>';
 window.TattvaLanguage.applyInterfaceTranslations(main);
}
function renderTempleReading(id,sectionId){
 const t=templeRecord(id),te=templeLang()==='te';if(!t)return renderPrakhyataDevalayaalu();
 const isHistory=sectionId==='history',title=isHistory?(te?'చరిత్ర మరియు ఆవిర్భావం':'History & Origin'):(te?'స్థలపురాణం':'Sthala Purana'),entries=isHistory?t.history:t.sthalaPurana;
 if(!Array.isArray(entries)||!entries.length)return renderTempleProfile(id);
 currentRoute={type:'temple-reading',id,section:sectionId};setNavigation('library');
 const paragraphs=entries.map(entry=>'<section class="temple-reading-section"><h2>'+templeText(entry.heading)+'</h2><p>'+templeText(entry.body)+'</p></section>').join('');
 const sources=Array.isArray(t.sources)&&t.sources.length?'<section class="temple-sources"><h2>'+(te?'ఆధారాలు మరియు మరింత సమాచారం':'Sources & Further Reading')+'</h2><ul>'+t.sources.map(source=>'<li><a href="'+templeText(source[1])+'" target="_blank" rel="noopener">'+templeText(source[0])+' ↗</a></li>').join('')+'</ul></section>':'';
 const editorial=isHistory?(te?'<p class="temple-editorial-note">ఈ విభాగంలో తేదీలతో కూడిన శాసనాలు, ఆధారాలతో తెలిసిన పరిణామాలను చారిత్రకంగా నిర్ధారించలేని సంప్రదాయ వాదనల నుంచి వేరుగా వివరించాము.</p>':'<p class="temple-editorial-note">This section distinguishes dated records and documented developments from claims that cannot be established through the available historical evidence.</p>'):(te?'<p class="temple-editorial-note">ఈ వివరణ ఆలయ పవిత్ర సంప్రదాయాన్ని తెలియజేస్తుంది. దీనిని స్వతంత్రంగా నిర్ధారించిన చారిత్రక కాలక్రమంగా పరిగణించరాదు.</p>':'<p class="temple-editorial-note">This account presents the temple’s sacred tradition. It is not offered as an independently verified historical chronology.</p>');
 main.innerHTML='<article class="inner-page temple-page temple-reading-page"><div class="pooja-reader-heading temple-reading-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="'+(te?'వెనక్కి వెళ్లండి':'Go back')+'"><span aria-hidden="true">‹</span></button><header class="temple-reading-title"><p class="eyebrow">'+templeText(t.title)+'</p><h1>'+title+'</h1></header></div><div class="temple-reading-content">'+paragraphs+editorial+sources+'</div></article>';
 window.TattvaLanguage.applyInterfaceTranslations(main);
}
function renderLibrary() {
  currentRoute = {type:'library'};
  const cards = Object.entries(categories).map(([key,category]) => `
    <button class="library-category-card" type="button" data-library-category="${key}">
      <span class="library-category-symbol">${TattvaIcons.renderSymbol(category.symbol)}</span>
      <span class="library-category-copy"><strong>${category.title}</strong><small>${category.subtitle}</small><em>${category.items.length} ${category.items.length===1?'collection':'collections'}</em></span>
      <span class="entry-arrow">›</span>
    </button>`).join('');
  main.innerHTML = `
    <section class="inner-page library-page">
      <div class="page-intro library-intro">
        <div class="library-heading-row">
          <div><p class="eyebrow">DEVOTION · WISDOM · TRADITION</p><h1>Library</h1></div>
          <details class="library-info">
            <summary aria-label="About the Library" title="About the Library">ⓘ</summary>
            <div class="library-info-content">Explore prayers, songs and timeless teachings.</div>
          </details>
        </div>
      </div>
      <div class="library-category-list"><button class="library-category-card" type="button" data-open-devalayaalu><span class="library-category-symbol">🛕</span><span class="library-category-copy"><strong>Devalayaalu</strong><small>Sacred temples, histories and traditions.</small><em>Prakhyata Devalayaalu</em></span><span class="entry-arrow">›</span></button>${cards}</div>
    </section>`;
  setNavigation('library');
  window.TattvaLanguage.applyInterfaceTranslations(main);
}


const PC_TE_WEEKDAYS=['ఆదివారం','సోమవారం','మంగళవారం','బుధవారం','గురువారం','శుక్రవారం','శనివారం'];
const PC_TE_TITHI={pratipada:'పాడ్యమి',dwitiya:'విదియ',tritiya:'తదియ',chaturthi:'చవితి',panchami:'పంచమి',shashthi:'షష్ఠి',saptami:'సప్తమి',ashtami:'అష్టమి',navami:'నవమి',dashami:'దశమి',ekadashi:'ఏకాదశి',dwadashi:'ద్వాదశి',trayodashi:'త్రయోదశి',chaturdashi:'చతుర్దశి',purnima:'పౌర్ణమి',amavasya:'అమావాస్య'};
const PC_TE_YOGA={vishkambha:'విష్కంభం',priti:'ప్రీతి',ayushman:'ఆయుష్మాన్',saubhagya:'సౌభాగ్యం',shobhana:'శోభనం',atiganda:'అతిగండం',sukarma:'సుకర్మ',dhriti:'ధృతి',shula:'శూలం',ganda:'గండం',vriddhi:'వృద్ధి',dhruva:'ధ్రువం',vyaghata:'వ్యాఘాతం',harshana:'హర్షణం',vajra:'వజ్రం',siddhi:'సిద్ధి',vyatipata:'వ్యతీపాతం',variyan:'వరీయాన్',parigha:'పరిఘం',shiva:'శివం',siddha:'సిద్ధం',sadhya:'సాధ్యం',shubha:'శుభం',shukla:'శుక్లం',brahma:'బ్రహ్మ',indra:'ఇంద్రం',vaidhriti:'వైధృతి'};
const PC_TE_KARANA={bava:'బవ',balava:'బాలవ',kaulava:'కౌలవ',taitila:'తైతుల',gara:'గరజ',vanija:'వణిజ',vishti:'విష్టి',shakuni:'శకుని',chatushpada:'చతుష్పాద',naga:'నాగ',kimstughna:'కింస్తుఘ్న'};
const PC_TE_MASA={chaitra:'చైత్రం',vaishakha:'వైశాఖం',jyestha:'జ్యేష్ఠం',jyeshtha:'జ్యేష్ఠం',ashadha:'ఆషాఢం',shravana:'శ్రావణం',bhadrapada:'భాద్రపదం',ashwayuja:'ఆశ్వయుజం',ashvina:'ఆశ్వయుజం',kartika:'కార్తీకం',margashirsha:'మార్గశిరం',margashīrṣa:'మార్గశిరం',pausha:'పుష్యం',magha:'మాఘం',phalguna:'ఫాల్గుణం'};
function pcSetBi(id,te,en){const node=document.getElementById(id);if(node)node.textContent=te||'—'}
const PC_TE_NAK={ashwini:'అశ్విని',bharani:'భరణి',krittika:'కృత్తిక',rohini:'రోహిణి',mrigashira:'మృగశిర',ardra:'ఆరుద్ర',punarvasu:'పునర్వసు',pushya:'పుష్యమి',ashlesha:'ఆశ్లేష',magha:'మఖ',purva_phalguni:'పుబ్బ',uttara_phalguni:'ఉత్తర',hasta:'హస్త',chitra:'చిత్త',swati:'స్వాతి',vishakha:'విశాఖ',anuradha:'అనూరాధ',jyeshtha:'జ్యేష్ఠ',mula:'మూల',purva_ashadha:'పూర్వాషాఢ',uttara_ashadha:'ఉత్తరాషాఢ',shravana:'శ్రవణం',dhanishta:'ధనిష్ఠ',dhanishtha:'ధనిష్ఠ',dhanista:'ధనిష్ఠ',shatabhisha:'శతభిషం',purva_bhadrapada:'పూర్వాభాద్ర',uttara_bhadrapada:'ఉత్తరాభాద్ర',revati:'రేవతి'};
const PC_TE_FEST={ugadi:'ఉగాది',rama_navami:'శ్రీరామ నవమి',akshaya_tritiya:'అక్షయ తృతీయ',guru_purnima:'గురు పౌర్ణమి',nag_panchami:'నాగ పంచమి',raksha_bandhan:'రక్షాబంధన్',krishna_janmashtami:'శ్రీకృష్ణ జన్మాష్టమి',ganesh_chaturthi:'వినాయక చవితి',ganesha_chaturthi:'వినాయక చవితి',mahalaya_amavasya:'మహాలయ అమావాస్య',navratri:'శరన్నవరాత్రులు',durga_ashtami:'దుర్గాష్టమి',vijaya_dashami:'విజయదశమి',dussehra:'దసరా',dhanteras:'ధనత్రయోదశి',narak_chaturdashi:'నరక చతుర్దశి',diwali:'దీపావళి',holika_dahan:'హోలికా దహనం',holi:'హోలీ',maha_shivaratri:'మహాశివరాత్రి',sankranti:'సంక్రాంతి',makara_sankranti:'మకర సంక్రాంతి',pongal:'పొంగల్',ratha_saptami:'రథసప్తమి',skanda_shashthi:'స్కంద షష్ఠి',ayyappa_makara_jyothi:'అయ్యప్ప మకరజ్యోతి',onam:'ఓణం',karthigai_deepam:'కార్తీక దీపం',ekadashi:'ఏకాదశి',pradosha:'ప్రదోష వ్రతం',masik_shivaratri:'మాస శివరాత్రి',sankashti_chaturthi:'సంకష్టహర చతుర్థి',vaikuntha_ekadashi:'వైకుంఠ ఏకాదశి'};
let pcCalendarMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let pcCalendarExpanded=false;
function pcDateKey(date){return hyderabadDateKey(date)}
function pcDateFromKey(key){return new Date(key+'T12:00:00+05:30')}
function pcShiftDate(key,days){const p=key.split('-').map(Number);return new Date(Date.UTC(p[0],p[1]-1,p[2]+days,12)).toISOString().slice(0,10)}
function pcTe(map,name){if(!name)return '—';const k=String(name).toLowerCase().replace(/[^a-z]/g,'_').replace(/^_+|_+$/g,'');if(map[k])return map[k];const parts=k.split('_').filter(Boolean);for(const part of parts){if(map[part])return map[part]}return '—'}
function pcBi(te,en){return '<span class="pc-te">'+(te||'—')+'</span><small class="pc-en">'+(en||'—')+'</small>'}
function pcDrawCalendar(rows){const y=pcCalendarMonth.getFullYear(),m=pcCalendarMonth.getMonth(),first=new Date(Date.UTC(y,m,1)).getUTCDay(),days=new Date(Date.UTC(y,m+1,0)).getUTCDate(),selected=pcDateKey(panchangaSelectedDate),marks=new Set(rows.map(x=>x.date));const title=document.getElementById('pcMonthTitle'),grid=document.getElementById('pcMonthGrid');if(title)title.textContent=new Intl.DateTimeFormat('en-IN',{month:'long',year:'numeric'}).format(new Date(y,m,15));if(!grid)return;let html=['ఆది','సోమ','మంగళ','బుధ','గురు','శుక్ర','శని'].map(x=>'<span class="pc-weekday">'+x+'</span>').join('');for(let i=0;i<first;i++)html+='<i class="pc-blank"></i>';for(let d=1;d<=days;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');html+='<button type="button" class="pc-day'+(k===selected?' selected':'')+(marks.has(k)?' marked':'')+'" data-pc-date="'+k+'">'+d+(marks.has(k)?'<i></i>':'')+'</button>'}grid.innerHTML=html}
function pcFestivalList(id,rows,empty,clickable){const node=document.getElementById(id);if(!node)return;if(!rows.length){node.textContent=empty;return}node.innerHTML=rows.map(x=>{const date=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',timeZone:PANCHANGA_ZONE}).format(pcDateFromKey(x.date));return '<button type="button" class="pc-festival" '+(clickable?'data-pc-date="'+x.date+'"':'')+'><span>'+date+'</span><strong>'+(x.telugu||x.name)+'</strong>'+(clickable?'<b>›</b>':'')+'</button>'}).join('')}
function pcFestivalDescription(event){
  if(event.description)return event.description;
  const descriptions={
    'Chandra Darshana':'The first sighting of the waxing crescent Moon after Amavasya. Devotees offer prayers to Chandra and seek well-being.',
    'Vivaha Panchami':'The day commemorating the divine wedding of Sri Rama and Sita, observed with prayers and recitations of the Ramayana.',
    'Naga Panchami (Telugu observance)':'A day of reverence for Nagas, with traditional prayers offered to serpent deities for family well-being.',
    'Subrahmanya Sashti · Champa Shashthi · Skanda Sashti':'A sacred day dedicated to Lord Subrahmanya / Skanda, observed with worship, fasting and devotional recitation.',
    'Dhanu Sankranti':'The Sun’s transition into Dhanu (Sagittarius), marking the beginning of the solar month of Dhanu.',
    'Gita Jayanti · Mokshada Ekadashi · Vaikuntha Ekadashi':'Gita Jayanti honours the revelation of the Bhagavad Gita. Mokshada and Vaikuntha Ekadashi are observed with Vishnu worship and fasting; local observance traditions may differ.',
    'Soma Pradosha Vratam':'A Pradosha observance falling on Monday, traditionally dedicated to Lord Shiva and worshipped during the evening twilight period.',
    'Dattatreya Jayanti':'The birth anniversary of Lord Dattatreya, honoured as the combined manifestation of the divine trinity.',
    'Margashirsha Purnima':'The full-moon day of the Margashirsha month, observed with sacred bathing, charity and worship according to family tradition.',
    'Akhuratha Sankashti Chaturthi':'A monthly Sankashti observance dedicated to Lord Ganesha, traditionally observed with fasting and Chandra darshan after moonrise.',
    'Saphala Ekadashi':'A sacred Ekadashi dedicated to Lord Vishnu, observed through fasting, prayer and remembrance.',
    'Bhauma Pradosha Vratam':'A Pradosha observance on Tuesday, dedicated to Lord Shiva and traditionally worshipped during the evening twilight.',
    'Pausha Amavasya':'The new-moon day of Pausha, often observed for ancestral remembrance, charity and prayer.',
    'Bhogi':'The first day of the Sankranti harvest celebrations in Telangana and Andhra regions, associated with renewal and thanksgiving.',
    'Makara Sankranti · Pongal':'The Sun’s entry into Makara (Capricorn), celebrated as a harvest festival and seasonal transition.',
    'Kanuma':'The third day of the Sankranti festival, traditionally associated with cattle, agriculture and gratitude for the harvest.',
    'Pausha Putrada Ekadashi (Smarta)':'A Vishnu-focused Ekadashi observed by Smarta traditions; fasting and puja timings should follow the local family or temple almanac.',
    'Gauna / Vaishnava Pausha Putrada Ekadashi':'The Vaishnava observance of Pausha Putrada Ekadashi, kept on the date determined by Vaishnava rules.',
    'Budha Pradosha Vratam':'A Pradosha observance falling on Wednesday, dedicated to Lord Shiva during the evening twilight.',
    'Pausha Purnima':'The full-moon day of Pausha, observed with worship, charity and sacred bathing.',
    'Lambodara Sankashti Chaturthi':'A monthly Ganesha vratam observed with fasting and prayers, traditionally concluded after moonrise and Chandra darshan.',
    'Masik Shivaratri':'The monthly night sacred to Lord Shiva, observed with prayer, fasting and night worship.'
  };
  return descriptions[event.name]||event.type||'A traditional Hindu observance. Follow the local temple or family tradition for the specific puja procedure.';
}
function pcFestivalDetailsList(id,rows,empty){
  const node=document.getElementById(id);if(!node)return;
  if(!rows.length){node.innerHTML='<p>'+empty+'</p>';return}
  node.innerHTML=rows.map(event=>{
    const date=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:PANCHANGA_ZONE}).format(pcDateFromKey(event.date));
    return '<details class="pc-festival-detail"><summary><span>'+date+'</span><strong>'+(event.telugu||event.name)+'</strong><b aria-hidden="true">›</b></summary><p>'+pcFestivalDescription(event)+'</p><small>'+event.type+'</small></details>';
  }).join('');
}
let pcFestivalCalendarPromise=null;
function pcGetFestivalCalendar(){if(!pcFestivalCalendarPromise){pcFestivalCalendarPromise=fetch('./data/festivals-2026-27.json').then(response=>{if(!response.ok)throw new Error('Festival calendar data could not be loaded.');return response.json()}).catch(error=>{pcFestivalCalendarPromise=null;throw error})}return pcFestivalCalendarPromise}
function pcRenderFestivalPanels(calendar,dateKey){
  const events=calendar.events||[],start=calendar.coverage.start,end=calendar.coverage.end;
  if(dateKey<start||dateKey>end){
    pcDrawCalendar(events);
    pcFestivalList('pcTodayFestivals',[],'Verified Hyderabad festival entries are available from '+start+' through '+end+'.',false);
    pcFestivalList('pcUpcomingFestivals',[],'Upcoming dates outside the verified calendar range are not displayed.',false);
    pcFestivalDetailsList('pcTodayFestivalDetailsList',[],'No verified festival details for this date.');
    pcFestivalDetailsList('pcUpcomingFestivalDetailsList',[],'Upcoming dates outside the verified calendar range are not displayed.');
    return;
  }
  const today=events.filter(event=>event.date===dateKey);
  const horizon=pcShiftDate(dateKey,10);
  const upcoming=events.filter(event=>event.date>dateKey&&event.date<=horizon);
  pcDrawCalendar(events);
  pcFestivalList('pcTodayFestivals',today,'No festival or vrat is listed for this selected date.',false);
  pcFestivalList('pcUpcomingFestivals',upcoming,'No listed observances in the next 10 days.',true);
  pcFestivalDetailsList('pcTodayFestivalDetailsList',today,'No festival details are listed for this date.');
  pcFestivalDetailsList('pcUpcomingFestivalDetailsList',upcoming,'No listed observances in the next 10 days.');
}
function pcEscapeHTML(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function pcRenderTimeSystems(result){
  const root=document.getElementById('pcTimeSystems');if(!root)return;
  const groups=[
    {title:'Choghadiya · పగలు',rows:result.periods?.choghadiya?.day||[]},
    {title:'Choghadiya · రాత్రి',rows:result.periods?.choghadiya?.night||[]},
    {title:'Gowri Panchangam · పగలు',rows:result.periods?.gowri?.day||[]},
    {title:'Gowri Panchangam · రాత్రి',rows:result.periods?.gowri?.night||[]},
    {title:'Hora · పగలు',rows:result.periods?.hora?.day||[]},
    {title:'Hora · రాత్రి',rows:result.periods?.hora?.night||[]}
  ];
  root.innerHTML=groups.map(group=>{
    const rows=group.rows;
    const body=rows.length?rows.map(row=>'<div class="pc-time-row"><strong>'+pcEscapeHTML(row.name||row.planet||'—')+'</strong><span>'+pcEscapeHTML(row.qualityName||'')+'</span><time>'+pcEscapeHTML(periodClock({startLocal:row.startLocal,endLocal:row.endLocal}))+'</time></div>').join(''):'<p class="pc-time-empty">No periods listed.</p>';
    return '<details class="pc-time-group"><summary>'+pcEscapeHTML(group.title)+' <b>'+rows.length+'</b></summary><div class="pc-time-rows">'+body+'</div></details>';
  }).join('');
}
function pcRenderSpecialYogas(result){
  const root=document.getElementById('pcSpecialYogas');if(!root)return;
  const rows=result.specialYogas||[];
  root.innerHTML=rows.length?rows.map(yoga=>'<div class="pc-special-yoga"><strong>'+pcEscapeHTML(yoga.name||'Yoga')+'</strong><small>'+pcEscapeHTML(String(yoga.type||'').replace(/_/g,' '))+'</small></div>').join(''):'<p class="pc-time-empty">No special yoga is formed on this date.</p>';
}
function pcMakeSankalpam(result,key){const t=result.angas.tithis[0],n=result.angas.nakshatras[0],y=result.angas.yogas[0],c=result.angas.karanas[0],day=PC_TE_WEEKDAYS[pcDateFromKey(key).getDay()],masa=result.calendar.chandramasa.amantaName||result.calendar.chandramasa.name||'—',masaTe=PC_TE_MASA[masa]||masa,paksha=String(t?.paksha||'').toLowerCase().includes('krishna')?'బహుళ పక్షం':'శుక్ల పక్షం';setText('pcSankalpam','శుభే శోభనే ముహూర్తే, జంబూద్వీపే, భరతవర్షే, భరతఖండే, '+masaTe+' మాసే, '+paksha+', '+pcTe(PC_TE_TITHI,t?.name)+' తిథౌ, '+day+' వాసరే, '+pcTe(PC_TE_NAK,n?.name)+' నక్షత్రే, '+pcTe(PC_TE_YOGA,y?.name)+' యోగే, '+pcTe(PC_TE_KARANA,c?.name)+' కరణే, మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీ పరమేశ్వర ప్రీత్యర్థం నిత్యపూజాం కరిష్యే।');const english='For '+key+' ('+day+'), in '+masaTe+' ('+masa+'), '+paksha+', '+(t?.name||'—')+' tithi, '+(n?.name||'—')+' nakshatra, '+(y?.name||'—')+' yoga and '+(c?.name||'—')+' karana, I begin this daily worship with devotion to the Divine.';const telugu=key+' తేదీన, '+masaTe+' మాసంలో, '+paksha+', '+pcTe(PC_TE_TITHI,t?.name)+' తిథి, '+pcTe(PC_TE_NAK,n?.name)+' నక్షత్రం, '+pcTe(PC_TE_YOGA,y?.name)+' యోగం, '+pcTe(PC_TE_KARANA,c?.name)+' కరణం కలిగిన ఈ సమయంలో, దైవప్రీత్యర్థం నిత్యపూజను భక్తితో ఆచరించాలనే సంకల్పం చేస్తున్నాను.';setText('pcSankalpamMeaning',getContentLanguage()==='te'?telugu:english);}
function pcSelectDate(key){panchangaSelectedDate=pcDateFromKey(key);pcCalendarMonth=new Date(Number(key.slice(0,4)),Number(key.slice(5,7))-1,1);renderPanchangam()}
let pcActiveSlide=0;
function pcSetActiveSlide(index){
  pcActiveSlide=Math.max(0,Math.min(8,index));
  const track=document.getElementById('pcSliderTrack');
  if(track)track.style.transform='translateX(-'+(pcActiveSlide*100)+'%)';
  document.querySelectorAll('[data-pc-slide]').forEach((dot,i)=>{
    const active=i===pcActiveSlide;
    dot.classList.toggle('active',active);
    dot.setAttribute('aria-current',active?'true':'false');
  });
}

function renderPanchangam() {
  currentRoute = {type:'panchangam'};
  setNavigation('panchangam');
  main.innerHTML = `
    <section class="inner-page panchangam-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back</button>
      <header class="pc-page-heading"><h1>పంచాంగం</h1><span>Hyderabad</span></header>
      <div class="pc-system-control">
        <label for="panchangaSystem">System</label>
        <select id="panchangaSystem" class="tattva-select"><option value="drik">Drik Panchangam</option><option value="traditional">Traditional</option></select>
      </div>
      <div class="panchanga-date-row"><div><span class="eyebrow">SELECTED DATE</span><strong id="panchangaDate"></strong></div></div>
      <section class="pc-calendar-card" aria-label="Monthly calendar">
        <div class="pc-calendar-titlebar"><strong>Monthly Calendar</strong><button type="button" id="pcCalendarToggle" aria-expanded="${pcCalendarExpanded}" aria-controls="pcCalendarContent" aria-label="${pcCalendarExpanded?'Collapse calendar':'Expand calendar'}"><span aria-hidden="true">${pcCalendarExpanded?'−':'+'}</span></button></div>
        <div id="pcCalendarContent" ${pcCalendarExpanded?'':'hidden'}>
          <div class="pc-calendar-head"><button type="button" id="pcPrevMonth" aria-label="Previous month">‹</button><strong id="pcMonthTitle">Month</strong><button type="button" id="pcNextMonth" aria-label="Next month">›</button></div>
          <div class="pc-calendar-grid" id="pcMonthGrid"></div>
          <div class="pc-calendar-foot"><small>Gold dots mark listed Hyderabad observances</small><button type="button" id="pcToday">Today</button></div>
        </div>
      </section>
      <section class="pc-slider-card" aria-label="Panchangam details">
        <div class="pc-slider-viewport" id="pcSliderViewport">
          <div class="pc-slider-track" id="pcSliderTrack">
            <section class="pc-slide" data-pc-panel="0" aria-label="Panchangam">
              <h2 class="pc-slide-heading">Panchanga Details</h2>
              <div class="pc-detail-list">
                <div class="pc-detail-row"><span>శక నామ సంవత్సరం · Samvatsara</span><strong id="pcSamvatsara">—</strong></div>
                <div class="pc-detail-row"><span>Vikram Samvat</span><strong id="pcVikram">—</strong></div>
                <div class="pc-detail-row"><span>Shaka Samvat</span><strong id="pcShaka">—</strong></div>
                <div class="pc-detail-row"><span>చాంద్రమానం · Masa / Ritu</span><strong id="pcMasa">—</strong></div>
                <div class="pc-detail-row"><span>సౌరమాసం · Solar Masa</span><strong id="pcSolarMasa">—</strong></div>
                <div class="pc-detail-row"><span>Paksha</span><strong id="pcPaksha">—</strong></div>
                <div class="pc-detail-row"><span>Tithi</span><strong id="pcTithi">—</strong></div>
                <div class="pc-detail-row"><span>Vara</span><strong id="pcVara">—</strong></div>
                <div class="pc-detail-row"><span>Nakshatra</span><strong id="pcNakshatra">—</strong></div>
                <div class="pc-detail-row"><span>Yoga</span><strong id="pcYoga">—</strong></div>
                <div class="pc-detail-row"><span>Karana</span><strong id="pcKarana">—</strong></div>
              </div>
            </section>
            <section class="pc-slide" data-pc-panel="1" aria-label="Sun and Moon">
              <h2 class="pc-slide-heading">Sun &amp; Moon</h2>
              <div class="pc-detail-list">
                <div class="pc-detail-row"><span>Sunrise</span><strong id="pcSunrise">—</strong></div>
                <div class="pc-detail-row"><span>Sunset</span><strong id="pcSunset">—</strong></div>
                <div class="pc-detail-row"><span>Moonrise</span><strong id="pcMoonrise">—</strong></div>
                <div class="pc-detail-row"><span>Moonset</span><strong id="pcMoonset">—</strong></div>
                <div class="pc-detail-row"><span>చంద్ర రాశి · Moon Rashi</span><strong id="pcMoonRashi">—</strong></div>
                <div class="pc-detail-row"><span>సూర్య రాశి · Sun Rashi</span><strong id="pcSunRashi">—</strong></div>
                <div class="pc-detail-row"><span>సూర్య నక్షత్రం · Sun Nakshatra</span><strong id="pcSunNakshatra">—</strong></div>
              </div>
            </section>
            <section class="pc-slide" data-pc-panel="2" aria-label="Daily timings">
              <h2 class="pc-slide-heading">Daily Timings</h2>
              <div class="pc-detail-list">
                <div class="pc-detail-row"><span>Rahu Kalam</span><strong id="pcRahu">—</strong></div>
                <div class="pc-detail-row"><span>Yamagandam</span><strong id="pcYama">—</strong></div>
                <div class="pc-detail-row"><span>Gulika Kalam</span><strong id="pcGulika">—</strong></div>
                <div class="pc-detail-row"><span>Abhijit Muhurtham</span><strong id="pcAbhijit">—</strong></div>
                <div class="pc-detail-row"><span>Brahma Muhurtham</span><strong id="pcBrahma">—</strong></div>
                <div class="pc-detail-row"><span>Durmuhurtham</span><strong id="pcDurmuhurta">—</strong></div>
                <div class="pc-detail-row"><span>Varjyam</span><strong id="pcVarjyam">—</strong></div>
                <div class="pc-detail-row"><span>Amrit Kalam</span><strong id="pcAmrit">—</strong></div>
                <div class="pc-detail-row"><span>Bhadra · Vishti</span><strong id="pcBhadra">—</strong></div>
                <div class="pc-detail-row"><span>Panchaka</span><strong id="pcPanchaka">—</strong></div>
              </div>
            </section>
            <section class="pc-slide" data-pc-panel="3" aria-label="Today's festivals">
              <h2 class="pc-slide-heading">Today's Festivals</h2>
              <div class="pc-festival-list" id="pcTodayFestivals">Festival calendar is loading…</div>
            </section>
            <section class="pc-slide" data-pc-panel="4" aria-label="Upcoming festivals">
              <h2 class="pc-slide-heading">Upcoming Festivals</h2>
              <div class="pc-festival-list" id="pcUpcomingFestivals">Festival calendar is loading…</div>
              <p class="pc-festival-source">Hyderabad-specific dates · next 10 days only · regional cross-checks where available</p>
            </section>
            <section class="pc-slide" data-pc-panel="5" aria-label="Sankalpam">
              <h2 class="pc-slide-heading">Sankalpam</h2>
              <p id="pcSankalpam" class="pc-sankalpam">సంకల్పం లోడ్ అవుతోంది…</p>
              <p id="pcSankalpamMeaning" class="pc-hint"></p>
              <button type="button" id="pcCopySankalpam" class="pc-copy">సంకల్పం కాపీ చేయండి · Copy Sankalpam</button>
            </section>
            <section class="pc-slide" data-pc-panel="6" aria-label="Additional auspicious muhurtas">
              <h2 class="pc-slide-heading">Auspicious Muhurtas</h2>
              <div class="pc-detail-list">
                <div class="pc-detail-row"><span>Vijaya Muhurtham</span><strong id="pcVijaya">—</strong></div>
                <div class="pc-detail-row"><span>Godhuli Muhurtham</span><strong id="pcGodhuli">—</strong></div>
                <div class="pc-detail-row"><span>Nishita Muhurtham</span><strong id="pcNishita">—</strong></div>
                <div class="pc-detail-row"><span>Madhyahna</span><strong id="pcMadhyahna">—</strong></div>
                <div class="pc-detail-row"><span>Pratah Sandhya</span><strong id="pcPratahSandhya">—</strong></div>
                <div class="pc-detail-row"><span>Sayahna Sandhya</span><strong id="pcSayahnaSandhya">—</strong></div>
                <div class="pc-detail-row"><span>Ganda Moola</span><strong id="pcGandaMula">—</strong></div>
              </div>
            </section>
            <section class="pc-slide" data-pc-panel="7" aria-label="Daily time systems">
              <h2 class="pc-slide-heading">Choghadiya · Gowri · Hora</h2>
              <div id="pcTimeSystems" class="pc-time-systems"><p>Time periods are loading…</p></div>
            </section>
            <section class="pc-slide" data-pc-panel="8" aria-label="Special yogas">
              <h2 class="pc-slide-heading">Special Yogas</h2>
              <div class="pc-detail-list"><div class="pc-detail-row"><span>Anandadi Yoga</span><strong id="pcAnandadi">—</strong></div></div>
              <div id="pcSpecialYogas" class="pc-special-yogas"><p>Special yoga information is loading…</p></div>
            </section>
          </div>
        </div>
        <nav class="pc-slider-dots" aria-label="Choose Panchangam slide">
          <button type="button" data-pc-slide="0" class="active" aria-label="Slide 1 of 9" aria-current="true"></button>
          <button type="button" data-pc-slide="1" class="" aria-label="Slide 2 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="2" class="" aria-label="Slide 3 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="3" class="" aria-label="Slide 4 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="4" class="" aria-label="Slide 5 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="5" class="" aria-label="Slide 6 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="6" class="" aria-label="Slide 7 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="7" class="" aria-label="Slide 8 of 9" aria-current="false"></button>
          <button type="button" data-pc-slide="8" class="" aria-label="Slide 9 of 9" aria-current="false"></button>
        </nav>
      </section>
      <section class="pc-festival-accordions" aria-label="Festival details">
        <details class="pc-festival-group" id="pcTodayFestivalDetails">
          <summary><span>Today's Festival Details</span><b aria-hidden="true">⌄</b></summary>
          <div class="pc-festival-detail-list" id="pcTodayFestivalDetailsList"><p>Festival details are loading…</p></div>
        </details>
        <details class="pc-festival-group" id="pcUpcomingFestivalDetails">
          <summary><span>Upcoming Festival Details</span><b aria-hidden="true">⌄</b></summary>
          <div class="pc-festival-detail-list" id="pcUpcomingFestivalDetailsList"><p>Festival details are loading…</p></div>
        </details>
      </section>
      <div class="panchanga-status"><span class="status-dot"></span><div><strong id="panchangaStatusTitle">Loading Drik calculations…</strong><p id="panchangaStatusText">Calculating Panchangam for Hyderabad.</p></div></div>
      <p class="data-integrity-note panchanga-method-note">Drik Ganita · panchang-ts v5.4.0 · Lahiri ayanamsa · Telugu Amanta month · Hyderabad.</p>
    </section>`;
  window.TattvaLanguage.applyInterfaceTranslations(main);
  const savedSystem=localStorage.getItem('tattva-panchanga-system')||'drik';
  document.getElementById('panchangaSystem').value=savedSystem;
  const dateKey=hyderabadDateKey(panchangaSelectedDate);
  setText('panchangaDate',new Intl.DateTimeFormat('en-IN',{timeZone:PANCHANGA_ZONE,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(dateForPanchanga(panchangaSelectedDate)));
  setNavigation('panchangam');
  pcSetActiveSlide(0);
  const token=++panchangaRenderToken;
  pcDrawCalendar([]);
  pcGetFestivalCalendar().then(calendar=>{
    if(token===panchangaRenderToken&&currentRoute.type==='panchangam')pcRenderFestivalPanels(calendar,dateKey);
  }).catch(festivalError=>{
    console.error('Festival calendar failed:',festivalError);
    if(token===panchangaRenderToken&&currentRoute.type==='panchangam'){
      pcFestivalList('pcTodayFestivals',[],'Festival calendar could not be loaded. No estimated dates are shown.',false);
      pcFestivalList('pcUpcomingFestivals',[],'Festival calendar could not be loaded. No estimated dates are shown.',false);
    }
  });
  if(savedSystem==='traditional'){
    setText('panchangaStatusTitle','Traditional Panchangam is not connected');
    setText('panchangaStatusText','Traditional calculations are not yet available. Drik values are not substituted.');
    ['pcSamvatsara','pcVikram','pcShaka','pcMasa','pcSolarMasa','pcPaksha','pcTithi','pcVara','pcNakshatra','pcYoga','pcKarana','pcSunrise','pcSunset','pcMoonrise','pcMoonset','pcMoonRashi','pcSunRashi','pcSunNakshatra','pcRahu','pcYama','pcGulika','pcAbhijit','pcBrahma','pcDurmuhurta','pcVarjyam','pcAmrit','pcBhadra','pcPanchaka','pcVijaya','pcGodhuli','pcNishita','pcMadhyahna','pcPratahSandhya','pcSayahnaSandhya','pcGandaMula','pcAnandadi'].forEach(id=>setText(id,'—'));
    ['pcTimeSystems','pcSpecialYogas'].forEach(id=>{const node=document.getElementById(id);if(node)node.textContent='—';});
    setText('pcSankalpam','సాంప్రదాయ పంచాంగ గణన అందుబాటులో లేదు.');
    setText('pcSankalpamMeaning','Traditional Panchangam calculations are not connected yet.');
    return;
  }
  (async()=>{
    try{
      const result=await getPanchangaResult(panchangaSelectedDate);
      if(token!==panchangaRenderToken||currentRoute.type!=='panchangam')return;
      if(!result)throw new Error('No sunrise result');
      const tithi=result.angas.tithis[0],nakshatra=result.angas.nakshatras[0],yoga=result.angas.yogas[0],karana=result.angas.karanas[0];
      const masa=result.calendar.chandramasa.amantaName||result.calendar.chandramasa.name||'—';
      const samvat=result.calendar.samvat||{};
      const samvatsara=samvat.shakaSamvatsara||'—';
      const vikramName=samvat.vikramSamvatsara||'';
      const shakaName=samvat.shakaSamvatsara||'';
      const solarMasa=result.calendar.masa?.name||'';
      const solarMasaKey=String(solarMasa).toLowerCase();
      const ayanaMap={makara:'ఉత్తరాయణం',kumbha:'ఉత్తరాయణం',meena:'ఉత్తరాయణం',mesha:'ఉత్తరాయణం',vrishabha:'ఉత్తరాయణం',mithuna:'ఉత్తరాయణం',karka:'దక్షిణాయణం',kataka:'దక్షిణాయణం',simha:'దక్షిణాయణం',kanya:'దక్షిణాయణం',tula:'దక్షిణాయణం',vrischika:'దక్షిణాయణం',dhanu:'దక్షిణాయణం'};
      const ayana=ayanaMap[solarMasaKey]||'—';
      const rituMap={Chaitra:'వసంత ఋతువు',Vaishakha:'వసంత ఋతువు',Jyeshtha:'గ్రీష్మ ఋతువు',Ashadha:'గ్రీష్మ ఋతువు',Shravana:'వర్ష ఋతువు',Bhadrapada:'వర్ష ఋతువు',Ashwayuja:'శరదృతువు',Ashvina:'శరదృతువు',Kartika:'శరదృతువు',Margashirsha:'హేమంత ఋతువు',Pausha:'హేమంత ఋతువు',Magha:'శిశిర ఋతువు',Phalguna:'శిశిర ఋతువు'};
      const ritu=rituMap[masa]||'';
      const samvatsaraTe=({
        prabhava:'ప్రభవ',vibhava:'విభవ',shukla:'శుక్ల',pramodoota:'ప్రమోదూత',prajothpatti:'ప్రజోత్పత్తి',angirasa:'ఆంగీరస',srimukha:'శ్రీముఖ',bhava:'భావ',yuva:'యువ',dhata:'ధాత',ishwara:'ఈశ్వర',bahudhanya:'బహుధాన్య',pramadi:'ప్రమాది',vikrama:'విక్రమ',vrisha:'వృష',chitrabhanu:'చిత్రభాను',svabhanu:'స్వభాను',tarana:'తారణ',parthiva:'పార్థివ',vyaya:'వ్యయ',sarvajit:'సర్వజిత్',sarvadhari:'సర్వధారి',virodhi:'విరోధి',vikriti:'వికృతి',khara:'ఖర',nandana:'నందన',vijaya:'విజయ',jaya:'జయ',manmatha:'మన్మథ',durmukhi:'దుర్ముఖి',hevilambi:'హేవిళంబి',vilambi:'విళంబి',vikari:'వికారి',sharvari:'శార్వరి',plava:'ప్లవ',shubhakrit:'శుభకృత్',shobhakrit:'శోభకృత్',krodhi:'క్రోధి',vishvavasu:'విశ్వావసు',parabhava:'పరాభవ',plavanga:'ప్లవంగ',keelaka:'కీలక',saumya:'సౌమ్య',sadharana:'సాధారణ',virodhikrit:'విరోధికృత్',paridhavi:'పరిధావి',pramadeecha:'ప్రమాదీచ',ananda:'ఆనంద',rakshasa:'రాక్షస',nala:'నల',pingala:'పింగళ',kalayukti:'కాలయుక్తి',siddharthi:'సిద్ధార్థి',raudra:'రౌద్రి',durmati:'దుర్మతి',dundubhi:'దుందుభి',rudhirodgari:'రుధిరోద్గారి',raktakshi:'రక్తాక్షి',krodhana:'క్రోధన',akshaya:'అక్షయ'
      }[String(shakaName).toLowerCase()]||shakaName);
      pcSetBi('pcSamvatsara',(samvatsaraTe||'—')+' · '+ayana,'');
      pcSetBi('pcVikram',String(samvat.vikramSamvat??'—')+(vikramName?' · '+vikramName:''),'');
      pcSetBi('pcShaka',String(samvat.shakaSamvat??'—')+(shakaName?' · '+shakaName:''),'');
      pcSetBi('pcMasa',(PC_TE_MASA[masa]||masa)+(ritu?' · '+ritu:''),'');
      pcSetBi('pcSolarMasa',solarMasa||'—','');
      pcSetBi('pcPaksha',String(tithi?.paksha||'').toLowerCase().includes('krishna')?'బహుళ పక్షం':'శుక్ల పక్షం','');
      pcSetBi('pcTithi',pcAngaValue(tithi,PC_TE_TITHI,dateKey),'');
      pcSetBi('pcVara',PC_TE_WEEKDAYS[dateForPanchanga(panchangaSelectedDate).getDay()],'');
      pcSetBi('pcNakshatra',pcAngaValue(nakshatra,PC_TE_NAK,dateKey),'');
      pcSetBi('pcYoga',pcAngaValue(yoga,PC_TE_YOGA,dateKey),'');
      pcSetBi('pcKarana',pcAngaValue(karana,PC_TE_KARANA,dateKey),'');
      setText('pcSunrise',localClock(result.sun.riseLocal));setText('pcSunset',localClock(result.sun.setLocal));
      setText('pcMoonrise',localClock(result.moon.riseLocal));setText('pcMoonset',localClock(result.moon.setLocal));
      const rashiNames=['మేషం','వృషభం','మిథునం','కర్కాటకం','సింహం','కన్య','తుల','వృశ్చికం','ధనుస్సు','మకరం','కుంభం','మీనం'];
      const moonRashiIndex=Number.isFinite(result.moon.rashi?.index)?result.moon.rashi.index:Math.floor((result.moon.siderealLongitude||0)/30)%12;
      const sunRashiIndex=Math.floor((((result.sun.siderealLongitude||0)%360)+360)%360/30);
      setText('pcMoonRashi',rashiNames[moonRashiIndex]||result.moon.rashi?.name||'—');
      setText('pcSunRashi',rashiNames[sunRashiIndex]||'—');
      setText('pcSunNakshatra',result.sun.nakshatra?.name||'—');
      const pada=nakshatra?.pada?' · పాదం '+nakshatra.pada:'';
      setText('pcNakshatra',pcAngaValue(nakshatra,PC_TE_NAK,dateKey)+pada);
      setText('pcVijaya',periodClock(result.muhurtas.vijaya));
      setText('pcGodhuli',periodClock(result.muhurtas.godhuli));
      setText('pcNishita',periodClock(result.muhurtas.nishita));
      setText('pcMadhyahna',periodClock(result.muhurtas.madhyahna));
      setText('pcPratahSandhya',periodClock(result.muhurtas.pratahSandhya));
      setText('pcSayahnaSandhya',periodClock(result.muhurtas.sayahnaSandhya));
      const gm=result.inauspicious.gandaMula;
      setText('pcGandaMula',gm?.active?(gm.nakshatraName+' · '+gm.severity):'లేదు · Not active');
      setText('pcAnandadi',result.anandadiYoga?.name||'—');
      pcRenderTimeSystems(result);pcRenderSpecialYogas(result);
      setText('pcRahu',periodClock(result.inauspicious.rahuKalam));setText('pcYama',periodClock(result.inauspicious.yamaganda));
      setText('pcGulika',periodClock(result.inauspicious.gulikaKalam));setText('pcAbhijit',periodClock(result.muhurtas.abhijit));setText('pcBrahma',periodClock(result.muhurtas.brahma));setText('pcDurmuhurta',(result.inauspicious.durMuhurta||[]).map(periodClock).filter(x=>x!=='—').join(' · ')||'—');setText('pcVarjyam',(result.inauspicious.varjyam||[]).map(periodClock).filter(x=>x!=='—').join(' · ')||'—');setText('pcAmrit',(result.muhurtas.amritKala||[]).map(periodClock).filter(value=>value!=='—').join(' · ')||'—');const bhadra=result.inauspicious.bhadra;setText('pcBhadra',bhadra?periodClock(bhadra)+' · '+(bhadra.locationName||bhadra.location||'')+(bhadra.isActive?' · Active':''):'—');const panchakaInfo=result.inauspicious.panchakaInfo;setText('pcPanchaka',result.inauspicious.panchaka?(panchakaInfo?.name||'పంచక దోషం')+' · Active':'లేదు · Not active');
      pcMakeSankalpam(result,dateKey);
      setText('panchangaStatusTitle','Drik Panchangam calculated · దృక్ పంచాంగం');
      setText('panchangaStatusText','Hyderabad · Lahiri ayanamsa · Telugu Amanta month. Angas are read at local sunrise.');
    }catch(error){
      if(token!==panchangaRenderToken||currentRoute.type!=='panchangam')return;
      console.error('Panchangam failed:',error);
      setText('panchangaStatusTitle','Panchangam could not be calculated');
      setText('panchangaStatusText','Calculation data is unavailable. Check your connection; no estimated values are shown.');
    }
  })();
}

let panchangaSelectedDate = new Date();
function renderSearch(query='') {
  currentRoute = {type:'search',query};
  const q = query.trim().toLocaleLowerCase();
  const matches = allItems.filter(item => `${item.title} ${item.subtitle} ${categoryNames[Object.keys(categories).find(key=>categories[key].items.some(entry=>entry.id===item.id))]}`.toLocaleLowerCase().includes(q));
  const results = q ? matches.map(item => {
    const key = Object.keys(categories).find(k=>categories[k].items.some(entry=>entry.id===item.id));
    return itemCard(item,key);
  }).join('') : '<p class="page-note">Search across poojas, mantras, bhajans, scriptures and daily practice.</p>';
  main.innerHTML = `
    <section class="inner-page search-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back</button>
      <div class="page-intro"><span class="page-symbol">⌕</span><p class="eyebrow">FIND YOUR WAY</p><h1>Search TATTVA</h1><p>Discover devotional content across the library.</p></div>
      <label class="global-search"><span>⌕</span><input id="globalSearchInput" type="search" placeholder="Search poojas, mantras, bhajans…" value="${query.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" autocomplete="off"></label>
      <div id="searchResults" class="page-entry-list">${results}</div>
      ${q && !matches.length ? '<p class="page-note">No matching collections yet. Try another word.</p>' : ''}
    </section>`;
  setNavigation('library');
  window.TattvaLanguage.applyInterfaceTranslations(main);
  document.getElementById('globalSearchInput')?.focus({preventScroll:true});
}

function renderCategory(key) {
  if (key === 'practice') { renderSadhanaHome(); return; }
  const category = categories[key];
  if (!category) return renderHome();
  currentRoute = {type:'category',key};
  const entries = category.items;
  main.innerHTML = `
    <section class="inner-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back to TATTVA</button>
      <div class="page-intro category-intro">
        <div class="category-heading-row">
          <div class="category-heading-copy">
            <span class="page-symbol">${TattvaIcons.renderSymbol(category.symbol)}</span>
            <h1>${category.title}</h1>
            
          </div>
          <details class="category-info">
            <summary aria-label="About this collection" title="About this collection">ⓘ</summary>
            <div class="category-info-content">${category.intro}</div>
          </details>
        </div>
      </div>
      <div class="page-entry-list">${entries.map(item => itemCard(item, key)).join('')}</div>
      <p class="page-note">More collections will be added as the TATTVA library grows.</p>
    </section>`;
  setNavigation('library');
}


const sadhanaGroups = [
 {id:'pratah',title:'Pratah Sadhana',telugu:'ప్రాతః సాధన',subtitle:'Gentle practices to begin the day',symbol:'🌅',intro:'ప్రాతః అంటే ఉదయం; సాధన అంటే మనస్సును, ఆలోచనలను, ప్రవర్తనను మంచి దిశలో తీర్చిదిద్దే క్రమబద్ధమైన అభ్యాసం. ప్రాతః సాధన అంటే రోజును తొందరపాటు, ఆందోళన లేదా ఫోన్‌ సందేశాలతో కాకుండా, కొద్దిసేపు ప్రశాంతంగా ఉండి దైవస్మరణ, కృతజ్ఞత, మంచి సంకల్పంతో ప్రారంభించడం. సంప్రదాయంలో బ్రహ్మముహూర్తం ధ్యానం, ప్రార్థన, స్వాధ్యాయానికి అనుకూలమైన సమయంగా భావిస్తారు. అయితే ఆ సమయానికే లేవాలని బలవంతం లేదు; మీ నిద్రకు, ఆరోగ్యానికి అనుకూలమైన సమయంలో నిష్ఠతో చేసే సరళమైన సాధన కూడా విలువైనదే. ముందుగా కృతజ్ఞతను స్మరించండి; తరువాత కరాగ్రే శ్లోకంతో జ్ఞానం, శుభం, దైవమార్గదర్శకత్వాన్ని గుర్తు చేసుకోండి; భూమాతకు నమస్కరించి రోజును ప్రారంభించండి. ఇవి కఠిన నియమాలు కావు. మీ కుటుంబ సంప్రదాయం, ఆరోగ్యం, సమయానికి అనుగుణంగా భక్తితో ఆచరించండి.',practices:[
  {id:'morning-gratitude',title:'Morning Gratitude',subtitle:'Pause and set a positive intention',duration:'2–3 min',when:'నిద్రలేచిన తర్వాత, రోజు పనులు ప్రారంభించే ముందు',meaning:'కృతజ్ఞత సాధన మన దృష్టిని లేనివాటి మీదున్న అసంతృప్తి నుంచి, ఇప్పటికే లభించిన అనుగ్రహాలు మరియు అవకాశాల వైపు మళ్లిస్తుంది. మంచి సంకల్పం ఆ కృతజ్ఞతను రోజువారీ ప్రవర్తనగా మార్చడానికి సహాయపడుతుంది.',steps:'రోజును ప్రారంభించే ముందు సౌకర్యంగా కూర్చొని కొన్ని క్షణాలు ప్రశాంతంగా ఉండండి. మీకు మరో కొత్త రోజు లభించిందనే విషయాన్ని గుర్తించండి. మీ జీవితంలో కృతజ్ఞత కలిగించే మూడు విషయాలను మనసులో గుర్తు చేసుకోండి — కుటుంబ సభ్యులు, స్నేహితులు, లభించిన అవకాశాలు, ఆరోగ్యం, నివాసం లేదా మళ్లీ కొత్తగా ప్రారంభించే అవకాశం. ఆ తర్వాత ఈ రోజు పాటించాలనుకునే ఒక మంచి సంకల్పాన్ని ఎంచుకోండి. ఉదాహరణకు సహనం, దయ, నిజాయితీ లేదా ఏకాగ్రత. రోజంతా మీ పనుల్లో ఆ సంకల్పాన్ని గుర్తుంచుకోండి.',when:'After waking and before starting the day',practice:'సౌకర్యంగా కూర్చొని భుజాలను వదులుగా ఉంచండి. కొన్ని సహజమైన శ్వాసలు తీసుకోండి. మీకు కృతజ్ఞత కలిగించే మూడు విషయాలను మనసులో గుర్తు చేసుకోండి. ఈ రోజు కోసం ఒక సరళమైన మంచి సంకల్పాన్ని ఎంచుకొని, దానిని నెమ్మదిగా మనసులో చెప్పుకోండి. ప్రత్యేకమైన భావన కలగాలని బలవంతం చేయవద్దు; హృదయపూర్వకంగా ఉండటమే ముఖ్యం.',reflection:'ఈ రోజు నా ఆలోచనలు స్పష్టంగా ఉండాలి, నా మాటలు మృదువుగా ఉండాలి, నా చేతలు అందరికీ మేలు కలిగించాలి.',prayer:'ఈ కొత్త రోజును ప్రసాదించిన దైవానికి కృతజ్ఞతలు. నా ఆలోచనలు శుభంగా, నా మాటలు మధురంగా, నా చేతలు సత్కార్యాలకు ఉపయోగపడేలా ఉండుగాక.',prayerNote:'ఇది సంప్రదాయ మంత్రం కాదు; మనసులో చెప్పుకునే సరళమైన కృతజ్ఞతా సంకల్పం.'},
  {id:'karagre',title:'Karagre Vasate Lakshmi',subtitle:'Traditional morning remembrance',duration:'1 min',when:'నిద్రలేచిన వెంటనే, మంచం దిగకముందు, అరచేతులను చూస్తూ',mantra:'కరాగ్రే వసతే లక్ష్మీః కరమధ్యే సరస్వతీ ।\nకరమూలే తు గోవిందః ప్రభాతే కరదర్శనమ్ ॥',transliteration:'Karāgre vasate Lakṣmīḥ, karamadhye Sarasvatī ।\nKaramūle tu Govindaḥ, prabhāte karadarśanam ॥',meaning:'వేళ్ల కొనల్లో లక్ష్మీదేవి, అరచేతి మధ్యలో సరస్వతీదేవి, చేతి మూలంలో గోవిందుడు నివసిస్తారని ఈ శ్లోకం చెబుతుంది. అందుకే తెల్లవారుజామున నిద్రలేచిన వెంటనే మన అరచేతులను దర్శించుకుంటూ ఈ ప్రార్థనను స్మరిస్తాము.',steps:'నిద్రలేచిన తర్వాత రెండు అరచేతులను జోడించండి లేదా మీ ముందు తెరిచి ఉంచండి. అరచేతులను ప్రశాంతంగా చూస్తూ ఈ శ్లోకాన్ని నెమ్మదిగా పఠించండి. మన చేతులు విద్యను అభ్యసించడానికి, నిజాయితీగా పని చేయడానికి, సేవ చేయడానికి, మంచి పనులు చేయడానికి సాధనాలని గుర్తు చేసుకోండి. ఈ రోజు మీ చేతుల ద్వారా జరిగే పనులు ఉపయోగకరంగా, ఇతరులకు మేలు కలిగించేలా ఉండాలని సంకల్పించండి.',reflection:'ఈ శ్లోకం మనకు ఒక మంచి గుర్తింపును ఇస్తుంది: సంపదను సద్వినియోగం చేయాలి, జ్ఞానాన్ని అభ్యసించాలి, మన చేతులతో చేసే ప్రతి పనిలో దైవస్మరణతో పాటు నిజాయితీ, దయ ఉండాలి.' ,note:'“కరమూలే తు గోవిందః” అనేది విస్తృతంగా పఠించే సంప్రదాయ పాఠం. కొన్ని కుటుంబాల్లో “స్థితా గౌరీ” అనే పాఠాంతరాన్ని కూడా పఠిస్తారు. మీ కుటుంబ సంప్రదాయంలో నేర్పిన పాఠాన్నే అనుసరించండి.'},
  {id:'bhoomi-prarthana',title:'Bhoomi Prarthana',subtitle:'Prayer before stepping on the earth',duration:'1 min',when:'నేలపై పాదాలు మోపే ముందు',mantra:'సముద్రవసనే దేవి పర్వతస్తనమండలే ।\nవిష్ణుపత్ని నమస్తుభ్యం పాదస్పర్శం క్షమస్వ మే ॥',transliteration:'Samudra-vasane Devi, parvata-stana-maṇḍale ।\nViṣṇu-patni namas-tubhyaṃ, pāda-sparśaṃ kṣamasva me ॥',meaning:'సముద్రాన్ని వస్త్రంగా ధరించినవారూ, పర్వతాలను శరీర సౌందర్యంగా కలిగినవారూ, శ్రీమహావిష్ణువు పత్నియైన భూదేవీ! మీకు నమస్కరిస్తున్నాను. నా పాదాలతో మిమ్మల్ని స్పృశించబోతున్నందుకు దయచేసి నన్ను క్షమించండి.',steps:'ఉదయ ప్రార్థన అనంతరం నెమ్మదిగా లేచి కూర్చోండి. పాదాలను నేలపై పెట్టే ముందు కాసేపు ఆగండి. భక్తి, గౌరవాలతో ఈ ప్రార్థనను పఠించండి. సమస్త జీవరాశికి ఆధారమైన భూమాత మనకు ఆహారం, నీరు, నివాసం అందిస్తుందని స్మరించుకోండి. అనంతరం పాదాలను మెల్లగా నేలపై ఉంచండి.',reflection:'మన జీవితం భూమి ఇచ్చే ఆహారం, నీరు, గాలి, నివాసం వంటి అనేక వరాలపై ఆధారపడి ఉంది. భూమాతకు నమస్కరించడం ద్వారా ప్రకృతిని గౌరవించడం, వనరులను బాధ్యతగా వినియోగించడం మన కర్తవ్యమని గుర్తు చేసుకుంటాము.',note:'భూదేవి పట్ల గౌరవం, కృతజ్ఞతలను వ్యక్తం చేయడానికి ఈ శ్లోకాన్ని సంప్రదాయంగా పఠిస్తారు. ఉచ్చారణలో లేదా కొన్ని పదాల్లో కుటుంబ సంప్రదాయాల ప్రకారం స్వల్ప భేదాలు ఉండవచ్చు.'}
 ]},
 {id:'yoga',title:'Nitya Yoga',telugu:'నిత్య యోగం',subtitle:'Simple, gentle movement for the body',symbol:'🧘',intro:'శరీరాన్ని చురుకుగా, స్థిరంగా, సౌకర్యంగా ఉంచేందుకు ఉపయోగపడే సరళమైన యోగాభ్యాసాల సమాహారం. మీ సామర్థ్యానికి తగినంత మాత్రమే చేయండి. ప్రతి భంగిమలో శ్వాసను సహజంగా కొనసాగించండి; నొప్పి కలిగేలా బలవంతం చేయవద్దు. సూర్య నమస్కారం ఒక క్రమబద్ధమైన అభ్యాసం; దానిని నెమ్మదిగా నేర్చుకుని, అవసరమైతే సరళమైన మార్పులతో ప్రారంభించండి.',practices:[
  {id:'surya-namaskara',image:'./yoga-pose-sheet.jpg',title:'Surya Namaskara',subtitle:'Sun Salutation · సూర్య నమస్కారం',duration:'3–5 min · begin with 1 round',when:'ఉదయం లేదా మీకు అనుకూలమైన సమయం; ఖాళీ కడుపుతో చేయడం సంప్రదాయ పద్ధతి',meaning:'సూర్య నమస్కారం అనేది శ్వాసతో సమన్వయంగా చేసే పన్నెండు భంగిమల క్రమం. సంప్రదాయంగా సూర్యునికి కృతజ్ఞత, గౌరవం తెలియజేసే సాధనగా భావిస్తారు. శరీరాన్ని మెల్లగా కదిలించడం, కదలిక–శ్వాస సమన్వయం, ఏకాగ్రత పెంపొందించడం దీని ముఖ్య ఉద్దేశాలు.',steps:'మొదట ఒక్క రౌండ్‌ను నెమ్మదిగా నేర్చుకోండి. ప్రతి భంగిమలో శ్వాసను ఆపకుండా, సౌకర్యంగా కదలండి. చేతులు నేలను తాకకపోతే మోకాళ్లను కొద్దిగా వంచండి; అవసరమైతే కుర్చీ లేదా గోడ సహాయం తీసుకోండి. వెనుకకు వంగేటప్పుడు నడుమును బలవంతంగా వంచకుండా ఛాతీని మాత్రమే సున్నితంగా విప్పండి.',sequence:[
   {name:'1. Pranamasana · ప్రణామాసనం',breath:'శ్వాసను సహజంగా ఉంచండి',instruction:'మ్యాట్‌పై నిటారుగా నిలబడి, పాదాలను దగ్గరగా లేదా సౌకర్యమైన దూరంలో ఉంచండి. అరచేతులను ఛాతీ ముందు నమస్కార ముద్రలో కలపండి. భుజాలను వదులుగా ఉంచండి.'},
   {name:'2. Hasta Uttanasana · హస్త ఉత్తానాసనం',breath:'శ్వాస లోపలికి తీసుకోండి',instruction:'చేతులను పైకి ఎత్తి, చెవుల పక్కన ఉంచండి. ఛాతీని సున్నితంగా పైకి విప్పండి. నడుము నుంచి వెనక్కి బలవంతంగా వంగవద్దు.'},
   {name:'3. Padahastasana · పాదహస్తాసనం',breath:'శ్వాస బయటకు వదలండి',instruction:'తుంటి నుంచి మెల్లగా ముందుకు వంగండి. అవసరమైతే మోకాళ్లను వంచి, చేతులను తొడలపై, కాళ్లపై లేదా నేలపై సౌకర్యంగా ఉంచండి. తలను కిందికి బలవంతంగా లాగవద్దు.'},
   {name:'4. Ashwa Sanchalanasana · అశ్వ సంచలనాసనం',breath:'శ్వాస లోపలికి తీసుకోండి',instruction:'కుడి కాలును వెనుకకు తీసుకెళ్లి, మోకాలిని నేలపై ఉంచండి. ఎడమ మోకాలు చీలమండపై ఉండేలా చూసుకోండి. ముందుకు సౌకర్యంగా చూడండి; మెడను వెనక్కి బలవంతంగా వంచవద్దు.'},
   {name:'5. Dandasana · దండాసనం',breath:'శ్వాసను బయటకు వదులుతూ కాలు వెనక్కి తీసుకెళ్లండి',instruction:'ఎడమ కాలును కూడా వెనక్కి తీసుకెళ్లి ప్లాంక్ స్థితిలోకి రండి. తల నుంచి మడమల వరకు శరీరాన్ని ఒక సరళరేఖలో ఉంచడానికి ప్రయత్నించండి. అవసరమైతే మోకాళ్లను నేలపై ఉంచండి.'},
   {name:'6. Ashtanga Namaskara · అష్టాంగ నమస్కారం',breath:'శ్వాసను సౌకర్యంగా బయటకు వదలండి',instruction:'మోకాళ్లను నేలపై ఉంచి, ఛాతీని మరియు గడ్డాన్ని లేదా నుదుటిని మెల్లగా నేలవైపు దించండి. నడుము కొద్దిగా పైకి ఉండవచ్చు. ఇబ్బందిగా ఉంటే మోకాళ్లను నేలపై ఉంచి నేరుగా బాలాసనానికి విశ్రాంతి తీసుకోండి.'},
   {name:'7. Bhujangasana · భుజంగాసనం',breath:'శ్వాస లోపలికి తీసుకోండి',instruction:'పొట్టపై సౌకర్యంగా ఉండి, అరచేతులను ఛాతీ పక్కన ఉంచండి. ఛాతీని కొద్దిగా పైకి ఎత్తండి; మోచేతులను వంచి ఉంచవచ్చు. భుజాలను చెవుల నుంచి దూరంగా ఉంచి, మెడను తటస్థంగా ఉంచండి.'},
   {name:'8. Parvatasana · పర్వతాసనం',breath:'శ్వాస బయటకు వదలండి',instruction:'అరచేతులు, పాదాలను ఆధారంగా తీసుకుని తుంటిని పైకి, వెనక్కి ఎత్తండి. మడమలు నేలను తాకకపోయినా పరవాలేదు; మోకాళ్లను వంచవచ్చు. వెన్నెముకను పొడవుగా ఉంచడంపై దృష్టి పెట్టండి.'},
   {name:'9. Ashwa Sanchalanasana · అశ్వ సంచలనాసనం',breath:'శ్వాస లోపలికి తీసుకోండి',instruction:'కుడి కాలును రెండు చేతుల మధ్యకు ముందుకు తీసుకురండి. ఎడమ మోకాలిని నేలపై ఉంచి, ముందున్న మోకాలు చీలమండపై ఉండేలా సర్దుకోండి. అవసరమైతే చేతులతో కాలును ముందుకు తీసుకురావడానికి సహాయం చేయండి.'},
   {name:'10. Padahastasana · పాదహస్తాసనం',breath:'శ్వాస బయటకు వదలండి',instruction:'ఎడమ కాలును ముందుకు తీసుకువచ్చి రెండు పాదాలను దగ్గరగా ఉంచండి. మోకాళ్లను అవసరమైతే వంచి, ముందుకు వంగిన స్థితిలో విశ్రాంతిగా ఉండండి.'},
   {name:'11. Hasta Uttanasana · హస్త ఉత్తానాసనం',breath:'శ్వాస లోపలికి తీసుకోండి',instruction:'మోకాళ్లను కొద్దిగా వంచి, చేతులను పైకి తీసుకెళ్తూ మెల్లగా నిలబడండి. ఛాతీని సున్నితంగా విప్పండి; వెనుకకు అధికంగా వంగవద్దు.'},
   {name:'12. Pranamasana · ప్రణామాసనం',breath:'శ్వాస బయటకు వదులుతూ చేతులను నమస్కార ముద్రలోకి తీసుకురండి',instruction:'నిటారుగా నిలబడి, అరచేతులను ఛాతీ ముందు కలపండి. కొన్ని సహజ శ్వాసలు తీసుకుని శరీర స్థితిని గమనించండి. తదుపరి రౌండ్‌లో 4వ, 9వ భంగిమల్లో ఎడమ కాలును ముందుగా/వెనుకకు మార్చండి.'}
  ],benefits:'సంప్రదాయంగా ఇది సూర్యునికి కృతజ్ఞతను వ్యక్తం చేసే సాధన. శారీరకంగా, సౌకర్యానికి అనుగుణంగా చేసినప్పుడు శరీరంలోని పలు భాగాలను కదిలించడానికి, సమన్వయం మరియు శరీర అవగాహనను అభ్యసించడానికి సహాయపడవచ్చు. ప్రయోజనాలు వ్యక్తివ్యక్తికి మారుతాయి.',reflection:'ప్రతి కదలికను తొందరపడకుండా, శ్వాసతో కలిపి చేయండి. పరిపూర్ణ భంగిమ కంటే శ్రద్ధ, సౌకర్యం ముఖ్యమైనవి.',note:'తీవ్రమైన నొప్పి, తల తిరగడం, శ్వాస ఇబ్బంది లేదా అస్వస్థత ఉంటే ఆపండి. గర్భధారణ, ఇటీవలి శస్త్రచికిత్స, గుండె/రక్తపోటు సమస్యలు, మణికట్టు–మోకాలి–వెన్ను సమస్యలు ఉన్నవారు ముందుగా వైద్యుడు లేదా అర్హత కలిగిన యోగా ఉపాధ్యాయుడి సలహా తీసుకోండి. భంగిమల పేర్లు, క్రమం సంప్రదాయం ప్రకారం కొద్దిగా మారవచ్చు.'},
  {id:'tadasana',image:'./assets/yoga/tadasana.svg',title:'Tadasana',subtitle:'Mountain Pose · తాడాసనం',duration:'30–45 sec',when:'నిలబడి చేసే సాధనల ప్రారంభంలో',meaning:'తాడాసనం స్థిరత్వం, శరీర సమతుల్యత, నిలబడే విధానంపై అవగాహన పెంపొందించుకునే ప్రాథమిక భంగిమ.',steps:'పాదాలను తుంటి వెడల్పులో ఉంచి నిలబడండి. రెండు పాదాలపై బరువును సమానంగా పంచండి. మోకాళ్లను బిగించకుండా ఉంచి, వెన్నెముకను సహజంగా పొడవుగా ఉంచండి. భుజాలను వదులుగా ఉంచి ముందుకు చూడండి. సహజంగా శ్వాస తీసుకుంటూ 30–45 సెకన్లు నిలబడండి.',benefits:'నిలబడే సమతుల్యత, శరీర అవగాహనను అభ్యసించడానికి ఉపయోగపడుతుంది.',reflection:'స్థిరంగా నిలబడటం అంటే శరీరాన్ని బిగించడం కాదు; సౌకర్యంగా, జాగ్రత్తగా సమతుల్యతను కనుగొనడం.',note:'సమతుల్యత కష్టంగా ఉంటే గోడ దగ్గర నిలబడండి. తల తిరిగితే కూర్చొని విశ్రాంతి తీసుకోండి.'},
  {id:'vrikshasana',image:'./assets/yoga/vrikshasana.svg',title:'Vrikshasana',subtitle:'Tree Pose · వృక్షాసనం',duration:'15–20 sec each side',when:'తాడాసనం తర్వాత',meaning:'వృక్షాసనం ఏకాగ్రత, స్థిరత్వం, సమతుల్యతను అభ్యసించే నిలబడే భంగిమ.',steps:'తాడాసనంలో నిలబడి గోడను అవసరమైతే ఆధారంగా తీసుకోండి. ఒక పాదాన్ని పైకి తీసి, మరో కాలి చీలమండ దగ్గర లేదా కాలి కింది భాగంలో ఉంచండి. మోకాలి కీళ్లపై పాదాన్ని ఉంచవద్దు. చేతులను ఛాతీ ముందు కలపండి లేదా గోడను పట్టుకోండి. సహజంగా శ్వాస తీసుకుంటూ, మరో వైపు పునరావృతం చేయండి.',benefits:'సమతుల్యత, దృష్టి కేంద్రీకరణ, కాళ్ల స్థిరత్వాన్ని అభ్యసించడానికి సహాయపడుతుంది.',reflection:'చెట్టు గాలికి అనుగుణంగా కదిలినా తన ఆధారాన్ని నిలుపుకున్నట్లే, మనమూ మార్పుల మధ్య సమతుల్యతను సాధన చేయవచ్చు.',note:'గోడ లేదా కుర్చీ ఆధారం ఉపయోగించండి. మోకాలి నొప్పి ఉంటే పాదాన్ని పైకి ఎత్తకుండా సులభమైన నిలబడే సమతుల్యత సాధన చేయండి.'},
  {id:'cat-cow',image:'./assets/yoga/cat-cow.svg',title:'Marjaryasana–Bitilasana',subtitle:'Cat–Cow · మార్జరాసన–బితిలాసనం',duration:'5 gentle rounds',when:'మ్యాట్‌పై చేతులు, మోకాళ్లపై సౌకర్యంగా ఉన్నప్పుడు',meaning:'శ్వాసతో సమన్వయంగా వెన్నెముకను మెల్లగా కదిలించే సున్నితమైన అభ్యాసం.',steps:'చేతులను భుజాల కింద, మోకాళ్లను తుంటి కింద ఉంచండి. శ్వాస బయటకు వదులుతూ వెన్నును మెల్లగా గుండ్రంగా చేయండి. శ్వాస లోపలికి తీసుకుంటూ వెన్నును సహజ తటస్థ స్థితికి లేదా స్వల్పంగా విప్పిన స్థితికి తీసుకురండి. మెడను తటస్థంగా ఉంచి 5 సార్లు నెమ్మదిగా చేయండి.',benefits:'వెన్నెముక కదలికపై అవగాహన పెంచి, సున్నితమైన వార్మప్‌గా ఉపయోగపడుతుంది.',reflection:'శరీరాన్ని వినండి; కదలిక చిన్నదైనా సరే, సౌకర్యంగా ఉండాలి.',note:'మణికట్టు లేదా మోకాళ్లకు ఇబ్బంది ఉంటే మృదువైన మద్దతు వాడండి లేదా కుర్చీలో కూర్చుని చిన్న కదలికలతో చేయండి. నొప్పి కలిగించేంతగా మెడను కదపవద్దు.'},
  {id:'balasana',image:'./assets/yoga/balasana.svg',title:'Balasana',subtitle:'Child’s Pose · బాలాసనం',duration:'20–30 sec',when:'సాధన మధ్యలో విశ్రాంతి అవసరమైనప్పుడు',meaning:'శరీరాన్ని విశ్రాంతి స్థితిలో ఉంచి, శ్వాసను గమనించేందుకు ఉపయోగించే సౌమ్యమైన భంగిమ.',steps:'మోకాళ్లపై సౌకర్యంగా కూర్చొని, తుంటిని మడమల వైపు తీసుకెళ్లండి. ముందుకు వంగి చేతులను ముందుకు చాపండి లేదా శరీరం పక్కన ఉంచండి. నుదుటి కింద దిండు పెట్టుకోవచ్చు. శ్వాసను సహజంగా కొనసాగించండి.',benefits:'సాధనలో విరామం తీసుకోవడానికి, శరీరాన్ని సడలించడానికి ఉపయోగపడుతుంది.',reflection:'విశ్రాంతి కూడా సాధనలో భాగమే. శరీరానికి అవసరమైన విరామాన్ని గౌరవించండి.',note:'మోకాలి నొప్పి ఉంటే ఈ భంగిమను వదిలేయండి. తుంటి లేదా మడమలపై ఒత్తిడి ఉంటే దిండ్లతో మద్దతు ఇవ్వండి.'},
  {id:'setu-bandha',image:'./assets/yoga/setu-bandhasana-photo.jpg',title:'Setu Bandhasana',subtitle:'Bridge Pose · సేతుబంధాసనం',duration:'2 gentle rounds · 10–15 sec',when:'వీపుపై పడుకుని చేసే సాధనలో',meaning:'వీపుపై పడుకుని తుంటిని నియంత్రితంగా పైకి ఎత్తే భంగిమ.',steps:'వీపుపై పడుకుని మోకాళ్లను వంచి, పాదాలను నేలపై తుంటి వెడల్పులో ఉంచండి. చేతులను శరీరం పక్కన ఉంచండి. శ్వాసను బయటకు వదులుతూ తుంటిని సౌకర్యంగా పైకి ఎత్తండి. కొద్దిసేపు ఉండి, మెల్లగా కిందికి దించండి. మెడను తటస్థంగా ఉంచి, భంగిమలో ఉన్నప్పుడు తలను తిప్పవద్దు.',benefits:'తుంటి, తొడల వెనుక భాగం మరియు శరీర మధ్యభాగాన్ని సున్నితంగా చురుకుగా చేయడానికి ఉపయోగపడుతుంది.',reflection:'నియంత్రణతో చేసే చిన్న కదలిక కూడా శ్రద్ధతో కూడిన సాధనే.',note:'మెడ లేదా వెన్నునొప్పి కలిగితే ఆపండి. ఎత్తును బలవంతం చేయవద్దు; సౌకర్యమైన పరిధిలోనే చేయండి.'},
  {id:'shavasana',image:'./assets/yoga/shavasana.svg',title:'Shavasana',subtitle:'Relaxation Pose · శవాసనం',duration:'2–5 min',when:'యోగాభ్యాసం ముగింపులో',meaning:'శరీరాన్ని విశ్రాంతిగా ఉంచి, శ్వాసను సహజంగా గమనించే ముగింపు భంగిమ.',steps:'వీపుపై సౌకర్యంగా పడుకుని కాళ్లను కొద్దిగా విడిగా ఉంచండి. చేతులను శరీరం పక్కన సడలించి, అరచేతులను పైవైపు ఉంచండి. కళ్లను మూసుకోవచ్చు. శ్వాసను మార్చడానికి ప్రయత్నించకుండా గమనించండి. 2–5 నిమిషాల తర్వాత మెల్లగా పక్కకు తిరిగి కూర్చోండి.',benefits:'అభ్యాసం తర్వాత విశ్రాంతి తీసుకోవడానికి, శరీర స్పందనను గమనించడానికి సహాయపడుతుంది.',reflection:'నిశ్చలంగా ఉండే ఈ క్షణంలో శరీరానికి, మనసుకు విశ్రాంతి ఇవ్వండి.',note:'వీపుపై పడుకోవడం అసౌకర్యంగా ఉంటే మోకాళ్ల కింద దిండు పెట్టుకోండి లేదా పక్కకు తిరిగి విశ్రాంతి తీసుకోండి.'}
 ]},
 {id:'pranayama',title:'Pranayama',telugu:'ప్రాణాయామం',subtitle:'Calm, comfortable breathing practices',symbol:'🌬️',intro:'Practise gently in a comfortable seated position. Do not strain, hold your breath or continue if dizzy.',practices:[
  {id:'deep-breathing',title:'Diaphragmatic Breathing',subtitle:'దీర్ఘ శ్వాస',duration:'2–3 min',steps:'Place one hand over the abdomen. Breathe in gently through the nose, allowing the abdomen to expand naturally, then exhale comfortably. Do not force or exaggerate the breath.'},
  {id:'anulom-vilom',title:'Anulom Vilom',subtitle:'Alternate-Nostril Breathing · అనులోమ విలోమం',duration:'2–3 min',steps:'Using a comfortable hand position, gently alternate the nostrils for inhalation and exhalation. Keep the breath easy and continuous; beginners should not add breath retention.'},
  {id:'bhramari',title:'Bhramari',subtitle:'Humming Bee Breath · భ్రమరి',duration:'3–5 rounds',steps:'Take a comfortable gentle inhalation, then exhale with a soft humming sound. Keep the volume low and stop if uncomfortable.'}
 ]},
 {id:'dhyana',title:'Dhyana',telugu:'ధ్యానం',subtitle:'Train attention and cultivate stillness',symbol:'🪷',intro:'Start with short sessions. There is no need to force the mind to become blank; gently return attention when it wanders.',practices:[
  {id:'breath-awareness',title:'Breath Awareness',subtitle:'శ్వాసపై ధ్యాస',duration:'5 min',steps:'Sit comfortably and notice the natural flow of breathing. When thoughts arise, acknowledge them without judgement and gently return attention to the breath.'},
  {id:'mantra-meditation',title:'Mantra Meditation',subtitle:'మంత్ర ధ్యానం',duration:'5 min',steps:'Choose a mantra familiar to your tradition. Repeat it silently or softly at a relaxed pace, keeping attention on its sound and meaning.'},
  {id:'loving-kindness',title:'Maitri Bhavana',subtitle:'Cultivating goodwill',duration:'3 min',steps:'Sit quietly and offer simple wishes of wellbeing first to yourself, then to family, friends and all beings.'}
 ]},
 {id:'nitya-karma',title:'Nitya Karma',telugu:'నిత్య కర్మ',subtitle:'Daily prayer and devotional observances',symbol:'🪔',intro:'Choose practices that belong to your family and spiritual tradition. Some Vedic observances have specific customary requirements.',practices:[
  {id:'deepa-aradhana',title:'Deepa Aradhana',subtitle:'దీపారాధన · దీప దర్శన ప్రార్థన',duration:'3–5 min',when:'ఉదయం లేదా సాయంత్రం, ఇంటి పూజా స్థలంలో దీపం వెలిగించినప్పుడు',mantra:'శుభం కరోతి కళ్యాణమ్ ఆరోగ్యం ధనసంపదః ।\nశత్రుబుద్ధివినాశాయ దీపజ్యోతిర్నమోస్తుతే ॥\n\nదీపజ్యోతిః పరబ్రహ్మ దీపజ్యోతిర్జనార్దనః ।\nదీపో హరతు మే పాపం దీపజ్యోతిర్నమోస్తుతే ॥',transliteration:'Śubhaṃ karoti kalyāṇam, ārogyaṃ dhana-sampadaḥ ।\nŚatru-buddhi-vināśāya, dīpa-jyotir namo’stu te ॥\n\nDīpa-jyotiḥ parabrahma, dīpa-jyotir Janārdanaḥ ।\nDīpo haratu me pāpaṃ, dīpa-jyotir namo’stu te ॥',meaning:'ఈ శ్లోకం దీపజ్యోతిని శుభం, క్షేమం, ఆరోగ్యం, ఐశ్వర్యానికి ప్రతీకగా నమస్కరిస్తుంది. దీపంలోని వెలుగు పరబ్రహ్మ స్వరూపమని, జనార్దనుని దివ్య సన్నిధిని గుర్తు చేస్తుందని భావిస్తారు.\n\n“శత్రుబుద్ధి వినాశాయ” అనే పదాన్ని ఇతరులపై ద్వేషం కోరడంగా కాకుండా, మనలోని ద్వేషం, అసూయ, హానికరమైన ఆలోచనలు తొలగాలని చేసే ప్రార్థనగా అర్థం చేసుకోవచ్చు.',steps:'1. ఇంటి పూజా స్థలాన్ని శుభ్రంగా ఉంచి, స్థిరమైన మరియు అగ్ని ప్రమాదం లేని ప్రదేశంలో దీపాన్ని ఏర్పాటు చేయండి.\n2. మీ కుటుంబ ఆచారానికి అనుగుణంగా నూనె లేదా నెయ్యితో వత్తిని సిద్ధం చేయండి.\n3. భక్తితో దీపాన్ని వెలిగించి, జ్వాలను ప్రశాంతంగా దర్శించండి.\n4. పై శ్లోకాన్ని నెమ్మదిగా, అర్థాన్ని స్మరిస్తూ పఠించండి.\n5. కొద్దిసేపు మౌనంగా ఉండి, ఇంట్లో శాంతి, సద్భావన, జ్ఞానం నిలవాలని ప్రార్థించండి.',benefits:'• అజ్ఞానాంధకారం తొలగించే జ్ఞానానికి ప్రతీక: దీపం వెలుగు మనలో వివేకం, సత్యదృష్టి పెంపొందించుకోవాలని గుర్తు చేస్తుంది.\n• శాంతమైన ప్రార్థనా వాతావరణం: దీపం వెలిగించి కాసేపు ప్రార్థించడం మనసును ఒకచోట నిలిపి, రోజువారీ ఆధ్యాత్మిక సాధనకు ఆరంభం లేదా ముగింపుగా ఉపయోగపడుతుంది.\n• కుటుంబ ఐక్యత: కుటుంబ సభ్యులు కలిసి దీపారాధన చేయడం భక్తి, కృతజ్ఞత, మంచి విలువలను తరతరాలకు పంచుతుంది.\n• శుభసంకల్పం: ఇంటిలో ప్రేమ, సౌహార్దం, సద్బుద్ధి, శ్రేయస్సు నెలకొనాలని మనకు గుర్తుచేస్తుంది.\n• క్రమశిక్షణ: ప్రతిరోజూ ఒక నిర్దిష్ట సమయంలో ప్రార్థించడం మంచి దినచర్యను పెంపొందిస్తుంది.',reflection:'దీపం వెలిగించినప్పుడు మనలో కూడా జ్ఞానం, దయ, సహనం, సద్భావన అనే వెలుగు పెరగాలని సంకల్పించుకుందాం. ఇంటి వెలుగుతో పాటు మన మాటలు, పనులు కూడా ఇతరులకు మేలు కలిగించాలి.',note:'దీపాన్ని తెరలు, కాగితాలు, పిల్లలు మరియు పెంపుడు జంతువులకు అందని స్థిరమైన ప్రదేశంలో ఉంచండి. వెలిగిన దీపాన్ని ఎప్పుడూ పర్యవేక్షణ లేకుండా వదలకండి. నిద్రకు ముందు లేదా బయటకు వెళ్లే ముందు మంటను పూర్తిగా ఆర్పండి. కుటుంబ సంప్రదాయాల్లో శ్లోక పాఠాంతరాలు ఉండవచ్చు; మీకు నేర్పిన పాఠాన్ని అనుసరించవచ్చు.'},
  {id:'nama-japa',title:'Nama Japa',subtitle:'నామ జపం',duration:'5–10 min',steps:'Choose a divine name or mantra meaningful to you. Repeat it with steady attention, using a mala if that is part of your practice.'},
  {id:'surya-prarthana',title:'Surya Prarthana',subtitle:'సూర్య ప్రార్థన · సూర్య నమస్కార శ్లోకం',duration:'2–3 min',when:'ఉదయం, సూర్యోదయం సమీపంలో లేదా మీకు అనుకూలమైన ప్రశాంత సమయంలో',mantra:'జపాకుసుమసంకాశం కాశ్యపేయం మహాద్యుతిమ్ ।\nతమోఽరిం సర్వపాపఘ్నం ప్రణతోఽస్మి దివాకరమ్ ॥',transliteration:'Japā-kusuma-saṅkāśaṃ, Kāśyapeyaṃ mahā-dyutim ।\nTamo’riṃ sarva-pāpa-ghnaṃ, praṇato’smi Divākaram ॥',meaning:'మందార పుష్పంలా అరుణ కాంతితో ప్రకాశించేవాడా, కశ్యప మహర్షి తనయుడా, అపార తేజస్సు కలవాడా, అంధకారాన్ని తొలగించేవాడా, దివాకరా! నీకు నమస్కరిస్తున్నాను అని ఈ శ్లోకం భావం. ఇక్కడ అంధకారం అనేది బాహ్య చీకటితో పాటు అజ్ఞానం, అయోమయం వంటి అంతరంగ చీకటికి కూడా ప్రతీక.',steps:'1. ఉదయం ప్రశాంతమైన, సురక్షితమైన ప్రదేశంలో నిలబడి లేదా కూర్చొని తూర్పు దిశగా మనసును కేంద్రీకరించండి.\n2. శరీరాన్ని సౌకర్యంగా ఉంచి, కొన్ని సహజమైన శ్వాసలు తీసుకోండి.\n3. సూర్య భగవానుని జీవానికి, వెలుగుకు, శక్తికి మూలంగా స్మరిస్తూ ఈ శ్లోకాన్ని పఠించండి.\n4. మీకు తెలిసిన సంప్రదాయం ప్రకారం నమస్కారం లేదా అర్ఘ్యం సమర్పించవచ్చు; ఇది తప్పనిసరి కాదు.\n5. కుటుంబం, సమాజం, సమస్త జీవుల శ్రేయస్సు కోసం కృతజ్ఞతతో ప్రార్థించండి.',benefits:'• కృతజ్ఞతా భావం: సూర్యుని వెలుగు, వేడి, జీవనానికి అవసరమైన శక్తిని స్మరించి ప్రకృతి పట్ల కృతజ్ఞత పెంపొందుతుంది.\n• రోజువారీ క్రమశిక్షణ: ఉదయం ప్రార్థనతో రోజును ప్రారంభించడం స్థిరమైన దినచర్యను అలవాటు చేసుకోవడానికి తోడ్పడుతుంది.\n• ఏకాగ్రత మరియు ప్రశాంతత: శ్లోక పఠనం, ప్రార్థనపై దృష్టి పెట్టడం మనసును కేంద్రీకరించుకునే సాధనగా ఉంటుంది.\n• ఆత్మవిశ్వాసం, ఉత్సాహానికి స్మరణ: సూర్యుని నిరంతర కాంతి, క్రమబద్ధత మనలో ధైర్యం, చైతన్యం, బాధ్యతను గుర్తు చేస్తాయి.\n• ప్రకృతితో అనుబంధం: ఉదయపు సహజ వాతావరణాన్ని గమనించడం ద్వారా ప్రకృతి చక్రాల పట్ల అవగాహన పెరుగుతుంది.',reflection:'ప్రతి ఉదయం కొత్త అవకాశాన్ని అందిస్తుంది. సూర్యుని కాంతిలా మన ఆలోచనలు స్పష్టంగా, మన చర్యలు ధర్మబద్ధంగా, మన జీవనం ఇతరులకు ఉపయోగకరంగా ఉండాలని సంకల్పించుకుందాం.',note:'సూర్యుడిని నేరుగా చూడకండి; సూర్యోదయం సమయంలో కూడా సూర్యుని వైపు కళ్లను నిలిపి చూడడం అవసరం లేదు. కళ్లకు అసౌకర్యం కలిగించే ప్రకాశాన్ని తప్పించండి. అర్ఘ్యం లేదా ఇతర విధానాలు మీ కుటుంబ సంప్రదాయంలో ఉంటే, మీకు నేర్పిన విధానాన్ని అనుసరించండి.'},
  {id:'sandhyavandanam',title:'Sandhyavandanam',subtitle:'సంధ్యావందనం',duration:'As prescribed',steps:'A traditional Vedic daily observance. Follow the procedure taught by your family tradition or qualified teacher.'}
 ]},
 {id:'ahara',title:'Ahara & Jeevana Shaili',telugu:'ఆహార & జీవనశైలి',subtitle:'Mindful food and healthy daily habits',symbol:'🌿',intro:'Small, sustainable habits that support a balanced and mindful lifestyle.',practices:[
  {id:'morning-hydration',title:'Mindful Hydration',subtitle:'ఉదయపు నీటి అలవాటు',duration:'Daily habit',steps:'Drink water according to thirst and your individual needs. There is no need to force excessive amounts.'},
  {id:'balanced-meals',title:'Balanced Meals',subtitle:'సమతుల ఆహారం',duration:'Every meal',steps:'Aim for varied meals with vegetables or fruit, protein-rich foods, whole grains and healthy fats. Adapt choices to your health needs and food preferences.'},
  {id:'mindful-eating',title:'Mindful Eating',subtitle:'ఆహారంపై అవగాహన',duration:'At meals',steps:'Eat at a comfortable pace, notice hunger and fullness cues, and reduce distractions when possible.'},
  {id:'sleep-discipline',title:'Regular Sleep Routine',subtitle:'నిద్ర క్రమశిక్షణ',duration:'Daily habit',steps:'Keep a consistent sleep and wake schedule where possible. Create a calm wind-down routine and allow enough time for rest.'}
 ]}
];
const SADHANA_SELECTION_KEY='tattva-sadhana-selected';
const SADHANA_PROGRESS_KEY='tattva-sadhana-progress';
let sadhanaManageMode=false;
let sadhanaManageSelected=new Set();
function getSadhanaSelected(){try{return new Set(JSON.parse(localStorage.getItem(SADHANA_SELECTION_KEY)||'[]'))}catch(_){return new Set()}}
function getSadhanaProgress(){try{return JSON.parse(localStorage.getItem(SADHANA_PROGRESS_KEY)||'{}')}catch(_){return {}}}
function sadhanaTodayKey(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date())}

const TATTVA_SADHANA_TRANSLATIONS={
 'morning-gratitude':{en:{meaning:'A gratitude practice shifts attention away from what feels missing and towards the gifts and opportunities already present. A clear intention helps turn gratitude into everyday conduct.',steps:'Before beginning the day, sit comfortably and become quiet for a few moments. Recognise that you have been given a new day. Recall three things for which you feel grateful, such as family, friends, health, shelter or an opportunity to begin again. Then choose one quality to practise today, such as patience, kindness, honesty or focus.',practice:'Sit comfortably with relaxed shoulders and take a few natural breaths. Recall three things for which you are grateful. Choose one simple intention for the day and repeat it quietly. Do not force a particular feeling; sincerity is what matters.',reflection:'May my thoughts be clear, my words gentle and my actions beneficial to others.',prayer:'Gratitude to the Divine for this new day. May my thoughts be wholesome, my words kind and my actions devoted to good.',prayerNote:'This is a simple personal gratitude intention, not a traditional mantra.'}},
 'karagre':{en:{meaning:'The verse remembers Lakshmi at the fingertips, Saraswati in the middle of the palms and Govinda at their base. It is traditionally recited while looking at the hands upon waking.',steps:'After waking, bring your palms together or hold them open before you. Look at your hands calmly and recite the verse. Remember that our hands can be used to learn, work honestly, serve and do good. Resolve to use them in ways that are useful and beneficial to others.',reflection:'The verse reminds us to use prosperity wisely, cultivate knowledge and bring honesty and kindness to every action.'}},
 'bhoomi-prarthana':{en:{meaning:'The prayer addresses Bhudevi, the Earth, as the one clothed by the oceans and adorned by mountains. It asks forgiveness before the feet touch the ground.',steps:'After your morning prayer, pause before placing your feet on the ground. Recite the prayer with reverence. Remember that the Earth supports all life and provides food, water and shelter. Then place your feet gently on the ground.',reflection:'Our lives depend on the Earth’s gifts of food, water, air and shelter. Honouring the Earth reminds us to respect nature and use its resources responsibly.'}},
 'surya-namaskara':{en:{meaning:'Surya Namaskara is a sequence of twelve postures coordinated with the breath. Traditionally, it expresses gratitude and reverence to the Sun. Its practice also develops gentle movement, breath coordination and attention.',steps:'Learn one round slowly at first. Keep breathing comfortably and move without strain. If your hands do not reach the floor, bend your knees slightly or use a chair or wall for support. When extending backwards, gently open the chest rather than forcing the lower back.',benefits:'Traditionally, the practice expresses gratitude to the Sun. When adapted to your ability, it can gently move several parts of the body and help practise coordination and body awareness. Benefits vary from person to person.',reflection:'Move without rushing and coordinate each movement with your breath. Attention and comfort matter more than achieving a perfect posture.',note:'Stop if you experience sharp pain, dizziness, breathlessness or discomfort. Seek appropriate professional guidance if you have a medical condition or are unsure whether the sequence is suitable.'}},
 'tadasana':{en:{meaning:'Tadasana is a foundational standing posture for practising steadiness, balance and awareness of alignment.',steps:'Stand with your feet about hip-width apart and distribute your weight evenly. Keep the knees soft and lengthen the spine naturally. Relax the shoulders and look forward. Breathe naturally for 30–45 seconds.',benefits:'Helps practise standing balance and body awareness.',reflection:'Standing steadily does not mean stiffening the body; it means finding balance with ease and attention.',note:'Stand near a wall if balance is difficult. Sit and rest if you feel dizzy.'}},
 'vrikshasana':{en:{meaning:'Vrikshasana is a standing posture used to practise focus, steadiness and balance.',steps:'Begin in Tadasana and use a wall for support if needed. Lift one foot and place it near the ankle or on the lower leg of the other leg. Do not press the foot against the knee joint. Bring your hands together at the chest or hold the wall. Breathe naturally and repeat on the other side.',benefits:'Helps practise balance, concentration and steadiness in the legs.',reflection:'Like a tree that moves with the wind while remaining rooted, we can practise balance amid change.',note:'Use a wall or chair for support. If your knee is uncomfortable, keep the lifted foot lower or choose a simpler standing balance.'}},
 'cat-cow':{en:{meaning:'A gentle movement that coordinates the breath with slow movement of the spine.',steps:'Place your hands below your shoulders and knees below your hips. As you exhale, gently round your back. As you inhale, return to a neutral or slightly open position. Keep the neck comfortable and repeat slowly five times.',benefits:'Encourages awareness of spinal movement and can serve as a gentle warm-up.',reflection:'Listen to your body. The movement can be small; comfort comes first.',note:'Use soft support if your wrists or knees are uncomfortable, or practise small movements while seated. Do not move your neck into pain.'}},
 'balasana':{en:{meaning:'A gentle resting posture used to relax the body and observe the breath.',steps:'Kneel comfortably and move your hips towards your heels. Fold forward and extend your arms, or rest them beside your body. You may place a cushion beneath your forehead. Continue breathing naturally.',benefits:'Can provide a pause during practice and help the body relax.',reflection:'Rest is also part of practice. Respect the pause your body needs.',note:'Avoid this posture if it causes knee pain. Use cushions for support around the hips or ankles.'}},
 'setu-bandha':{en:{meaning:'A controlled posture in which the hips are gently lifted while lying on the back.',steps:'Lie on your back with knees bent and feet hip-width apart on the floor. Keep your arms beside the body. Exhale and gently lift your hips to a comfortable height. Pause briefly, then lower slowly. Keep the neck neutral and do not turn your head while holding the posture.',benefits:'Gently engages the hips, backs of the thighs and trunk.',reflection:'Even a small, controlled movement can be a mindful practice.',note:'Stop if you feel neck or back pain. Do not force the height; work within a comfortable range.'}},
 'shavasana':{en:{meaning:'A finishing posture that allows the body to rest while the breath is observed naturally.',steps:'Lie comfortably on your back with your legs slightly apart. Let your arms rest beside you, palms facing upward. You may close your eyes. Observe the breath without trying to change it. After two to five minutes, slowly roll to one side and sit up.',benefits:'Offers rest after practice and time to notice how the body feels.',reflection:'Use this quiet moment to give the body and mind room to rest.',note:'If lying on your back is uncomfortable, place a cushion beneath your knees or rest on your side.'}},
 'deep-breathing':{te:{steps:'ఒక చేతిని పొట్టపై ఉంచండి. ముక్కు ద్వారా మెల్లగా శ్వాస తీసుకుంటూ పొట్ట సహజంగా విస్తరించనివ్వండి. తరువాత సౌకర్యంగా శ్వాసను బయటకు వదలండి. శ్వాసను బలవంతంగా లోతుగా చేయవద్దు.'}},
 'anulom-vilom':{te:{steps:'సౌకర్యమైన చేతి ముద్రతో ఒక నాసికా రంధ్రం ద్వారా మెల్లగా శ్వాస తీసుకుని, మరొక రంధ్రం ద్వారా వదలండి. తరువాత వైపు మార్చండి. శ్వాస సులభంగా, నిరంతరంగా ఉండాలి. ప్రారంభంలో శ్వాసను బిగపట్టి ఉంచవద్దు.'}},
 'bhramari':{te:{steps:'సౌకర్యంగా మెల్లగా శ్వాస తీసుకోండి. శ్వాసను బయటకు వదులుతూ మృదువైన హమ్మింగ్ ధ్వని చేయండి. ధ్వని తక్కువగా ఉంచండి; అసౌకర్యం కలిగితే ఆపండి.'}},
 'breath-awareness':{te:{steps:'సౌకర్యంగా కూర్చొని సహజంగా జరిగే శ్వాసను గమనించండి. ఆలోచనలు వచ్చినప్పుడు వాటిని తీర్పు లేకుండా గుర్తించి, మెల్లగా మళ్లీ శ్వాసపై దృష్టి పెట్టండి.'}},
 'mantra-meditation':{te:{steps:'మీ సంప్రదాయానికి పరిచయమైన మంత్రాన్ని ఎంచుకోండి. దాని ధ్వని, అర్థంపై దృష్టి ఉంచుతూ ప్రశాంతంగా మౌనంగా లేదా మృదువుగా పునరావృతం చేయండి.'}},
 'loving-kindness':{te:{steps:'ప్రశాంతంగా కూర్చొని ముందుగా మీకు, తరువాత కుటుంబ సభ్యులకు, స్నేహితులకు, చివరగా సమస్త జీవులకు శ్రేయస్సు కలగాలని హృదయపూర్వకంగా కోరుకోండి.'}},
 'nama-japa':{te:{steps:'మీకు అర్థవంతమైన దైవనామం లేదా మంత్రాన్ని ఎంచుకోండి. శ్రద్ధను నిలిపి దానిని పునరావృతం చేయండి. మీ సాధనలో భాగమైతే జపమాలను ఉపయోగించవచ్చు.'}},
 'sandhyavandanam':{te:{steps:'ఇది సంప్రదాయ వైదిక నిత్యకర్మ. మీ కుటుంబ సంప్రదాయం లేదా అర్హత కలిగిన గురువు నేర్పిన విధానాన్ని అనుసరించండి.'}},
 'morning-hydration':{te:{steps:'దాహం మరియు మీ వ్యక్తిగత అవసరాలకు అనుగుణంగా నీరు త్రాగండి. అవసరానికి మించి బలవంతంగా ఎక్కువ నీరు త్రాగాల్సిన అవసరం లేదు.'}},
 'balanced-meals':{te:{steps:'కూరగాయలు లేదా పండ్లు, ప్రోటీన్ అందించే ఆహారాలు, సంపూర్ణ ధాన్యాలు మరియు ఆరోగ్యకరమైన కొవ్వులతో కూడిన వైవిధ్యమైన భోజనం తీసుకోవడానికి ప్రయత్నించండి. మీ ఆరోగ్య అవసరాలు, ఆహార అభిరుచులకు అనుగుణంగా ఎంపిక చేసుకోండి.'}},
 'mindful-eating':{te:{steps:'సౌకర్యమైన వేగంతో భోజనం చేయండి. ఆకలి, తృప్తి సంకేతాలను గమనించండి. సాధ్యమైనప్పుడు భోజన సమయంలో దృష్టి మరల్చే అంశాలను తగ్గించండి.'}},
 'sleep-discipline':{te:{steps:'సాధ్యమైనంతవరకు ప్రతిరోజూ ఒకే సమయానికి నిద్రపోయి, మేల్కొనే అలవాటు ఉంచుకోండి. నిద్రకు ముందు ప్రశాంతమైన దినచర్యను ఏర్పరచుకుని, తగినంత విశ్రాంతికి సమయం కేటాయించండి.'}},
 'deepa-aradhana':{en:{when:'Morning or evening, when lighting the lamp at your home worship space',meaning:'This prayer honours the flame as a symbol of auspiciousness, wellbeing and prosperity. The light is understood as a reminder of the Divine presence and of wisdom that dispels inner darkness. The phrase about removing hostile thoughts can also be understood as a prayer to overcome hatred, envy and harmful thoughts within ourselves.',steps:'1. Keep the home worship area clean and place the lamp on a stable, fire-safe surface.\n2. Prepare the wick with oil or ghee according to your family practice.\n3. Light the lamp reverently and gaze at the flame calmly.\n4. Recite the verse slowly, remembering its meaning.\n5. Sit quietly for a moment and pray for peace, goodwill and wisdom in the home.',benefits:'The lamp reminds us to cultivate wisdom and clear understanding. A quiet moment of prayer can help gather attention and provide a meaningful beginning or close to the day. Worship together can also help families share devotion, gratitude and good values.',reflection:'As the lamp is lit, may the light of wisdom, kindness, patience and goodwill grow within us. May our words and actions, like the light in our home, bring benefit to others.',note:'Keep the lamp on a stable surface away from curtains, paper, children and pets. Never leave a burning lamp unattended. Extinguish the flame fully before sleeping or leaving home.'}},
 'surya-prarthana':{en:{when:'In the morning, near sunrise or at another quiet time convenient to you',meaning:'The verse salutes the radiant Sun, compared to the red hibiscus, the son of Kashyapa and the dispeller of darkness. Darkness can also symbolise inner confusion and ignorance.',steps:'1. In the morning, stand or sit in a safe, comfortable place and turn your attention eastward if convenient.\n2. Relax and take a few natural breaths.\n3. Recite the verse while remembering the Sun as a source of light, energy and life.\n4. You may offer a respectful salutation or water according to your family custom; this is optional.\n5. Offer a prayer of gratitude for the wellbeing of your family, community and all living beings.',benefits:'Remembering sunlight and the energy that supports life can nurture gratitude towards nature. A regular morning prayer can support a steady daily rhythm. Recitation and quiet attention offer a simple way to gather the mind and reconnect with the natural cycles of the day.',reflection:'Each morning brings a new opportunity. May our thoughts be clear, our actions guided by dharma and our lives useful to others, like the light of the Sun.',note:'Do not look directly at the Sun, including at sunrise. Avoid bright light that causes discomfort. Follow your family tradition for offerings or other observances.'}},
};
Object.assign(TATTVA_SADHANA_TRANSLATIONS['morning-gratitude'].en,{when:'After waking and before beginning the day'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['karagre'].en,{when:'Immediately after waking, before getting out of bed, while looking at your palms',note:'“Karamule tu Govindah” is a widely recited traditional reading. Some families recite the variant “Sthita Gauri”. Follow the version taught in your family tradition.'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['bhoomi-prarthana'].en,{when:'Before placing your feet on the ground',note:'This verse is traditionally recited to express reverence and gratitude to Bhudevi. Minor variations in wording or pronunciation may be followed according to family tradition.'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['surya-namaskara'].en,{when:'In the morning or at another convenient time; traditionally practised on an empty stomach'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['tadasana'].en,{when:'At the beginning of a standing practice'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['vrikshasana'].en,{when:'After Tadasana'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['cat-cow'].en,{when:'When comfortably positioned on hands and knees on a mat'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['balasana'].en,{when:'When you need a resting pause during practice'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['setu-bandha'].en,{when:'During a practice performed lying on the back'});
Object.assign(TATTVA_SADHANA_TRANSLATIONS['shavasana'].en,{when:'At the end of yoga practice'});
TATTVA_SADHANA_TRANSLATIONS['morning-gratitude'].te={...(TATTVA_SADHANA_TRANSLATIONS['morning-gratitude'].te||{}),subtitle:'ఉదయ కృతజ్ఞత',when:'నిద్రలేచిన తర్వాత, రోజు పనులు ప్రారంభించే ముందు'};
TATTVA_SADHANA_TRANSLATIONS.karagre.te={...(TATTVA_SADHANA_TRANSLATIONS.karagre.te||{}),subtitle:'కరాగ్రే వసతే లక్ష్మీ'};
TATTVA_SADHANA_TRANSLATIONS['bhoomi-prarthana'].te={...(TATTVA_SADHANA_TRANSLATIONS['bhoomi-prarthana'].te||{}),subtitle:'భూమి ప్రార్థన'};
TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].te={...(TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].te||{}),subtitle:'మైత్రీ భావన'};
TATTVA_SADHANA_TRANSLATIONS['surya-namaskara'].en={...(TATTVA_SADHANA_TRANSLATIONS['surya-namaskara'].en||{}),subtitle:'Sun Salutation'};
TATTVA_SADHANA_TRANSLATIONS.tadasana.en={...(TATTVA_SADHANA_TRANSLATIONS.tadasana.en||{}),subtitle:'Mountain Pose'};
TATTVA_SADHANA_TRANSLATIONS.vrikshasana.en={...(TATTVA_SADHANA_TRANSLATIONS.vrikshasana.en||{}),subtitle:'Tree Pose'};
TATTVA_SADHANA_TRANSLATIONS['cat-cow'].en={...(TATTVA_SADHANA_TRANSLATIONS['cat-cow'].en||{}),subtitle:'Cat–Cow'};
TATTVA_SADHANA_TRANSLATIONS.balasana.en={...(TATTVA_SADHANA_TRANSLATIONS.balasana.en||{}),subtitle:'Child’s Pose'};
TATTVA_SADHANA_TRANSLATIONS['setu-bandha'].en={...(TATTVA_SADHANA_TRANSLATIONS['setu-bandha'].en||{}),subtitle:'Bridge Pose'};
TATTVA_SADHANA_TRANSLATIONS.shavasana.en={...(TATTVA_SADHANA_TRANSLATIONS.shavasana.en||{}),subtitle:'Relaxation Pose'};
TATTVA_SADHANA_TRANSLATIONS['deep-breathing'].en={...(TATTVA_SADHANA_TRANSLATIONS['deep-breathing'].en||{}),subtitle:'Diaphragmatic Breathing'};
TATTVA_SADHANA_TRANSLATIONS['anulom-vilom'].en={...(TATTVA_SADHANA_TRANSLATIONS['anulom-vilom'].en||{}),subtitle:'Alternate-Nostril Breathing'};
TATTVA_SADHANA_TRANSLATIONS.bhramari.en={...(TATTVA_SADHANA_TRANSLATIONS.bhramari.en||{}),subtitle:'Humming Bee Breath'};
TATTVA_SADHANA_TRANSLATIONS['breath-awareness'].en={...(TATTVA_SADHANA_TRANSLATIONS['breath-awareness'].en||{}),subtitle:'Breath Awareness'};
TATTVA_SADHANA_TRANSLATIONS['mantra-meditation'].en={...(TATTVA_SADHANA_TRANSLATIONS['mantra-meditation'].en||{}),subtitle:'Mantra Meditation'};
TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].en={...(TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].en||{}),subtitle:'Cultivating goodwill'};
TATTVA_SADHANA_TRANSLATIONS['deepa-aradhana'].en={...(TATTVA_SADHANA_TRANSLATIONS['deepa-aradhana'].en||{}),subtitle:'Lamp worship and prayer'};
TATTVA_SADHANA_TRANSLATIONS['nama-japa'].en={...(TATTVA_SADHANA_TRANSLATIONS['nama-japa'].en||{}),subtitle:'Repetition of the Divine Name'};
TATTVA_SADHANA_TRANSLATIONS['surya-prarthana'].en={...(TATTVA_SADHANA_TRANSLATIONS['surya-prarthana'].en||{}),subtitle:'Prayer to the Sun'};
TATTVA_SADHANA_TRANSLATIONS.sandhyavandanam.en={...(TATTVA_SADHANA_TRANSLATIONS.sandhyavandanam.en||{}),subtitle:'Sandhya Vandanam'};
TATTVA_SADHANA_TRANSLATIONS['morning-hydration'].en={...(TATTVA_SADHANA_TRANSLATIONS['morning-hydration'].en||{}),subtitle:'Mindful hydration'};
TATTVA_SADHANA_TRANSLATIONS['balanced-meals'].en={...(TATTVA_SADHANA_TRANSLATIONS['balanced-meals'].en||{}),subtitle:'Balanced meals'};
TATTVA_SADHANA_TRANSLATIONS['mindful-eating'].en={...(TATTVA_SADHANA_TRANSLATIONS['mindful-eating'].en||{}),subtitle:'Mindful eating'};
TATTVA_SADHANA_TRANSLATIONS['sleep-discipline'].en={...(TATTVA_SADHANA_TRANSLATIONS['sleep-discipline'].en||{}),subtitle:'A regular sleep routine'};
TATTVA_SADHANA_TRANSLATIONS['morning-gratitude'].te={...(TATTVA_SADHANA_TRANSLATIONS['morning-gratitude'].te||{}),title:'ఉదయ కృతజ్ఞత'};
TATTVA_SADHANA_TRANSLATIONS['karagre'].te={...(TATTVA_SADHANA_TRANSLATIONS['karagre'].te||{}),title:'కరాగ్రే వసతే లక్ష్మీ'};
TATTVA_SADHANA_TRANSLATIONS['bhoomi-prarthana'].te={...(TATTVA_SADHANA_TRANSLATIONS['bhoomi-prarthana'].te||{}),title:'భూమి ప్రార్థన'};
TATTVA_SADHANA_TRANSLATIONS['surya-namaskara'].te={...(TATTVA_SADHANA_TRANSLATIONS['surya-namaskara'].te||{}),title:'సూర్య నమస్కారం'};
TATTVA_SADHANA_TRANSLATIONS['tadasana'].te={...(TATTVA_SADHANA_TRANSLATIONS['tadasana'].te||{}),title:'తాడాసనం'};
TATTVA_SADHANA_TRANSLATIONS['vrikshasana'].te={...(TATTVA_SADHANA_TRANSLATIONS['vrikshasana'].te||{}),title:'వృక్షాసనం'};
TATTVA_SADHANA_TRANSLATIONS['cat-cow'].te={...(TATTVA_SADHANA_TRANSLATIONS['cat-cow'].te||{}),title:'మార్జారాసనం–బితిలాసనం'};
TATTVA_SADHANA_TRANSLATIONS['balasana'].te={...(TATTVA_SADHANA_TRANSLATIONS['balasana'].te||{}),title:'బాలాసనం'};
TATTVA_SADHANA_TRANSLATIONS['setu-bandha'].te={...(TATTVA_SADHANA_TRANSLATIONS['setu-bandha'].te||{}),title:'సేతుబంధాసనం'};
TATTVA_SADHANA_TRANSLATIONS['shavasana'].te={...(TATTVA_SADHANA_TRANSLATIONS['shavasana'].te||{}),title:'శవాసనం'};
TATTVA_SADHANA_TRANSLATIONS['deep-breathing'].te={...(TATTVA_SADHANA_TRANSLATIONS['deep-breathing'].te||{}),title:'ఉదర శ్వాస'};
TATTVA_SADHANA_TRANSLATIONS['anulom-vilom'].te={...(TATTVA_SADHANA_TRANSLATIONS['anulom-vilom'].te||{}),title:'అనులోమ విలోమం'};
TATTVA_SADHANA_TRANSLATIONS['bhramari'].te={...(TATTVA_SADHANA_TRANSLATIONS['bhramari'].te||{}),title:'భ్రమరి'};
TATTVA_SADHANA_TRANSLATIONS['breath-awareness'].te={...(TATTVA_SADHANA_TRANSLATIONS['breath-awareness'].te||{}),title:'శ్వాసపై అవగాహన'};
TATTVA_SADHANA_TRANSLATIONS['mantra-meditation'].te={...(TATTVA_SADHANA_TRANSLATIONS['mantra-meditation'].te||{}),title:'మంత్ర ధ్యానం'};
TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].te={...(TATTVA_SADHANA_TRANSLATIONS['loving-kindness'].te||{}),title:'మైత్రీ భావన'};
TATTVA_SADHANA_TRANSLATIONS['deepa-aradhana'].te={...(TATTVA_SADHANA_TRANSLATIONS['deepa-aradhana'].te||{}),title:'దీపారాధన'};
TATTVA_SADHANA_TRANSLATIONS['nama-japa'].te={...(TATTVA_SADHANA_TRANSLATIONS['nama-japa'].te||{}),title:'నామ జపం'};
TATTVA_SADHANA_TRANSLATIONS['surya-prarthana'].te={...(TATTVA_SADHANA_TRANSLATIONS['surya-prarthana'].te||{}),title:'సూర్య ప్రార్థన'};
TATTVA_SADHANA_TRANSLATIONS['sandhyavandanam'].te={...(TATTVA_SADHANA_TRANSLATIONS['sandhyavandanam'].te||{}),title:'సంధ్యావందనం'};
TATTVA_SADHANA_TRANSLATIONS['morning-hydration'].te={...(TATTVA_SADHANA_TRANSLATIONS['morning-hydration'].te||{}),title:'అవగాహనతో నీరు త్రాగడం'};
TATTVA_SADHANA_TRANSLATIONS['balanced-meals'].te={...(TATTVA_SADHANA_TRANSLATIONS['balanced-meals'].te||{}),title:'సమతుల ఆహారం'};
TATTVA_SADHANA_TRANSLATIONS['mindful-eating'].te={...(TATTVA_SADHANA_TRANSLATIONS['mindful-eating'].te||{}),title:'అవగాహనతో భోజనం'};
TATTVA_SADHANA_TRANSLATIONS['sleep-discipline'].te={...(TATTVA_SADHANA_TRANSLATIONS['sleep-discipline'].te||{}),title:'క్రమబద్ధమైన నిద్ర'};
const TATTVA_SURYA_SEQUENCE_EN=[
 ['Keep the breath natural.','Stand upright on the mat with your feet close together or at a comfortable distance. Bring your palms together in prayer at the chest and relax your shoulders.'],
 ['Inhale.','Raise your arms beside your ears and gently open the chest. Do not force a bend from the lower back.'],
 ['Exhale.','Fold forward slowly from the hips. Bend your knees if needed and rest your hands on your thighs, shins or the floor. Do not pull your head down.'],
 ['Inhale.','Step your right leg back and lower the knee. Keep the left knee above the ankle and look forward comfortably without forcing the neck back.'],
 ['Exhale as you step the other leg back.','Step your left leg back into a plank position. Aim for a straight line from head to heels, or lower your knees for support.'],
 ['Exhale comfortably.','Lower your knees to the floor, then gently lower your chest and chin or forehead. Keep the hips slightly raised. If uncomfortable, rest in Child’s Pose instead.'],
 ['Inhale.','Lie comfortably on your abdomen with your palms beside the chest. Gently lift the chest; keep the elbows bent if needed, shoulders away from the ears and neck neutral.'],
 ['Exhale.','Press through your palms and feet to lift the hips up and back. Your heels need not touch the floor; bend your knees and lengthen the spine.'],
 ['Inhale.','Bring your right foot forward between your hands. Lower the left knee and adjust so the front knee stays above the ankle. Use your hands to help the foot forward if needed.'],
 ['Exhale.','Bring your left foot forward beside the right. Bend your knees if needed and rest comfortably in the forward fold.'],
 ['Inhale.','Bend your knees slightly and rise slowly, taking your arms overhead. Gently open the chest without arching the back excessively.'],
 ['Exhale and bring your palms together.','Stand upright and bring your palms together at the chest. Take a few natural breaths and notice how you feel. In the next round, change the leading leg in postures 4 and 9.']
];
function sadhanaSequenceText(index,field,original){
 const english=TATTVA_SURYA_SEQUENCE_EN[index]?.[field==='breath'?'0':'1'];
 return window.TattvaLanguage.resolveContent({te:original,en:typeof english==='string'?english:null,hybrid:original},getContentLanguage());
}
function sadhanaProfileValue(source,translations,language){
 const text=typeof source==='string'?source:null;
 const translated=translations&&typeof translations[language]==='string'&&translations[language].trim()?translations[language]:null;
 if(translated!==null)return translated;
 if(language==='hybrid')return text;
 if(text===null)return null;
 const containsTelugu=/[\u0C00-\u0C7F]/.test(text);
 if(language==='te'&&containsTelugu)return text;
 if(language==='en'&&!containsTelugu)return text;
 return null;
}
function sadhanaLocalized(practice,field){
 const language=getContentLanguage(),source=practice?.[field];
 if(field==='mantra'||field==='transliteration')return typeof source==='string'?source:null;
 const translations=TATTVA_SADHANA_TRANSLATIONS[practice?.id]||{};
 const record={
  te:sadhanaProfileValue(source,translations.te?.[field]!==undefined?{te:translations.te[field]}:null,'te'),
  en:sadhanaProfileValue(source,translations.en?.[field]!==undefined?{en:translations.en[field]}:null,'en'),
  hybrid:typeof source==='string'?source:null
 };
 return window.TattvaLanguage.resolveContent(record,language);
}
function sadhanaGroupLocalized(group,field){
 const record=sadhanaGroupLocalizedForAudit(group,field);
 return window.TattvaLanguage.resolveContent(record,getContentLanguage());
}
function sadhanaUiText(te,en,hybrid=en){
 return window.TattvaLanguage.resolveContent({te,en,hybrid},getContentLanguage())||'';
}
function sadhanaGroupName(group){
 return sadhanaUiText(group.telugu,group.title,group.title);
}
function sadhanaSequenceName(step){
 const name=step?.name||'';
 const parts=name.split('·');
 return window.TattvaLanguage.resolveContent({te:parts.length>1?parts.slice(1).join('·').trim():null,en:parts[0]?.trim()||null,hybrid:name},getContentLanguage());
}
function auditSadhanaLocalization(){
 const profiles=['te','en','hybrid'];
 const fields=['title','subtitle','when','meaning','steps','practice','benefits','reflection','prayer','prayerNote','note'];
 const missing=[];
 sadhanaGroups.forEach(group=>{
  const intro=sadhanaGroupLocalizedForAudit(group,'intro');
  profiles.forEach(profile=>{if(!intro[profile])missing.push({id:group.id,field:'intro',profile});});
  group.practices.forEach(practice=>{
   fields.filter(field=>Object.prototype.hasOwnProperty.call(practice,field)).forEach(field=>{
    const translations=TATTVA_SADHANA_TRANSLATIONS[practice.id]||{};
    const source=practice[field];
    profiles.forEach(profile=>{
     const value=profile==='hybrid'?source:sadhanaProfileValue(source,translations[profile]?.[field]!==undefined?{[profile]:translations[profile][field]}:null,profile);
     if(typeof value!=='string'||!value.trim())missing.push({id:practice.id,field,profile});
    });
   });
  });
  group.practices.forEach(practice=>{
   if(Array.isArray(practice.sequence)){
    practice.sequence.forEach((step,index)=>{
     const name=step.name||'',parts=name.split('·');
     const records={
      name:{te:parts.length>1?parts.slice(1).join('·').trim():null,en:parts[0]?.trim()||null,hybrid:name},
      breath:{te:step.breath||null,en:TATTVA_SURYA_SEQUENCE_EN[index]?.[0]||null,hybrid:step.breath||null},
      instruction:{te:step.instruction||null,en:TATTVA_SURYA_SEQUENCE_EN[index]?.[1]||null,hybrid:step.instruction||null}
     };
     Object.entries(records).forEach(([field,record])=>profiles.forEach(profile=>{
      if(typeof record[profile]!=='string'||!record[profile].trim())missing.push({id:practice.id,field:'sequence.'+index+'.'+field,profile});
     }));
    });
   }
  });
 });
 return {valid:missing.length===0,profiles,groups:sadhanaGroups.length,practices:sadhanaGroups.reduce((n,g)=>n+g.practices.length,0),missingCount:missing.length,missing};
}
function sadhanaGroupLocalizedForAudit(group,field){
 const languageValues={
  pratah:{en:{intro:'Pratah Sadhana is a simple, structured way to begin the day with calm, remembrance, gratitude and a good intention. Traditionally, Brahma Muhurta is considered suitable for prayer, meditation and study, but there is no need to force an early wake-up. Practise at a time that supports your health and sleep. Begin with gratitude, remember the Karagre verse and offer respect to the Earth. These are not rigid rules; follow them with devotion in a way that suits your family tradition and daily life.'}},
  yoga:{en:{intro:'A collection of gentle yoga practices to support mobility, steadiness and body awareness. Work within your ability, keep breathing naturally and never force a posture. Learn Surya Namaskara gradually and use easier variations when needed.'}},
  pranayama:{te:{intro:'శ్వాసను సౌకర్యంగా, సహజంగా గమనిస్తూ చేసే సరళమైన ప్రాణాయామ అభ్యాసాలు. శ్వాసను బలవంతం చేయవద్దు, బిగపట్టి ఉంచవద్దు. తల తిరిగితే లేదా అసౌకర్యం కలిగితే వెంటనే ఆపండి.'}},
  dhyana:{te:{intro:'ఏకాగ్రత, అంతరంగ ప్రశాంతతను పెంపొందించుకునే సరళమైన ధ్యాన పద్ధతులు. ప్రారంభంలో కొద్దిసేపు మాత్రమే సాధన చేయండి. మనసును బలవంతంగా ఆలోచనలులేని స్థితిలో ఉంచాల్సిన అవసరం లేదు; దృష్టి చెదిరినప్పుడు మెల్లగా తిరిగి సాధనపైకి తీసుకురండి.'}},
  'nitya-karma':{te:{intro:'మీ కుటుంబ మరియు ఆధ్యాత్మిక సంప్రదాయాలకు అనుగుణంగా నిత్య ప్రార్థనలు, భక్తి ఆచరణలను ఎంచుకోండి. కొన్ని వైదిక ఆచారాలకు నిర్దిష్ట సంప్రదాయ నియమాలు ఉంటాయి.'}},
  ahara:{te:{intro:'సమతుల్యమైన, అవగాహనతో కూడిన జీవనశైలికి తోడ్పడే చిన్న, స్థిరమైన అలవాట్లు.'}}
 };
 const source=group?.[field],profiles=['te','en','hybrid'],record={hybrid:typeof source==='string'?source:null};
 profiles.slice(0,2).forEach(profile=>record[profile]=sadhanaProfileValue(source,languageValues[group.id]?.[profile]?.[field]!==undefined?{[profile]:languageValues[group.id][profile][field]}:null,profile));
 return record;
}
window.TattvaSadhanaLocalizationAudit=auditSadhanaLocalization;

function renderSadhanaHome(){
 currentRoute={type:'sadhana'};setNavigation('library');
 sadhanaManageMode=false;sadhanaManageSelected.clear();
 const count=getSadhanaSelected().size;
 const eyebrow=sadhanaUiText('తత్త్వ · నిత్య సాధన','TATTVA · DAILY PRACTICE','TATTVA · DAILY PRACTICE');
 const title=sadhanaUiText('నిత్య సాధన','Daily Sadhana','Daily Sadhana');
 const intro=sadhanaUiText('Build a daily rhythm for body, mind and spirit.','Build a daily rhythm for body, mind and spirit.','Build a daily rhythm for body, mind and spirit.');
 const about=sadhanaUiText('నిత్య సాధన గురించి','About Daily Sadhana','About Daily Sadhana');
 const aboutText=sadhanaUiText('శరీరం, మనస్సు, ఆత్మకు తోడ్పడే సరళమైన సాధనలతో స్థిరమైన వ్యక్తిగత దినచర్యను ఏర్పరచుకోండి. మీ రోజుకు అనుకూలమైన సాధనలను ఎంచుకుని మీ నిత్య క్రమంలో చేర్చుకోండి.','Build a steady personal rhythm through simple practices for body, mind and spirit. Choose the practices that suit your day and add them to your own routine.','Build a steady personal rhythm through simple practices for body, mind and spirit. Choose the practices that suit your day and add them to your own routine.');
 const myTitle=sadhanaUiText('నా నిత్య సాధన','My Daily Sadhana','My Daily Sadhana');
 const myCount=sadhanaUiText(count+' సాధనలు మీ వ్యక్తిగత దినచర్యలో ఉన్నాయి',count+' practices in your personal routine',count+' practices in your personal routine');
 const explore=sadhanaUiText('సాధనలను అన్వేషించండి','EXPLORE PRACTICES','EXPLORE PRACTICES');
 const choose=sadhanaUiText('మీ మార్గాన్ని ఎంచుకోండి','Choose your path','Choose your path');
 main.innerHTML='<section class="inner-page sadhana-page"><div class="pooja-reader-heading sadhana-home-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1><p>'+intro+'</p></header><details class="sadhana-info"><summary aria-label="'+about+'" title="'+about+'">ⓘ</summary><div class="sadhana-info-content"><strong>'+about+'</strong><p>'+aboutText+'</p></div></details></div><button type="button" class="my-sadhana-card" data-open-my-sadhana><span class="my-sadhana-icon">✓</span><span><strong>'+myTitle+'</strong><small>'+myCount+'</small></span><span class="entry-arrow">›</span></button><div class="sadhana-section-title"><span class="eyebrow">'+explore+'</span><h2>'+choose+'</h2></div><div class="sadhana-category-list">'+sadhanaGroups.map(group=>'<button type="button" class="sadhana-category-card" data-sadhana-category="'+group.id+'"><span class="sadhana-category-symbol">'+TattvaIcons.renderSymbol(group.symbol)+'</span><span class="sadhana-category-copy"><strong>'+sadhanaGroupName(group)+'</strong><small>'+sadhanaUiText(group.telugu,group.subtitle,group.telugu+' · '+group.subtitle)+'</small><em>'+group.practices.length+' '+sadhanaUiText('సాధనలు','practices','practices')+'</em></span><span class="entry-arrow">›</span></button>').join('')+'</div></section>';
}
function renderSadhanaCategory(id){
 const group=sadhanaGroups.find(item=>item.id===id);if(!group)return renderSadhanaHome();
 currentRoute={type:'sadhana-category',id};setNavigation('library');
 const selected=getSadhanaSelected();
 const eyebrow=sadhanaUiText('నిత్య సాధన','DAILY SADHANA','DAILY SADHANA');
 const infoLabel=sadhanaUiText('ఈ విభాగం గురించి','About this section','About this section');
 const infoControl=id==='pratah'
  ? '<button type="button" class="sadhana-info-open" data-sadhana-info="pratah" aria-label="'+infoLabel+'" title="'+infoLabel+'">ⓘ</button>'
  : '<details class="sadhana-info"><summary aria-label="'+infoLabel+'" title="'+infoLabel+'">ⓘ</summary><div class="sadhana-info-content"><strong>'+infoLabel+'</strong><p>'+sadhanaGroupLocalized(group,'intro')+'</p></div></details>';
 const safety=sadhanaUiText('మీ శారీరక సౌకర్యానికి అనుగుణంగా సాధన చేయండి. నొప్పి, తల తిరగడం లేదా శ్వాస తీసుకోవడంలో ఇబ్బంది కలిగితే వెంటనే ఆపండి. అవసరమైతే అర్హత కలిగిన నిపుణుల మార్గదర్శకత్వం తీసుకోండి.','Practise within your physical comfort. Stop if you experience pain, dizziness or difficulty breathing. Seek guidance from a qualified professional when needed.','మీ శారీరక సౌకర్యానికి అనుగుణంగా సాధన చేయండి. నొప్పి, తల తిరగడం లేదా శ్వాస తీసుకోవడంలో ఇబ్బంది కలిగితే వెంటనే ఆపండి. అవసరమైతే అర్హత కలిగిన నిపుణుల మార్గదర్శకత్వం తీసుకోండి.');
 main.innerHTML='<section class="inner-page sadhana-page"><div class="pooja-reader-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+eyebrow+'</p><h1>'+sadhanaGroupName(group)+'</h1><p>'+sadhanaUiText(group.telugu,group.subtitle,group.telugu+' · '+group.subtitle)+'</p></header>'+infoControl+'</div><div class="sadhana-practice-list">'+group.practices.map(p=>'<article class="sadhana-practice-row" data-sadhana-open="'+p.id+'"><button type="button" class="sadhana-practice-open"><span class="sadhana-practice-symbol">◦</span><span class="sadhana-practice-copy"><strong>'+sadhanaLocalized(p,'title')+'</strong><small>'+sadhanaLocalized(p,'subtitle')+'</small><em>'+p.duration+' · '+sadhanaUiText('వివరాలు చదవండి','Read guide','Read guide')+'</em></span><span class="sadhana-practice-arrow">›</span></button><button type="button" class="sadhana-add-button '+(selected.has(p.id)?'is-added':'')+'" data-sadhana-toggle="'+p.id+'" aria-label="'+(selected.has(p.id)?sadhanaUiText('నా నిత్య సాధన నుంచి తొలగించండి','Remove from My Daily Sadhana','Remove from My Daily Sadhana'):sadhanaUiText('నా నిత్య సాధనలో చేర్చండి','Add to My Daily Sadhana','Add to My Daily Sadhana'))+'">'+(selected.has(p.id)?'✓':'＋')+'</button></article>').join('')+'</div><p class="sadhana-safety-note">'+safety+'</p></section>';
}
function renderSadhanaInfoPage(id){
 if(id!=='pratah')return renderSadhanaHome();
 currentRoute={type:'sadhana-info',id};setNavigation('library');
 const pointsTe=[
  ['ప్రాతః అంటే ఉదయం; సాధన అంటే ఆధ్యాత్మిక అభ్యాసం.','మనసును ప్రశాంతంగా, ఆలోచనలను స్వచ్ఛంగా ఉంచుకునే మార్గం.'],
  ['రోజును దైవస్మరణతో ప్రారంభించండి.','నిద్రలేవగానే ఫోన్ లేదా రోజువారీ పనుల గురించి ఆలోచించకుండా, కొన్ని క్షణాలు ప్రశాంతంగా ఉండండి.'],
  ['కృతజ్ఞతతో రోజును ఆహ్వానించండి.','మనకు లభించిన జీవితం, ఆరోగ్యం, కుటుంబం, అవకాశాలను గుర్తుచేసుకుని కృతజ్ఞతతో ఉండండి.'],
  ['కరాగ్రే శ్లోకాన్ని స్మరించండి.','సంపదను సద్వినియోగం చేసుకోవాలని, జ్ఞానాన్ని పెంపొందించుకోవాలని, ప్రతి పనిని నిజాయితీతో చేయాలని సంకల్పించండి.'],
  ['భూమాతకు నమస్కరించండి.','మనకు ఆహారం, నీరు, గాలి, ఆశ్రయం అందించే ప్రకృతిని గౌరవించండి. వనరులను బాధ్యతతో వినియోగించండి.'],
  ['బ్రహ్మ ముహూర్తం సాధనకు అనుకూలమైన సమయంగా సంప్రదాయంలో భావిస్తారు.','అయితే ఆ సమయానికే పరిమితం కావాల్సిన అవసరం లేదు. మీ ఆరోగ్యం, నిద్ర, దైనందిన జీవితానికి అనుగుణంగా సాధన చేయండి.'],
  ['చిన్న సాధనైనా శ్రద్ధతో చేయండి.','ప్రతిరోజూ కొద్దిసేపు కేటాయించడం ద్వారా ప్రశాంతత, క్రమశిక్షణ, భక్తి క్రమంగా జీవితంలో భాగమవుతాయి.']
 ];
 const pointsEn=[
  ['Pratah means morning; sadhana is a disciplined spiritual practice.','It is a way to cultivate calmness and clarity in the mind.'],
  ['Begin the day with remembrance.','After waking, pause for a few quiet moments before turning to your phone or the tasks ahead.'],
  ['Welcome the day with gratitude.','Remember the life, health, family and opportunities you have received, and meet the day with appreciation.'],
  ['Remember the Karagre verse.','Resolve to use prosperity wisely, cultivate knowledge and act with honesty in all that you do.'],
  ['Offer respect to the Earth.','Honour the natural world that provides food, water, air and shelter, and use its resources responsibly.'],
  ['Tradition considers Brahma Muhurta a favourable time for practice.','You do not have to restrict your practice to that time. Choose a time that respects your health, sleep and daily responsibilities.'],
  ['Practise with attention, even for a short time.','A few mindful moments each day can gradually make calmness, discipline and devotion part of everyday life.']
 ];
 const language=getContentLanguage();
 const points=language==='en'?pointsEn:pointsTe;
 const sankalpam=sadhanaUiText('నా ఆలోచనలు స్వచ్ఛంగా ఉండాలి, నా మాటలు మధురంగా ఉండాలి, నా చేతల వల్ల ఇతరులకు మేలు జరగాలి.','May my thoughts be clear, my words be kind and my actions bring benefit to others.','నా ఆలోచనలు స్వచ్ఛంగా ఉండాలి, నా మాటలు మధురంగా ఉండాలి, నా చేతల వల్ల ఇతరులకు మేలు జరగాలి.');
 const note=sadhanaUiText('ప్రతి ఉదయం ఒక కొత్త అవకాశం. దానిని మంచి ఆలోచనతో, మంచి సంకల్పంతో ప్రారంభించండి.','Each morning is a new opportunity. Begin it with a good thought and a sincere intention.','ప్రతి ఉదయం ఒక కొత్త అవకాశం. దానిని మంచి ఆలోచనతో, మంచి సంకల్పంతో ప్రారంభించండి.');
 const eyebrow=sadhanaUiText('నిత్య సాధన · సమాచారం','DAILY SADHANA · INFORMATION','DAILY SADHANA · INFORMATION');
 const title=sadhanaUiText('ప్రాతః సాధన','Pratah Sadhana','Pratah Sadhana');
 const subtitle=sadhanaUiText('ప్రశాంతమైన రోజుకు ప్రశాంతమైన ప్రారంభం','A calm beginning to a meaningful day','ప్రాతః సాధన · ఒక మంచి రోజుకు శుభారంభం');
 const todayLabel=sadhanaUiText('ఈ రోజు సంకల్పం','TODAY’S INTENTION','TODAY’S SANKALPAM');
 const sankalpamTitle=sadhanaUiText('ఈ రోజు మీ సంకల్పం','A simple intention for today','ఈ రోజు మీ సంకల్పం');
 main.innerHTML='<section class="inner-page sadhana-page sadhana-info-page"><div class="pooja-reader-heading sadhana-info-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1><p>'+subtitle+'</p></header></div><div class="sadhana-info-points">'+points.map((point,index)=>'<section class="sadhana-info-point"><span class="sadhana-info-number">'+String(index+1).padStart(2,'0')+'</span><div><h2>'+point[0]+'</h2><p>'+point[1]+'</p></div></section>').join('')+'</div><section class="sadhana-info-sankalpam"><span class="eyebrow">'+todayLabel+'</span><h2>'+sankalpamTitle+'</h2><p>'+sankalpam+'</p><small>'+note+'</small></section></section>';
}
function renderSadhanaReader(id){
 const group=sadhanaGroups.find(g=>g.practices.some(p=>p.id===id));
 const practice=group?.practices.find(p=>p.id===id);
 if(!group||!practice)return renderSadhanaHome();
 currentRoute={type:'sadhana-read',id,groupId:group.id};setNavigation('library');
 const selected=getSadhanaSelected().has(id),language=getContentLanguage(),english=language==='en',telugu=language==='te';
 const block=(label,value,cls='')=>value?'<section class="sadhana-reading-block '+cls+'"><h2>'+label+'</h2><p>'+String(value).replace(/\n/g,'<br>')+'</p></section>':'';
 const illustration=practice.image?'<figure class="sadhana-pose-illustration"><img src="'+practice.image+'" alt="'+sadhanaLocalized(practice,'title')+' instructional illustration" loading="lazy"></figure>':'';
 const recitation=practice.mantra?block(sadhanaUiText('శ్లోకం','Sanskrit Shloka','శ్లోకం · Sanskrit Shloka'),practice.mantra,'sadhana-mantra')+block(sadhanaUiText('ఉచ్చారణ','Transliteration','ఉచ్చారణ · Transliteration'),practice.transliteration,'sadhana-transliteration'):practice.prayer?block(sadhanaUiText('కృతజ్ఞతా సంకల్పం','Gratitude Intention','కృతజ్ఞతా సంకల్పం · Gratitude Sankalpam'),practice.prayer,'sadhana-reflection')+block(sadhanaUiText('గమనిక','Note','గమనిక · Note'),sadhanaLocalized(practice,'prayerNote'),'sadhana-meaning'):'';
 const sequence=Array.isArray(practice.sequence)?'<section class="sadhana-reading-block sadhana-sequence"><h2>'+sadhanaUiText('12 భంగిమలు','12 Postures','12 భంగిమలు · THE 12 POSTURES')+'</h2><ol>'+practice.sequence.map((step,index)=>'<li><div><strong>'+sadhanaSequenceName(step)+'</strong>'+(step.image?'<img class="sadhana-sequence-photo" src="'+step.image+'" alt="'+sadhanaUiText('యోగ భంగిమ ప్రదర్శన','Yoga posture demonstration','Bhujangasana pose demonstration')+'" loading="lazy">':'')+'<small>'+sadhanaSequenceText(index,'breath',step.breath)+'</small><p>'+sadhanaSequenceText(index,'instruction',step.instruction)+'</p></div></li>').join('')+'</ol><p class="sadhana-sequence-note">'+sadhanaUiText('ఒక రౌండ్‌లో 12 భంగిమలు పూర్తవుతాయి. రెండో రౌండ్‌లో 4వ, 9వ భంగిమల్లో కాలును మార్చండి.','One round includes all 12 postures. In the second round, switch the leading leg in postures 4 and 9.','ఒక రౌండ్‌లో 12 భంగిమలు పూర్తవుతాయి. రెండో రౌండ్‌లో 4వ, 9వ భంగిమల్లో కాలును మార్చండి.')+'</p></section>':'';
 const eyebrow=sadhanaUiText('నిత్య సాధన','DAILY SADHANA','DAILY SADHANA')+' · '+sadhanaGroupName(group).toUpperCase();
 const when=sadhanaLocalized(practice,'when');
 const addLabel=selected?sadhanaUiText('✓ నా నిత్య సాధనలో చేర్చబడింది','✓ Added to My Daily Sadhana','✓ Added to My Daily Sadhana'):sadhanaUiText('＋ నా నిత్య సాధనలో చేర్చండి','＋ Add to My Daily Sadhana','＋ Add to My Daily Sadhana');
 main.innerHTML='<section class="inner-page sadhana-page sadhana-reader"><div class="pooja-reader-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+eyebrow+'</p><h1>'+sadhanaLocalized(practice,'title')+'</h1><p>'+sadhanaLocalized(practice,'subtitle')+'</p></header></div><div class="sadhana-reading-meta"><span>◷ '+practice.duration+'</span><span>☼ '+when+'</span></div>'+illustration+recitation+block(sadhanaUiText('అర్థం','Meaning','అర్థం · Meaning'),sadhanaLocalized(practice,'meaning'),'sadhana-meaning')+sequence+block(sadhanaUiText('ఎలా ఆచరించాలి','How to practise','ఎలా ఆచరించాలి · How to practise'),sadhanaLocalized(practice,'steps'),'sadhana-instructions')+block(sadhanaUiText('ప్రయోజనాలు','Benefits','ప్రయోజనాలు · Benefits'),sadhanaLocalized(practice,'benefits'),'sadhana-benefits')+block(sadhanaUiText('స్మరణ','Reflection','స్మరణ · Reflection'),sadhanaLocalized(practice,'reflection'),'sadhana-reflection')+(sadhanaLocalized(practice,'note')?'<p class="sadhana-safety-note">'+sadhanaLocalized(practice,'note')+'</p>':'')+'<button type="button" class="sadhana-reader-add '+(selected?'is-added':'')+'" data-sadhana-toggle="'+id+'">'+addLabel+'</button></section>';
}
function renderMySadhana(){
 currentRoute={type:'my-sadhana'};setNavigation('library');
 const selected=getSadhanaSelected(),progress=getSadhanaProgress(),today=sadhanaTodayKey(),done=new Set(progress.date===today?progress.done||[]:[]);
 const entries=sadhanaGroups.flatMap(g=>g.practices.filter(p=>selected.has(p.id)).map(p=>({...p,group:sadhanaGroupName(g)})));
 const completed=entries.filter(p=>done.has(p.id)).length,percent=entries.length?Math.round(completed/entries.length*100):0;
 const manageCount=sadhanaManageSelected.size,manageMode=sadhanaManageMode;
 const eyebrow=sadhanaUiText('మీ వ్యక్తిగత దినచర్య','YOUR PERSONAL ROUTINE','YOUR PERSONAL ROUTINE');
 const title=sadhanaUiText('నా నిత్య సాధన','My Daily Sadhana','My Daily Sadhana');
 const intro=manageMode?sadhanaUiText('తొలగించాలనుకునే సాధనలను ఎంచుకోండి.','Select practices you want to remove.','Select practices you want to remove.'):sadhanaUiText('మీకు ముఖ్యమైన సాధనలను కొనసాగించండి.','Keep the practices that matter to you.','Keep the practices that matter to you.');
 const manageBar=manageMode
  ? '<div class="sadhana-manage-bar"><span>'+manageCount+' '+sadhanaUiText('ఎంపికయ్యాయి','selected','selected')+'</span><div><button type="button" class="sadhana-manage-cancel" data-sadhana-manage-cancel>'+sadhanaUiText('రద్దు','Cancel','Cancel')+'</button><button type="button" class="sadhana-remove-selected" data-sadhana-remove-selected '+(manageCount?'':'disabled')+'>'+sadhanaUiText('ఎంపిక చేసినవి తొలగించండి','Remove selected','Remove selected')+'</button></div></div>'
  : (entries.length?'<div class="sadhana-manage-bar sadhana-manage-bar-normal"><span></span><button type="button" class="sadhana-manage-button" data-sadhana-manage>'+sadhanaUiText('నిర్వహించండి','Manage','Manage')+'</button></div>':'');
 const progressText=sadhanaUiText(completed+' / '+entries.length+' పూర్తయ్యాయి',completed+' of '+entries.length+' completed',completed+' of '+entries.length+' completed');
 const emptyTitle=sadhanaUiText('మీ నిత్య సాధనను రూపొందించుకోండి','Your routine is ready to be created','Your routine is ready to be created');
 const emptyText=sadhanaUiText('ఆరు విభాగాలను పరిశీలించి, మీరు ఆచరించాలనుకునే సాధనలను చేర్చుకోండి.','Explore the six categories and add the practices you would like to follow.','Explore the six categories and add the practices you would like to follow.');
 const emptyButton=sadhanaUiText('సాధనలను అన్వేషించండి','Explore practices','Explore practices');
 const saveNote=sadhanaUiText('మీ ఎంపికలు ఈ పరికరంలో భద్రపరచబడతాయి. ప్రతి రోజు పూర్తయిన సాధనల లెక్క కొత్తగా ప్రారంభమవుతుంది.','Your selections are saved on this device. Daily completion starts fresh each day.','Your selections are saved on this device. Daily completion starts fresh each day.');
 main.innerHTML='<section class="inner-page sadhana-page my-sadhana-page"><div class="pooja-reader-heading my-sadhana-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1><p>'+intro+'</p></header></div>'+manageBar+'<div class="sadhana-progress-card"><div><strong>'+progressText+'</strong><span>'+percent+'%</span></div><div class="sadhana-progress-track"><i style="width:'+percent+'%"></i></div></div>'+(entries.length?'<div class="sadhana-my-list">'+entries.map(p=>'<div class="sadhana-my-row">'+(manageMode?'<input type="checkbox" data-sadhana-manage-select="'+p.id+'" '+(sadhanaManageSelected.has(p.id)?'checked':'')+' aria-label="'+sadhanaUiText('తొలగించడానికి '+sadhanaLocalized(p,'title')+' ఎంచుకోండి','Select '+sadhanaLocalized(p,'title')+' for removal','Select '+sadhanaLocalized(p,'title')+' for removal')+'">':'<input type="checkbox" data-sadhana-done="'+p.id+'" '+(done.has(p.id)?'checked':'')+' aria-label="'+sadhanaUiText(sadhanaLocalized(p,'title')+' పూర్తయినట్లు గుర్తించండి','Mark '+sadhanaLocalized(p,'title')+' completed today','Mark '+sadhanaLocalized(p,'title')+' completed today')+'">')+'<button type="button" class="sadhana-my-open" data-sadhana-open="'+p.id+'" '+(manageMode?'disabled':'')+'><span><strong>'+sadhanaLocalized(p,'title')+'</strong><small>'+p.group+' · '+p.duration+'</small></span><span class="sadhana-my-arrow" aria-hidden="true">›</span></button></div>').join('')+'</div>':'<div class="sadhana-empty"><span>🪷</span><strong>'+emptyTitle+'</strong><p>'+emptyText+'</p><button type="button" data-back-to-sadhana>'+emptyButton+'</button></div>')+'<p class="sadhana-safety-note">'+saveNote+'</p></section>';
}
function toggleSadhanaPractice(id){
 const selected=getSadhanaSelected();if(selected.has(id))selected.delete(id);else selected.add(id);
 localStorage.setItem(SADHANA_SELECTION_KEY,JSON.stringify([...selected]));
 if(currentRoute.type==='sadhana-category')renderSadhanaCategory(currentRoute.id);
 else if(currentRoute.type==='sadhana-read')renderSadhanaReader(currentRoute.id);
 else if(currentRoute.type==='my-sadhana')renderMySadhana();
 else renderSadhanaHome();
}

const POOJA_PROGRESS_KEY='tattva-ayyappa-pooja-progress';
function getPoojaProgress(){try{return JSON.parse(localStorage.getItem(POOJA_PROGRESS_KEY)||'{}')}catch(_){return {}}}
function savePoojaProgress(id,checked){const progress=getPoojaProgress();progress[id]=!!checked;localStorage.setItem(POOJA_PROGRESS_KEY,JSON.stringify(progress))}
function poojaSectionTitle(section){const heading=section.querySelector(':scope > h2');return heading?heading.textContent.replace(/^\s*\d+\.\s*/,'').trim():'పూజా విభాగం'}

let sharedMantraIndexPromise=null;
const sharedMantraPromises=new Map();
function loadSharedMantraIndex(){
 if(!sharedMantraIndexPromise){
  sharedMantraIndexPromise=window.TattvaLoading.track(fetch('./data/mantras/index.json')
    .then(response=>{if(!response.ok)throw new Error('Unable to load shared mantra index');return response.json();})
    .catch(error=>{sharedMantraIndexPromise=null;throw error;}));
 }
 return sharedMantraIndexPromise;
}
function loadSharedMantra(id,path){
 if(!sharedMantraPromises.has(id)){
  const request=window.TattvaLoading.track(fetch(path)
    .then(response=>{if(!response.ok)throw new Error('Unable to load shared mantra: '+id);return response.text();})
    .then(markup=>{
     const template=document.createElement('template');template.innerHTML=markup;
     const mantra=template.content.querySelector('pre.mantra');
     if(!mantra)throw new Error('Shared mantra markup is invalid: '+id);
     return mantra.cloneNode(true);
    })
    .catch(error=>{sharedMantraPromises.delete(id);throw error;}));
  sharedMantraPromises.set(id,request);
 }
 return sharedMantraPromises.get(id).then(node=>node.cloneNode(true));
}
async function hydrateSharedMantras(root){
 const placeholders=Array.from(root.querySelectorAll('[data-shared-mantra]'));
 if(!placeholders.length)return;
 let entries=[];
 try{
  const index=await loadSharedMantraIndex();
  entries=Array.isArray(index.mantras)?index.mantras:[];
 }catch(_){
  placeholders.forEach(node=>{node.innerHTML='<p class="page-note">మంత్రం ప్రస్తుతం అందుబాటులో లేదు.</p>';});
  return;
 }
 await Promise.all(placeholders.map(async placeholder=>{
  const id=placeholder.dataset.sharedMantra;
  const entry=entries.find(item=>item.id===id);
  if(!entry||typeof entry.path!=='string'){
   placeholder.innerHTML='<p class="page-note">మంత్రం ప్రస్తుతం అందుబాటులో లేదు.</p>';
   return;
  }
  try{placeholder.replaceWith(await loadSharedMantra(id,entry.path));}
  catch(_){placeholder.innerHTML='<p class="page-note">మంత్రం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';}
 }));
}

function renderPoojaSectionList(target,indexData){
 const progress=getPoojaProgress();
 const note=indexData.noteHtml||'';
 const sections=Array.isArray(indexData.sections)?indexData.sections:[];
 target.innerHTML=note+'<div class="pooja-section-list">'+sections.map((section,index)=>{
  const id=section.id,title=section.title;
  return '<div class="pooja-section-row"><label class="pooja-list-check" aria-label="Mark '+title+' complete"><input class="check" type="checkbox" data-pooja-check="'+id+'" '+(progress[id]?'checked':'')+'></label><button class="pooja-section-open" type="button" data-pooja-section="'+id+'"><span class="pooja-section-number">'+String(index+1).padStart(2,'0')+'</span><strong>'+title+'</strong><span class="entry-arrow">›</span></button></div>';
 }).join('')+'</div>';
}
let activeBhavamOverlay=null;
function ensureBhavamOverlay(){
 let overlay=document.getElementById('tattvaBhavamOverlay');
 if(overlay)return overlay;
 overlay=document.createElement('div');
 overlay.id='tattvaBhavamOverlay';
 overlay.className='bhavam-overlay';
 overlay.hidden=true;
 overlay.innerHTML='<div class="bhavam-overlay-backdrop" data-bhavam-close></div><section class="bhavam-overlay-panel" role="dialog" aria-modal="true" aria-labelledby="bhavamOverlayTitle" tabindex="-1"><header class="bhavam-overlay-heading"><h2 id="bhavamOverlayTitle">ప్రాముఖ్యత & భావం</h2><button type="button" class="bhavam-overlay-close" data-bhavam-close aria-label="Close Bhavam">×</button></header><div class="bhavam-overlay-body"></div></section>';
 document.body.append(overlay);
 overlay.addEventListener('click',event=>{
  if(event.target.closest('[data-bhavam-close]'))closeBhavamOverlay();
 });
 return overlay;
}
function sizeBhavamOverlay(){
 if(!activeBhavamOverlay)return;
 const {overlay,content}=activeBhavamOverlay;
 const panel=overlay.querySelector('.bhavam-overlay-panel');
 const heading=overlay.querySelector('.bhavam-overlay-heading');
 const body=overlay.querySelector('.bhavam-overlay-body');
 const viewport=window.visualViewport?.height||window.innerHeight;
 const maxPanelHeight=Math.max(180,Math.floor(viewport*.9));
 const headingHeight=heading.getBoundingClientRect().height;
 const panelChrome=28;
 const naturalContentHeight=content.scrollHeight;
 const desiredHeight=Math.min(maxPanelHeight,Math.ceil(headingHeight+naturalContentHeight+panelChrome));
 panel.style.height=desiredHeight+'px';
 body.style.maxHeight=Math.max(90,desiredHeight-headingHeight-panelChrome)+'px';
 body.style.overflowY=naturalContentHeight>desiredHeight-headingHeight-panelChrome?'auto':'visible';
}
function openBhavamOverlay(details,content,trigger){
 if(!content||activeBhavamOverlay)return;
 const overlay=ensureBhavamOverlay();
 const body=overlay.querySelector('.bhavam-overlay-body');
 const title=overlay.querySelector('#bhavamOverlayTitle');
 const parent=content.parentNode;
 const nextSibling=content.nextSibling;
 const label=details.classList.contains('wisdom-bhavam')
  ?localizedText('భావం','Reflection','భావం')
  :localizedText('ప్రాముఖ్యత & భావం','Significance & Bhavam','ప్రాముఖ్యత & భావం');
 title.textContent=label;
 body.replaceChildren();
 body.append(content);
 activeBhavamOverlay={overlay,content,parent,nextSibling,trigger,details};
 overlay.hidden=false;
 overlay.classList.add('is-open');
 document.body.classList.add('bhavam-overlay-open');
 details.setAttribute('aria-expanded','true');
 trigger?.setAttribute('aria-expanded','true');
 applyContentLanguage(overlay);
 sizeBhavamOverlay();
 requestAnimationFrame(()=>{sizeBhavamOverlay();overlay.querySelector('.bhavam-overlay-close')?.focus();});
}
function closeBhavamOverlay(){
 if(!activeBhavamOverlay)return;
 const {overlay,content,parent,nextSibling,trigger,details}=activeBhavamOverlay;
 if(parent){
  if(nextSibling&&nextSibling.parentNode===parent)parent.insertBefore(content,nextSibling);
  else parent.append(content);
 }
 overlay.querySelector('.bhavam-overlay-body')?.replaceChildren();
 overlay.classList.remove('is-open');
 overlay.hidden=true;
 document.body.classList.remove('bhavam-overlay-open');
 details.setAttribute('aria-expanded','false');
 trigger?.setAttribute('aria-expanded','false');
 const wasWisdom=details.classList.contains('wisdom-bhavam');
 activeBhavamOverlay=null;
 trigger?.focus({preventScroll:true});
 if(wasWisdom&&currentRoute.type==='home')scheduleHomeDevotionalAdvance(10000);
}
function createReaderBhavam(contentNodes){
 const nodes=Array.from(contentNodes||[]).filter(Boolean);
 if(!nodes.length)return null;
 const details=document.createElement('details');
 details.className='reader-bhavam';
 details.setAttribute('aria-expanded','false');
 const summary=document.createElement('summary');
 summary.setAttribute('role','button');
 summary.setAttribute('aria-expanded','false');
 const label=document.createElement('span');
 label.className='reader-bhavam-label';
 label.dataset.contentTe='ప్రాముఖ్యత & భావం';
 label.dataset.contentEn='Significance & Bhavam';
 label.textContent='ప్రాముఖ్యత & భావం';
 const chevron=document.createElement('span');
 chevron.className='reader-bhavam-chevron';
 chevron.setAttribute('aria-hidden','true');
 chevron.textContent='⌄';
 summary.append(label,chevron);
 const content=document.createElement('div');
 content.className='reader-bhavam-content';
 nodes.forEach(node=>content.append(node));
 details.append(summary,content);
 applyContentLanguage(details);
 return details;
}
document.addEventListener('click',event=>{
 const summary=event.target.closest('.reader-bhavam>summary,.wisdom-bhavam>summary');
 if(!summary)return;
 event.preventDefault();
 const details=summary.parentElement;
 const content=details.classList.contains('reader-bhavam')
  ?details.querySelector('.reader-bhavam-content')
  :details.querySelector('.wisdom-source');
 if(!content)return;
 if(details.classList.contains('wisdom-bhavam'))stopHomeDevotionalTimer();
 openBhavamOverlay(details,content,summary);
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&activeBhavamOverlay){event.preventDefault();closeBhavamOverlay();}
});
window.addEventListener('resize',sizeBhavamOverlay,{passive:true});
window.visualViewport?.addEventListener('resize',sizeBhavamOverlay,{passive:true});

function setPoojaMantraFontSize(reader,size){
 if(!reader)return;
 reader.style.setProperty('--pooja-mantra-font-size',size+'px');
 reader.querySelectorAll('.pooja-reader-content .mantra, .pooja-reader-content .mantra *').forEach(node=>{
  node.style.setProperty('font-size',size+'px','important');
 });
}
 
async function renderPoojaSection(id){
 currentRoute={type:'pooja-section',id,categoryKey:'mantra'};setNavigation('library');
 main.innerHTML='<section class="inner-page detail-page pooja-detail pooja-section-page"><div id="poojaSectionReader" class="pooja-handbook"><p class="page-note">విభాగం లోడ్ అవుతోంది…</p></div></section>';
 try{
  const html=await window.TattvaLoading.track(fetch('./data/pooja-sections/'+encodeURIComponent(id)+'.html').then(response=>{
   if(!response.ok)throw new Error('Unable to load pooja section');
   return response.text();
  }));if(currentRoute.type!=='pooja-section'||currentRoute.id!==id)return;
  const template=document.createElement('template');template.innerHTML=html;
  const section=template.content.querySelector('section.section#'+CSS.escape(id));
  const reader=document.getElementById('poojaSectionReader');if(!section||!reader)throw new Error('Pooja section not found');
  const clone=section.cloneNode(true),progress=getPoojaProgress();
  const title=poojaSectionTitle(section);
  // The reader header owns the section title and completion control.
  // Remove the source heading from this display-only clone to avoid duplicates.
  clone.querySelector(':scope > h2')?.remove();
  const bhavamSections=Array.from(clone.querySelectorAll('.meaning-accordion'));
  const bhavamContents=bhavamSections.map(section=>section.querySelector('.meaning-content')).filter(Boolean);
  bhavamSections.forEach(section=>section.remove());
  const bhavam=createReaderBhavam(bhavamContents);
  const savedPoojaFont=Number(localStorage.getItem('tattva-pooja-mantra-font-size'))||14;
  const poojaFont=Math.max(12,Math.min(20,savedPoojaFont));
  setPoojaMantraFontSize(reader,poojaFont);
  const markReadLabel=progress[id]?'Mark as Unread':'Mark as Read';
  reader.innerHTML='<div class="pooja-reader-heading"><button class="pooja-reader-back" type="button" data-pooja-list aria-label="Back to puja sections"><span aria-hidden="true">‹</span></button><h1>'+title+'</h1><details class="reader-actions-menu"><summary aria-label="More actions" title="More actions">⋯</summary><div class="reader-actions-popover"><div class="reader-settings-group"><strong class="reader-settings-title">Reading settings</strong><div class="reader-setting-row"><span>Text size</span><div class="mantra-reader-controls font-size-control pooja-font-controls" role="group" aria-label="Text size"><button type="button" data-pooja-font="down" aria-label="Decrease text size" '+(poojaFont<=12?'disabled':'')+'><span class="font-size-control-symbol" aria-hidden="true">−</span><span class="font-size-control-label">A−</span></button><span class="font-size-control-divider" aria-hidden="true"></span><button type="button" data-pooja-font="up" aria-label="Increase text size" '+(poojaFont>=20?'disabled':'')+'><span class="font-size-control-label">A+</span><span class="font-size-control-symbol" aria-hidden="true">+</span></button></div></div></div><div class="reader-actions-divider"></div><button type="button" class="content-collection-action" data-pooja-mark-read="'+cEsc(id)+'" aria-label="'+markReadLabel+'">✓ <span>'+markReadLabel+'</span></button>'+addCollectionAction({type:'pooja',source:'ayyappa-pooja',id,title,subtitle:'Pooja Vidhanam'})+'</div></details></div><div class="pooja-reader-scroll"></div>'
  const scrollArea=reader.querySelector('.pooja-reader-scroll');scrollArea.append(clone);
  if(bhavam)reader.append(bhavam);
  clone.classList.add('pooja-reader-content');await hydrateSharedMantras(clone);if(currentRoute.type!=='pooja-section'||currentRoute.id!==id)return;applyContentLanguage(clone);setPoojaMantraFontSize(reader,poojaFont);
 }catch(_){const reader=document.getElementById('poojaSectionReader');if(reader)reader.innerHTML='<div class="pooja-reader-heading"><button class="pooja-reader-back" type="button" data-pooja-list aria-label="Back to puja sections"><span aria-hidden="true">‹</span></button><h1>పూజా విభాగం</h1></div><p class="page-note">విభాగం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>'}
}

const dailyMantraGroupFiles = {
  daily:'./data/daily-mantras/daily.html',
  gayatri:'./data/daily-mantras/gayatri.html',
  hanuman:'./data/daily-mantras/hanuman.html'
};
const dailyMantraEntryGroups = {
  annapurna:'daily','vishnu-theertham':'daily',achamanam:'daily','dwadasha-vishnu':'daily',
  'sri-gayatri':'gayatri','krishna-gayatri':'gayatri','srinivasa-gayatri':'gayatri',
  'ayyappa-gayatri':'gayatri','subramanya-gayatri':'gayatri','rama-gayatri':'gayatri',
  'shiva-gayatri':'gayatri','hanuman-gayatri':'gayatri','ganesha-gayatri':'gayatri',
  'hanuman-chalisa':'hanuman','anjaneya-dandakam':'hanuman'
};
const dailyMantraGroupCache = new Map();
function loadDailyMantraGroup(group) {
  const path = dailyMantraGroupFiles[group];
  if (!path) return Promise.reject(new Error('Unknown mantra group'));
  if (!dailyMantraGroupCache.has(group)) {
    dailyMantraGroupCache.set(group, window.TattvaLoading.track(fetch(path)
      .then(response => { if (!response.ok) throw new Error('Unable to load mantra group: ' + group); return response.text(); })
      .then(html => {
        const container = document.createElement('div');
        container.innerHTML = html;
        return container;
      })
      .catch(error => { dailyMantraGroupCache.delete(group); throw error; })));
  }
  return dailyMantraGroupCache.get(group);
}
function mantraEntry(id) {
  const group = dailyMantraEntryGroups[id];
  if (!group) return Promise.resolve(null);
  return loadDailyMantraGroup(group).then(source => source.querySelector('[data-mantra-id="' + id + '"]'));
}
function mantraParentHash(id) {
  const group = dailyMantraEntryGroups[id];
  return group === 'gayatri' ? '#mantra-list/daily-gayatri'
    : group === 'hanuman' ? '#mantra-list/hanuman-stotrams'
    : '#item/daily-mantras';
}
function mantraPageShell(content, extraClass = '') {
  main.innerHTML = '<section class="inner-page mantra-page ' + extraClass + '">' + content + '</section>';
  window.TattvaLanguage.applyInterfaceTranslations(main);
}

const bhajanCollections = {
  'ayyappa-bhajans': {module:'ayyappa',heading:'అయ్యప్ప భజనలు',headingEnglish:'Ayyappa Bhajanalu',symbol:'🙏',invocation:'స్వామియే శరణం అయ్యప్ప',invocationEnglish:'Swamiye Sharanam Ayyappa'},
  'shiva-bhajans': {module:'shiva',heading:'శివ భజనలు',headingEnglish:'Shiva Bhajanalu',symbol:'🔱',invocation:'ఓం నమః శివాయ',invocationEnglish:'Om Namah Shivaya'},
  'ganesh-bhajans': {module:'ganesh',heading:'గణేశ భజనలు',headingEnglish:'Ganesha Bhajanalu',symbol:'🐘',invocation:'ఓం శ్రీ గణేశాయ నమః',invocationEnglish:'Om Sri Ganeshaya Namaha'},
  'subramanya-bhajans': {module:'subramanya',heading:'సుబ్రహ్మణ్య భజనలు',headingEnglish:'Subramanya Bhajanalu',symbol:'🦚',invocation:'ఓం శరవణభవ',invocationEnglish:'Om Sharavanabhava'},
  'ammavari-bhajans': {module:'ammavari',heading:'అమ్మవారి భజనలు',headingEnglish:'Ammavari Bhajanalu',symbol:'🌺',invocation:'జై ఎల్లమ్మ తల్లి',invocationEnglish:'Jai Yellamma Thalli'},
  'rama-bhajans': {module:'rama',heading:'రామ భజనలు',headingEnglish:'Rama Bhajanalu',symbol:'🏹',invocation:'శ్రీరామ జయరామ జయ జయ రామ',invocationEnglish:'Sri Rama Jayarama Jaya Jaya Rama'},
  'venkanna-bhajans': {module:'venkanna',heading:'వేంకన్న భజనలు',headingEnglish:'Venkanna Bhajanalu',symbol:'🙏',invocation:'గోవిందా గోవిందా',invocationEnglish:'Govinda Govinda'}
};
const bhajanDataCache = new Map();
function loadBhajanSource(collectionId) {
  const collection = bhajanCollections[collectionId];
  if (!collection) return Promise.reject(new Error('Unknown bhajan collection'));
  if (!bhajanDataCache.has(collectionId)) {
    const request = window.TattvaLoading.track(import('./data/bhajans/' + collection.module + '.js')
      .then(module => module.default)
      .catch(error => {
        // Keep successful imports cached, but allow a later route entry to retry failures.
        if (bhajanDataCache.get(collectionId) === request) bhajanDataCache.delete(collectionId);
        throw error;
      }));
    bhajanDataCache.set(collectionId, request);
  }
  return bhajanDataCache.get(collectionId);
}
function escapeBhajanText(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
async function renderBhajanList(collectionId) {
  const collection = bhajanCollections[collectionId];
  if (!collection) return renderHome();
  currentRoute = {type:'bhajan-list',collectionId};
  document.body.classList.remove('mantra-reading-mode','bhajan-reading-mode');
  setNavigation('library');
  const categoryKey = Object.keys(categories).find(key => categories[key].items.some(entry => entry.id === collectionId));
  const isEnglishUi = getContentLanguage() === 'en';
  const collectionHeading = escapeBhajanText(isEnglishUi ? collection.headingEnglish : collection.heading);
  const loadingText = isEnglishUi ? 'Loading bhajans…' : 'భజనలు లోడ్ అవుతున్నాయి…';
  const backLabel = isEnglishUi ? 'Bhajana Sahityam' : 'భజన సాహిత్యం';
  mantraPageShell('<button class="back-link" type="button" data-go-category="' + categoryKey + '"><span>←</span> ' + backLabel + '</button><div class="mantra-page-heading compact"><span class="eyebrow">TATTVA · BHAJANALU</span><h1>' + collectionHeading + '</h1></div><div id="bhajanMenu" class="mantra-menu"><p class="page-note">' + loadingText + '</p></div>');
  try {
    const data = await loadBhajanSource(collectionId);
    if (currentRoute.type !== 'bhajan-list' || currentRoute.collectionId !== collectionId) return;
    const songs = Array.isArray(data.songs) ? data.songs : [];
    const menu = document.getElementById('bhajanMenu');
    if (menu) menu.innerHTML = songs.map((song,index) => {
      const title = escapeBhajanText(isEnglishUi ? (song.titleEnglish || song.title || 'Bhajana') : (song.title || 'భజన'));
      return '<button class="mantra-menu-row bhajan-menu-row" type="button" data-bhajan-open="' + collectionId + '" data-bhajan-index="' + index + '"><span class="mantra-row-copy"><strong><span class="bhajan-song-number">' + String(index + 1).padStart(2, '0') + '</span>' + title + '</strong></span><span class="entry-arrow">›</span></button>';
    }).join('') || '<p class="page-note">' + (isEnglishUi ? 'There are no bhajans in this collection yet.' : 'ఈ విభాగంలో ఇంకా భజనలు లేవు.') + '</p>';
    if(menu) window.TattvaLanguage.applyInterfaceTranslations(menu);
  } catch (_) {
    const menu = document.getElementById('bhajanMenu');
    if (menu) menu.innerHTML = '<p class="page-note">' + (isEnglishUi ? 'Bhajans could not be loaded. Please try again.' : 'భజనలు ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.') + '</p>';
  }
}
async function renderBhajanReader(collectionId, index) {
  const collection = bhajanCollections[collectionId];
  if (!collection) return renderHome();
  currentRoute = {type:'bhajan-read',collectionId,index};
  document.body.classList.add('bhajan-reading-mode');
  document.body.classList.remove('mantra-reading-mode');
  setNavigation('library');
  const isEnglishUi = getContentLanguage() === 'en';
  mantraPageShell('<div id="bhajanReaderContent" class="mantra-reader-content"><p class="page-note">' + (isEnglishUi ? 'Loading bhajan…' : 'భజన లోడ్ అవుతోంది…') + '</p></div>','mantra-reading-page bhajan-reading-page');
  try {
    const data = await loadBhajanSource(collectionId);
    if (currentRoute.type !== 'bhajan-read' || currentRoute.collectionId !== collectionId || currentRoute.index !== index) return;
    const song = Array.isArray(data.songs) ? data.songs[index] : null;
    if (!song) throw new Error('Bhajan not found');
    const title = escapeBhajanText(isEnglishUi ? (song.titleEnglish || song.title || 'Bhajana') : (song.title || 'భజన'));
    const reader = document.getElementById('bhajanReaderContent');
    if (reader) {
      const defaultScript = getContentLanguage() === 'en' ? 'en' : 'te';
      const eyebrow = isEnglishUi ? 'Bhajana Sahityam' : 'భజన సాహిత్యం';
      const invocation = escapeBhajanText(isEnglishUi ? collection.invocationEnglish : collection.invocation);
      const teluguScriptLabel = isEnglishUi ? 'Telugu' : 'తెలుగు';
      const savedBhajanFont = Number(localStorage.getItem('tattva-bhajan-lyrics-font-size')) || 18;
      const bhajanFontSize = Math.max(16, Math.min(24, savedBhajanFont));
      const collectionAddAction=addCollectionAction({type:'bhajan',source:collectionId,index,title:song.title||title,subtitle:collection.headingEnglish||collection.heading});
      reader.innerHTML = '<div class="mantra-reader-heading"><button class="mantra-reader-back" type="button" data-bhajan-return="' + collectionId + '" aria-label="Back to bhajan list"><span aria-hidden="true">‹</span></button><div><p class="eyebrow">' + eyebrow + ' · ' + String(index + 1).padStart(2, '0') + '</p><h1>' + title + '</h1></div><span class="bhajan-reader-heading-spacer" aria-hidden="true"></span><details class="reader-actions-menu bhajan-reader-actions"><summary aria-label="More actions" title="More actions">⋯</summary><div class="reader-actions-popover"><div class="reader-settings-group"><strong class="reader-settings-title">Reading settings</strong><div class="reader-setting-block"><span>Lyrics language</span><div class="bhajan-script-toggle" role="group" aria-label="Lyrics script"><button type="button" data-bhajan-script="te" aria-pressed="' + (defaultScript === 'te') + '">' + teluguScriptLabel + '</button><button type="button" data-bhajan-script="en" aria-pressed="' + (defaultScript === 'en') + '">English</button></div></div><div class="reader-setting-row"><span>Text size</span><div class="mantra-reader-controls font-size-control" role="group" aria-label="Text size"><button type="button" data-bhajan-font="down" aria-label="Decrease text size" ' + (bhajanFontSize <= 16 ? 'disabled' : '') + '><span class="font-size-control-symbol" aria-hidden="true">−</span><span class="font-size-control-label">A−</span></button><span class="font-size-control-divider" aria-hidden="true"></span><button type="button" data-bhajan-font="up" aria-label="Increase text size" ' + (bhajanFontSize >= 24 ? 'disabled' : '') + '><span class="font-size-control-label">A+</span><span class="font-size-control-symbol" aria-hidden="true">+</span></button></div></div></div><div class="reader-actions-divider"></div>' + collectionAddAction + '</div></details></div><div class="bhajan-reader-invocation"><span>' + invocation + '</span></div><div class="bhajan-reader-lyrics" data-script="' + defaultScript + '" style="font-size:' + bhajanFontSize + 'px"></div>';
      const lyricsNode = reader.querySelector('.bhajan-reader-lyrics');
      lyricsNode.textContent = defaultScript === 'en' ? (song.lyricsEnglish || '') : (song.lyrics || '');
      reader.querySelectorAll('[data-bhajan-script]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.bhajanScript === defaultScript));
      });
      window.TattvaLanguage.applyInterfaceTranslations(reader);
    }
  } catch (_) {
    const reader = document.getElementById('bhajanReaderContent');
    if (reader) reader.innerHTML = '<div class="mantra-reader-heading"><button class="mantra-reader-back" type="button" data-bhajan-return="' + collectionId + '" aria-label="Back to bhajan list"><span aria-hidden="true">‹</span></button><div><h1>' + (isEnglishUi ? 'Bhajana' : 'భజన') + '</h1></div></div><p class="page-note">' + (isEnglishUi ? 'Bhajan could not be loaded. Please try again.' : 'భజన ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.') + '</p>';
  }
}
async function renderMantraLibrary(categoryKey = 'mantra') {
  currentRoute = {type:'mantra-library',categoryKey};
  document.body.classList.remove('mantra-reading-mode');
  setNavigation('library');
  mantraPageShell('<button class="back-link" type="button" data-go-category="' + categoryKey + '"><span>←</span> Mantras &amp; Stotrams</button><div class="mantra-page-heading"><span class="eyebrow">TATTVA · DAILY PRARTHANAS</span><h1>'+localizedText('నిత్య ప్రార్థనలు & మంత్రాలు','Daily Prayers & Mantras','నిత్య ప్రార్థనలు & మంత్రాలు')+'</h1></div><div id="mantraMenu" class="mantra-menu"><p class="page-note">మంత్రాలు లోడ్ అవుతున్నాయి…</p></div>');
  try {
    const source = await loadDailyMantraGroup('daily');
    if (currentRoute.type !== 'mantra-library') return;
    const daily = Array.from(source.querySelectorAll('[data-mantra-id]'));
    const rows = daily.map(entry => mantraMenuRow(entry.dataset.mantraId, entry.dataset.menuTitle || entry.dataset.title, entry.dataset.purpose || 'Daily prayer')).join('');
    const menu = document.getElementById('mantraMenu');
    if (menu) {
      menu.innerHTML = rows;
      window.TattvaLanguage.applyInterfaceTranslations(menu);
    }
  } catch (_) {
    const menu = document.getElementById('mantraMenu');
    if (menu) menu.innerHTML = '<p class="page-note">మంత్రాలు ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
  }
}
function mantraMenuRow(id, title, purpose) {
  return '<div class="collection-source-row"><button class="mantra-menu-row" type="button" data-mantra-open="' + id + '"><span class="mantra-row-copy"><strong>' + title + '</strong><small>' + purpose + '</small></span><span class="entry-arrow">›</span></button></div>';
}
async function renderMantraList(listId) {
  currentRoute = {type:'mantra-list',listId};
  document.body.classList.remove('mantra-reading-mode');
  setNavigation('library');
  const listConfig = listId === 'hanuman-stotrams'
    ? {group:'hanuman',eyebrow:'MANTRAS &amp; STOTRAMS · HANUMAN',heading:'శ్రీ హనుమాన్ స్తోత్రాలు'}
    : {group:'gayatri',eyebrow:'MANTRAS &amp; STOTRAMS · GAYATRI',heading:'దేవతా గాయత్రీ మంత్రాలు'};
  mantraPageShell('<button class="back-link" type="button" data-go-category="mantra"><span>←</span> Mantras &amp; Stotrams</button><div class="mantra-page-heading compact"><span class="eyebrow">' + listConfig.eyebrow + '</span><h1>' + localizedText(listConfig.heading,listId === 'hanuman-stotrams' ? 'Hanuman Stotrams' : 'Devata Gayatri Mantras',listConfig.heading) + '</h1></div><div id="mantraList" class="mantra-menu"><p class="page-note">మంత్రాలు లోడ్ అవుతున్నాయి…</p></div>');
  try {
    const source = await loadDailyMantraGroup(listConfig.group);
    if (currentRoute.type !== 'mantra-list' || currentRoute.listId !== listId) return;
    const entries = Array.from(source.querySelectorAll('[data-mantra-group="' + listConfig.group + '"]'));
    const list = document.getElementById('mantraList');
    if (list) {
      list.innerHTML = entries.map(entry => mantraMenuRow(entry.dataset.mantraId, entry.dataset.menuTitle || entry.dataset.title, entry.dataset.purpose || 'Gayatri mantra')).join('');
      window.TattvaLanguage.applyInterfaceTranslations(list);
    }
  } catch (_) {
    const list = document.getElementById('mantraList');
    if (list) list.innerHTML = '<p class="page-note">మంత్రాలు ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
  }
}
async function renderMantraReader(id) {
  currentRoute = {type:'mantra-read',id};
  document.body.classList.add('mantra-reading-mode');
  setNavigation('library');
  mantraPageShell('<div id="mantraReaderContent" class="mantra-reader-content"><p class="page-note">మంత్రం లోడ్ అవుతోంది…</p></div>','mantra-reading-page');
  try {
    const entry = await mantraEntry(id);
    if (!entry || currentRoute.type !== 'mantra-read' || currentRoute.id !== id) return;
    const title = entry.dataset.title || entry.dataset.menuTitle || 'Mantra';
    const collectionAddAction=addCollectionAction({type:'mantra',source:dailyMantraEntryGroups[id]||'daily',id,title,subtitle:entry.dataset.purpose||'Mantra'});
    const purpose = entry.dataset.purpose || '';
    let verse = entry.querySelector('.sanskrit')?.outerHTML || '';
    // Hanuman Chalisa couplets are composed of two readable lines; preserve their danda while separating the lines.
    if (entry.dataset.mantraGroup === 'hanuman' && id === 'hanuman-chalisa') verse = verse.replace(/ । /g, ' ।<br>');
    const bhojanaVidhi = entry.querySelector('.bhojana-vidhi');
    const meanings = Array.from(entry.querySelectorAll('.mantra-meaning'));
    const instruction = entry.querySelector('.mantra-instruction');
    const reader = document.getElementById('mantraReaderContent');
    if (reader) {
      const isHanumanMantra = entry.dataset.mantraGroup === 'hanuman';
      reader.classList.toggle('hanuman-mantra-reader', isHanumanMantra);
      const mantraFontKey = isHanumanMantra ? 'tattva-hanuman-mantra-reader-font-size' : 'tattva-mantra-reader-font-size';
      const savedMantraFont = Number(localStorage.getItem(mantraFontKey)) || (isHanumanMantra ? 20 : 22);
      const mantraFontSize = Math.max(18, Math.min(30, savedMantraFont));
      reader.innerHTML = '<div class="mantra-reader-heading"><button class="mantra-reader-back" type="button" data-mantra-return aria-label="Back to previous screen"><span aria-hidden="true">‹</span></button><div><p class="eyebrow">' + purpose + '</p><h1>' + title + '</h1></div><details class="reader-actions-menu"><summary aria-label="More actions" title="More actions">⋯</summary><div class="reader-actions-popover"><div class="reader-settings-group"><strong class="reader-settings-title">Reading settings</strong><div class="reader-setting-row"><span>Text size</span><div class="mantra-reader-controls font-size-control" role="group" aria-label="Text size"><button type="button" data-mantra-font="down" aria-label="Decrease text size" ' + (mantraFontSize <= 18 ? 'disabled' : '') + '><span class="font-size-control-symbol" aria-hidden="true">−</span><span class="font-size-control-label">A−</span></button><span class="font-size-control-divider" aria-hidden="true"></span><button type="button" data-mantra-font="up" aria-label="Increase text size" ' + (mantraFontSize >= 30 ? 'disabled' : '') + '><span class="font-size-control-label">A+</span><span class="font-size-control-symbol" aria-hidden="true">+</span></button></div></div></div><div class="reader-actions-divider"></div>' + collectionAddAction + '</div></details></div>' + '<div class="mantra-reader-scroll"><div class="mantra-reader-verse">' + verse + '</div>' + (instruction ? '<p class="mantra-reader-instruction">' + instruction.innerHTML + '</p>' : '') + (bhojanaVidhi ? '<details class="bhojana-vidhi-details"><summary><span>ఆచరణ విధానం</span><span class="bhojana-details-hint">విధానాన్ని చూడండి</span></summary>' + bhojanaVidhi.outerHTML + '</details>' : '') + '</div>';
      const mantraText = reader.querySelector('.mantra-reader-verse .sanskrit');
      reader.style.setProperty('--mantra-reader-font-size', mantraFontSize + 'px');
      if (mantraText) mantraText.style.removeProperty('font-size');
      const bhavam=createReaderBhavam(meanings);
      if(bhavam)reader.append(bhavam);
    }
    if (reader) { applyContentLanguage(reader); window.TattvaLanguage.applyInterfaceTranslations(reader); }
  } catch (_) {
    const reader = document.getElementById('mantraReaderContent');
    if (reader) reader.innerHTML = '<div class="mantra-reader-heading"><button class="mantra-reader-back" type="button" data-mantra-return aria-label="Back to previous screen"><span aria-hidden="true">‹</span></button><div><h1>మంత్రం</h1></div></div><p class="page-note">మంత్రం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
  }
}
function renderItem(id, categoryKey) {
  const category = categories[categoryKey];
  const item = allItems.find(entry => entry.id === id);
  if (!item || !category) return renderHome();
  currentRoute = {type:'item',id,categoryKey};
  setNavigation('library');

  if (id === 'daily-mantras') {
    renderMantraLibrary(categoryKey);
    return;
  }
  if (id === 'daily-gayatri') {
    renderMantraList('daily-gayatri');
    return;
  }
  if (id === 'hanuman-stotrams') {
    renderMantraList('hanuman-stotrams');
    return;
  }

  if (bhajanCollections[id]) {
    renderBhajanList(id);
    return;
  }

  if (id === 'daily-sadhana') { renderSadhanaHome(); return; }

  if (id !== 'ayyappa-pooja') {
    main.innerHTML = `
      <section class="inner-page detail-page">
        <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
        <div class="detail-heading">${itemIcon(item, 'page-symbol')}<p class="eyebrow">TATTVA · ${category.title.toUpperCase()}</p><h1>${item.title}</h1></div>
        <div class="content-status"><span>✳</span><div><strong>Content is being prepared</strong><p>We are building this guide carefully, with clear steps, authentic text, meanings and references wherever applicable.</p></div></div>
      </section>`;
    return;
  }

  main.innerHTML = `
    <section class="inner-page detail-page pooja-detail">
      <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
      <div class="detail-heading">
        ${itemIcon(item, 'page-symbol')}
        <p class="eyebrow">TATTVA · AYYAPPA SWAMY</p>
        <h1>శ్రీ అయ్యప్ప స్వామి నిత్య పూజా క్రమము</h1>
        <p class="pooja-invocation">స్వామియే శరణం అయ్యప్ప</p>
      </div>
      <div id="poojaHandbook" class="pooja-handbook"><p class="page-note">పూజా విధానం లోడ్ అవుతోంది…</p></div>
    </section>`;

  window.TattvaLoading.track(fetch('./data/ayyappa-pooja-index.json')
    .then(response => {
      if (!response.ok) throw new Error('Unable to load pooja index');
      return response.json();
    })
    .then(indexData => {
      const target = document.getElementById('poojaHandbook');
      if (target && currentRoute.type === 'item' && currentRoute.id === id) {
        renderPoojaSectionList(target,indexData);
      }
    })
    .catch(() => {
      const target = document.getElementById('poojaHandbook');
      if (target) target.innerHTML = '<p class="page-note">పూజా విధానం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
    }));
}
function fallbackParentHash(hash) {
  const parts = (hash || '#home').replace(/^#/, '').split('/');
  if (parts[0] === 'library') return '#home';
  if (parts[0] === 'devalayaalu') return parts[1] === 'prakhyata' ? '#devalayaalu' : '#library';
  if (parts[0] === 'temple-collection') return '#devalayaalu/prakhyata';
  if (parts[0] === 'temple') { const c=window.TattvaTemples.collections.find(x=>x.templeIds.includes(parts[1])); return c?'#temple-collection/'+c.id:'#devalayaalu/prakhyata'; }
  if (parts[0] === 'temple-history' || parts[0] === 'temple-sthala') return '#temple/'+parts[1];
  if (parts[0] === 'temple-project') return parts.length<=2 ? '#temple-collection/major-temples' : '#temple-project/'+parts[1]+(parts.length>3?'/'+parts.slice(2,-1).join('/'):'');
  if (parts[0] === 'category') return '#library';
  if (parts[0] === 'item') {
    const categoryKey = Object.keys(categories).find(key => categories[key].items.some(entry => entry.id === parts[1]));
    return categoryKey ? '#category/' + categoryKey : '#library';
  }
  if (parts[0] === 'pooja-section') return '#item/ayyappa-pooja';
  if (parts[0] === 'sadhana') return '#library';
  if (parts[0] === 'sadhana-category' || parts[0] === 'my-sadhana') return '#sadhana';
  if (parts[0] === 'sadhana-info') return '#sadhana-category/' + (parts[1] || 'pratah');
  if (parts[0] === 'sadhana-read') { const group=sadhanaGroups.find(g=>g.practices.some(p=>p.id===parts[1])); return group ? '#sadhana-category/'+group.id : '#sadhana'; }
  if (parts[0] === 'mantra-library' || parts[0] === 'mantra-list') return '#category/mantra';
  if (parts[0] === 'mantra-read') return mantraParentHash(parts[1]);
  if (parts[0] === 'bhajan-list') {
    const categoryKey = Object.keys(categories).find(key => categories[key].items.some(entry => entry.id === parts[1]));
    return categoryKey ? '#category/' + categoryKey : '#category/bhajan';
  }
  if (parts[0] === 'bhajan-read') return '#bhajan-list/' + parts[1];
  if (parts[0] === 'scripture-text') return '#category/scripture';
  if (parts[0] === 'scripture-chapter') return '#item/bhagavad-gita';
  if (parts[0] === 'scripture-gita1') return '#scripture-chapter/1';
  if (parts[0] === 'scripture-selected-verses') return '#item/bhagavad-gita';
  if (['scripture-passage','scripture-topic','scripture-story','scripture-bookmarks','scripture-glossary'].includes(parts[0])) return '#category/scripture';
  if (parts[0] === 'search') return '#library';
  if (parts[0] === 'saved' || parts[0] === 'panchangam' || parts[0] === 'settings') return '#home';
  if (parts[0] === 'collection') return '#saved';
  return '#home';
}

// Resolve each screen's parent from the app hierarchy. Only routes with multiple
// intentional entry points inherit that entry context.
function resolveRouteParentHash(hash, fromHash) {
  const parts = (hash || '#home').replace(/^#/, '').split('/');
  const source = fromHash || '#home';
  if (parts[0] === 'category') return source === '#home' ? '#home' : '#library';
  if (parts[0] === 'collection') return '#saved';
  if (['bhajan-read','mantra-read','pooja-section'].includes(parts[0]) && source.startsWith('#collection/')) return source;
  return fallbackParentHash(hash);
}

function navigateToParent() {
  const state = history.state || {};
  const chain = Array.isArray(state.tattvaParentChain) && state.tattvaParentChain.length
    ? state.tattvaParentChain.slice()
    : [fallbackParentHash(currentRouteHash)];
  const parentHash = chain[0] || fallbackParentHash(currentRouteHash);
  const nextChain = chain.slice(1);
  if (!nextChain.length) nextChain.push(fallbackParentHash(parentHash));
  history.replaceState({
    tattva:true,
    parentHash:nextChain[0],
    tattvaParentChain:nextChain
  }, '', parentHash);
  navigate(parentHash, false);
}

// Keep every newly rendered screen aligned to the top. This also counters
// delayed scroll restoration on iOS standalone PWAs.
function resetAppScrollPosition() {
  const root = document.documentElement;
  const body = document.body;
  const rootBehavior = root.style.scrollBehavior;
  const bodyBehavior = body.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';

  const reset = () => {
    window.scrollTo(0, 0);
    root.scrollTop = 0;
    body.scrollTop = 0;
  };

  reset();
  requestAnimationFrame(() => {
    reset();
    root.style.scrollBehavior = rootBehavior;
    body.style.scrollBehavior = bodyBehavior;
  });
}

window.addEventListener('pageshow', () => {
  // pageshow runs after the browser has restored the page, including PWA relaunches.
  requestAnimationFrame(() => requestAnimationFrame(resetAppScrollPosition));
});

const scriptureCollectionRouteIds=new Set(['bhagavad-gita','upanishads','ramayana','mahabharata','puranas','vedas']);
let scriptureRuntimeLoaded=false;
let scriptureRuntimePromise=null;
let pendingScriptureNavigation=null;
function isScriptureRouteHash(hash){
 const value=String(hash||'');
 return value==='#category/scripture'||value.startsWith('#scripture-')||(value.startsWith('#item/')&&scriptureCollectionRouteIds.has(value.split('/')[1]));
}
function loadScriptureRuntime(){
 if(scriptureRuntimeLoaded)return Promise.resolve();
 if(scriptureRuntimePromise)return scriptureRuntimePromise;
 scriptureRuntimePromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.id='tattvaScriptureRuntime';
  script.src='./scriptures.js?v=20261226-1';
  script.async=true;
  script.onload=()=>{
   if(typeof window.TattvaScriptureLocalizationAudit==='function'){
    scriptureRuntimeLoaded=true;
    resolve();
   }else{
    scriptureRuntimePromise=null;
    script.remove();
    reject(new Error('Scripture reader did not initialize'));
   }
  };
  script.onerror=()=>{
   scriptureRuntimePromise=null;
   script.remove();
   reject(new Error('Unable to load Scripture reader'));
  };
  document.body.appendChild(script);
 });
 return window.TattvaLoading.track(scriptureRuntimePromise);
}
function navigate(hash, push = true) {
  if (isScriptureRouteHash(hash) && !scriptureRuntimeLoaded) {
    pendingScriptureNavigation={hash,push};
    if (!scriptureRuntimePromise) {
      loadScriptureRuntime().then(()=>{
        const pending=pendingScriptureNavigation;
        pendingScriptureNavigation=null;
        if(pending)navigate(pending.hash,pending.push);
      }).catch(()=>{
        const pending=pendingScriptureNavigation;
        pendingScriptureNavigation=null;
        if(!pending)return;
        const language=getContentLanguage();
        main.innerHTML='<section class="inner-page"><button class="back-link" type="button" data-go-category="scripture"><span aria-hidden="true">‹</span> '+(language==='te'?'వెనక్కి':'Back')+'</button><p class="page-note">'+(language==='te'?'గ్రంథాలు ప్రస్తుతం లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్‌ను పరిశీలించి మళ్లీ ప్రయత్నించండి.':'Scriptures could not be loaded. Check your connection and try again.')+'</p></section>';
      });
    }
    return;
  }
  if (!isScriptureRouteHash(hash)) pendingScriptureNavigation=null;
  if (push) {
    const state = history.state || {};
    const currentParentChain = Array.isArray(state.tattvaParentChain) && state.tattvaParentChain.length
      ? state.tattvaParentChain
      : [state.tattva && state.parentHash ? state.parentHash : fallbackParentHash(currentRouteHash)];
    const parentHash = resolveRouteParentHash(hash, currentRouteHash);
    const parentChain = [parentHash, ...currentParentChain].filter((value,index,items)=>index===0||value!==items[index-1]);
    history.pushState({
      tattva:true,
      parentHash:parentChain[0],
      tattvaParentChain:parentChain
    }, '', hash);
  } else if (!history.state?.tattva || !Array.isArray(history.state.tattvaParentChain)) {
    // Migrate older entries without trusting their legacy "previous screen" parent.
    const parentHash = fallbackParentHash(hash);
    history.replaceState({
      tattva:true,
      parentHash,
      tattvaParentChain:[parentHash]
    }, '', hash);
  }
  currentRouteHash = hash;
  resetAppScrollPosition();
  const route = hash.replace(/^#/, '');
  const parts = route.split('/');
  // Reader-only chrome is route-scoped. Leaving a reader must always restore
  // the shared TATTVA header and bottom navigation on the destination screen.
  document.body.classList.toggle('mantra-reading-mode', parts[0] === 'mantra-read');
  document.body.classList.toggle('bhajan-reading-mode', parts[0] === 'bhajan-read');
  if (!route || route === 'home') return renderHome();
  if (parts[0] === 'mantra-list') return renderMantraList(parts[1]);
  if (parts[0] === 'mantra-read') return renderMantraReader(parts[1]);
  if (parts[0] === 'bhajan-list') return renderBhajanList(parts[1]);
  if (parts[0] === 'bhajan-read') return renderBhajanReader(parts[1], Number(parts[2]));
  if (parts[0] === 'devalayaalu') return parts[1] === 'prakhyata' ? renderPrakhyataDevalayaalu() : renderDevalayaalu();
  if (parts[0] === 'temple-collection') return renderTempleCollection(parts[1]);
  if (parts[0] === 'temple') return renderTempleProfile(parts[1]);
  if (parts[0] === 'temple-history') return renderTempleReading(parts[1],'history');
  if (parts[0] === 'temple-sthala') return renderTempleReading(parts[1],'sthala');
  if (parts[0] === 'temple-project') return renderTempleProject(parts[1],parts.slice(2));
  if (parts[0] === 'category') return renderCategory(parts[1]);
  if (parts[0] === 'library') return renderLibrary();
  if (parts[0] === 'panchangam') return renderPanchangam();
  if (parts[0] === 'settings') return renderSettings();
  if (parts[0] === 'search') return renderSearch(parts.slice(1).join('/'));
  if (parts[0] === 'pooja-section') return renderPoojaSection(parts[1]);
  if (parts[0] === 'sadhana') return renderSadhanaHome();
  if (parts[0] === 'sadhana-category') return renderSadhanaCategory(parts[1]);
   if (parts[0] === 'sadhana-info') return renderSadhanaInfoPage(parts[1]);
  if (parts[0] === 'sadhana-read') return renderSadhanaReader(parts[1]);
  if (parts[0] === 'my-sadhana') return renderMySadhana();
  if (parts[0] === 'item') {
    const categoryKey = Object.keys(categories).find(key => categories[key].items.some(entry => entry.id === parts[1]));
    return renderItem(parts[1], categoryKey);
  }
  if (parts[0] === 'saved') return renderSaved();
  if (parts[0] === 'collection') return renderCollectionDetail(parts[1]);
  renderHome();
}

function renderSettings(){
  currentRoute={type:'settings'};setNavigation('');
  const language=getContentLanguage();
  const fontSize=getContentFontSize();
  const storedTheme=localStorage.getItem('tattva-theme');
  const legacyTheme=localStorage.getItem('tattva-dark');
  const theme=storedTheme|| (legacyTheme==='true'?'dark':legacyTheme==='false'?'light':'system');
  main.innerHTML=`<section class="inner-page settings-page">
    <div class="pooja-reader-heading settings-heading"><button class="pooja-reader-back" type="button" data-go-back aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">TATTVA · PREFERENCES</p><h1>Settings</h1><p>Personalise your reading experience.</p></header></div>
    <section class="settings-table" aria-label="App settings">
      <div class="settings-row"><label class="settings-row-label" for="contentLanguageSelect">Language</label><select class="settings-select" id="contentLanguageSelect"><option value="te" ${language==='te'?'selected':''}>తెలుగు</option><option value="en" ${language==='en'?'selected':''}>English</option><option value="hybrid" ${language==='hybrid'?'selected':''}>Hybrid</option></select></div>
      <div class="settings-row"><label class="settings-row-label" for="contentFontSizeSelect">Text size</label><select class="settings-select" id="contentFontSizeSelect"><option value="default" ${fontSize==='default'?'selected':''}>${localizedText('సాధారణం','Default','Default')}</option><option value="medium" ${fontSize==='medium'?'selected':''}>${localizedText('మధ్యస్థం','Medium','Medium')}</option><option value="large" ${fontSize==='large'?'selected':''}>${localizedText('పెద్దది','Large','Large')}</option></select></div>
      <div class="settings-row"><label class="settings-row-label" for="themeSelect">Theme</label><select class="settings-select" id="themeSelect"><option value="system" ${theme==='system'?'selected':''}>${localizedText('సిస్టమ్','System','System')}</option><option value="light" ${theme==='light'?'selected':''}>${localizedText('లైట్','Light','Light')}</option><option value="dark" ${theme==='dark'?'selected':''}>${localizedText('డార్క్','Dark','Dark')}</option></select></div>
    </section>
  </section>`;
  window.TattvaLanguage.applyInterfaceTranslations(main);
}



let activeCollectionDrag=null;
function collectionDragScrollTarget(node){for(let p=node.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll/.test(s.overflowY)&&p.scrollHeight>p.clientHeight+2)return p}return window}
function collectionDragAnimate(list,before){const rows=[...list.querySelectorAll('[data-collection-drag-row]')];rows.forEach(row=>{const first=before.get(row),last=row.getBoundingClientRect();if(!first)return;const dy=first.top-last.top;if(Math.abs(dy)>1){row.style.transition='none';row.style.transform='translateY('+dy+'px)'}});list.getBoundingClientRect();rows.forEach(row=>{if(row.style.transform){row.style.transition='transform 150ms ease';row.style.transform=''}})}
main.addEventListener('pointerdown',event=>{const handle=event.target.closest('[data-collection-drag-handle]');if(!handle||!collectionArrangeMode||!event.isPrimary||(event.pointerType==='mouse'&&event.button!==0))return;const row=handle.closest('[data-collection-drag-row]'),list=row?.parentElement;if(!row||!list)return;event.preventDefault();main.setPointerCapture?.(event.pointerId);const rect=row.getBoundingClientRect(),ghost=row.cloneNode(true),placeholder=document.createElement('div');placeholder.className='collection-drag-placeholder';placeholder.style.height=rect.height+'px';placeholder.style.width=rect.width+'px';const originalOrder=[...list.querySelectorAll('[data-collection-drag-row]')],scrollTarget=collectionDragScrollTarget(list);ghost.classList.add('collection-drag-ghost');Object.assign(ghost.style,{width:rect.width+'px',height:rect.height+'px',left:rect.left+'px',top:rect.top+'px',pointerEvents:'none'});ghost.removeAttribute('data-collection-drag-row');document.body.append(ghost);row.before(placeholder);row.remove();activeCollectionDrag={pointerId:event.pointerId,row,list,placeholder,ghost,originalOrder,scrollTarget,offsetY:event.clientY-rect.top};handle.classList.add('is-active')});
document.addEventListener('pointermove',event=>{const drag=activeCollectionDrag;if(!drag||event.pointerId!==drag.pointerId)return;event.preventDefault();drag.ghost.style.top=(event.clientY-drag.offsetY)+'px';const before=new Map([...drag.list.querySelectorAll('[data-collection-drag-row]')].map(row=>[row,row.getBoundingClientRect()]));const target=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-collection-drag-row]');if(target&&target.parentElement===drag.list){const r=target.getBoundingClientRect();if(event.clientY>r.top+r.height/2){if(target.nextElementSibling!==drag.placeholder)target.after(drag.placeholder)}else if(target!==drag.placeholder.nextElementSibling)target.before(drag.placeholder);collectionDragAnimate(drag.list,before)}const edge=64;if(event.clientY<edge){const d=-Math.max(3,Math.ceil((edge-event.clientY)/4));if(drag.scrollTarget===window)window.scrollBy(0,d);else drag.scrollTarget.scrollTop+=d}else if(event.clientY>window.innerHeight-edge){const d=Math.max(3,Math.ceil((event.clientY-(window.innerHeight-edge))/4));if(drag.scrollTarget===window)window.scrollBy(0,d);else drag.scrollTarget.scrollTop+=d}},{passive:false});
function finishCollectionDrag(event,cancelled=false){const drag=activeCollectionDrag;if(!drag||event.pointerId!==drag.pointerId)return;activeCollectionDrag=null;drag.ghost.remove();if(cancelled){drag.placeholder.remove();drag.originalOrder.forEach(row=>drag.list.append(row));renderCollectionDetail(activeCollectionId);return}drag.placeholder.replaceWith(drag.row);const c=userCollections.find(x=>x.id===activeCollectionId);if(c){const order=[...drag.list.querySelectorAll('[data-collection-drag-row]')].map(row=>Number(row.dataset.collectionDragRow));if(order.length===c.items.length&&new Set(order).size===c.items.length){c.items=order.map(i=>c.items[i]);persistUserCollections()}renderCollectionDetail(c.id)}}
document.addEventListener('pointerup',event=>finishCollectionDrag(event,false));document.addEventListener('pointercancel',event=>finishCollectionDrag(event,true));document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;if(activeCollectionDrag)finishCollectionDrag({pointerId:activeCollectionDrag.pointerId},true);else if(activeCollectionAction)closeCollectionActionDialog()});

document.addEventListener('click', event => {
  // Dismiss any open three-dot action menu when a tap lands outside it.
  const actionMenuSelector='.saved-actions-menu, .reader-actions-menu, .collection-detail-actions, .collection-item-actions, .collection-list-actions';
  const clickedActionMenu=event.target.closest(actionMenuSelector);
  document.querySelectorAll(actionMenuSelector+'[open]').forEach(menu=>{
    if(menu!==clickedActionMenu)menu.removeAttribute('open');
  });
  const infoPopoverSelector='details.library-info, details.category-info, details.sadhana-info, details.temple-info';
  const clickedInfoPopover=event.target.closest(infoPopoverSelector);
  document.querySelectorAll(infoPopoverSelector+'[open]').forEach(openPopover=>{if(openPopover!==clickedInfoPopover)openPopover.removeAttribute('open');});
  const dailyWisdomOpen=event.target.closest('#dailyWisdomOpenScripture');
  if(dailyWisdomOpen){
    const passageId=dailyWisdomOpen.dataset.dailyScripture;
    if(passageId)navigate('#scripture-passage/'+passageId);
    event.stopImmediatePropagation();
    return;
  }
  if (event.target.closest('#menuToggle')) { openDrawer(); return; }
  if (event.target.closest('#drawerClose') || event.target.closest('#drawerBackdrop')) { closeDrawer(); return; }
  const drawerCategory = event.target.closest('[data-drawer-category]');
  if (drawerCategory) { const key = drawerCategory.dataset.drawerCategory; closeDrawer(); navigate('#category/' + key); return; }
  if (event.target.closest('[data-drawer-saved]')) { closeDrawer(); navigate('#saved'); return; }
  if (event.target.closest('[data-drawer-settings]')) { closeDrawer(); navigate('#settings'); return; }
  if (event.target.closest('[data-drawer-panchangam]')) { closeDrawer(); navigate('#panchangam'); return; }
  if (event.target.closest('#searchToggle')) { navigate('#search'); return; }
  if (event.target.closest('[data-open-panchangam]')) { navigate('#panchangam'); return; }
  if(event.target.closest('[data-open-my-sadhana]')){navigate('#my-sadhana');return;}
  if(event.target.closest('[data-open-sadhana]')){navigate('#sadhana');return;}
   const sadhanaInfo=event.target.closest('[data-sadhana-info]');if(sadhanaInfo){navigate('#sadhana-info/'+sadhanaInfo.dataset.sadhanaInfo);return;}
  if(event.target.closest('[data-back-to-sadhana]')){navigate('#sadhana');return;}
  const sadhanaCategory=event.target.closest('[data-sadhana-category]');if(sadhanaCategory){navigate('#sadhana-category/'+sadhanaCategory.dataset.sadhanaCategory);return;}
  if(event.target.closest('[data-sadhana-manage]')){sadhanaManageMode=true;sadhanaManageSelected.clear();renderMySadhana();return;}
  if(event.target.closest('[data-sadhana-manage-cancel]')){sadhanaManageMode=false;sadhanaManageSelected.clear();renderMySadhana();return;}
  const sadhanaManageSelect=event.target.closest('[data-sadhana-manage-select]');if(sadhanaManageSelect){if(sadhanaManageSelect.checked)sadhanaManageSelected.add(sadhanaManageSelect.dataset.sadhanaManageSelect);else sadhanaManageSelected.delete(sadhanaManageSelect.dataset.sadhanaManageSelect);renderMySadhana();return;}
  if(event.target.closest('[data-sadhana-remove-selected]')){if(!sadhanaManageSelected.size)return;if(window.confirm(sadhanaUiText(sadhanaManageSelected.size+' ఎంపిక చేసిన సాధనలను నా నిత్య సాధన నుంచి తొలగించాలా? అవి నిత్య సాధన విభాగంలో అందుబాటులో ఉంటాయి.','Remove '+sadhanaManageSelected.size+' selected practice(s) from My Daily Sadhana? They will remain available in the Daily Sadhana library.','Remove '+sadhanaManageSelected.size+' selected practices from My Daily Sadhana? · అవి నిత్య సాధన విభాగంలో అందుబాటులో ఉంటాయి.'))){const chosen=getSadhanaSelected();sadhanaManageSelected.forEach(id=>chosen.delete(id));localStorage.setItem(SADHANA_SELECTION_KEY,JSON.stringify([...chosen]));sadhanaManageMode=false;sadhanaManageSelected.clear();renderMySadhana();}return;}
  const sadhanaOpen=event.target.closest('[data-sadhana-open]');if(sadhanaOpen&&!event.target.closest('[data-sadhana-toggle]')){sadhanaManageMode=false;sadhanaManageSelected.clear();navigate('#sadhana-read/'+sadhanaOpen.dataset.sadhanaOpen);return;}
  const sadhanaToggle=event.target.closest('[data-sadhana-toggle]');if(sadhanaToggle){toggleSadhanaPractice(sadhanaToggle.dataset.sadhanaToggle);return;}
  const sadhanaDone=event.target.closest('[data-sadhana-done]');if(sadhanaDone){const state=getSadhanaProgress(),today=sadhanaTodayKey(),done=new Set(state.date===today?state.done||[]:[]);if(sadhanaDone.checked)done.add(sadhanaDone.dataset.sadhanaDone);else done.delete(sadhanaDone.dataset.sadhanaDone);localStorage.setItem(SADHANA_PROGRESS_KEY,JSON.stringify({date:today,done:[...done]}));renderMySadhana();return;}
  if(event.target.closest('[data-open-devalayaalu]')){navigate('#devalayaalu');return;}
  if(event.target.closest('[data-open-prakhyata]')){navigate('#devalayaalu/prakhyata');return;}
   const templeCollection=event.target.closest('[data-temple-collection]');if(templeCollection){navigate('#temple-collection/'+templeCollection.dataset.templeCollection);return;}
   const templeProjectOpen=event.target.closest('[data-temple-project-open]');if(templeProjectOpen){navigate('#temple-project/'+templeProjectOpen.dataset.templeProjectOpen);return;}
   const templeProjectRoute=event.target.closest('[data-temple-project-route]');if(templeProjectRoute){navigate(templeProjectRoute.dataset.templeProjectRoute);return;}
   const templeOpen=event.target.closest('[data-temple-open]');if(templeOpen){navigate('#temple/'+templeOpen.dataset.templeOpen);return;}
   const templeReading=event.target.closest('[data-temple-reading]');if(templeReading){const id=currentRoute.id;const route=templeReading.dataset.templeReading==='history'?'temple-history':'temple-sthala';navigate('#'+route+'/'+id);return;}
   const libraryCategory = event.target.closest('[data-library-category]');
  if (libraryCategory) { navigate('#category/' + libraryCategory.dataset.libraryCategory); return; }
  const poojaUseToggle=event.target.closest('[data-pooja-use-toggle]');
  if(poojaUseToggle){const panel=document.getElementById('poojaUseNoteContent');const expanded=poojaUseToggle.getAttribute('aria-expanded')==='true';poojaUseToggle.setAttribute('aria-expanded',String(!expanded));poojaUseToggle.querySelector('.pooja-use-plus').textContent=expanded?'+':'−';if(panel)panel.hidden=expanded;return;}
  if(event.target.closest('[data-pooja-reset]')){localStorage.removeItem(POOJA_PROGRESS_KEY);document.querySelectorAll('[data-pooja-check]').forEach(input=>{input.checked=false});return;}
  const poojaMarkRead=event.target.closest('[data-pooja-mark-read]');
  if(poojaMarkRead){
    const id=poojaMarkRead.dataset.poojaMarkRead,next=!Boolean(getPoojaProgress()[id]),label=next?'Mark as Unread':'Mark as Read';
    savePoojaProgress(id,next);
    document.querySelectorAll('[data-pooja-check="'+id+'"]').forEach(input=>{input.checked=next});
    poojaMarkRead.querySelector('span').textContent=label;
    poojaMarkRead.setAttribute('aria-label',label);
    poojaMarkRead.closest('details')?.removeAttribute('open');
    return;
  }
  const poojaCheck=event.target.closest('[data-pooja-check]');
  if(poojaCheck){savePoojaProgress(poojaCheck.dataset.poojaCheck,poojaCheck.checked);document.querySelectorAll('[data-pooja-check="'+poojaCheck.dataset.poojaCheck+'"]').forEach(input=>{if(input!==poojaCheck)input.checked=poojaCheck.checked});return;}
  const poojaOpen=event.target.closest('[data-pooja-section]');
  if(poojaOpen){navigate('#pooja-section/'+poojaOpen.dataset.poojaSection);return;}
  if(event.target.closest('[data-pooja-list]')){navigateToParent();return;}
  const slideTab=event.target.closest('[data-pc-slide]');if(slideTab){pcSetActiveSlide(Number(slideTab.dataset.pcSlide));return;}
  if(event.target.closest('#pcCalendarToggle')){pcCalendarExpanded=!pcCalendarExpanded;const content=document.getElementById('pcCalendarContent'),toggle=document.getElementById('pcCalendarToggle');if(content)content.hidden=!pcCalendarExpanded;if(toggle){toggle.setAttribute('aria-expanded',String(pcCalendarExpanded));toggle.innerHTML='<span aria-hidden="true">'+(pcCalendarExpanded?'−':'+')+'</span>';toggle.setAttribute('aria-label',pcCalendarExpanded?'Collapse calendar':'Expand calendar');}return;}
  if(event.target.closest('#pcPrevMonth')){pcCalendarMonth=new Date(pcCalendarMonth.getFullYear(),pcCalendarMonth.getMonth()-1,1);renderPanchangam();return;}
  if(event.target.closest('#pcNextMonth')){pcCalendarMonth=new Date(pcCalendarMonth.getFullYear(),pcCalendarMonth.getMonth()+1,1);renderPanchangam();return;}
  if(event.target.closest('#pcToday')){pcSelectDate(hyderabadDateKey(new Date()));return;}
  const pcDate=event.target.closest('[data-pc-date]');if(pcDate){pcSelectDate(pcDate.dataset.pcDate);return;}
  if(event.target.closest('#pcCopySankalpam')){const value=document.getElementById('pcSankalpam')?.textContent||'';if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>setText('pcCopySankalpam','Copied')).catch(()=>setText('pcCopySankalpam','Copy unavailable'));return;}
  if (event.target.closest('#previousDay')) { panchangaSelectedDate.setDate(panchangaSelectedDate.getDate()-1); renderPanchangam(); return; }
  if (event.target.closest('#nextDay')) { panchangaSelectedDate.setDate(panchangaSelectedDate.getDate()+1); renderPanchangam(); return; }
  const categoryButton = event.target.closest('.category-card');
  if (categoryButton) {
    navigate(`#category/${categoryButton.dataset.category}`);
    return;
  }

  const bhajanOpen = event.target.closest('[data-bhajan-open]');
  if (bhajanOpen) { navigate('#bhajan-read/' + bhajanOpen.dataset.bhajanOpen + '/' + bhajanOpen.dataset.bhajanIndex); return; }
  const bhajanReturn = event.target.closest('[data-bhajan-return]');
  if (bhajanReturn) {
    navigateToParent();
    return;
  }
  const bhajanScript = event.target.closest('[data-bhajan-script]');
  if (bhajanScript) {
    const reader = document.getElementById('bhajanReaderContent');
    const lyrics = reader?.querySelector('.bhajan-reader-lyrics');
    const collectionId = currentRoute.collectionId;
    const index = currentRoute.index;
    const songPromise = loadBhajanSource(collectionId);
    songPromise.then(data => {
      const song = data.songs?.[index];
      if (!lyrics || !song || !reader.contains(lyrics)) return;
      const script = bhajanScript.dataset.bhajanScript;
      lyrics.textContent = script === 'en' ? (song.lyricsEnglish || '') : (song.lyrics || '');
      lyrics.dataset.script = script;
      reader.querySelectorAll('[data-bhajan-script]').forEach(button => button.setAttribute('aria-pressed', String(button === bhajanScript)));
    });
    return;
  }
  const bhajanFont = event.target.closest('[data-bhajan-font]');
  if (bhajanFont) {
    const lyrics = document.querySelector('.bhajan-reader-lyrics');
    const controls = bhajanFont.closest('.font-size-control');
    if (lyrics && controls) {
      const current = parseFloat(lyrics.style.fontSize) || 18;
      const next = Math.max(16, Math.min(24, current + (bhajanFont.dataset.bhajanFont === 'up' ? 1 : -1)));
      lyrics.style.fontSize = next + 'px';
      localStorage.setItem('tattva-bhajan-lyrics-font-size', String(next));
      controls.querySelector('[data-bhajan-font="down"]').disabled = next <= 16;
      controls.querySelector('[data-bhajan-font="up"]').disabled = next >= 24;
    }
    return;
  }

  const mantraOpen = event.target.closest('[data-mantra-open]');
  if (mantraOpen) { navigate('#mantra-read/' + mantraOpen.dataset.mantraOpen); return; }
  const mantraList = event.target.closest('[data-mantra-list]');
  if (mantraList) { navigate('#mantra-list/' + mantraList.dataset.mantraList); return; }
  const mantraReturn = event.target.closest('[data-mantra-return]');
  if (mantraReturn) {
    if (mantraReturn.dataset.backPending === 'true') return;
    mantraReturn.dataset.backPending = 'true';
    mantraReturn.disabled = true;
    navigateToParent();
    return;
  }
  const poojaFontButton = event.target.closest('[data-pooja-font]');
  if (poojaFontButton) {
    const reader = document.getElementById('poojaSectionReader');
    if (reader) {
      const current = Number(reader.style.getPropertyValue('--pooja-mantra-font-size').replace('px','')) || 14;
      const next = Math.max(12, Math.min(20, current + (poojaFontButton.dataset.poojaFont === 'up' ? 1 : -1)));
      setPoojaMantraFontSize(reader,next);
      localStorage.setItem('tattva-pooja-mantra-font-size', String(next));
      reader.querySelector('[data-pooja-font="down"]').disabled = next <= 12;
      reader.querySelector('[data-pooja-font="up"]').disabled = next >= 20;
    }
    return;
  }

  const fontButton = event.target.closest('[data-mantra-font]');
  if (fontButton) {
    const reader = fontButton.closest('.mantra-reader-content');
    const mantraText = reader?.querySelector('.mantra-reader-verse .sanskrit');
    const controls = fontButton.closest('.font-size-control');
    if (mantraText && controls) {
      const isHanumanMantra = reader.classList.contains('hanuman-mantra-reader');
      const current = parseFloat(reader.style.getPropertyValue('--mantra-reader-font-size')) || (isHanumanMantra ? 20 : 22);
      const next = Math.max(18, Math.min(30, current + (fontButton.dataset.mantraFont === 'up' ? 1 : -1)));
      reader.style.setProperty('--mantra-reader-font-size', next + 'px');
      localStorage.setItem(isHanumanMantra ? 'tattva-hanuman-mantra-reader-font-size' : 'tattva-mantra-reader-font-size', String(next));
      controls.querySelector('[data-mantra-font="down"]').disabled = next <= 18;
      controls.querySelector('[data-mantra-font="up"]').disabled = next >= 30;
    }
    return;
  }


  const addCollection=event.target.closest('[data-add-collection]');
  if(addCollection){event.stopPropagation();addCollection.closest('details')?.removeAttribute('open');try{showCollectionSheet(JSON.parse(addCollection.dataset.addCollection))}catch(_){}return}
  if(event.target.closest('[data-collection-close]')){const e=document.getElementById('tattvaCollectionSheet');if(e){e.hidden=true;e.classList.remove('is-open')}return}
  if(event.target.closest('[data-collection-dialog-cancel]')){closeCollectionActionDialog();return}
  if(event.target.closest('[data-saved-tab]')){const nextTab=event.target.closest('[data-saved-tab]').dataset.savedTab;localStorage.setItem(COLLECTION_TAB_KEY,nextTab);if(nextTab!=='collections'){collectionSelectionMode=false;selectedCollectionIds.clear()}renderSaved();return}
  if(event.target.closest('[data-saved-create]')){event.target.closest('.saved-actions-menu')?.removeAttribute('open');const e=ensureCollectionSheet();collectionSheetItem=null;e.querySelector('#collectionSheetTitle').textContent='Create Collection';e.querySelector('#collectionSheetList').hidden=true;e.querySelector('[data-collection-confirm]').hidden=true;e.querySelector('#collectionCreateForm').hidden=false;e.hidden=false;e.classList.add('is-open');return}
  if(event.target.closest('[data-saved-select]')){event.target.closest('.saved-actions-menu')?.removeAttribute('open');localStorage.setItem(COLLECTION_TAB_KEY,'collections');collectionSelectionMode=true;selectedCollectionIds.clear();renderSaved();return}
  const iconCategory=event.target.closest('[data-collection-icon-category]');
  if(iconCategory){const root=iconCategory.closest('#tattvaCollectionSheet,.collection-action-dialog-overlay');if(root){collectionIconCategory=iconCategory.dataset.collectionIconCategory;renderCollectionIconPicker(root)}return}
  const iconOption=event.target.closest('[data-collection-icon]');
  if(iconOption){const root=iconOption.closest('#tattvaCollectionSheet,.collection-action-dialog-overlay'),field=root?.querySelector('form [name="icon"]');if(field){field.value=iconOption.dataset.collectionIcon;renderCollectionIconPicker(root)}return}
  const createForm=event.target.closest('#collectionCreateForm');if(createForm&&event.target===createForm.querySelector('button[type=submit]')){event.preventDefault();const fd=new FormData(createForm),x=createUserCollection(fd.get('name'),fd.get('description'),fd.get('icon'));if(x&&collectionSheetItem){if(!x.items.some(y=>cKey(y)===cKey(collectionSheetItem)))x.items.push(collectionSheetItem);persistUserCollections()}const e=document.getElementById('tattvaCollectionSheet');if(e){e.hidden=true;e.classList.remove('is-open');createForm.reset();createForm.hidden=true;e.querySelector('#collectionSheetList').hidden=false;e.querySelector('[data-collection-confirm]').hidden=false;e.querySelector('#collectionSheetTitle').textContent='Add to Collection'}if(currentRoute.type==='collection-detail')renderCollectionDetail(currentRoute.id);else renderSaved();return}
  if(event.target.closest('[data-collection-confirm]')){const e=document.getElementById('tattvaCollectionSheet');const selected=[...(e?.querySelectorAll('input[type=checkbox]:checked')||[])].map(x=>x.value);selected.forEach(id=>{const c=userCollections.find(x=>x.id===id);if(c&&!c.items.some(y=>cKey(y)===cKey(collectionSheetItem)))c.items.push(collectionSheetItem)});persistUserCollections();if(e){e.hidden=true;e.classList.remove('is-open')}if(currentRoute.type==='collection-detail')renderCollectionDetail(currentRoute.id);return}
  const collectionCheckbox=event.target.closest('[data-select-collection]');
  if(collectionCheckbox){if(collectionCheckbox.checked)selectedCollectionIds.add(collectionCheckbox.dataset.selectCollection);else selectedCollectionIds.delete(collectionCheckbox.dataset.selectCollection);renderSaved();return}
  if(event.target.closest('[data-cancel-collection-selection]')){collectionSelectionMode=false;selectedCollectionIds.clear();renderSaved();return}
  if(event.target.closest('[data-delete-selected-collections]')){if(!selectedCollectionIds.size)return;openCollectionActionDialog('bulk-delete');return}
  const openCollection=event.target.closest('[data-open-collection]');if(openCollection){navigate('#collection/'+openCollection.dataset.openCollection);return}
  if(event.target.closest('[data-collection-back]')){navigateToParent();return}
  const openCollectionItem=event.target.closest('[data-collection-item]');if(openCollectionItem){const c=userCollections.find(x=>x.id===activeCollectionId),item=c?.items[Number(openCollectionItem.dataset.collectionItem)];if(item){if(item.type==='bhajan')navigate('#bhajan-read/'+item.source+'/'+item.index);else if(item.type==='pooja')navigate('#pooja-section/'+item.id);else navigate('#mantra-read/'+item.id)}return}
  const listCollectionAction=event.target.closest('[data-collection-list-action]');
  if(listCollectionAction){const id=listCollectionAction.dataset.collectionId,action=listCollectionAction.dataset.collectionListAction;listCollectionAction.closest('details')?.removeAttribute('open');if(action==='rename'||action==='delete')openCollectionActionDialog(action,id);return}
  const detailAction=event.target.closest('[data-detail-collection-action]');
  if(detailAction){const id=activeCollectionId,action=detailAction.dataset.detailCollectionAction;detailAction.closest('details')?.removeAttribute('open');if(action==='arrange'){collectionArrangeMode=true;renderCollectionDetail(id);return}if(action==='rename'||action==='delete')openCollectionActionDialog(action,id);return}
  if(event.target.closest('[data-collection-arrange-toggle]')){collectionArrangeMode=!collectionArrangeMode;renderCollectionDetail(activeCollectionId);return}
  if(event.target.closest('[data-collection-arrange-done]')){collectionArrangeMode=false;renderCollectionDetail(activeCollectionId);return}
  const removeCollectionItem=event.target.closest('[data-collection-item-action="remove"]');if(removeCollectionItem){event.preventDefault();event.stopPropagation();removeCollectionItem.closest('details')?.removeAttribute('open');openCollectionActionDialog('remove',activeCollectionId,Number.parseInt(removeCollectionItem.dataset.itemIndex,10));return}
  const saveButton = event.target.closest('[data-save-item]');
  if (saveButton) {
    const id = saveButton.dataset.saveItem;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    saveItems();
    if (currentRoute.type === 'category') renderCategory(currentRoute.key);
    else if (currentRoute.type === 'item') renderItem(currentRoute.id, currentRoute.categoryKey);
    else if (currentRoute.type === 'saved') renderSaved();
    else renderHome();
    return;
  }

  const entry = event.target.closest('[data-open-item]');
  if (entry && !event.target.closest('button')) {
    navigate(`#item/${entry.dataset.openItem}`);
    return;
  }

  const screenBack = event.target.closest('[data-go-back], .back-link');
  if (screenBack) {
    navigateToParent();
    return;
  }

  if (event.target.closest('#showAll') || event.target.closest('#navLibrary')) {
    navigate('#library');
    return;
  }

  if (event.target.closest('#navSaved')) {
    navigate('#saved');
    return;
  }

  if (event.target.closest('#navPanchangam')) {
    navigate('#panchangam');
    return;
  }

  if (event.target.closest('[data-nav="home"]')) {
    navigate('#home');
  }
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDrawer(); });
let pcTouchStartX=0;
document.addEventListener('touchstart',event=>{if(event.target.closest('#pcSliderViewport'))pcTouchStartX=event.changedTouches[0].clientX},{passive:true});
document.addEventListener('touchend',event=>{if(!event.target.closest('#pcSliderViewport'))return;const delta=event.changedTouches[0].clientX-pcTouchStartX;if(Math.abs(delta)>45)pcSetActiveSlide(pcActiveSlide+(delta<0?1:-1))},{passive:true});

document.addEventListener('input', event => {
  if (event.target.id !== 'globalSearchInput') return;
  const query = event.target.value.trim().toLocaleLowerCase();
  const list = document.getElementById('searchResults');
  if (!list) return;
  const matches = allItems.filter(item => `${item.title} ${item.subtitle} ${categoryNames[Object.keys(categories).find(key=>categories[key].items.some(entry=>entry.id===item.id))]}`.toLocaleLowerCase().includes(query));
  list.innerHTML = matches.map(item => {
    const key = Object.keys(categories).find(categoryKey => categories[categoryKey].items.some(entry => entry.id === item.id));
    return itemCard(item, key);
  }).join('') || '<p class="page-note">No matching collections yet. Try another word.</p>';
});
document.addEventListener('change', event => {
  if(event.target.id==='contentLanguageSelect'){setContentLanguage(event.target.value);return;}
  if(event.target.id==='contentFontSizeSelect'){setContentFontSize(event.target.value);renderSettings();return;}
  if(event.target.id==='themeSelect'){localStorage.setItem('tattva-theme',event.target.value);applyTheme(event.target.value);renderSettings();return;}
  if (event.target.id === 'panchangaSystem') {
    localStorage.setItem('tattva-panchanga-system', event.target.value);
    renderPanchangam();
    return;
  }
  if (event.target.id === 'siddhantaSelect') {
    localStorage.setItem('tattva-siddhanta', event.target.value);
    renderPanchangam();
  }
});

function applyTheme(theme) {
  const preference = ['light','dark','system'].includes(theme) ? theme : 'system';
  const isDark = preference === 'system'
    ? window.matchMedia?.('(prefers-color-scheme: dark)').matches === true
    : preference === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.body.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  const toggle = document.getElementById('themeToggle');
  const glyph = toggle?.querySelector('.theme-glyph');
  if (glyph) glyph.textContent = isDark ? '☼' : '☾';
  if (toggle) {
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#151F2C' : '#EDF1F4');
}

function initializeLanguageOnboarding(){
  const screen=document.getElementById('languageOnboarding');
  if(!screen||!window.TattvaLanguage.needsOnboarding())return;
  document.body.classList.add('language-onboarding-active');
  screen.hidden=false;
}
document.addEventListener('click',event=>{
  const choice=event.target.closest('[data-language-choice]');
  if(!choice)return;
  const language=choice.dataset.languageChoice;
  if(!['te','en','hybrid'].includes(language))return;
  setContentLanguage(language);
  document.body.classList.remove('language-onboarding-active');
  const screen=document.getElementById('languageOnboarding');
  if(screen)screen.hidden=true;
  navigate('#home',false);
});

initializeLanguageOnboarding();
applyContentLanguage();
window.TattvaLanguage.applyInterfaceTranslations(document);
const interfaceTranslationObserver=new MutationObserver(records=>{
  if(records.some(record=>record.addedNodes.length))window.TattvaLanguage.applyInterfaceTranslations(document);
});
interfaceTranslationObserver.observe(document.body,{childList:true,subtree:true});
const savedTheme = localStorage.getItem('tattva-theme');
const legacyTheme = localStorage.getItem('tattva-dark');
const initialTheme = savedTheme || (legacyTheme === 'true' ? 'dark' : legacyTheme === 'false' ? 'light' : 'system');
applyTheme(initialTheme);
const systemThemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
systemThemeQuery?.addEventListener?.('change', () => {
  const preference = localStorage.getItem('tattva-theme') || (legacyTheme === 'true' ? 'dark' : legacyTheme === 'false' ? 'light' : 'system');
  if (preference === 'system') applyTheme('system');
});

document.addEventListener('click', event => {
  if (!event.target.closest('#themeToggle')) return;
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('tattva-theme', nextTheme);
  applyTheme(nextTheme);
  const button = document.getElementById('themeToggle');
  const label = nextTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const text = button?.querySelector('.settings-theme-label');
  if (text) text.textContent = label;
});
window.addEventListener('popstate', () => navigate(window.location.hash || '#home', false));
navigate(window.location.hash || '#home', false);
finishTattvaStartup();

if ('serviceWorker' in navigator) {
  let refreshingForWorker = false;
  let appServiceWorkerRegistration = null;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshingForWorker) return;
    refreshingForWorker = true;
    window.location.reload();
  });

  function checkForAppUpdate() {
    if (!appServiceWorkerRegistration || document.visibilityState !== 'visible') return;
    appServiceWorkerRegistration.update().catch(() => {});
  }

  // Check on launch, and again whenever an installed app returns to the foreground.
  document.addEventListener('visibilitychange', checkForAppUpdate);
  window.addEventListener('pageshow', checkForAppUpdate);

  window.addEventListener('load', async () => {
    try {
      appServiceWorkerRegistration = await navigator.serviceWorker.register('./service-worker.js', {updateViaCache:'none'});
      await appServiceWorkerRegistration.update();
    } catch (_) {}
  });
}