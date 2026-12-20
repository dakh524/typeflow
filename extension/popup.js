const textInput = document.getElementById("textInput");
const speedRange = document.getElementById("speedRange");
const speedVal = document.getElementById("speedVal");
const statusEl = document.getElementById("status");

speedRange.addEventListener("input", () => {
  speedVal.textContent = speedRange.value;
});

document.getElementById("startBtn").addEventListener("click", async () => {
  const text = textInput.value;
  if (!text) {
    statusEl.textContent = "Enter text first.";
    return;
  }
  const delayMs = Number(speedRange.value);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"],
  });

  chrome.tabs.sendMessage(tab.id, { action: "TOGGLE_PANEL" });
  statusEl.textContent = "Floating panel opened on page.";
});

document.getElementById("stopBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  chrome.tabs.sendMessage(tab.id, { action: "STOP_TYPING" });
  statusEl.textContent = "Stopped.";
});
