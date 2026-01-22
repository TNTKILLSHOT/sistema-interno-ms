
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const BASE_DIR = app.isPackaged ? path.dirname(process.execPath) : __dirname;
const DATA_DIR = path.join(BASE_DIR, 'data_matriz');
const DB_FILE = path.join(DATA_DIR, 'kv.json');
const LOCK_FILE = path.join(DATA_DIR, 'kv.lock');

function ensureData(){
  try { fs.mkdirSync(DATA_DIR, { recursive: true }); } catch {}
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify({}), 'utf8');
}
ensureData();

function readKV(){
  try{ return JSON.parse(fs.readFileSync(DB_FILE, 'utf8') || '{}'); }catch(e){ return {}; }
}
function writeKV(obj){
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}
async function acquireLock(timeoutMs=5000){
  const start = Date.now();
  while(true){
    try{
      const fd = fs.openSync(LOCK_FILE, 'wx'); // exclusivo
      fs.writeSync(fd, String(process.pid));
      fs.closeSync(fd);
      return true;
    }catch(e){
      await new Promise(r=>setTimeout(r,50));
      if (Date.now()-start > timeoutMs) throw new Error('lock-timeout');
    }
  }
}
function releaseLock(){ try{ fs.unlinkSync(LOCK_FILE); }catch(e){} }

function createWindow(){
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    webPreferences:{
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.removeMenu?.();
  win.loadFile(path.join('renderer','index.html'));
}

app.whenReady().then(()=>{
  ipcMain.handle('kv:all', async ()=> Object.entries(readKV()).map(([k,v])=>({k,v})));
  ipcMain.handle('kv:get', async (e,key)=> readKV()[key] ?? null);
  ipcMain.handle('kv:set', async (e,key,val)=>{
    await acquireLock().catch(()=>{});
    try{ const kv = readKV(); kv[key]=val; writeKV(kv); } finally { releaseLock(); }
    return true;
  });
  ipcMain.handle('kv:bulkSet', async (e,entries)=>{
    await acquireLock().catch(()=>{});
    try{
      const kv = readKV(); for (const {k,v} of entries) kv[k]=v; writeKV(kv);
    } finally { releaseLock(); }
    return true;
  });
  createWindow();
  app.on('activate', ()=>{ if (BrowserWindow.getAllWindows().length===0) createWindow(); });
});
app.on('window-all-closed', ()=>{ if (process.platform!=='darwin') app.quit(); });
