
const { contextBridge, ipcRenderer } = require('electron');

(async () => {
  const rows = await ipcRenderer.invoke('kv:all');
  const cache = {};
  rows.forEach(({k,v})=>{
    cache[k]=v;
    try{ localStorage.setItem(k,v); }catch(_){}
  });

  const originalSet = localStorage.setItem.bind(localStorage);
  const originalGet = localStorage.getItem.bind(localStorage);

  localStorage.getItem = (k)=> (k in cache ? cache[k] : originalGet(k));
  localStorage.setItem = async (k,v)=>{
    cache[k]=v;
    try{ originalSet(k,v); }catch(_){}
    try{ await ipcRenderer.invoke('kv:set', k, v); }catch(e){ console.warn('kv:set failed', e); }
  };

  contextBridge.exposeInMainWorld('SMOP', { storage: 'json-share', company: 'matriz' });
})();
