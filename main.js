const {app,BrowserWindow,ipcMain,dialog}=require('electron');
const fs=require('fs'),path=require('path');
let win;
const dir=()=>{const d=path.join(app.getPath('documents'),'Orçamentos Jaime');fs.mkdirSync(d,{recursive:true});return d};
const safe=n=>String(n).replace(/[\\/:*?"<>|]/g,'').trim()||'orcamento';
const file=(n,ext)=>path.join(dir(),safe(n)+ext);
app.whenReady().then(()=>{
  win=new BrowserWindow({width:900,height:1000,autoHideMenuBar:true,title:'Orçamentos – Jaime Premoldados',webPreferences:{preload:path.join(__dirname,'preload.js')}});
  win.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());
ipcMain.handle('save',(e,n,d)=>{fs.writeFileSync(file(n,'.json'),JSON.stringify(d));return safe(n)});
ipcMain.handle('list',()=>fs.readdirSync(dir()).filter(f=>f.endsWith('.json')).map(f=>({name:f.slice(0,-5),t:fs.statSync(path.join(dir(),f)).mtimeMs})).sort((a,b)=>b.t-a.t));
ipcMain.handle('read',(e,n)=>JSON.parse(fs.readFileSync(file(n,'.json'),'utf8')));
ipcMain.handle('del',(e,n)=>{fs.unlinkSync(file(n,'.json'))});
ipcMain.handle('pdf',async(e,n)=>{
  const r=await dialog.showSaveDialog(win,{defaultPath:file(n,'.pdf'),filters:[{name:'PDF',extensions:['pdf']}]});
  if(r.canceled)return false;
  const buf=await win.webContents.printToPDF({pageSize:'A4',printBackground:true,margins:{marginType:'none'}});
  fs.writeFileSync(r.filePath,buf);return r.filePath;
});
ipcMain.handle('catGet',()=>{try{return JSON.parse(fs.readFileSync(path.join(dir(),'produtos.dat'),'utf8'))}catch(e){return null}});
ipcMain.handle('catSet',(e,c)=>{fs.writeFileSync(path.join(dir(),'produtos.dat'),JSON.stringify(c))});
