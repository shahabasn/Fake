// Matrix Rain Background Effect
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const alphabet = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%&".split("");
const fontSize = 14;
const columns = Math.floor(canvas.width / fontSize);
const rainDrops = Array(columns).fill(1);

const drawMatrix = () => {
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff00";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < rainDrops.length; i++) {
    const text = alphabet[Math.floor(Math.random() * alphabet.length)];
    ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

    if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      rainDrops[i] = 0;
    }
    rainDrops[i]++;
  }
};

let matrixInterval = setInterval(drawMatrix, 35);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// HARMFUL-LOOKING BUT COMPLETELY DUMMY LOGS (FUNNY PRANK)
const logs = [
  { text: "[*] Booting Terminal Diagnostic Interface v4.82...", type: "info" },
  { text: "[*] Establishing connection to host localhost...", type: "info" },
  { text: "[+] Connection established at port 8080.", type: "success" },
  { text: "[*] Fetching device telemetry...", type: "info" },
  { text: "[!] WARNING: Host firewall is active. Preparing bypass tunnel...", type: "warning" },
  { text: "[*] Scanning security protocols...", type: "info" },
  { text: "[+] Security protocol decrypted successfully.", type: "success" },
  { text: "[*] Searching system root files...", type: "info" },
  { text: "[*] Locating directories: /Documents, /Pictures, /Downloads", type: "info" },
  { text: "[+] Found 4,812 cache files.", type: "success" },
  { text: "[*] Scanning browser database history...", type: "info" },
  { text: "[!] WARNING: Excessive gaming history detected!...", type: "warning" },
  { text: "[+] Located 47 saved cookie sessions for chocolate cookies.", type: "success" },
  { text: "[*] Overriding core operational limits...", type: "info" },
  { text: "[-] ERROR: Attempting buffer overflow protection bypass...", type: "error" },
  { text: "[+] Bypass successful. Accessing system virtual memory...", type: "success" },
  { text: "[*] Scanning system folders for secret homework folder...", type: "info" },
  { text: "[!] Warning: 'Homework' folder is suspiciously 50GB in size...", type: "warning" },
  { text: "[*] Scanning user social index...", type: "info" },
  { text: "[+] Detected high levels of humor and friendliness on this device.", type: "success" },
  { text: "[*] Compiling report logs...", type: "info" },
  { text: "[*] Cleaning up virtual diagnostics signatures...", type: "info" },
  { text: "[*] System extraction buffer initialization started...", type: "info" }
];

const terminalLogs = document.getElementById("terminal-logs");
const progressContainer = document.getElementById("progress-container");
const progressFill = document.getElementById("progress-fill");
const progressPercentage = document.getElementById("progress-percentage");
const prankOverlay = document.getElementById("prank-overlay");
const closeBtn = document.getElementById("close-btn");

let logIndex = 0;

function addLogLine(text, type) {
  const line = document.createElement("div");
  line.className = `log-line ${type}`;
  line.textContent = text;
  terminalLogs.appendChild(line);
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

function startScanning() {
  if (logIndex < logs.length) {
    const log = logs[logIndex];
    addLogLine(log.text, log.type);
    logIndex++;
    
    // Slower delays (500ms to 1200ms) to make it look like actual heavy scanning
    const delay = Math.random() * 700 + 500;
    setTimeout(startScanning, delay);
  } else {
    // Show progress bar after printing logs
    progressContainer.style.display = "block";
    startProgressBar();
  }
}

function startProgressBar() {
  let progress = 0;
  addLogLine("[!] INITIALIZING DUMMY PROGRESS SEQUENCE...", "warning");
  
  // Slower progress bar tick interval (120ms instead of 80ms) for longer running time
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 2) + 1; // Increment by 1 or 2 to make it take longer
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      progressFill.style.width = `100%`;
      progressPercentage.textContent = `100%`;
      
      addLogLine("[+] SEQUENCE COMPLETED.", "success");
      
      setTimeout(() => {
        // Trigger prank warning modal
        prankOverlay.style.display = "flex";
      }, 1200);
    } else {
      progressFill.style.width = `${progress}%`;
      progressPercentage.textContent = `${progress}%`;
      
      if (progress === 15) {
        addLogLine("[*] Running background diagnostic trace...", "info");
      } else if (progress === 40) {
        addLogLine("[!] Warning: RAM allocation threshold high.", "warning");
      } else if (progress === 65) {
        addLogLine("[+] Virtual modules mapping finished.", "success");
      } else if (progress === 88) {
        addLogLine("[*] Finalizing harmless diagnostics report...", "info");
      }
    }
  }, 120);
}

// Start simulation on page load
window.addEventListener("load", () => {
  setTimeout(startScanning, 1500);
});

// Close button logic
closeBtn.addEventListener("click", () => {
  prankOverlay.style.display = "none";
  terminalLogs.innerHTML = "";
  progressContainer.style.display = "none";
  addLogLine("> Session closed safely. No data was touched.", "success");
});
