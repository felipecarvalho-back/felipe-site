<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'

const copied = ref(false)
const currentYear = new Date().getFullYear()

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.socials.email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${profile.socials.email}`
  }
}
</script>

<template>
  <section id="contato" class="section contact-section">
    <div class="container">
      <div class="terminal-window contact-box">
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <span>ssh contato@{{ profile.handle }}</span>
          <span>porta 22</span>
        </div>

        <div class="contact-body">
          <div class="contact-left">
            <span class="section-prompt">$ ./iniciar-conversa.sh</span>
            <h2 class="section-title">Vamos conversar?</h2>
            <p class="contact-desc">
              Estou em busca da minha primeira oportunidade profissional como Desenvolvedor
              (<strong>Estágio</strong> ou <strong>Júnior</strong> em Back-end / Full Stack). Se você
              procura alguém com base técnica sólida, projetos reais construídos do zero e muita
              vontade de aprender e contribuir em equipe, entre em contato!
            </p>
          </div>

          <div class="contact-actions">
            <button type="button" class="contact-card mono" @click="copyEmail">
              <span class="card-label">E-mail (clique para copiar)</span>
              <strong class="card-value">{{ profile.socials.email }}</strong>
              <span class="card-action">{{ copied ? '✓ Copiado!' : '[copiar]' }}</span>
            </button>

            <a
              :href="profile.socials.github"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-card mono"
            >
              <span class="card-label">GitHub</span>
              <strong class="card-value">@{{ profile.socials.githubUsername }}</strong>
              <span class="card-action">[acessar ↗]</span>
            </a>

            <a
              :href="profile.socials.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-card mono"
            >
              <span class="card-label">LinkedIn</span>
              <strong class="card-value">{{ profile.socials.linkedinHandle }}</strong>
              <span class="card-action">[conectar ↗]</span>
            </a>

            <a
              v-if="profile.socials.cvUrl"
              :href="profile.socials.cvUrl"
              download="Curriculo_Felipe_Oropeza.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-card mono"
            >
              <span class="card-label">Currículo Completo (PDF)</span>
              <strong class="card-value">Curriculo_Felipe_Oropeza.pdf</strong>
              <span class="card-action">[baixar ↓]</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer mono">
    <div class="container footer-inner">
      <span>
        &copy; {{ currentYear }} {{ profile.name }} · Construído com Vue 3 + TypeScript + Vite
      </span>
      <span class="footer-exit">process exited with code 0</span>
    </div>
  </footer>
</template>

<style scoped>
.contact-section {
  border-top: 1px solid rgba(30, 41, 59, 0.55);
}

.contact-body {
  padding: 2.25rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.contact-desc {
  margin-top: 0.75rem;
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.7;
}

.contact-actions {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.contact-card {
  width: 100%;
  text-align: left;
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 0.9rem 1.1rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.2rem 1rem;
  align-items: center;
  cursor: pointer;
  color: var(--text-primary);
  transition: all 0.16s ease;
}

.contact-card:hover {
  border-color: var(--accent-green);
  transform: translateX(3px);
}

.card-label {
  grid-column: 1 / 2;
  font-size: 0.73rem;
  color: var(--text-muted);
}

.card-value {
  grid-column: 1 / 2;
  font-size: 0.88rem;
  color: var(--text-primary);
  word-break: break-all;
}

.card-action {
  grid-column: 2 / 3;
  grid-row: 1 / 3;
  font-size: 0.78rem;
  color: var(--accent-green);
}

.footer {
  border-top: 1px solid var(--border-subtle);
  padding: 1.6rem 0;
  font-size: 0.78rem;
  color: var(--text-muted);
  background: rgba(9, 13, 19, 0.9);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.footer-exit {
  color: var(--accent-green);
}

@media (max-width: 820px) {
  .contact-body {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }
}
</style>
