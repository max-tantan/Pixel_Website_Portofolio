<template>
  <section class="about">
    <div class="about-container">
      <h2 class="about-title pixel-title">About Us</h2>
      
      <p class="about-description">
        We are a team of passionate developers who love retro and pixel art.<br>
        Crafting modern interactive websites with a genuine 8-bit soul.
      </p>

      <div class="about-features">
        <div class="about-feature pixel-card">
          <div class="feature-icon-wrapper">
            <img src="" alt="Feature 1" class="about-feature-icon">
          </div>
          <h3 class="about-feature-title">Creative Code</h3>
          <p class="about-feature-description">
            Turning ideas into pixel-perfect interactive experiences.
          </p>
        </div>

        <div class="about-feature pixel-card">
          <div class="feature-icon-wrapper">
            <img src="" alt="Feature 2" class="about-feature-icon">
          </div>
          <h3 class="about-feature-title">Retro Soul</h3>
          <p class="about-feature-description">
            Modern tech wrapped in nostalgic pixel aesthetics.
          </p>
        </div>

        <div class="about-feature pixel-card">
          <div class="feature-icon-wrapper">
            <img src="" alt="Feature 3" class="about-feature-icon">
          </div>
          <h3 class="about-feature-title">Playful UX</h3>
          <p class="about-feature-description">
            Fun, intuitive, and satisfying user journeys — every time.
          </p>
        </div>
      </div>

      <div class="about-cta">
        <button class="pixel-button">Contact Us →</button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "AboutSection"
}
</script>

<style scoped>
/* ──────────────────────────────────────────────── */
/*   Retro Pixel Theme + Modern Clean Layout        */
/* ──────────────────────────────────────────────── */

@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.about {
  min-height: 100vh;
  background: #0f0e17;
  background: 
    radial-gradient(circle at 20% 30%, #1a1a40 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, #2a1a30 0%, transparent 50%),
    #0f0e17;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5rem 1.5rem;
  position: relative;
  overflow: hidden;
}

/* subtle CRT scanlines */
.about::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 2px,
    rgba(0,0,0,0.12) 2px,
    rgba(0,0,0,0.12) 4px
  );
  pointer-events: none;
  z-index: 0;
}

.about-container {
  max-width: 1100px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
  position: relative;
  z-index: 1;
}

.pixel-title {
  font-family: 'Press Start 2P', system-ui, monospace;
  font-size: clamp(1.8rem, 6vw, 3.5rem);
  color: #f0f4f8;
  text-shadow: 
    4px 4px 0 #000,
    -2px -2px 0 #000,
    2px -2px 0 #000,
    -2px 2px 0 #000;
  letter-spacing: 4px;
  margin: 0 0 1.5rem;
}

.about-description {
  font-family: 'Courier New', monospace;
  font-size: clamp(1.1rem, 3vw, 1.35rem);
  color: #a0aec0;
  text-shadow: 2px 2px 0 #000;
  max-width: 65ch;
  text-align: center;
  line-height: 1.6;
}

.about-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  width: 100%;
}

.pixel-card {
  background: #1a1b26;
  border: 4px solid #3b4261;
  border-image: linear-gradient(to bottom, #4a5568, #2d3748) 1;
  padding: 2.2rem 1.8rem;
  text-align: center;
  transition: all 0.15s ease;
  image-rendering: pixelated; /* important for pixel feeling */
  box-shadow: 0 8px 0 #00000080;
  position: relative;
  overflow: hidden;
}

.pixel-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 20px 0 #00000060;
  border-color: #7dd3fc;
  background: #1e293b;
}

.pixel-card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 45%, rgba(125,211,252,0.08) 50%, transparent 55%);
  background-size: 300% 300%;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.pixel-card:hover::after {
  opacity: 1;
  animation: pixel-glitch 1.2s infinite alternate;
}

@keyframes pixel-glitch {
  0%   { background-position: 0% 0%; }
  100% { background-position: 100% 100%; }
}

.feature-icon-wrapper {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.2rem;
  background: #00000040;
  border: 3px solid #4ade80;
  display: grid;
  place-items: center;
  image-rendering: pixelated;
}

.about-feature-icon {
  width: 48px;
  height: 48px;
  image-rendering: pixelated;
}

.about-feature-title {
  font-family: 'Press Start 2P', monospace;
  font-size: 1.1rem;
  color: #e2e8f0;
  text-shadow: 3px 3px 0 #000;
  margin: 0 0 0.8rem;
  letter-spacing: 2px;
}

.about-feature-description {
  font-family: 'Courier New', monospace;
  font-size: 1rem;
  color: #94a3b8;
  line-height: 1.5;
}

/* ───── Pixel Button ───── */
.pixel-button {
  font-family: 'Press Start 2P', monospace;
  font-size: 1.1rem;
  color: white;
  background: #10b981;
  border: 4px solid #065f46;
  padding: 1rem 2.5rem;
  cursor: pointer;
  position: relative;
  text-shadow: 2px 2px 0 #000;
  box-shadow: 0 8px 0 #00000080;
  transition: all 0.15s ease;
  image-rendering: pixelated;
}

.pixel-button:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 0 #00000060;
  background: #34d399;
  border-color: #059669;
}

.pixel-button:active {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 #00000080;
}

/* Responsive */
@media (max-width: 640px) {
  .about-features {
    grid-template-columns: 1fr;
  }
  
  .pixel-title {
    font-size: 2.2rem;
  }
}
</style>