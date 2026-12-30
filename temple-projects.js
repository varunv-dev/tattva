/* TATTVA Temple Projects runtime.
 * Loads registry-driven temple projects and locale-specific page records.
 * Project content remains separate from the legacy temple catalogue.
 */
(function(global){
  'use strict';
  const ROOT='./data/temple-projects/';
  let registryPromise=null;
  const projectPromises=new Map();
  const pagePromises=new Map();

  async function readJson(path){
    const response=await fetch(path);
    if(!response.ok)throw new Error('Unable to load temple project resource: '+path);
    return response.json();
  }
  function loadRegistry(){
    if(!registryPromise)registryPromise=readJson(ROOT+'registry.json').catch(error=>{registryPromise=null;throw error;});
    return registryPromise;
  }
  async function loadProject(projectId){
    if(!projectPromises.has(projectId)){
      const promise=(async()=>{
        const registry=await loadRegistry();
        const entry=(registry.projects||[]).find(item=>item.id===projectId);
        if(!entry)throw new Error('Temple project not found: '+projectId);
        const manifest=await readJson(entry.manifest.startsWith('./')?entry.manifest:'./'+entry.manifest);
        if(manifest.project?.id!==projectId)throw new Error('Temple project manifest ID mismatch');
        return {entry,manifest};
      })().catch(error=>{projectPromises.delete(projectId);throw error;});
      projectPromises.set(projectId,promise);
    }
    return projectPromises.get(projectId);
  }
  async function loadPage(projectId,pageId,locale){
    const key=[projectId,pageId,locale].join(':');
    if(!pagePromises.has(key)){
      const promise=(async()=>{
        const project=await loadProject(projectId);
        const record=project.manifest.pages?.[pageId];
        const path=record?.files?.[locale];
        if(!path)throw new Error('Temple project page or locale not found: '+pageId+'/'+locale);
        const page=await readJson(ROOT+projectId+'/'+path);
        if(page.id!==pageId||page.locale!==locale)throw new Error('Temple project page identity mismatch');
        return page;
      })().catch(error=>{pagePromises.delete(key);throw error;});
      pagePromises.set(key,promise);
    }
    return pagePromises.get(key);
  }
  function getPageRoute(projectId,manifest,pageId){
    if(pageId===manifest.project.pageId)return '#temple-project/'+projectId;
    const byId=new Map((manifest.navigation||[]).map(node=>[node.id,node]));
    const path=[];
    let node=byId.get(pageId);
    while(node){
      path.unshift(node.id);
      if(node.parentId===manifest.project.pageId)break;
      node=byId.get(node.parentId);
    }
    return '#temple-project/'+projectId+(path.length?'/'+path.join('/'):'');
  }
  function getPageIdFromPath(manifest,path){
    return path.length?path[path.length-1]:manifest.project.pageId;
  }
  function getParentPageRoute(projectId,manifest,pagePath){
    if(!pagePath.length)return '#temple-collection/major-temples';
    if(pagePath.length===1)return '#temple-project/'+projectId;
    return '#temple-project/'+projectId+'/'+pagePath.slice(0,-1).join('/');
  }
  global.TattvaTempleProjects=Object.freeze({
    loadRegistry,loadProject,loadPage,getPageRoute,getPageIdFromPath,getParentPageRoute
  });
})(window);
