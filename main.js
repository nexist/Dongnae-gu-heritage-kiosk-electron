"use strict"
const { app, BrowserWindow } = require('electron');
const express = require('express');
const path = require('path');

const server = express();
const port = 3000;

server.use(express.static(path.join(__dirname, 'public')));
server.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

function createWindow () {
  const win = new BrowserWindow({
    fullscreen: true,
    // frame: false,
    // autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadURL(`http://localhost:${port}`);
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
})
