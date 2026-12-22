/* TATTVA language foundation.
 * Profiles: te (Telugu), en (English), hybrid (preserve the pre-localization presentation).
 * Keep this module independent from content modules so future languages can be added safely.
 */
(function(global){
  'use strict';

  const STORAGE_KEY='tattva-content-language';
  const PROFILES=Object.freeze({
    te:Object.freeze({id:'te',label:'తెలుగు',documentLanguage:'te'}),
    en:Object.freeze({id:'en',label:'English',documentLanguage:'en'}),
    hybrid:Object.freeze({id:'hybrid',label:'Hybrid',documentLanguage:'en'})
  });
  const LEGACY_DATA_KEYS=Object.freeze([
    'tattva-theme','tattva-dark','tattva-saved','tattva-panchanga-system',
    'tattva-siddhanta','tattva-content-font-size','tattva-sadhana-selected',
    'tattva-sadhana-progress','tattva-ayyappa-pooja-progress',
    'tattva-scripture-progress','tattva-scripture-bookmarks'
  ]);

  function readStoredLanguage(){
    try{
      const value=global.localStorage.getItem(STORAGE_KEY);
      return Object.prototype.hasOwnProperty.call(PROFILES,value)?value:null;
    }catch(_){return null;}
  }

  function hasExistingInstallationData(){
    try{return LEGACY_DATA_KEYS.some(key=>global.localStorage.getItem(key)!==null);}
    catch(_){return false;}
  }

  function needsOnboarding(){
    return readStoredLanguage()===null&&!hasExistingInstallationData();
  }

  function getLanguage(){
    const stored=readStoredLanguage();
    if(stored)return stored;

    // Migrate installations that predate the language preference without
    // changing any of their other saved settings or devotional progress.
    if(hasExistingInstallationData()){
      try{global.localStorage.setItem(STORAGE_KEY,'te');}catch(_){}
      return 'te';
    }

    // Temporary runtime presentation for a genuinely new installation.
    // Phase 3 will present the mandatory language chooser before Home.
    return 'hybrid';
  }

  function setLanguage(language){
    if(!Object.prototype.hasOwnProperty.call(PROFILES,language)){
      throw new TypeError('Unsupported TATTVA language profile: '+language);
    }
    global.localStorage.setItem(STORAGE_KEY,language);
    global.dispatchEvent(new CustomEvent('tattva:languagechange',{detail:{language}}));
    return language;
  }

  function translate(key,dictionary,language=getLanguage()){
    const entry=dictionary?.[key];
    if(!entry||typeof entry[language]!=='string'||entry[language].trim()==='')return null;
    return entry[language];
  }

  function validateDictionary(dictionary,requiredProfiles=['te','en','hybrid']){
    const missing=[];
    Object.entries(dictionary||{}).forEach(([key,translations])=>{
      requiredProfiles.forEach(profile=>{
        if(!Object.prototype.hasOwnProperty.call(PROFILES,profile))return;
        if(typeof translations?.[profile]!=='string'||translations[profile].trim()===''){
          missing.push({key,profile});
        }
      });
    });
    return {valid:missing.length===0,missing};
  }

  global.TattvaLanguage=Object.freeze({
    STORAGE_KEY,PROFILES,LEGACY_DATA_KEYS,
    getLanguage,readStoredLanguage,hasExistingInstallationData,needsOnboarding,
    setLanguage,translate,validateDictionary
  });
})(window);
