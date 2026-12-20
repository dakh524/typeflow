import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

interface WindowInfo {
  hwnd: number;
  title: string;
}

interface TypingStatus {
  state: "idle" | "countdown" | "running" | "paused" | "stopped" | "completed";
  typed_chars: number;
  total_chars: number;
  last_error: string | null;
}

interface TypingPreview {
  total_chars: number;
  total_lines: number;
  estimated_seconds: number;
  contains_tamil: boolean;
  contains_unicode: boolean;
  normalized_preview: string;
}

interface Snippet {
  id: string;
  title: string;
  content: string;
}

const SNIPPETS_KEY = "typeflux_snippets_v1";
const DEVICE_ID_KEY = "typeflux_device_id_v1";
const LICENSE_KEY = "typeflux_license_v1";
const VERIFY_ENDPOINT = "https://fewbslujchysmvetkwqq.supabase.co/functions/v1/verify-license";
const BUY_URL = "https://rzp.io/rzp/5dzDWEe";

function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_KEY);
    if (existing) return existing;
    const generated = `WIN-${crypto.randomUUID().slice(0, 12).toUpperCase()}`;
    localStorage.setItem(DEVICE_ID_KEY, generated);
    return generated;
  } catch {
    return "WIN-LOCAL-DEVICE";
  }
}

