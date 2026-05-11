const { app, BrowserWindow, ipcMain} = require('electron');
const path = require('path');
let count = 0;
ipcMain.handle('counter:get', () => count);
ipcMain.handle('counter:add', () => ++count);
ipcMain.handle('counter:decrement', () => --count);
ipcMain.handle('counter:reset', () => { count = 0; return count; });



function createWindow() {
const win = new BrowserWindow({
width: 800,
height: 600,
webPreferences: {
preload: path.join(__dirname, 'preload.js'), 
contextIsolation: true, 
nodeIntegration: false 
}
});
win.loadFile('renderer/index.html');

win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {

if (process.platform !== 'darwin') app.quit();
}); 