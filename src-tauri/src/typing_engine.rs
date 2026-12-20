use rand::Rng;
use serde::{Deserialize, Serialize};
use std::sync::atomic::{AtomicBool, AtomicU64, AtomicU8, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

#[cfg(windows)]
use windows::Win32::Foundation::{BOOL, HWND, LPARAM};
#[cfg(windows)]
use windows::Win32::UI::Input::KeyboardAndMouse::{
    RegisterHotKey, SendInput, INPUT, INPUT_0, INPUT_KEYBOARD, KEYBDINPUT, KEYEVENTF_KEYUP,
    KEYEVENTF_UNICODE, MOD_ALT, MOD_CONTROL, MOD_SHIFT, VIRTUAL_KEY, VK_A, VK_BACK, VK_CONTROL,
    VK_ESCAPE, VK_P, VK_RETURN, VK_T, VK_TAB, VK_V,
};
#[cfg(windows)]
use windows::Win32::UI::WindowsAndMessaging::{
    EnumWindows, GetForegroundWindow, GetMessageW, GetWindowTextLengthW, GetWindowTextW,
    IsWindowVisible, SetForegroundWindow, MSG, WM_HOTKEY,
};

const STATE_IDLE: u8 = 0;
const STATE_COUNTDOWN: u8 = 1;
const STATE_RUNNING: u8 = 2;
const STATE_PAUSED: u8 = 3;
const STATE_STOPPED: u8 = 4;
const STATE_COMPLETED: u8 = 5;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum TypingMode {
    Normal,
    Code,
    Clean,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TypingConfig {
    pub text: String,
    pub min_delay_ms: u64,
    pub max_delay_ms: u64,
    pub punctuation_pause_ms: u64,
    #[serde(default)]
    pub typo_rate_pct: u8,
    #[serde(default)]
    pub strip_leading_indent: bool,
    pub mode: TypingMode,
    pub target_hwnd: Option<isize>,
    pub countdown_secs: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WindowInfo {
    pub hwnd: isize,
    pub title: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TypingStatus {
    pub state: String,
    pub typed_chars: u64,
    pub total_chars: u64,
    pub last_error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TypingPreview {
    pub total_chars: usize,
    pub total_lines: usize,
    pub estimated_seconds: f64,
    pub contains_tamil: bool,
    pub contains_unicode: bool,
    pub normalized_preview: String,
}

pub struct EngineState {
    status: AtomicU8,
    stop_requested: AtomicBool,
    pause_requested: AtomicBool,
    license_activated: AtomicBool,
    typed_chars: AtomicU64,
    total_chars: AtomicU64,
    last_error: Mutex<Option<String>>,
    latest_config: Mutex<TypingConfig>,
}

impl EngineState {
    pub fn new() -> Arc<Self> {
        Arc::new(Self {
            status: AtomicU8::new(STATE_IDLE),
            stop_requested: AtomicBool::new(false),
            pause_requested: AtomicBool::new(false),
            license_activated: AtomicBool::new(false),
            typed_chars: AtomicU64::new(0),
            total_chars: AtomicU64::new(0),
            last_error: Mutex::new(None),
            latest_config: Mutex::new(TypingConfig {
                text: String::new(),
                min_delay_ms: 25,
                max_delay_ms: 55,
                punctuation_pause_ms: 120,
                typo_rate_pct: 0,
                strip_leading_indent: false,
                mode: TypingMode::Normal,
                target_hwnd: None,
                countdown_secs: 0,
            }),
        })
    }

    pub fn set_license_activated(&self, active: bool) {
        self.license_activated.store(active, Ordering::SeqCst);
    }

    pub fn is_license_activated(&self) -> bool {
        self.license_activated.load(Ordering::SeqCst)
    }

    pub fn update_latest_config(&self, config: TypingConfig) {
        if let Ok(mut g) = self.latest_config.lock() {
            *g = config;
        }
    }

    pub fn get_latest_config(&self) -> TypingConfig {
        self.latest_config
            .lock()
            .map(|g| g.clone())
            .unwrap_or(TypingConfig {
                text: String::new(),
                min_delay_ms: 25,
                max_delay_ms: 55,
                punctuation_pause_ms: 120,
                typo_rate_pct: 0,
                strip_leading_indent: false,
                mode: TypingMode::Normal,
                target_hwnd: None,
                countdown_secs: 0,
            })
    }

    pub fn snapshot(&self) -> TypingStatus {
        let state_str = match self.status.load(Ordering::SeqCst) {
            STATE_COUNTDOWN => "countdown",
            STATE_RUNNING => "running",
            STATE_PAUSED => "paused",
            STATE_STOPPED => "stopped",
            STATE_COMPLETED => "completed",
            _ => "idle",
        }
        .to_string();

        let last_error = self.last_error.lock().ok().and_then(|g| g.clone());

        TypingStatus {
            state: state_str,
            typed_chars: self.typed_chars.load(Ordering::SeqCst),
            total_chars: self.total_chars.load(Ordering::SeqCst),
            last_error,
        }
    }

    pub fn request_pause(&self) {
        if self.status.load(Ordering::SeqCst) == STATE_RUNNING {
            self.pause_requested.store(true, Ordering::SeqCst);
            self.status.store(STATE_PAUSED, Ordering::SeqCst);
        }
    }

    pub fn request_resume(&self) {
        if self.status.load(Ordering::SeqCst) == STATE_PAUSED {
            self.pause_requested.store(false, Ordering::SeqCst);
            self.status.store(STATE_RUNNING, Ordering::SeqCst);
        }
    }

    pub fn toggle_pause(&self) {
        let cur = self.status.load(Ordering::SeqCst);
        if cur == STATE_RUNNING {
            self.request_pause();
        } else if cur == STATE_PAUSED {
            self.request_resume();
        }
    }

    pub fn request_stop(&self) {
        self.stop_requested.store(true, Ordering::SeqCst);
        self.pause_requested.store(false, Ordering::SeqCst);
        let cur = self.status.load(Ordering::SeqCst);
        if cur == STATE_RUNNING || cur == STATE_PAUSED || cur == STATE_COUNTDOWN {
            self.status.store(STATE_STOPPED, Ordering::SeqCst);
        }
    }

    fn set_error(&self, msg: String) {
        if let Ok(mut g) = self.last_error.lock() {
            *g = Some(msg);
        }
    }
}

pub fn normalize_text(text: &str, mode: &TypingMode, strip_leading_indent: bool) -> String {
    let normalized_newlines = text.replace("\r\n", "\n").replace('\r', "\n");
    if *mode == TypingMode::Code && strip_leading_indent {
        normalized_newlines
            .split('\n')
            .enumerate()
            .map(|(i, line)| if i == 0 { line } else { line.trim_start_matches([' ', '\t']) })
            .collect::<Vec<_>>()
            .join("\n")
    } else {
        normalized_newlines
    }
}

pub fn adjacent_qwerty_char(ch: char) -> Option<char> {
    let lower = ch.to_ascii_lowercase();
    let neighbor = match lower {
        'a' => 's',
        'b' => 'v',
        'c' => 'x',
        'd' => 'f',
        'e' => 'r',
        'f' => 'g',
        'g' => 'h',
        'h' => 'j',
        'i' => 'o',
        'j' => 'k',
        'k' => 'l',
        'l' => 'k',
        'm' => 'n',
        'n' => 'b',
        'o' => 'p',
        'p' => 'o',
        'q' => 'w',
        'r' => 't',
        's' => 'd',
        't' => 'y',
        'u' => 'i',
        'v' => 'c',
        'w' => 'e',
        'x' => 'z',
        'y' => 'u',
        'z' => 'x',
        _ => return None,
    };
    if ch.is_ascii_uppercase() {
        Some(neighbor.to_ascii_uppercase())
    } else {
        Some(neighbor)
    }
}

pub fn build_preview(config: &TypingConfig) -> TypingPreview {
    let normalized = normalize_text(&config.text, &config.mode, config.strip_leading_indent);
    let total_chars = normalized.chars().count();
    let total_lines = if normalized.is_empty() {
        0
    } else {
        normalized.lines().count()
    };

    let min_d = config.min_delay_ms as f64;
    let max_d = config.max_delay_ms.max(config.min_delay_ms) as f64;
    let avg_d = (min_d + max_d) / 2.0;
    let punct_count = normalized
        .chars()
        .filter(|c| matches!(c, '.' | ',' | ';' | ':' | '!' | '?' | '\n'))
        .count() as f64;
    let estimated_ms =
        (total_chars as f64 * avg_d) + (punct_count * config.punctuation_pause_ms as f64);

    let contains_tamil = normalized
        .chars()
        .any(|c| ('\u{0B80}'..='\u{0BFF}').contains(&c));
    let contains_unicode = normalized.chars().any(|c| !c.is_ascii());

    let preview_limit = 400;
    let normalized_preview: String = normalized.chars().take(preview_limit).collect();

    TypingPreview {
        total_chars,
        total_lines,
        estimated_seconds: (estimated_ms / 1000.0 * 10.0).round() / 10.0,
        contains_tamil,
        contains_unicode,
        normalized_preview,
    }
}

pub fn read_clipboard_text() -> Result<String, String> {
    let mut clipboard =
        arboard::Clipboard::new().map_err(|e| format!("Clipboard init failed: {e}"))?;
    clipboard
        .get_text()
        .map_err(|e| format!("Clipboard read failed: {e}"))
}

#[cfg(windows)]
pub fn list_visible_windows() -> Vec<WindowInfo> {
    unsafe extern "system" fn enum_proc(hwnd: HWND, lparam: LPARAM) -> BOOL {
        unsafe {
            if IsWindowVisible(hwnd).as_bool() {
                let len = GetWindowTextLengthW(hwnd);
                if len > 0 {
                    let mut buf = vec![0u16; (len + 1) as usize];
                    let copied = GetWindowTextW(hwnd, &mut buf);
                    if copied > 0 {
                        let title = String::from_utf16_lossy(&buf[..copied as usize]);
                        let trimmed = title.trim();
                        if !trimmed.is_empty() && trimmed != "TypeFlux" {
                            let list = &mut *(lparam.0 as *mut Vec<WindowInfo>);
                            list.push(WindowInfo {
                                hwnd: hwnd.0 as isize,
                                title: trimmed.to_string(),
                            });
                        }
                    }
                }
            }
        }
        BOOL(1)
    }

    let mut windows_list: Vec<WindowInfo> = Vec::new();
    unsafe {
        let ptr = &mut windows_list as *mut Vec<WindowInfo> as isize;
        let _ = EnumWindows(Some(enum_proc), LPARAM(ptr));
    }
    windows_list
}

#[cfg(not(windows))]
pub fn list_visible_windows() -> Vec<WindowInfo> {
    Vec::new()
}

#[cfg(windows)]
pub fn start_global_hotkeys(engine: Arc<EngineState>) {
    thread::spawn(move || unsafe {
        const HK_STOP: i32 = 0xDA41;
        const HK_START_TEXT: i32 = 0xDA42;
        const HK_START_CLIPBOARD: i32 = 0xDA43;
        const HK_PAUSE_RESUME: i32 = 0xDA44;

        let _ = RegisterHotKey(None, HK_STOP, MOD_SHIFT, VK_ESCAPE.0 as u32);
        let _ = RegisterHotKey(None, HK_START_TEXT, MOD_CONTROL | MOD_ALT, VK_T.0 as u32);
        let _ = RegisterHotKey(None, HK_START_CLIPBOARD, MOD_CONTROL | MOD_ALT, VK_V.0 as u32);
        let _ = RegisterHotKey(None, HK_PAUSE_RESUME, MOD_CONTROL | MOD_ALT, VK_P.0 as u32);

        let mut msg = MSG::default();
        while GetMessageW(&mut msg, None, 0, 0).as_bool() {
            if msg.message == WM_HOTKEY {
                match msg.wParam.0 as i32 {
                    HK_STOP => engine.request_stop(),
                    HK_PAUSE_RESUME => engine.toggle_pause(),
                    HK_START_TEXT => {
                        thread::sleep(Duration::from_millis(220));
                        let mut cfg = engine.get_latest_config();
                        cfg.countdown_secs = 0;
                        cfg.target_hwnd = None;
                        let _ = start_typing(Arc::clone(&engine), cfg);
                    }
                    HK_START_CLIPBOARD => {
                        thread::sleep(Duration::from_millis(220));
                        if let Ok(clip) = read_clipboard_text() {
                            let mut cfg = engine.get_latest_config();
                            cfg.text = clip;
                            cfg.countdown_secs = 0;
                            cfg.target_hwnd = None;
                            let _ = start_typing(Arc::clone(&engine), cfg);
                        }
                    }
                    _ => {}
                }
            }
        }
    });
}

#[cfg(not(windows))]
pub fn start_global_hotkeys(_engine: Arc<EngineState>) {}

#[cfg(windows)]
fn send_vk(vk: VIRTUAL_KEY) -> Result<(), String> {
    let inputs = [
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: vk,
                    wScan: 0,
                    dwFlags: Default::default(),
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: vk,
                    wScan: 0,
                    dwFlags: KEYEVENTF_KEYUP,
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
    ];
    let sent = unsafe { SendInput(&inputs, std::mem::size_of::<INPUT>() as i32) };
    if sent != inputs.len() as u32 {
        return Err("SendInput blocked or failed for virtual key".to_string());
    }
    Ok(())
}

#[cfg(windows)]
fn clear_destination_field() -> Result<(), String> {
    let inputs = [
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: VK_CONTROL,
                    wScan: 0,
                    dwFlags: Default::default(),
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: VK_A,
                    wScan: 0,
                    dwFlags: Default::default(),
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: VK_A,
                    wScan: 0,
                    dwFlags: KEYEVENTF_KEYUP,
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
        INPUT {
            r#type: INPUT_KEYBOARD,
            Anonymous: INPUT_0 {
                ki: KEYBDINPUT {
                    wVk: VK_CONTROL,
                    wScan: 0,
                    dwFlags: KEYEVENTF_KEYUP,
                    time: 0,
                    dwExtraInfo: 0,
                },
            },
        },
    ];
    let _ = unsafe { SendInput(&inputs, std::mem::size_of::<INPUT>() as i32) };
    thread::sleep(Duration::from_millis(40));
    send_vk(VK_BACK)?;
    thread::sleep(Duration::from_millis(40));
    Ok(())
}

#[cfg(windows)]
fn send_unicode_char(ch: char) -> Result<(), String> {
    let mut utf16_buf = [0u16; 2];
    let encoded = ch.encode_utf16(&mut utf16_buf);
    for &code_unit in encoded.iter() {
        let inputs = [
            INPUT {
                r#type: INPUT_KEYBOARD,
                Anonymous: INPUT_0 {
                    ki: KEYBDINPUT {
                        wVk: VIRTUAL_KEY(0),
                        wScan: code_unit,
                        dwFlags: KEYEVENTF_UNICODE,
                        time: 0,
                        dwExtraInfo: 0,
                    },
                },
            },
            INPUT {
                r#type: INPUT_KEYBOARD,
                Anonymous: INPUT_0 {
                    ki: KEYBDINPUT {
                        wVk: VIRTUAL_KEY(0),
                        wScan: code_unit,
                        dwFlags: KEYEVENTF_UNICODE | KEYEVENTF_KEYUP,
                        time: 0,
                        dwExtraInfo: 0,
                    },
                },
            },
        ];
        let sent = unsafe { SendInput(&inputs, std::mem::size_of::<INPUT>() as i32) };
        if sent != inputs.len() as u32 {
            return Err("SendInput blocked or failed for Unicode character".to_string());
        }
    }
    Ok(())
}

#[cfg(windows)]
fn send_character(ch: char) -> Result<(), String> {
    match ch {
        '\n' => send_vk(VK_RETURN),
        '\t' => send_vk(VK_TAB),
        _ => send_unicode_char(ch),
    }
}

#[cfg(not(windows))]
fn send_character(_ch: char) -> Result<(), String> {
    Err("Keystroke injection is only supported on Windows".to_string())
}

pub fn start_typing(engine: Arc<EngineState>, config: TypingConfig) -> Result<(), String> {
    if !engine.is_license_activated() {
        let msg = "License required: Activate your TFLUX-XXXX key (₹99 Lifetime) to start typing.".to_string();
        engine.set_error(msg.clone());
        return Err(msg);
    }
    let cur = engine.status.load(Ordering::SeqCst);
    if cur == STATE_RUNNING || cur == STATE_PAUSED || cur == STATE_COUNTDOWN {
        return Err("Typing session is already active".to_string());
    }

    let normalized = normalize_text(&config.text, &config.mode, config.strip_leading_indent);
    let chars: Vec<char> = normalized.chars().collect();
    if chars.is_empty() {
        return Err("Nothing to type: text is empty".to_string());
    }

    engine.stop_requested.store(false, Ordering::SeqCst);
    engine.pause_requested.store(false, Ordering::SeqCst);
    engine.typed_chars.store(0, Ordering::SeqCst);
    engine.total_chars.store(chars.len() as u64, Ordering::SeqCst);
    if let Ok(mut g) = engine.last_error.lock() {
        *g = None;
    }

    thread::spawn(move || {
        if config.countdown_secs > 0 {
            engine.status.store(STATE_COUNTDOWN, Ordering::SeqCst);
            for _ in 0..(config.countdown_secs * 10) {
                if engine.stop_requested.load(Ordering::SeqCst) {
                    engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                    return;
                }
                thread::sleep(Duration::from_millis(100));
            }
        }

        #[cfg(windows)]
        if let Some(hwnd_val) = config.target_hwnd {
            let hwnd = HWND(hwnd_val as *mut std::ffi::c_void);
            unsafe {
                let _ = SetForegroundWindow(hwnd);
            }
            thread::sleep(Duration::from_millis(120));
        }

        #[cfg(windows)]
        if config.mode == TypingMode::Clean {
            if let Err(err) = clear_destination_field() {
                engine.set_error(err);
                engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                return;
            }
        }

        engine.status.store(STATE_RUNNING, Ordering::SeqCst);
        let mut rng = rand::thread_rng();
        let min_d = config.min_delay_ms.max(1);
        let max_d = config.max_delay_ms.max(min_d);
        let typo_pct = config.typo_rate_pct.min(15);

        for ch in chars {
            while engine.pause_requested.load(Ordering::SeqCst) {
                if engine.stop_requested.load(Ordering::SeqCst) {
                    engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                    return;
                }
                thread::sleep(Duration::from_millis(50));
            }

            if engine.stop_requested.load(Ordering::SeqCst) {
                engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                return;
            }

            #[cfg(windows)]
            if let Some(hwnd_val) = config.target_hwnd {
                let fg = unsafe { GetForegroundWindow() };
                if fg.0 as isize != hwnd_val {
                    engine.set_error("Stopped: target window lost focus.".to_string());
                    engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                    return;
                }
            }

            // Optional organic typo simulation (ASCII letters only, never in Code mode)
            #[cfg(windows)]
            if typo_pct > 0 && config.mode != TypingMode::Code && rng.gen_range(0..100) < typo_pct {
                if let Some(wrong_ch) = adjacent_qwerty_char(ch) {
                    if send_unicode_char(wrong_ch).is_ok() {
                        thread::sleep(Duration::from_millis(rng.gen_range(80..=160)));
                        let _ = send_vk(VK_BACK);
                        thread::sleep(Duration::from_millis(rng.gen_range(50..=110)));
                    }
                }
            }

            if let Err(err) = send_character(ch) {
                engine.set_error(err);
                engine.status.store(STATE_STOPPED, Ordering::SeqCst);
                return;
            }

            engine.typed_chars.fetch_add(1, Ordering::SeqCst);

            let mut delay = rng.gen_range(min_d..=max_d);
            if matches!(ch, '.' | ',' | ';' | ':' | '!' | '?' | '\n') {
                delay += config.punctuation_pause_ms;
            }
            thread::sleep(Duration::from_millis(delay));
        }

        engine.status.store(STATE_COMPLETED, Ordering::SeqCst);
    });

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_normalize_text_preserves_tamil_and_newlines() {
        let input = "வணக்கம்\r\nTypeFlux\tCode";
        let out = normalize_text(input, &TypingMode::Code, false);
        assert_eq!(out, "வணக்கம்\nTypeFlux\tCode");
        let stripped = normalize_text("fn main() {\r\n    println!(\"hi\");\r\n}", &TypingMode::Code, true);
        assert_eq!(stripped, "fn main() {\nprintln!(\"hi\");\n}");
    }

    #[test]
    fn test_adjacent_qwerty_typo() {
        assert_eq!(adjacent_qwerty_char('a'), Some('s'));
        assert_eq!(adjacent_qwerty_char('A'), Some('S'));
        assert_eq!(adjacent_qwerty_char('த'), None);
    }

    #[test]
    fn test_preview_detects_tamil_and_calculates_duration() {
        let cfg = TypingConfig {
            text: "தமிழ்\nHello!".to_string(),
            min_delay_ms: 20,
            max_delay_ms: 40,
            punctuation_pause_ms: 100,
            typo_rate_pct: 2,
            strip_leading_indent: false,
            mode: TypingMode::Normal,
            target_hwnd: None,
            countdown_secs: 0,
        };
        let preview = build_preview(&cfg);
        assert!(preview.contains_tamil);
        assert!(preview.contains_unicode);
        assert_eq!(preview.total_lines, 2);
        assert!(preview.estimated_seconds > 0.0);
    }

    #[test]
    fn test_engine_state_transitions() {
        let engine = EngineState::new();
        assert_eq!(engine.snapshot().state, "idle");
        engine.status.store(STATE_RUNNING, Ordering::SeqCst);
        engine.toggle_pause();
        assert_eq!(engine.snapshot().state, "paused");
        engine.toggle_pause();
        assert_eq!(engine.snapshot().state, "running");
        engine.request_stop();
        assert_eq!(engine.snapshot().state, "stopped");
    }
}