export function App() {
  const [text, setText] = useState(
    "வணக்கம்! Welcome to TypeFlux.\n// Code mode preserves indentation & tabs."
  );
  const [mode, setMode] = useState<"normal" | "code" | "clean">("normal");
  const [minDelayMs, setMinDelayMs] = useState(25);
  const [maxDelayMs, setMaxDelayMs] = useState(55);
  const [punctPauseMs, setPunctPauseMs] = useState(120);
  const [typoRatePct, setTypoRatePct] = useState(0);
  const [stripLeadingIndent, setStripLeadingIndent] = useState(false);
  const [alwaysOnTop, setAlwaysOnTop] = useState(false);
  const [countdownSecs, setCountdownSecs] = useState(3);
  const [windows, setWindows] = useState<WindowInfo[]>([]);
  const [targetHwnd, setTargetHwnd] = useState<number | "">("");
  const [status, setStatus] = useState<TypingStatus>({
    state: "idle",
    typed_chars: 0,
    total_chars: 0,
    last_error: null,
  });
  const [preview, setPreview] = useState<TypingPreview | null>(null);
  const [uiError, setUiError] = useState<string | null>(null);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseBusy, setLicenseBusy] = useState(false);
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [activatedKey, setActivatedKey] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LICENSE_KEY);
    } catch {
      return null;
    }
  });
  const [snippetTitle, setSnippetTitle] = useState("");
  const [snippets, setSnippets] = useState<Snippet[]>(() => {
    try {
      const raw = localStorage.getItem(SNIPPETS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const buildConfig = () => ({
    text,
    min_delay_ms: Number(minDelayMs),
    max_delay_ms: Number(maxDelayMs),
    punctuation_pause_ms: Number(punctPauseMs),
    typo_rate_pct: Number(typoRatePct),
    strip_leading_indent: stripLeadingIndent,
    mode,
    target_hwnd: targetHwnd === "" ? null : Number(targetHwnd),
    countdown_secs: Number(countdownSecs),
  });

  const refreshWindows = async () => {
    try {
      const list = await invoke<WindowInfo[]>("list_windows_cmd");
      setWindows(list);
    } catch (e) {
      setUiError(String(e));
    }
  };

  useEffect(() => {
    refreshWindows();
    const timer = setInterval(async () => {
      try {
        const s = await invoke<TypingStatus>("get_typing_status");
        setStatus(s);
      } catch {
        // Ignore polling errors
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cfg = buildConfig();
    invoke<TypingPreview>("preview_typing", { config: cfg })
      .then(setPreview)
      .catch(() => {});
    invoke("update_hotkey_config_cmd", { config: cfg }).catch(() => {});
    invoke("set_license_activated_cmd", { active: Boolean(activatedKey) }).catch(() => {});
  }, [text, mode, minDelayMs, maxDelayMs, punctPauseMs, typoRatePct, stripLeadingIndent, countdownSecs, targetHwnd, activatedKey]);

  const applyProfile = (preset: "human" | "code" | "tamil" | "clean") => {
    if (preset === "human") {
      setMode("normal");
      setMinDelayMs(35);
      setMaxDelayMs(85);
      setPunctPauseMs(180);
      setTypoRatePct(2);
      setStripLeadingIndent(false);
    } else if (preset === "code") {
      setMode("code");
      setMinDelayMs(15);
      setMaxDelayMs(30);
      setPunctPauseMs(40);
      setTypoRatePct(0);
      setStripLeadingIndent(true);
    } else if (preset === "tamil") {
      setMode("normal");
      setMinDelayMs(30);
      setMaxDelayMs(60);
      setPunctPauseMs(140);
      setTypoRatePct(0);
      setStripLeadingIndent(false);
    } else if (preset === "clean") {
      setMode("clean");
      setMinDelayMs(20);
      setMaxDelayMs(40);
      setPunctPauseMs(80);
      setTypoRatePct(0);
      setStripLeadingIndent(false);
    }
  };

  const toggleAlwaysOnTop = async () => {
    const next = !alwaysOnTop;
    setAlwaysOnTop(next);
    try {
      await invoke("set_always_on_top_cmd", { enabled: next });
    } catch {
      // Ignore outside Tauri
    }
  };

  const handleActivateLicense = async () => {
    const key = licenseInput.trim().toUpperCase();
    if (!key) return;
    setLicenseBusy(true);
    setLicenseMsg(null);
    try {
      const res = await fetch(VERIFY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ license_key: key, device_id: getOrCreateDeviceId() }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        localStorage.setItem(LICENSE_KEY, key);
        setActivatedKey(key);
        setLicenseInput("");
        setLicenseMsg("Lifetime License activated! Offline use unlocked.");
      } else {
        setLicenseMsg(data.error || "Invalid license key.");
      }
    } catch {
      setLicenseMsg("Could not reach license server. Check your internet connection for one-time activation.");
    } finally {
      setLicenseBusy(false);
    }
  };

  const handleLoadClipboard = async () => {
    setUiError(null);
    try {
      const clip = await invoke<string>("read_clipboard_cmd");
      setText(clip);
    } catch (e) {
      setUiError(String(e));
    }
  };

  const handleSaveSnippet = () => {
    if (!text.trim()) return;
    const title = snippetTitle.trim() || `Snippet ${snippets.length + 1}`;
    const updated = [{ id: String(Date.now()), title, content: text }, ...snippets];
    setSnippets(updated);
    localStorage.setItem(SNIPPETS_KEY, JSON.stringify(updated));
    setSnippetTitle("");
  };

  const handleDeleteSnippet = (id: string) => {
    const updated = snippets.filter((s) => s.id !== id);
    setSnippets(updated);
    localStorage.setItem(SNIPPETS_KEY, JSON.stringify(updated));
  };

  const handleStart = async () => {
    setUiError(null);
    try {
      await invoke("start_typing_cmd", { config: buildConfig() });
    } catch (e) {
      setUiError(String(e));
    }
  };

  const handlePause = () => invoke("pause_typing_cmd").catch(() => {});
  const handleResume = () => invoke("resume_typing_cmd").catch(() => {});
  const handleStop = () => invoke("stop_typing_cmd").catch(() => {});

  const isActive =
    status.state === "running" ||
    status.state === "paused" ||
    status.state === "countdown";

  const progressPct =
    status.total_chars > 0
      ? Math.round((status.typed_chars / status.total_chars) * 100)
      : 0;

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>
            TypeFlux{" "}
            <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "#8b949e" }}>
              by DAKH EDU SOLUTIONS • v1.2
            </span>
          </h1>
          <p className="subtitle">
            Smart Typing. Seamless Productivity. • 100% Offline • Unicode &amp; தமிழ்
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <button type="button" onClick={toggleAlwaysOnTop}>
            {alwaysOnTop ? "Pinned On Top ✓" : "Pin On Top"}
          </button>
          <div className="hotkey-badge">
            <kbd>Ctrl+Alt+V</kbd> Clipboard • <kbd>Ctrl+Alt+T</kbd> Type •{" "}
            <kbd>Ctrl+Alt+P</kbd> Pause • <kbd>Shift+Esc</kbd> Stop
          </div>
        </div>
      </header>

      {(uiError || status.last_error) && (
        <div className="alert error">{uiError || status.last_error}</div>
      )}

      <section className="card" style={{ padding: "12px 16px" }}>
        {activatedKey ? (
          <div className="row-between" style={{ fontSize: "0.85rem" }}>
            <span style={{ color: "#3fb950", fontWeight: 600 }}>
              Lifetime License Activated ({activatedKey})
            </span>
            <span style={{ color: "#8b949e" }}>100% Offline Ready</span>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className="row-between" style={{ flexWrap: "wrap" }}>
              <input
                type="text"
                value={licenseInput}
                onChange={(e) => setLicenseInput(e.target.value)}
                placeholder="Enter License Key (TFLUX-XXXX-XXXX-XXXX)..."
                style={{ flex: 1, minWidth: "220px" }}
                disabled={licenseBusy}
              />
              <button
                type="button"
                className="primary"
                onClick={handleActivateLicense}
                disabled={licenseBusy || !licenseInput.trim()}
              >
                {licenseBusy ? "Verifying..." : "Activate"}
              </button>
              <a
                href={BUY_URL}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#58a6ff",
                  fontSize: "0.82rem",
                  textDecoration: "none",
                  padding: "0 6px",
                }}
              >
                Buy ₹99 Key
              </a>
            </div>
            {licenseMsg && (
              <div style={{ fontSize: "0.8rem", color: "#f0883e" }}>{licenseMsg}</div>
            )}
          </div>
        )}
      </section>

      <section className="card">
        <div className="row-between">
          <label htmlFor="typing-input">Text / Code to Type</label>
          <div className="actions-inline">
            <button type="button" onClick={handleLoadClipboard} disabled={isActive}>
              Load Clipboard
            </button>
            <button type="button" onClick={() => setText("")} disabled={isActive}>
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="typing-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isActive}
          placeholder="Paste or type text here (English, தமிழ், code, multiline)..."
        />
        <div className="row-between">
          <input
            type="text"
            value={snippetTitle}
            onChange={(e) => setSnippetTitle(e.target.value)}
            placeholder="Snippet title (optional)..."
            style={{ flex: 1 }}
            disabled={isActive}
          />
          <button type="button" onClick={handleSaveSnippet} disabled={isActive || !text.trim()}>
            Save Snippet
          </button>
        </div>
        {snippets.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {snippets.map((s) => (
              <div
                key={s.id}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#0d1117",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  padding: "4px 8px",
                  fontSize: "0.8rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => setText(s.content)}
                  disabled={isActive}
                  style={{ padding: "2px 6px", fontSize: "0.78rem" }}
                >
                  {s.title}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSnippet(s.id)}
                  disabled={isActive}
                  style={{ padding: "2px 6px", fontSize: "0.75rem", color: "#f85149" }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="grid-2">
        <div className="card">
          <div className="row-between">
            <h3>Typing Engine &amp; Profiles</h3>
            <div className="actions-inline">
              <button type="button" onClick={() => applyProfile("human")} disabled={isActive}>Human</button>
              <button type="button" onClick={() => applyProfile("code")} disabled={isActive}>Code IDE</button>
              <button type="button" onClick={() => applyProfile("tamil")} disabled={isActive}>தமிழ்</button>
              <button type="button" onClick={() => applyProfile("clean")} disabled={isActive}>Clean</button>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Mode
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as "normal" | "code" | "clean")}
                disabled={isActive}
              >
                <option value="normal">Normal (Text &amp; தமிழ்)</option>
                <option value="code">Code (Preserve Tabs &amp; Newlines)</option>
                <option value="clean">Clean Output (Clear Field First)</option>
              </select>
            </label>
            <label>
              Countdown (sec)
              <input
                type="number"
                min={0}
                max={15}
                value={countdownSecs}
                onChange={(e) => setCountdownSecs(Number(e.target.value))}
                disabled={isActive}
              />
            </label>
            <label>
              Min Delay (ms)
              <input
                type="number"
                min={1}
                max={500}
                value={minDelayMs}
                onChange={(e) => setMinDelayMs(Number(e.target.value))}
                disabled={isActive}
              />
            </label>
            <label>
              Max Delay (ms)
              <input
                type="number"
                min={1}
                max={1000}
                value={maxDelayMs}
                onChange={(e) => setMaxDelayMs(Number(e.target.value))}
                disabled={isActive}
              />
            </label>
            <label>
              Punctuation Pause (ms)
              <input
                type="number"
                min={0}
                max={2000}
                value={punctPauseMs}
                onChange={(e) => setPunctPauseMs(Number(e.target.value))}
                disabled={isActive}
              />
            </label>
            <label>
              Human Typo Rate (%)
              <input
                type="number"
                min={0}
                max={15}
                value={typoRatePct}
                onChange={(e) => setTypoRatePct(Number(e.target.value))}
                disabled={isActive}
              />
            </label>
            <label style={{ gridColumn: "1 / -1", flexDirection: "row", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                checked={stripLeadingIndent}
                onChange={(e) => setStripLeadingIndent(e.target.checked)}
                disabled={isActive || mode !== "code"}
              />
              Auto-Indent IDE Mode (strip leading spaces on new lines in Code mode)
            </label>
          </div>
        </div>

        <div className="card">
          <div className="row-between">
            <h3>Target Window</h3>
            <button type="button" onClick={refreshWindows} disabled={isActive}>
              Refresh
            </button>
          </div>
          <select
            className="full-width"
            value={targetHwnd}
            onChange={(e) =>
              setTargetHwnd(e.target.value === "" ? "" : Number(e.target.value))
            }
            disabled={isActive}
          >
            <option value="">Currently Focused Window (after countdown)</option>
            {windows.map((w) => (
              <option key={w.hwnd} value={w.hwnd}>
                {w.title}
              </option>
            ))}
          </select>

          {preview && (
            <div className="preview-box">
              <h4>Safe Typing Preview</h4>
              <div className="preview-stats">
                <span>Chars: {preview.total_chars}</span>
                <span>Lines: {preview.total_lines}</span>
                <span>Est: ~{preview.estimated_seconds}s</span>
                {preview.contains_tamil && <span className="tag">தமிழ்</span>}
                {preview.contains_unicode && <span className="tag">Unicode</span>}
              </div>
              <pre className="preview-text">
                {preview.normalized_preview || "(empty)"}
              </pre>
            </div>
          )}
        </div>
      </section>

      <section className="card controls-bar">
        <div className="buttons">
          <button
            type="button"
            className="primary"
            onClick={handleStart}
            disabled={isActive || !text.trim() || !activatedKey}
          >
            {activatedKey ? "Start Typing" : "Activate License to Start"}
          </button>
          {status.state === "paused" ? (
            <button type="button" onClick={handleResume}>
              Resume
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              disabled={status.state !== "running"}
            >
              Pause
            </button>
          )}
          <button
            type="button"
            className="danger"
            onClick={handleStop}
            disabled={!isActive}
          >
            Stop
          </button>
        </div>

        <div className="status-area">
          <span className={`status-pill ${status.state}`}>
            {status.state.toUpperCase()}
          </span>
          <span>
            {status.typed_chars} / {status.total_chars} chars ({progressPct}%)
          </span>
        </div>
      </section>
    </main>
  );
}

export default App;
