const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('counter', {
getCount: () => ipcRenderer.invoke('counter:get'),
add: () => ipcRenderer.invoke('counter:add'),
});