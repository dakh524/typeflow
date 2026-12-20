package com.dakhedusolutions.typeflux

import android.content.ClipboardManager
import android.content.Context
import android.graphics.Color
import android.inputmethodservice.InputMethodService
import android.os.Handler
import android.os.Looper
import android.view.Gravity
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

    override fun onCreateInputView(): View {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#0B0E14"))
            setPadding(24, 20, 24, 24)
        }

        val header = TextView(this).apply {
            text = "TypeFlux Keyboard • Offline & Private"
            setTextColor(Color.parseColor("#F59E42"))
            textSize = 13f
        }
        statusLabel = TextView(this).apply {
            text = "Ready"
            setTextColor(Color.parseColor("#98A2B3"))
            textSize = 12f
        }

        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(0, 16, 0, 0)
        }

        val btnClipboard = Button(this).apply {
            text = "Clipboard"
            setOnClickListener { startTypingFromClipboard() }
        }
        val btnSaved = Button(this).apply {
            text = "Saved"
            setOnClickListener { startTypingSavedSnippet() }
        }
        val btnStop = Button(this).apply {
            text = "STOP"
            setTextColor(Color.WHITE)
            setBackgroundColor(Color.parseColor("#DC2626"))
            setOnClickListener { stopTyping() }
        }

        row.addView(btnClipboard)
        row.addView(btnSaved)
        row.addView(btnStop)

        root.addView(header)
        root.addView(statusLabel)
        root.addView(row)
        return root
    }

    private fun getDelayMs(): Long {
        val prefs = getSharedPreferences("typeflux_prefs", MODE_PRIVATE)
        return prefs.getInt("delay_ms", 35).toLong()
    }

    private fun startTypingSavedSnippet() {
        val prefs = getSharedPreferences("typeflux_prefs", MODE_PRIVATE)
        val saved = prefs.getString("saved_snippet", "").orEmpty()
        if (saved.isEmpty()) {
            statusLabel?.text = "No saved snippet"
            return
        }
        startTypingText(saved, getDelayMs())
    }

    private fun startTypingFromClipboard() {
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
