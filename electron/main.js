const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs').promises;

let mainWindow;
let currentConfigPath = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png'),
    title: 'Legendary Gaming - Lethal Quests Editor'
  });

  // Development mode
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers

// Open config file
ipcMain.handle('open-config', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const config = JSON.parse(content);
      currentConfigPath = filePath;
      return { success: true, data: config, path: filePath };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
  return { success: false, error: 'No file selected' };
});

// Save config file
ipcMain.handle('save-config', async (event, config) => {
  if (!currentConfigPath) {
    const result = await dialog.showSaveDialog(mainWindow, {
      defaultPath: 'config.json',
      filters: [
        { name: 'JSON Files', extensions: ['json'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (result.canceled) {
      return { success: false, error: 'Save canceled' };
    }
    currentConfigPath = result.filePath;
  }

  try {
    await fs.writeFile(currentConfigPath, JSON.stringify(config, null, 2), 'utf-8');
    return { success: true, path: currentConfigPath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Save as
ipcMain.handle('save-config-as', async (event, config) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: currentConfigPath || 'config.json',
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (result.canceled) {
    return { success: false, error: 'Save canceled' };
  }

  try {
    await fs.writeFile(result.filePath, JSON.stringify(config, null, 2), 'utf-8');
    currentConfigPath = result.filePath;
    return { success: true, path: result.filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get current config path
ipcMain.handle('get-config-path', () => {
  return currentConfigPath;
});

// New config
ipcMain.handle('new-config', () => {
  currentConfigPath = null;
  return { success: true };
});