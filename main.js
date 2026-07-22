const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    title: 'Savaş Evrimi',
    resizable: true,
    fullscreenable: true,
    autoHideMenuBar: true,
    backgroundColor: '#1a1a2e',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false);

  // F11 ile tam ekran
  win.webContents.on('before-input-event', (event, input) => {
    if (input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
    }
  });

  // Pencere restore olunca canvas'ı yenile
  win.on('restore', () => {
    win.webContents.executeJavaScript('resize()').catch(() => {});
  });
  win.on('focus', () => {
    win.webContents.executeJavaScript('resize()').catch(() => {});
  });
}

app.commandLine.appendSwitch('disable-http-cache');
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});