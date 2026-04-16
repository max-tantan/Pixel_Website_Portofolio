<template>
  <section class="hero pixel-hero">
    <div class="hero-bg-overlay"></div>
    
    <div class="hero-container">
      <div class="system-label">SYSTEM BOOT SEQUENCE INITIATED...</div>
      
      <h1 class="hero-headline glitch-text" data-text="BUILDING DIGITAL WITH RETRO SOUL">
        BUILDING DIGITAL<br>WITH RETRO SOUL
      </h1>
      
      <p class="hero-subheadline">
        Old pixels. New ideas.<br>Timeless design. Infinite possibilities.
      </p>

      <button class="pixel-cta-btn" @click="scrollToAbout">
        ENTER THE ARCADE →
      </button>
    </div>

    <!-- Optional: subtle floating pixels / particles -->
    <div class="pixel-particles"></div>
    <div class="floating-sprites">
      <div class="sprite sprite-1">⬛</div>
      <div class="sprite sprite-2">⬜</div>
      <div class="sprite sprite-3">🟦</div>
      <div class="sprite sprite-4">🟩</div>
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
  methods: {
    scrollToAbout() {
      // Contoh smooth scroll ke section about (sesuaikan selector)
      document.querySelector('.about')?.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
/* ──────────────────────────────────────────────── */
/*         Retro Pixel Hero — Synthwave + CRT Vibe    */
/* ──────────────────────────────────────────────── */

@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-hero {
  position: relative;
  min-height: 100vh;
  background: #0b0e17;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 1.5rem;
}

/* Background gradient + subtle grid perspective */
.pixel-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 50% 30%, #1e293b 0%, transparent 60%),
    linear-gradient(135deg, #0f172a 0%, #020617 100%);
  z-index: 0;
}

/* Fake perspective grid floor (synthwave feel) */
.hero-bg-overlay {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(to bottom, transparent 40%, #10b98122 100%),
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 40px,
      #10b98111 40px,
      #10b98111 80px
    );
  transform: perspective(800px) rotateX(60deg) translateY(-30%);
  transform-origin: top;
  opacity: 0.4;
  z-index: 0;
  pointer-events: none;
}

/* Scanlines CRT */
.pixel-hero::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 2px,
    rgba(0,0,0,0.18) 2px,
    rgba(0,0,0,0.18) 4px
  );
  pointer-events: none;
  z-index: 1;
  opacity: 0.6;
}

.hero-container {
  position: relative;
  max-width: 1000px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
}

/* System label */
.system-label {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(0.75rem, 2.5vw, 1rem);
  color: #34d399;
  letter-spacing: 4px;
  text-shadow: 0 0 10px #34d39980;
  animation: blink 3s infinite alternate;
}

@keyframes blink {
  0%, 100% { opacity: 0.7; }
  50%      { opacity: 1; }
}

/* Headline dengan glitch effect */
.hero-headline {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(2.2rem, 8vw, 5.5rem);
  line-height: 1.1;
  color: #f1f5f9;
  text-shadow: 
    6px 6px 0 #000,
    -3px -3px 0 #000,
    3px -3px 0 #000,
    -3px 3px 0 #000;
  letter-spacing: 6px;
  margin: 0;
  position: relative;
}

.glitch-text {
  position: relative;
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.8;
}

.glitch-text::before {
  left: 2px;
  text-shadow: -2px 0 #ef4444;
  animation: glitch-1 2.5s infinite linear alternate-reverse;
}

.glitch-text::after {
  left: -2px;
  text-shadow: 2px 0 #10b981;
  animation: glitch-2 3s infinite linear alternate-reverse;
}

@keyframes glitch-1 {
  0%   { clip: rect(0, 9999px, 0, 0); transform: translate(0); }
  5%   { clip: rect(20px, 9999px, 80px, 0); transform: translate(-5px, 2px); }
  10%  { clip: rect(60px, 9999px, 140px, 0); transform: translate(4px, -4px); }
  /* ... lebih banyak steps bisa ditambah kalau mau lebih chaotic */
  100% { clip: rect(0, 9999px, 0, 0); transform: translate(0); }
}

@keyframes glitch-2 {
  0%   { clip: rect(0, 9999px, 0, 0); transform: translate(0); }
  20%  { clip: rect(40px, 9999px, 100px, 0); transform: translate(6px, -3px); }
  40%  { clip: rect(10px, 9999px, 70px, 0); transform: translate(-4px, 5px); }
  100% { clip: rect(0, 9999px, 0, 0); transform: translate(0); }
}

/* Subheadline */
.hero-subheadline {
  font-family: 'Courier New', monospace;
  font-size: clamp(1.1rem, 3.5vw, 1.5rem);
  color: #94a3b8;
  text-shadow: 2px 2px 0 #000;
  max-width: 60ch;
  line-height: 1.6;
}

/* CTA Button */
.pixel-cta-btn {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(0.9rem, 2.8vw, 1.15rem);
  color: #000;
  background: #10b981;
  border: 5px solid #065f46;
  padding: 1.2rem 3rem;
  cursor: pointer;
  box-shadow: 0 10px 0 #00000090;
  transition: all 0.18s ease;
  text-shadow: 1.5px 1.5px 0 #ffffff50;
  position: relative;
  overflow: hidden;
  z-index: 3;
  image-rendering: pixelated;
}

.pixel-cta-btn:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 0 #00000070;
  background: #34d399;
  border-color: #059669;
  color: #000;
}

.pixel-cta-btn:active {
  transform: translateY(-3px);
  box-shadow: 0 6px 0 #00000090;
}

/* Subtle floating particles / pixels */
.pixel-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><rect width="1" height="1" fill="%2310b98133"/></svg>') repeat;
  opacity: 0.15;
  animation: float-pixels 20s linear infinite;
}

@keyframes float-pixels {
  0%   { background-position: 0 0; }
  100% { background-position: 100px 100px; }
}

/* Floating Sprites */
.floating-sprites {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.sprite {
  position: absolute;
  font-size: 24px;
  opacity: 0.6;
  animation: float-sprite 8s ease-in-out infinite;
}

.sprite-1 {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.sprite-2 {
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.sprite-3 {
  top: 40%;
  left: 70%;
  animation-delay: 4s;
}

.sprite-4 {
  top: 80%;
  right: 5%;
  animation-delay: 6s;
}

@keyframes float-sprite {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

/* Responsive */
@media (max-width: 640px) {
  .hero-headline {
    font-size: clamp(1.8rem, 10vw, 3.2rem);
  }
  .pixel-cta-btn {
    padding: 1rem 2.2rem;
  }
}
</style>