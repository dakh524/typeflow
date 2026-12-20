package com.dakhedusolutions.typeflux

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.view.inputmethod.InputMethodManager
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID

class MainActivity : Activity() {

    private val prefsName = "typeflux_prefs"
    private val verifyUrl = "https://fewbslujchysmvetkwqq.supabase.co/functions/v1/verify-license"
    private val buyUrl = "https://rzp.io/rzp/5dzDWEe"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val prefs = getSharedPreferences(prefsName, MODE_PRIVATE)
        if (!prefs.contains("device_id")) {
            prefs.edit().putString("device_id", "AND-${UUID.randomUUID().toString().take(10).uppercase()}").apply()
        }

        val scroll = ScrollView(this).apply { setBackgroundColor(Color.parseColor("#0B0E14")) }
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(48, 64, 48, 64)
        }

        val title = TextView(this).apply {
            text = "TypeFlux by DAKH EDU SOLUTIONS"
            textSize = 20f
            setTextColor(Color.WHITE)
        }
        val subtitle = TextView(this).apply {
            text = "Offline Android IME Keyboard • Tamil & Unicode • v1.1"
            setTextColor(Color.parseColor("#98A2B3"))
            setPadding(0, 8, 0, 28)
        }

        val licenseStatus = TextView(this).apply {
            val activeKey = prefs.getString("license_key", null)
            text = if (activeKey != null) {
                "Lifetime Activated ($activeKey)"
            } else {
                "Locked — Activate your TFLUX-XXXX key to unlock auto-typing"
            }
            setTextColor(if (activeKey != null) Color.parseColor("#34D399") else Color.parseColor("#F59E42"))
            setPadding(0, 0, 0, 12)
        }

        val keyInput = EditText(this).apply {
            hint = "TFLUX-XXXX-XXXX-XXXX"
            setTextColor(Color.WHITE)
            setHintTextColor(Color.parseColor("#64748B"))
        }

        val btnActivate = Button(this).apply {
            text = "Activate License"
            setBackgroundColor(Color.parseColor("#F59E42"))
            setTextColor(Color.parseColor("#0B0E14"))
            setOnClickListener {
                val key = keyInput.text.toString().trim().uppercase()
                if (key.isEmpty()) return@setOnClickListener
                licenseStatus.text = "Verifying..."
                val deviceId = prefs.getString("device_id", "AND-DEVICE")!!
                Thread {
                    try {
                        val conn = (URL(verifyUrl).openConnection() as HttpURLConnection).apply {
                            requestMethod = "POST"
                            doOutput = true
                            setRequestProperty("Content-Type", "application/json")
                        }
                        val body = JSONObject().put("license_key", key).put("device_id", deviceId).toString()
                        conn.outputStream.use { it.write(body.toByteArray()) }
                        val code = conn.responseCode
                        val resp = (if (code in 200..299) conn.inputStream else conn.errorStream)
                            ?.bufferedReader()?.readText().orEmpty()
                        val json = JSONObject(resp)
                        runOnUiThread {
                            if (code in 200..299 && json.optBoolean("valid")) {
                                prefs.edit().putString("license_key", key).apply()
                                licenseStatus.text = "Lifetime Activated ($key)"
                                licenseStatus.setTextColor(Color.parseColor("#34D399"))
                            } else {
                                licenseStatus.text = json.optString("error", "Activation failed")
                                licenseStatus.setTextColor(Color.parseColor("#F87171"))
                            }
                        }
                    } catch (e: Exception) {
                        runOnUiThread { licenseStatus.text = "Network error: ${e.message}" }
                    }
                }.start()
            }
        }

        val btnBuy = Button(this).apply {
            text = "Buy ₹99 Lifetime Key"
            setBackgroundColor(Color.parseColor("#181D2A"))
            setTextColor(Color.parseColor("#F59E42"))
            setOnClickListener {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(buyUrl)))
            }
        }

        val snippetInput = EditText(this).apply {
            hint = "Saved quick snippet (English / தமிழ் / code)..."
            setText(prefs.getString("saved_snippet", "வணக்கம்! Welcome to TypeFlux."))
            setTextColor(Color.WHITE)
            setHintTextColor(Color.parseColor("#64748B"))
        }

        val delayInput = EditText(this).apply {
            hint = "Typing delay in ms (e.g. 35)"
            setText(prefs.getInt("delay_ms", 35).toString())
            setTextColor(Color.WHITE)
        }

        val btnSaveSettings = Button(this).apply {
            text = "Save Snippet & Speed"
            setOnClickListener {
                val delay = delayInput.text.toString().toIntOrNull()?.coerceIn(10, 300) ?: 35
                prefs.edit()
                    .putString("saved_snippet", snippetInput.text.toString())
                    .putInt("delay_ms", delay)
                    .apply()
                licenseStatus.text = "Saved snippet & speed (${delay}ms)"
            }
        }

        val btnEnable = Button(this).apply {
            text = "1. Enable TypeFlux Keyboard"
            setOnClickListener { startActivity(Intent(Settings.ACTION_INPUT_METHOD_SETTINGS)) }
        }

        val btnSwitch = Button(this).apply {
            text = "2. Switch Active Keyboard"
            setOnClickListener {
                val imm = getSystemService(INPUT_METHOD_SERVICE) as InputMethodManager
                imm.showInputMethodPicker()
            }
        }

        layout.addView(title)
        layout.addView(subtitle)
        layout.addView(licenseStatus)
        layout.addView(keyInput)
        layout.addView(btnActivate)
        layout.addView(btnBuy)
        layout.addView(snippetInput)
        layout.addView(delayInput)
        layout.addView(btnSaveSettings)
        layout.addView(btnEnable)
        layout.addView(btnSwitch)
        scroll.addView(layout)
        setContentView(scroll)
    }
}
