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
            setBackgroundColor(Color.parseColor("#0B0D12"))
            setPadding(24, 20, 24, 24)
        }

        val header = TextView(this).apply {
            text = "TypeFlux Keyboard • Offline & Private"
            setTextColor(Color.parseColor("#38BDF8"))
            textSize = 13f
        }
        statusLabel = TextView(this).apply {
            text = "Ready"
            setTextColor(Color.parseColor("#94A3B8"))
            textSize = 12f
        }

        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(0, 16, 0, 0)
        }

        val btnClipboard = Button(this).apply {
            text = "Type Clipboard"
            setOnClickListener { startTypingFromClipboard() }
        }
        val btnTamilSample = Button(this).apply {
            text = "தமிழ்"
            setOnClickListener { startTypingText("வணக்கம்! TypeFlux.") }
        }
        val btnStop = Button(this).apply {
            text = "STOP"
            setTextColor(Color.WHITE)
            setBackgroundColor(Color.parseColor("#DC2626"))
            setOnClickListener { stopTyping() }
        }

        row.addView(btnClipboard)
        row.addView(btnTamilSample)
        row.addView(btnStop)

        root.addView(header)
        root.addView(statusLabel)
        root.addView(row)
        return root
    }

    private fun startTypingFromClipboard() {
        val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val clipText = cm.primaryClip?.getItemAt(0)?.coerceToText(this)?.toString().orEmpty()
        if (clipText.isEmpty()) {
            statusLabel?.text = "Clipboard is empty"
            return
        }
        startTypingText(clipText)
    }

    private fun startTypingText(text: String, delayMs: Long = 35L) {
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
