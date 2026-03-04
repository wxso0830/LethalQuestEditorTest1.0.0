const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openConfig: () => ipcRenderer.invoke('open-config'),
  saveConfig: (config) => ipcRenderer.invoke('save-config', config),
  saveConfigAs: (config) => ipcRenderer.invoke('save-config-as', config),
  getConfigPath: () => ipcRenderer.invoke('get-config-path'),
  newConfig: () => ipcRenderer.invoke('new-config')
});