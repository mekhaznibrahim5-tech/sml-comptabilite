
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    title: "SML Comptabilite",
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile(path.join(__dirname, "docs", "index.html"));
}

ipcMain.on("sml:print", (event) => {
  const printWindow = BrowserWindow.fromWebContents(event.sender);
  if (!printWindow || printWindow.isDestroyed()) return;
  printWindow.webContents.print({ silent: false, printBackground: true }, (success, failureReason) => {
    event.sender.send("sml:print-result", { success, reason: failureReason || "" });
  });
});

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
