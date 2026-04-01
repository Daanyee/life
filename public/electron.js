const { app, BrowserWindow, ipcMain } = require('electron');
const { exec } = require('child_process');
const io = require('socket.io-client');

let mainWindow;
let wardenInterval;
let alarmInterval;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  mainWindow.loadURL('http://localhost:3000'); // Load React app

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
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

// Connect to server via Socket.io
const socket = io('http://localhost:5000');

socket.on('heartbeat', (data) => {
  // Handle heartbeat
  console.log('Heartbeat:', data);
});

// Warden service: Monitor processes every 1 second
wardenInterval = setInterval(() => {
  // Check running processes
  exec('tasklist', (error, stdout, stderr) => {
    if (error) {
      console.error(`Error: ${error.message}`);
      return;
    }

    const processes = stdout.split('\n');
    const mezgebeRunning = processes.some(line => line.includes('mezgebe_hiwot.exe'));

    // Logic for alarms and killing apps
    // For now, placeholder
    if (mezgebeRunning) {
      // Silence 22:45 alarm
    }

    // Kill unauthorized apps during active task
    // Placeholder: Kill specific apps
  });
}, 1000);

// Binary Compliance: Alarms at 22:45 and 05:00
function checkTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();

  if (hours === 22 && minutes === 45) {
    // Trigger un-silenceable alarm
    // Placeholder: Play sound or notification
    console.log('22:45 Alarm triggered');
  }

  if (hours === 5 && minutes === 0) {
    // Trigger alarm, silence after 16 tasks
    console.log('05:00 Alarm triggered');
  }
}

alarmInterval = setInterval(checkTime, 60000); // Check every minute

// IPC for communication with renderer
ipcMain.on('submit-task', (event, arg) => {
  socket.emit('submitTask', arg);
});