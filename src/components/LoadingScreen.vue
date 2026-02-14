<template>
  <div v-if="visible" class="loading-screen">
    <div class="terminal">
      <p class="line">INITIALIZING SYSTEM...</p>
      <p class="line">LOADING MODULES...</p>
      <p class="line">CONNECTING...</p>

      <div class="progress-container">
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
      </div>

      <p class="status">
        {{ progress }}% COMPLETE<span class="cursor">█</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"

const progress = ref(0)
const visible = ref(true)

onMounted(() => {
  const interval = setInterval(() => {
    if (progress.value < 100) {
      progress.value += Math.floor(Math.random() * 8) + 2
    } else {
      clearInterval(interval)
      setTimeout(() => {
        visible.value = false
      }, 500)
    }
  }, 120)
})
</script>

<style scoped>
.loading-screen {
  position: fixed;
  inset: 0;
  background: #020617;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.terminal {
  width: 420px;
  padding: 30px;
  background: #0f172a;
  border: 4px solid #22c55e;
  box-shadow: 6px 6px 0 #000;
  font-family: 'Press Start 2P', monospace;
  color: #22c55e;
}

.line {
  font-size: 10px;
  margin-bottom: 12px;
}

.progress-container {
  width: 100%;
  height: 18px;
  border: 2px solid #22c55e;
  margin: 20px 0;
}

.progress-bar {
  height: 100%;
  background: #22c55e;
  transition: width 0.2s;
}

.status {
  font-size: 10px;
}

.cursor {
  animation: blink 1s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
