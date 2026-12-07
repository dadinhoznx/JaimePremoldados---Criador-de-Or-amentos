const {contextBridge,ipcRenderer:r}=require('electron');
contextBridge.exposeInMainWorld('api',{save:(n,d)=>r.invoke('save',n,d),list:()=>r.invoke('list'),read:n=>r.invoke('read',n),del:n=>r.invoke('del',n),pdf:n=>r.invoke('pdf',n),catGet:()=>r.invoke('catGet'),catSet:c=>r.invoke('catSet',c)});
