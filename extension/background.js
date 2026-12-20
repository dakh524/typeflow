chrome.action.onClicked.addListener(async (tab) => {
  await chrome.storage.local.set({ panelOpen: true });
  if (!tab?.id) return;
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });
    chrome.tabs.sendMessage(tab.id, { action: "OPEN_PANEL" });
  } catch {
    // Restricted browser pages (e.g., chrome://, edge://) do not allow content scripts
  }
});
