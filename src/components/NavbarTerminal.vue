<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'

const menuOpen = ref(false)

const navLinks = [
  { label: './inicio', href: '#inicio' },
  { label: './sobre', href: '#sobre' },
  { label: './stack', href: '#stack' },
  { label: './projetos', href: '#projetos' },
  { label: './trajetoria', href: '#trajetoria' },
  { label: './contato', href: '#contato' },
]

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <a href="#inicio" class="brand mono" @click="closeMenu">
        <span class="brand-prompt">&gt;_</span>
        <span class="brand-user">{{ profile.handle }}</span>
        <span class="brand-cursor"></span>
      </a>

      <nav class="nav-desktop mono" aria-label="Navegação principal">
        <a v-for="item in navLinks" :key="item.href" :href="item.href" class="nav-link">
          {{ item.label }}
        </a>
      </nav>

      <div class="nav-right">
        <span v-if="profile.availableForWork" class="status-pill mono">
          <span class="status-dot"></span>
          aberto a estágio / jr
        </span>

        <button
          type="button"
          class="menu-btn mono"
          :aria-expanded="menuOpen"
          aria-label="Abrir menu"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? '[x]' : '[≡]' }}
        </button>
      </div>
    </div>

    <div v-if="menuOpen" class="nav-mobile mono">
      <a
        v-for="item in navLinks"
        :key="item.href"
        :href="item.href"
        class="nav-mobile-link"
        @click="closeMenu"
      >
        $ cd {{ item.label }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(9, 13, 19, 0.84);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
}

.navbar-inner {
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-primary);
}

.brand-prompt {
  color: var(--accent-green);
  font-weight: 700;
}

.brand-cursor {
  display: inline-block;
  width: 8px;
  height: 15px;
  background: var(--accent-green);
  animation: blink 1.1s steps(2, start) infinite;
}

@keyframes blink {
  to {
    visibility: hidden;
  }
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.nav-link {
  font-size: 0.82rem;
  color: var(--text-secondary);
  padding: 0.4rem 0.68rem;
  border-radius: var(--radius-sm);
  transition: color 0.15s ease, background 0.15s ease;
}

.nav-link:hover {
  color: var(--accent-cyan);
  background: rgba(56, 189, 248, 0.08);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  font-size: 0.76rem;
  color: var(--accent-green);
  background: var(--accent-green-dim);
  border: 1px solid rgba(16, 185, 129, 0.25);
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-green);
  box-shadow: 0 0 8px var(--accent-green);
}

.menu-btn {
  display: none;
  background: transparent;
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  padding: 0.3rem 0.55rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.85rem;
}

.nav-mobile {
  display: none;
  flex-direction: column;
  padding: 0.75rem 1.5rem 1.1rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-secondary);
}

.nav-mobile-link {
  padding: 0.6rem 0;
  font-size: 0.86rem;
  color: var(--text-secondary);
  border-bottom: 1px dashed rgba(148, 163, 184, 0.12);
}

.nav-mobile-link:last-child {
  border-bottom: none;
}

.nav-mobile-link:hover {
  color: var(--accent-green);
}

@media (max-width: 900px) {
  .nav-desktop {
    display: none;
  }
  .menu-btn {
    display: inline-flex;
  }
  .nav-mobile {
    display: flex;
  }
}
</style>
