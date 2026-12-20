package com.dakhedusolutions.typeflux

import android.app.Activity
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.view.inputmethod.InputMethodManager
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(48, 64, 48, 48)
        }

        val title = TextView(this).apply {
            text = "TypeFlux by DAKH EDU SOLUTIONS"
            textSize = 20f
        }
        val subtitle = TextView(this).apply {
            text = "Smart Typing. Seamless Productivity.\n100% Offline Android IME Keyboard."
            setPadding(0, 16, 0, 32)
        }

        val btnEnable = Button(this).apply {
            text = "1. Enable TypeFlux Keyboard"
            setOnClickListener {
                startActivity(Intent(Settings.ACTION_INPUT_METHOD_SETTINGS))
            }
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
        layout.addView(btnEnable)
        layout.addView(btnSwitch)
        setContentView(layout)
    }
}
