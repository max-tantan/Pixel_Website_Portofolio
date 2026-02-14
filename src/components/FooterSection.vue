<template>
  <footer class="footer pixel-footer">
    <div class="container pixel-border">
      <div class="grid">
        <!-- Brand -->
        <div class="block">
          <p class="label">PIXEL BRAND</p>
          <p class="tagline">Retro Soul • Modern Build</p>
        </div>

        <!-- Navigation -->
        <div class="block">
          <p class="label">NAVIGATION</p>
          <nav>
            <a href="#about" class="pixel-link">About</a>
            <a href="#product" class="pixel-link">Inventory</a>
            <a href="#contact" class="pixel-link">Contact</a>
          </nav>
        </div>

        <!-- Info -->
        <div class="block">
          <p class="label">INFO</p>
          <p>Version 1.0</p>
          <p>© 2026 Pixel Brand</p>
        </div>
      </div>

      <div class="bottom">
        <p>All systems nominal.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// tidak perlu script apa-apa lagi
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-footer {
  padding: 80px 20px 40px;
  background: #0b0e17;
  text-align: center;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  background: #0f172a;
  border: 4px solid #10b981;
  box-shadow: 0 8px 0 #00000090;
  padding: 40px 30px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 40px 60px;
  margin-bottom: 40px;
}

.block {
  text-align: center;
}

.label {
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  color: #10b981;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.tagline {
  font-family: 'Courier New', monospace;
  color: #94a3b8;
  font-size: 13px;
  margin: 0;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pixel-link {
  font-family: 'Press Start 2P', monospace;
  font-size: 13px;
  color: #cbd5e1;
  text-decoration: none;
  transition: all 0.18s ease;
  padding: 4px 0;
  display: inline-block;
}

.pixel-link:hover {
  color: #34d399;
  transform: translateX(6px);
  text-shadow: 0 0 10px rgba(52, 211, 153, 0.5);
}

/* Hover effect sederhana tapi retro & menyenangkan */
.pixel-link::before {
  content: "→ ";
  opacity: 0;
  margin-right: 4px;
  transition: all 0.25s ease;
}

.pixel-link:hover::before {
  opacity: 1;
}

/* Garis bawah tipis neon saat hover */
.pixel-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #10b981;
  transition: width 0.3s ease;
}

.pixel-link:hover::after {
  width: 100%;
}

.bottom {
  border-top: 3px solid #10b981;
  padding-top: 20px;
  font-family: 'Courier New', monospace;
  color: #64748b;
  font-size: 13px;
}

/* Scanline tipis di background (opsional, tetap ringan) */
.pixel-footer::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 2px,
    rgba(16,185,129,0.04) 2px,
    rgba(16,185,129,0.04) 4px
  );
  pointer-events: none;
  opacity: 0.6;
}

/* Responsive */
@media (max-width: 640px) {
  .grid {
    gap: 30px;
  }
  
  .pixel-link {
    font-size: 12px;
  }
}
</style>