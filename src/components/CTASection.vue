<template>
  <section id="contact" class="transmission">
    <div class="crt-container">
      <div class="terminal pixel-border">
        <!-- Header -->
        <div class="terminal-header">
          <div class="status">
            <span class="led"></span>
            <span class="text">NODE-07 ONLINE • 144.8 KB/S</span>
          </div>
          <div class="system-id">RETROGRID v0.8.4</div>
        </div>

        <!-- Content -->
        <div class="terminal-body">
          <div class="prompt-line">
            <span class="prompt">&gt;</span>
            <span class="message">READY TO TRANSMIT?</span>
          </div>

          <h2 class="title glitch-text" data-text="INITIATE TRANSMISSION">
            INITIATE TRANSMISSION
          </h2>

          <p class="desc">
            Kirim sinyal. Kami akan membalas dalam 8-bit atau kurang.
          </p>

          <!-- Terminal Form -->
          <div class="terminal-form">
            <div class="input-group">
              <label>FROM:</label>
              <input v-model="email" type="email" placeholder="your@email.com" class="terminal-input" />
            </div>

            <div class="input-group">
              <label>MESSAGE:</label>
              <textarea v-model="message" placeholder="Type your transmission here..." rows="3" class="terminal-input"></textarea>
            </div>
          </div>

          <!-- Transmit Button -->
          <button 
            class="transmit-btn pixel-button"
            :class="{ transmitting }"
            @click="sendTransmission"
          >
            <span class="btn-text">{{ transmitting ? 'TRANSMITTING...' : 'TRANSMIT SIGNAL' }}</span>
            <div class="signal-bar"></div>
          </button>

          <!-- Log -->
          <div v-if="log" class="terminal-log">
            <span class="log-line">{{ log }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const message = ref('')
const transmitting = ref(false)
const log = ref('')

const sendTransmission = () => {
  if (!email.value) return
  
  transmitting.value = true
  log.value = ''

  setTimeout(() => {
    transmitting.value = false
    log.value = `✓ SIGNAL SENT • ${email.value} • ${new Date().toLocaleTimeString()}`
    
    // Reset setelah 4 detik
    setTimeout(() => {
      log.value = ''
      email.value = ''
      message.value = ''
    }, 4200)
  }, 1800)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.transmission {
  padding: 120px 20px;
  background: #0a0c14;
  position: relative;
  overflow: hidden;
}

/* CRT Container */
.crt-container {
  max-width: 780px;
  margin: 0 auto;
  position: relative;
}

.terminal {
  background: #0f172a;
  border: 8px solid #10b981;
  box-shadow: 
    0 0 0 12px #000000,
    0 0 40px rgba(16, 185, 129, 0.3);
  padding: 0;
  overflow: hidden;
  position: relative;
}

/* Terminal Header */
.terminal-header {
  background: #020617;
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 4px solid #10b981;
}

.status {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Press Start 2P', monospace;
  font-size: 10px;
  color: #34d399;
}

.led {
  width: 10px;
  height: 10px;
  background: #22c55e;
  box-shadow: 0 0 12px #22c55e;
  border-radius: 50%;
  animation: pulse-led 1.2s infinite;
}

.system-id {
  font-size: 9px;
  color: #64748b;
  letter-spacing: 2px;
}

/* Body */
.terminal-body {
  padding: 50px 40px 60px;
  text-align: center;
}

.prompt-line {
  font-family: 'Press Start 2P', monospace;
  font-size: 13px;
  color: #34d399;
  margin-bottom: 20px;
  text-align: left;
}

.title {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(2rem, 7vw, 3.4rem);
  line-height: 1.15;
  color: #f1f5f9;
  text-shadow: 6px 6px 0 #000;
  margin-bottom: 20px;
}

/* Form */
.terminal-form {
  margin: 40px 0;
  text-align: left;
}

.input-group {
  margin-bottom: 24px;
}

.input-group label {
  display: block;
  font-family: 'Press Start 2P', monospace;
  font-size: 10px;
  color: #64748b;
  margin-bottom: 6px;
  letter-spacing: 1px;
}

.terminal-input {
  width: 100%;
  background: #020617;
  border: 3px solid #334155;
  color: #e2e8f0;
  font-family: 'Courier New', monospace;
  padding: 14px 16px;
  font-size: 15px;
  resize: none;
}

.terminal-input:focus {
  outline: none;
  border-color: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
}

/* TRANSMIT BUTTON */
.transmit-btn {
  position: relative;
  width: 100%;
  padding: 22px 40px;
  font-family: 'Press Start 2P', monospace;
  font-size: 15px;
  background: #10b981;
  color: #000;
  border: 5px solid #065f46;
  box-shadow: 0 12px 0 #00000090;
  overflow: hidden;
  transition: all 0.2s ease;
  cursor: pointer;
}

.transmit-btn:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 0 #00000070;
  background: #34d399;
}

.transmit-btn:active {
  transform: translateY(4px);
  box-shadow: 0 4px 0 #00000090;
}

/* Signal bar effect */
.signal-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 6px;
  background: linear-gradient(90deg, transparent, #fff, transparent);
  width: 0;
  transition: width 1.8s ease;
}

.transmit-btn:hover .signal-bar {
  width: 100%;
}

/* Transmitting state */
.transmitting {
  animation: transmitting-flash 0.6s infinite alternate;
}

@keyframes transmitting-flash {
  from { background: #10b981; }
  to   { background: #eab308; }
}

/* Log */
.terminal-log {
  margin-top: 30px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  color: #22c55e;
  text-align: left;
  padding: 12px 16px;
  background: #020617;
  border: 2px solid #10b981;
  min-height: 48px;
}

/* Scanlines */
.terminal::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    rgba(0,0,0,0.12) 3px,
    rgba(0,0,0,0.12) 6px
  );
  pointer-events: none;
  z-index: 2;
}

/* Responsive */
@media (max-width: 640px) {
  .terminal-body {
    padding: 40px 24px;
  }
}
</style>