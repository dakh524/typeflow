mod typing_engine;

use std::sync::Arc;
use tauri::{State, WebviewWindow};
use typing_engine::{
    build_preview, list_visible_windows, read_clipboard_text, start_global_hotkeys, start_typing,
    EngineState, TypingConfig, TypingPreview, TypingStatus, WindowInfo,
};

struct AppState {
    engine: Arc<EngineState>,
}

#[tauri::command]
fn get_typing_status(state: State<AppState>) -> TypingStatus {
    state.engine.snapshot()
}

#[tauri::command]
fn set_license_activated_cmd(state: State<AppState>, active: bool) {
    state.engine.set_license_activated(active);
}

#[tauri::command]
fn update_hotkey_config_cmd(state: State<AppState>, config: TypingConfig) {
    state.engine.update_latest_config(config);
}

#[tauri::command]
fn preview_typing(config: TypingConfig) -> TypingPreview {
    build_preview(&config)
}

#[tauri::command]
fn start_typing_cmd(state: State<AppState>, config: TypingConfig) -> Result<(), String> {
    state.engine.update_latest_config(config.clone());
    start_typing(Arc::clone(&state.engine), config)
}

#[tauri::command]
fn pause_typing_cmd(state: State<AppState>) {
    state.engine.request_pause();
}

#[tauri::command]
fn resume_typing_cmd(state: State<AppState>) {
    state.engine.request_resume();
}

#[tauri::command]
fn stop_typing_cmd(state: State<AppState>) {
    state.engine.request_stop();
}

#[tauri::command]
fn read_clipboard_cmd() -> Result<String, String> {
    read_clipboard_text()
}

#[tauri::command]
fn list_windows_cmd() -> Vec<WindowInfo> {
    list_visible_windows()
}

#[tauri::command]
fn set_always_on_top_cmd(window: WebviewWindow, enabled: bool) -> Result<(), String> {
    window.set_always_on_top(enabled).map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let engine = EngineState::new();
    start_global_hotkeys(Arc::clone(&engine));

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(AppState { engine })
        .invoke_handler(tauri::generate_handler![
            get_typing_status,
            set_license_activated_cmd,
            update_hotkey_config_cmd,
            preview_typing,
            start_typing_cmd,
            pause_typing_cmd,
            resume_typing_cmd,
            stop_typing_cmd,
            read_clipboard_cmd,
            list_windows_cmd,
            set_always_on_top_cmd
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
