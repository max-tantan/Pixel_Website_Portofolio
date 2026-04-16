<template>
  <div class="home-container">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ProductSection />
    <CTASection />
    <FooterSection />
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue"
import HeroSection from "../components/HeroSection.vue"
import AboutSection from "../components/AboutSection.vue"
import ProductSection from "../components/ProductSection.vue"
import CTASection from "../components/CTASection.vue"
import FooterSection from "../components/FooterSection.vue"

export default {
  components: {
    Navbar,
    HeroSection,
    AboutSection,
    ProductSection,
    CTASection,
    FooterSection
  }
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
}

.home-container > * + * {
  margin-top: 2rem;
}
</style>
