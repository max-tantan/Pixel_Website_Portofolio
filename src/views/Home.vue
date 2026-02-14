<template>
  <div>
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
