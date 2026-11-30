<script setup lang="ts">
import NavbarTerminal from './components/NavbarTerminal.vue'
import HeroTerminal from './components/HeroTerminal.vue'
import AboutAndStack from './components/AboutAndStack.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import ContactFooter from './components/ContactFooter.vue'
</script>

<template>
  <NavbarTerminal />
  <main>
    <HeroTerminal />
    <AboutAndStack />
    <ProjectsSection />
    <TimelineSection />
  </main>
  <ContactFooter />
</template>
