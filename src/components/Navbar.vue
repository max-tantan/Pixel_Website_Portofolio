<template>
  <nav class="navbar pixel-navbar">
      <span class="pixel-text">PIXEL BRAND</span>

    <ul class="menu">
      <li v-for="item in menuItems" :key="item">
        <a 
          href="#" 
          class="pixel-link"
          @mouseenter="hoverLink = item"
          @mouseleave="hoverLink = null"
        >
          {{ item }}
        </a>
      </li>
    </ul>

    <div class="pixel-btn-wrapper">
      <button 
        class="pixel-button"
        :class="{ 'is-playing': isPlaying }"
        @click="togglePlay"
      >
        <span class="btn-text">{{ isPlaying ? 'STOP' : 'START' }}</span>
        <div class="btn-glow"></div>
      </button>
    </div>
  </nav>
</template>

<script>
export default {
  name: "PixelNavbar",
  data() {
    return {
      menuItems: ["ABOUT", "PRODUCT", "CONTACT"],
      hoverLink: null,
      isPlaying: false
    }
  },
  methods: {
    togglePlay() {
      this.isPlaying = !this.isPlaying
      // Bisa tambah logic lain di sini nanti (misal play sound, toggle mode, dll)
    }
  }
}
</script>

<style scoped>
/* ──────────────────────────────────────────────── */
/*         Retro Pixel Navbar — Match About Section   */
/* ──────────────────────────────────────────────── */

@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-navbar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 3rem;
  background: #0f0e17;
  border-bottom: 5px solid #10b981;
  box-shadow: 0 6px 0 #00000080;
  z-index: 100;
  overflow: hidden;
}

.pixel-navbar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.1) 2px,
    rgba(0,0,0,0.1) 4px
  );
  pointer-events: none;
  z-index: 1;
}

/* Logo */
.pixel-text {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(1.4rem, 4vw, 2.1rem);
  color: #10b981;
  text-shadow: 
    3px 3px 0 #000,
    -2px -2px 0 #000,
    2px -2px 0 #000,
    -2px 2px 0 #000;
  letter-spacing: 3px;
  image-rendering: pixelated;
}

/* Menu Links */
.menu {
  display: flex;
  gap: 2.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.pixel-link {
  position: relative;
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  color: #cbd5e1;
  text-decoration: none;
  text-shadow: 2px 2px 0 #000;
  letter-spacing: 1.5px;
  transition: all 0.15s ease;
  padding: 0.4rem 0.6rem;
  image-rendering: pixelated;
}

.pixel-link:hover,
.pixel-link:focus {
  color: #34d399;
  transform: translateY(-3px);
  text-shadow: 3px 3px 0 #000, 0 0 12px rgba(16, 185, 129, 0.7);
}

/* Underline glitch effect on hover */
.pixel-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 3px;
  background: #10b981;
  box-shadow: 0 0 10px #10b98180;
  transform: translateX(-50%);
  transition: width 0.25s ease;
}

.pixel-link:hover::after {
  width: 80%;
}

/* Pixel Button */
.pixel-btn-wrapper {
  position: relative;
}

.pixel-button {
  position: relative;
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(0.85rem, 2.2vw, 1rem);
  color: #000;
  background: #10b981;
  border: 4px solid #065f46;
  padding: 0.9rem 2.2rem;
  cursor: pointer;
  box-shadow: 0 8px 0 #00000090;
  transition: all 0.18s ease;
  overflow: hidden;
  text-shadow: 1.5px 1.5px 0 #ffffff60;
  z-index: 2;
  image-rendering: pixelated;
}

.pixel-button:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 0 #00000070;
  background: #34d399;
  border-color: #059669;
}

.pixel-button:active {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 #00000090;
}

/* Glow / charge effect */
.btn-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 40%, rgba(52, 211, 153, 0.4) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
  z-index: -1;
}

.pixel-button:hover .btn-glow {
  opacity: 1;
  animation: pulse-glow 1.8s infinite alternate;
}

@keyframes pulse-glow {
  0%   { opacity: 0.3; transform: scale(1.05); }
  100% { opacity: 0.7; transform: scale(1.15); }
}

/* Playing state (optional extra feedback) */
.pixel-button.is-playing {
  background: #ef4444;
  border-color: #7f1d1d;
  color: white;
  animation: subtle-shake 0.4s infinite alternate;
}

.pixel-button.is-playing:hover {
  background: #f87171;
}

@keyframes subtle-shake {
  0%   { transform: translate(0, 0); }
  100% { transform: translate(1.5px, -1.5px); }
}

/* Responsive */
@media (max-width: 768px) {
  .pixel-navbar {
    padding: 1rem 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .menu {
    gap: 1.2rem;
    justify-content: center;
    width: 100%;
    order: 3;
  }
  
  .pixel-text {
    font-size: 1.5rem;
  }
}
</style>