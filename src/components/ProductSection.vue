<template>
  <section id="product" class="product pixel-section">
    <div class="header">
      <div class="system-label">INVENTORY v1.337</div>
      <h2 class="title glitch-text" data-text="MODULE INVENTORY">MODULE INVENTORY</h2>
      <p class="subtitle">Choose your loadout. Only the strongest survive.</p>
    </div>

    <!-- FILTER -->
    <div class="filters">
      <button v-for="f in filters" :key="f" 
              class="filter-btn pixel-btn-small"
              :class="{ active: activeFilter === f }"
              @click="activeFilter = f">
        {{ f === 'all' ? 'ALL MODULES' : f.toUpperCase() }}
      </button>
    </div>

    <!-- INVENTORY GRID -->
    <div class="inventory-grid">
      <div v-for="item in filteredProducts" :key="item.name"
           class="inventory-slot"
           :class="{ equipped: equipped.includes(item.name) }"
           @click="openModal(item)">
        <div class="rarity-bar" :class="item.rarity"></div>
        <div class="icon-wrapper">
          <span class="icon">{{ item.icon }}</span>
        </div>
        <div class="slot-info">
          <div class="name">{{ item.name }}</div>
          <div class="power-bar">
            <div class="fill" :style="{ width: item.power + '%' }"></div>
          </div>
        </div>
        <div v-if="equipped.includes(item.name)" class="equipped-badge">EQUIPPED</div>
      </div>
    </div>

    <!-- MODAL -->
    <Teleport to="body">
      <div v-if="modalItem" class="modal-overlay" @click.self="closeModal">
        <div class="modal pixel-border" @click.stop>
          <button class="close-btn" @click="closeModal">✕</button>

          <div class="modal-content">
            <div class="modal-header">
              <div class="rarity-bar big" :class="modalItem.rarity"></div>
              <span class="icon big">{{ modalItem.icon }}</span>
              <h3>{{ modalItem.name }}</h3>
              <span class="rarity-tag" :class="modalItem.rarity">
                {{ modalItem.rarity.toUpperCase() }}
              </span>
            </div>

            <p class="desc">{{ modalItem.desc }}</p>

            <div class="stats">
              <div class="stat-row">
                <span>POWER</span>
                <div class="bar"><div class="fill" :style="{ width: modalItem.power + '%' }"></div></div>
              </div>
              <div class="stat-row">
                <span>STABILITY</span>
                <div class="bar"><div class="fill" :style="{ width: '95%' }"></div></div>
              </div>
              <div class="stat-row">
                <span>STYLE</span>
                <div class="bar"><div class="fill" :style="{ width: '88%' }"></div></div>
              </div>
            </div>

            <button class="equip-btn pixel-button" 
                    :class="{ equipped: equipped.includes(modalItem.name) }"
                    @click="toggleEquip(modalItem)">
              {{ equipped.includes(modalItem.name) ? 'UNEQUIP MODULE' : 'EQUIP MODULE' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeFilter = ref('all')
const equipped = ref([])
const modalItem = ref(null)

const products = [
  { name: "WEB SYSTEM",      desc: "Website modern dengan performa tinggi dan arsitektur scalable.", icon: "⬛", rarity: "common", power: 78 },
  { name: "UI DESIGN",       desc: "Interface pixel-retro dengan identitas visual kuat.", icon: "◆", rarity: "rare", power: 92 },
  { name: "AUTOMATION",      desc: "Sistem otomatisasi workflow bisnis dan integrasi API.", icon: "▲", rarity: "epic", power: 95 },
  { name: "BRAND IDENTITY",  desc: "Desain identitas visual konsisten dan memorable.", icon: "●", rarity: "rare", power: 85 },
  { name: "CONSULTING",      desc: "Strategi digital dan pengembangan produk.", icon: "■", rarity: "common", power: 70 },
  { name: "MAINTENANCE",     desc: "Optimasi performa dan monitoring sistem 24/7.", icon: "⬜", rarity: "epic", power: 90 }
]

const filters = ['all', 'common', 'rare', 'epic']

const filteredProducts = computed(() => {
  if (activeFilter.value === 'all') return products
  return products.filter(p => p.rarity === activeFilter.value)
})

const openModal = (item) => { modalItem.value = item }
const closeModal = () => { modalItem.value = null }

const toggleEquip = (item) => {
  if (equipped.value.includes(item.name)) {
    equipped.value = equipped.value.filter(n => n !== item.name)
  } else {
    equipped.value.push(item.name)
    // Fake retro equip sound effect (bisa diganti dengan Howler.js nanti)
    console.log('♪ EQUIPPED! ♪')
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.product {
  padding: 100px 20px 120px;
  background: #0b0e17;
  position: relative;
  overflow: hidden;
}

.product::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(45deg, transparent, transparent 30px, #10b98108 30px, #10b98108 60px);
  pointer-events: none;
  opacity: 0.4;
}

/* Header */
.system-label {
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  color: #34d399;
  letter-spacing: 3px;
  margin-bottom: 8px;
}

.title {
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(2.2rem, 6vw, 3.8rem);
  color: #f1f5f9;
  text-shadow: 6px 6px 0 #000;
  margin: 0 0 12px;
}

.subtitle {
  font-family: 'Courier New', monospace;
  color: #94a3b8;
  font-size: 1.1rem;
}

/* Filters */
.filters {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 50px;
  flex-wrap: wrap;
}

.filter-btn {
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  padding: 10px 18px;
  background: transparent;
  border: 3px solid #334155;
  color: #cbd5e1;
  cursor: pointer;
  transition: all 0.15s;
}

.filter-btn.active,
.filter-btn:hover {
  background: #10b981;
  color: #000;
  border-color: #10b981;
  box-shadow: 0 0 15px #10b98180;
}

/* Inventory Grid */
.inventory-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.inventory-slot {
  background: #1e2937;
  border: 5px solid #334155;
  padding: 16px 12px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
  box-shadow: 0 8px 0 #00000070;
}

.inventory-slot:hover {
  transform: translateY(-10px) scale(1.04);
  border-color: #10b981;
  box-shadow: 0 20px 0 #00000060, 0 0 25px #10b98160;
}

.inventory-slot.equipped {
  border-color: #eab308;
  box-shadow: 0 0 30px #eab30880;
}

/* Rarity */
.rarity-bar {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 8px;
}
.common { background: #22c55e; }
.rare   { background: #38bdf8; }
.epic   { background: #c026d3; }

.icon-wrapper {
  font-size: 52px;
  margin: 12px 0 8px;
  filter: drop-shadow(0 4px 0 #000);
}

.slot-info .name {
  font-family: 'Press Start 2P', monospace;
  font-size: 13px;
  color: #e2e8f0;
  text-shadow: 2px 2px 0 #000;
  margin-bottom: 8px;
}

.power-bar {
  height: 6px;
  background: #334155;
  border: 2px solid #10b981;
}

.power-bar .fill {
  height: 100%;
  background: linear-gradient(90deg, #10b981, #34d399);
  transition: width 0.4s ease;
}

/* Equipped badge */
.equipped-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #eab308;
  color: #000;
  font-family: 'Press Start 2P', monospace;
  font-size: 9px;
  padding: 2px 8px;
  transform: rotate(12deg);
  box-shadow: 2px 2px 0 #000;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.modal {
  width: 92%;
  max-width: 520px;
  background: #0f172a;
  border: 6px solid #10b981;
  box-shadow: 0 0 0 8px #000000, 0 25px 0 8px #000000;
  position: relative;
  padding: 32px;
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 22px;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
}

.modal-header {
  text-align: center;
  margin-bottom: 24px;
}

.icon.big { font-size: 80px; margin: 16px 0; }

.modal-header h3 {
  font-family: 'Press Start 2P', monospace;
  font-size: 1.6rem;
  color: #f1f5f9;
  margin: 8px 0;
}

.stats {
  margin: 30px 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  color: #94a3b8;
}

.stat-row .bar {
  flex: 1;
  height: 10px;
  background: #1e2937;
  border: 2px solid #334155;
}

.stat-row .fill {
  height: 100%;
  background: #10b981;
}

/* Equip Button */
.equip-btn {
  width: 100%;
  padding: 18px;
  font-size: 14px;
  margin-top: 10px;
}

.equip-btn.equipped {
  background: #ef4444;
  border-color: #7f1d1d;
  color: white;
}

/* Responsive */
@media (max-width: 640px) {
  .inventory-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>