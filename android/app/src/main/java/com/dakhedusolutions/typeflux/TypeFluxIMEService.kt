package com.dakhedusolutions.typeflux

import android.content.ClipboardManager
import android.content.Context
import android.graphics.Color
import android.inputmethodservice.InputMethodService
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import java.util.concurrent.atomic.AtomicBoolean

class TypeFluxIMEService : InputMethodService() {

    private val handler = Handler(Looper.getMainLooper())
    private val isTyping = AtomicBoolean(false)
    private val stopRequested = AtomicBoolean(false)
    private var statusLabel: TextView? = null
    private var isShift = false
    private val letterButtons = mutableListOf<Button>()

    override fun onCreateInputView(): View {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#0B0E14"))
            setPadding(12, 12, 12, 16)
        }

        // Top Automation Bar
        val topBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(4, 0, 4, 8)
        }

        statusLabel = TextView(this).apply {
            text = if (isLicensed()) "TypeFlux Ready" else "Locked • Activate in TypeFlux app"
            setTextColor(if (isLicensed()) Color.parseColor("#F59E42") else Color.parseColor("#F87171"))
            textSize = 11f
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }

        val btnClipboard = makeActionBtn("Clipboard", "#181D2A", "#F5F7FA") { startTypingFromClipboard() }
        val btnSaved = makeActionBtn("Saved", "#181D2A", "#F59E42") { startTypingSavedSnippet() }
        val btnStop = makeActionBtn("STOP", "#DC2626", "#FFFFFF") { stopTyping() }

        topBar.addView(statusLabel)
        topBar.addView(btnClipboard)
        topBar.addView(btnSaved)
        topBar.addView(btnStop)
        root.addView(topBar)

        // Full QWERTY Keyboard Rows
        letterButtons.clear()
        root.addView(makeKeyRow(listOf("q", "w", "e", "r", "t", "y", "u", "i", "o", "p")))
        root.addView(makeKeyRow(listOf("a", "s", "d", "f", "g", "h", "j", "k", "l")))

        val row3 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, 4, 0, 4)
        }
        val btnShift = makeKeyBtn("⇧", 1.4f, "#1E2534") {
            isShift = !isShift
            updateShiftCase()
        }
        row3.addView(btnShift)
        for (k in listOf("z", "x", "c", "v", "b", "n", "m")) {
            val b = makeKeyBtn(k, 1f, "#141925") {
                val out = if (isShift) k.uppercase() else k
                currentInputConnection?.commitText(out, 1)
                if (isShift) {
                    isShift = false
                    updateShiftCase()
                }
            }
            letterButtons.add(b)
            row3.addView(b)
        }
        val btnBack = makeKeyBtn("⌫", 1.4f, "#1E2534") {
            currentInputConnection?.deleteSurroundingText(1, 0)
        }
        row3.addView(btnBack)
        root.addView(row3)

        // Bottom Row: Comma, Space, Period, Enter
        val row4 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, 4, 0, 0)
        }
        row4.addView(makeKeyBtn(",", 1f, "#1E2534") { currentInputConnection?.commitText(",", 1) })
        row4.addView(makeKeyBtn("Space", 4.5f, "#141925") { currentInputConnection?.commitText(" ", 1) })
        row4.addView(makeKeyBtn(".", 1f, "#1E2534") { currentInputConnection?.commitText(".", 1) })
        row4.addView(makeKeyBtn("↵", 1.8f, "#F59E42", "#0B0E14") {
            currentInputConnection?.sendKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_ENTER))
            currentInputConnection?.sendKeyEvent(KeyEvent(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_ENTER))
        })
        root.addView(row4)

        return root
    }

    private fun makeActionBtn(label: String, bgHex: String, fgHex: String, onClick: () -> Unit): Button {
        return Button(this).apply {
            text = label
            textSize = 10f
            isAllCaps = false
            setPadding(16, 4, 16, 4)
            setBackgroundColor(Color.parseColor(bgHex))
            setTextColor(Color.parseColor(fgHex))
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                84
            ).apply { setMargins(6, 0, 0, 0) }
            setOnClickListener { onClick() }
        }
    }

    private fun makeKeyRow(keys: List<String>): LinearLayout {
        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, 4, 0, 4)
        }
        for (k in keys) {
            val b = makeKeyBtn(k, 1f, "#141925") {
                val out = if (isShift) k.uppercase() else k
                currentInputConnection?.commitText(out, 1)
                if (isShift) {
                    isShift = false
                    updateShiftCase()
                }
            }
            letterButtons.add(b)
            row.addView(b)
        }
        return row
    }

    private fun makeKeyBtn(
        label: String,
        weight: Float,
        bgHex: String,
        fgHex: String = "#F5F7FA",
        onClick: () -> Unit
    ): Button {
        return Button(this).apply {
            text = label
            textSize = 14f
            isAllCaps = false
            setPadding(0, 0, 0, 0)
            setBackgroundColor(Color.parseColor(bgHex))
            setTextColor(Color.parseColor(fgHex))
            layoutParams = LinearLayout.LayoutParams(0, 112, weight).apply {
                setMargins(4, 2, 4, 2)
            }
            setOnClickListener { onClick() }
        }
    }

    private fun updateShiftCase() {
        for (b in letterButtons) {
            val t = b.text.toString()
            b.text = if (isShift) t.uppercase() else t.lowercase()
        }
    }

    private fun isLicensed(): Boolean {
        val prefs = getSharedPreferences("typeflux_prefs", MODE_PRIVATE)
        return !prefs.getString("license_key", null).isNullOrBlank()
    }

    private fun getDelayMs(): Long {
        val prefs = getSharedPreferences("typeflux_prefs", MODE_PRIVATE)
        return prefs.getInt("delay_ms", 35).toLong()
    }

    private fun startTypingSavedSnippet() {
        if (!isLicensed()) {
            statusLabel?.text = "Locked! Activate TFLUX key in app"
            return
        }
        val prefs = getSharedPreferences("typeflux_prefs", MODE_PRIVATE)
        val saved = prefs.getString("saved_snippet", "").orEmpty()
        if (saved.isEmpty()) {
            statusLabel?.text = "No saved snippet"
            return
        }
        startTypingText(saved, getDelayMs())
    }

    private fun startTypingFromClipboard() {
        if (!isLicensed()) {
            statusLabel?.text = "Locked! Activate TFLUX key in app"
            return
        }
        val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val clipText = cm.primaryClip?.getItemAt(0)?.coerceToText(this)?.toString().orEmpty()
        if (clipText.isEmpty()) {
            statusLabel?.text = "Clipboard is empty"
            return
        }
        startTypingText(clipText, getDelayMs())
    }

    private fun startTypingText(text: String, delayMs: Long) {
        if (isTyping.get()) return
        isTyping.set(true)
        stopRequested.set(false)
        statusLabel?.text = "Typing ${text.length} chars..."

        Thread {
            for (ch in text) {
                if (stopRequested.get()) break
                handler.post {
                    currentInputConnection?.commitText(ch.toString(), 1)
                }
                Thread.sleep(delayMs)
            }
            isTyping.set(false)
            handler.post {
                statusLabel?.text = if (stopRequested.get()) "Stopped" else "Completed"
            }
        }.start()
    }

    private fun stopTyping() {
        stopRequested.set(true)
    }

    override fun onFinishInputView(finishingInput: Boolean) {
        stopTyping()
        super.onFinishInputView(finishingInput)
    }
}
