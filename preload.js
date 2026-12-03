const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("smlPrint", {
  print: () => ipcRenderer.send("sml:print")
});
