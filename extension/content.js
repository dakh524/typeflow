if (!window.__typefluxInjected) {
  window.__typefluxInjected = true;

  let stopRequested = false;
  let pauseRequested = false;
  let isTyping = false;
  let lastEditableEl = null;

  const DEFAULT_STATE = {
    panelOpen: false,
    collapsed: false,
    text: "",
    speedMs: 35,
    left: null,
    top: 20,
  };

  function saveState(partial) {
    try {
      chrome.storage.local.set(partial);
    } catch {
      // Ignore if extension context was invalidated
    }
  }

  document.addEventListener(
    "focusin",
    (e) => {
      const target = e.target;
      if (
        target &&
        target.id !== "typeflux-shadow-host" &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        lastEditableEl = target;
      }
    },
    true
  );

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      stopRequested = true;
      pauseRequested = false;
    }
  });

  function ensurePanelMounted(state) {
    let host = document.getElementById("typeflux-shadow-host");
    const container = document.fullscreenElement || document.body;
    if (!container) return null;
    if (!host) {
      host = createFloatingPanel(state || DEFAULT_STATE);
    }
    if (host.parentElement !== container) {
      container.appendChild(host);
    }
    host.style.display = "block";
    return host;
  }

  document.addEventListener("fullscreenchange", () => {
    const host = document.getElementById("typeflux-shadow-host");
    if (!host || host.style.display === "none") return;
    const container = document.fullscreenElement || document.body;
    if (container && host.parentElement !== container) {
      container.appendChild(host);
    }
  });

  function createFloatingPanel(initialState) {
    const host = document.createElement("div");
    host.id = "typeflux-shadow-host";
    const posCss =
      initialState.left !== null && initialState.left !== undefined
        ? `left:${initialState.left}px;top:${initialState.top ?? 20}px;`
        : `top:${initialState.top ?? 20}px;right:20px;`;
    host.style.cssText = `position:fixed;${posCss}z-index:2147483647;font-family:Segoe UI,system-ui,sans-serif;`;

    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        .panel {
          width: 320px;
          background: #0b0d12;
          color: #e6edf3;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.65);
          overflow: hidden;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 12px;
          background: #11151d;
          cursor: move;
          user-select: none;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .title { font-size: 13px; font-weight: 700; color: #38bdf8; }
        .hdr-btns { display: flex; gap: 6px; }
        .icon-btn {
          background: #1f2937;
          color: #cbd5e1;
          border: none;
          border-radius: 6px;
          padding: 2px 8px;
          cursor: pointer;
          font-size: 12px;
        }
        .body { padding: 12px; display: flex; flex-direction: column; gap: 10px; }
        .body.collapsed { display: none; }
        textarea {
          width: 100%;
          box-sizing: border-box;
          background: #050608;
          color: #e6edf3;
          border: 1px solid #30363d;
          border-radius: 8px;
          padding: 8px;
          font-family: Consolas, monospace;
          font-size: 12px;
          resize: vertical;
        }
        .row { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #94a3b8; }
        .btns { display: flex; gap: 6px; }
        button.ctrl {
          flex: 1;
          padding: 7px;
          border-radius: 7px;
          border: 1px solid #30363d;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          color: #fff;
        }
        #tf-start { background: #238636; border-color: #2ea043; }
        #tf-pause { background: #9e6a03; border-color: #d29922; }
        #tf-stop { background: #da3633; border-color: #f85149; }
        .status { font-size: 11px; color: #94a3b8; }
      </style>
      <div class="panel">
        <div class="header" id="tf-drag">
          <span class="title">TypeFlux</span>
          <div class="hdr-btns">
            <button class="icon-btn" id="tf-min" title="Collapse">–</button>
            <button class="icon-btn" id="tf-close" title="Close">×</button>
          </div>
        </div>
        <div class="body" id="tf-body">
          <textarea id="tf-text" rows="4" placeholder="English, தமிழ், or multiline text..."></textarea>
          <div class="row">
            <span>Delay: <strong id="tf-speed-val">35</strong> ms</span>
            <input id="tf-speed" type="range" min="10" max="150" value="35" />
          </div>
          <div class="btns">
            <button class="ctrl" id="tf-start">Start</button>
            <button class="ctrl" id="tf-pause">Pause</button>
            <button class="ctrl" id="tf-stop">Stop</button>
          </div>
          <div class="status" id="tf-status">Click a field on the page, then Start. (Esc = Stop)</div>
        </div>
      </div>
    `;

    const dragHandle = shadow.getElementById("tf-drag");
    const bodyEl = shadow.getElementById("tf-body");
    const minBtn = shadow.getElementById("tf-min");
    const closeBtn = shadow.getElementById("tf-close");
    const textEl = shadow.getElementById("tf-text");
    const speedEl = shadow.getElementById("tf-speed");
    const speedVal = shadow.getElementById("tf-speed-val");
    const startBtn = shadow.getElementById("tf-start");
    const pauseBtn = shadow.getElementById("tf-pause");
    const stopBtn = shadow.getElementById("tf-stop");
    const statusEl = shadow.getElementById("tf-status");

    textEl.value = initialState.text || "";
    speedEl.value = String(initialState.speedMs || 35);
    speedVal.textContent = speedEl.value;
    if (initialState.collapsed) {
      bodyEl.classList.add("collapsed");
      minBtn.textContent = "+";
    }

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    dragHandle.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      const rect = host.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const left = Math.max(0, e.clientX - offsetX);
      const top = Math.max(0, e.clientY - offsetY);
      host.style.left = `${left}px`;
      host.style.top = `${top}px`;
      host.style.right = "auto";
    });
    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      const rect = host.getBoundingClientRect();
      saveState({ left: Math.round(rect.left), top: Math.round(rect.top) });
    });

    minBtn.addEventListener("click", () => {
      bodyEl.classList.toggle("collapsed");
      const isCollapsed = bodyEl.classList.contains("collapsed");
      minBtn.textContent = isCollapsed ? "+" : "–";
      saveState({ collapsed: isCollapsed });
    });

    closeBtn.addEventListener("click", () => {
      host.style.display = "none";
      saveState({ panelOpen: false });
    });

    textEl.addEventListener("input", () => {
      saveState({ text: textEl.value });
    });

    speedEl.addEventListener("input", () => {
      speedVal.textContent = speedEl.value;
      saveState({ speedMs: Number(speedEl.value) });
    });

    startBtn.addEventListener("click", () => {
      if (isTyping) return;
      const txt = textEl.value;
      if (!txt) {
        statusEl.textContent = "Enter text first.";
        return;
      }
      typeIntoTarget(txt, Number(speedEl.value), statusEl);
    });

    pauseBtn.addEventListener("click", () => {
      if (!isTyping) return;
      pauseRequested = !pauseRequested;
      pauseBtn.textContent = pauseRequested ? "Resume" : "Pause";
      statusEl.textContent = pauseRequested ? "Paused" : "Typing...";
    });

    stopBtn.addEventListener("click", () => {
      stopRequested = true;
      pauseRequested = false;
      pauseBtn.textContent = "Pause";
      statusEl.textContent = "Stopped.";
    });

    return host;
  }

  async function typeIntoTarget(text, delayMs, statusEl) {
    const el = lastEditableEl || document.activeElement;
    if (!el || el.id === "typeflux-shadow-host") {
      if (statusEl) statusEl.textContent = "Click a target text field on the page first.";
      return;
    }

    isTyping = true;
    stopRequested = false;
    pauseRequested = false;
    if (statusEl) statusEl.textContent = "Typing...";

    el.focus();
    const chars = Array.from(text);

    for (const ch of chars) {
      while (pauseRequested && !stopRequested) {
        await new Promise((r) => setTimeout(r, 60));
      }
      if (stopRequested) break;

      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        el.value = el.value.slice(0, start) + ch + el.value.slice(end);
        el.selectionStart = el.selectionEnd = start + ch.length;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      } else if (el.isContentEditable) {
        document.execCommand("insertText", false, ch);
      }

      await new Promise((r) => setTimeout(r, delayMs));
    }

    isTyping = false;
    if (statusEl) {
      statusEl.textContent = stopRequested ? "Stopped." : "Completed.";
    }
  }

  chrome.storage.local.get(DEFAULT_STATE, (state) => {
    if (state.panelOpen) {
      ensurePanelMounted(state);
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.panelOpen && changes.panelOpen.newValue === false) {
      const host = document.getElementById("typeflux-shadow-host");
      if (host) host.style.display = "none";
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "OPEN_PANEL" || msg.action === "TOGGLE_PANEL") {
      chrome.storage.local.get(DEFAULT_STATE, (state) => {
        ensurePanelMounted({ ...state, panelOpen: true });
      });
    } else if (msg.action === "STOP_TYPING") {
      stopRequested = true;
      pauseRequested = false;
    }
  });
}
