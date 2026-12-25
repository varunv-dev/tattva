/* TATTVA Scripture data loader — collection-level fetch and session cache. */
(function(){
'use strict';
const base='./data/scriptures/';
const cache=new Map();
const files={index:'index.json',references:'library-reference.json','bhagavad-gita':'bhagavad-gita/passages.json',upanishads:'upanishads/passages.json'};
function loadJson(key,path){
 if(cache.has(key))return cache.get(key);
 const request=fetch(base+path,{cache:'no-cache'}).then(response=>{
  if(!response.ok)throw new Error('Unable to load Scripture data: '+path+' ('+response.status+')');
  return response.json();
 });
 const tracked=window.TattvaLoading?.track?window.TattvaLoading.track(request):request;
 const safe=tracked.catch(error=>{cache.delete(key);throw error;});
 cache.set(key,safe);
 return safe;
}
function loadIndex(){return loadJson('index',files.index);}
function loadLibraryReference(){return loadJson('references',files.references);}
function loadCollectionPassages(collectionId){
 const path=files[collectionId];
 if(!path)return Promise.resolve([]);
 return loadJson('passages:'+collectionId,path).then(data=>Array.isArray(data.passages)?data.passages:[]);
}
function loadGitaChapter(chapterNumber){
 if(Number(chapterNumber)!==1)return Promise.resolve(null);
 return loadJson('gita-chapter-01','bhagavad-gita/chapter-01.json');
}
function collectionForPassage(id){
 if(typeof id!=='string')return null;
 if(id.startsWith('gita-'))return 'bhagavad-gita';
 if(id.startsWith('isha-')||id.startsWith('katha-'))return 'upanishads';
 return null;
}
async function loadPassageById(id){
 const collection=collectionForPassage(id);
 if(!collection)return null;
 const passages=await loadCollectionPassages(collection);
 return passages.find(p=>p.id===id)||null;
}
async function loadPassagesByIds(ids){
 const requested=[...new Set((Array.isArray(ids)?ids:[]).filter(id=>typeof id==='string'))];
 const collections=[...new Set(requested.map(collectionForPassage).filter(Boolean))];
 const groups=await Promise.all(collections.map(loadCollectionPassages));
 const all=groups.flat();
 return requested.map(id=>all.find(p=>p.id===id)).filter(Boolean);
}
async function loadHomeData(){
 const [index,references]=await Promise.all([loadIndex(),loadLibraryReference()]);
 return {index,references};
}
window.TattvaScriptureData={loadIndex,loadLibraryReference,loadCollectionPassages,loadGitaChapter,loadPassageById,loadPassagesByIds,loadHomeData,getCachedFileCount:()=>cache.size};
})();
