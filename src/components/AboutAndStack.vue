<script setup lang="ts">
import { profile } from '../data/profile'
</script>

<template>
  <!-- Seção Sobre Mim -->
  <section id="sobre" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-prompt">$ cat ./sobre-mim.md</span>
        <h2 class="section-title">Sobre Mim & Engenharia</h2>
        <p class="section-subtitle">
          Visão geral do meu perfil técnico, princípios de arquitetura e foco de atuação.
        </p>
      </div>

      <div class="about-grid">
        <div class="about-text">
          <p v-for="(paragraph, idx) in profile.about" :key="idx" class="about-paragraph">
            {{ paragraph }}
          </p>
        </div>

        <div class="terminal-window specs-card">
          <div class="terminal-bar">
            <div class="terminal-dots">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <span>config.yml</span>
          </div>
          <pre class="specs-code mono"><code><span class="key">desenvolvedor</span>:
  <span class="key">nome</span>: <span class="str">"{{ profile.fullName }}"</span>
  <span class="key">localizacao</span>: <span class="str">"{{ profile.location }}"</span>
  <span class="key">formacao</span>:<template v-for="item in profile.yamlSpecs.formacao" :key="item">
    - <span class="val">{{ item }}</span></template>
  <span class="key">foco_tecnico</span>:<template v-for="item in profile.yamlSpecs.foco" :key="item">
    - <span class="val">{{ item }}</span></template>
  <span class="key">idiomas</span>:<template v-for="item in profile.yamlSpecs.idiomas" :key="item">
    - <span class="str">"{{ item }}"</span></template></code></pre>
        </div>
      </div>
    </div>
  </section>

  <!-- Seção Stack / Tecnologias -->
  <section id="stack" class="section stack-section">
    <div class="container">
      <div class="section-header">
        <span class="section-prompt">$ ls -la ./skills</span>
        <h2 class="section-title">Stack & Tecnologias</h2>
        <p class="section-subtitle">
          Linguagens, bancos de dados, frameworks e ferramentas que utilizo no dia a dia.
        </p>
      </div>

      <div class="skills-grid">
        <article
          v-for="group in profile.skills"
          :key="group.category"
          class="terminal-window skill-card"
        >
          <div class="terminal-bar">
            <span class="skill-cmd">$ {{ group.command }}</span>
            <span class="skill-count">{{ group.items.length }} itens</span>
          </div>

          <div class="skill-body">
            <h3 class="skill-category">{{ group.category }}</h3>
            <div class="skill-tags">
              <span v-for="tech in group.items" :key="tech" class="skill-tag mono">
                {{ tech }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 2rem;
  align-items: start;
}

.about-paragraph {
  color: var(--text-secondary);
  font-size: 1.02rem;
  margin-bottom: 1.15rem;
  line-height: 1.75;
}

.about-paragraph:last-child {
  margin-bottom: 0;
}

.specs-code {
  padding: 1.25rem;
  font-size: 0.82rem;
  line-height: 1.65;
  overflow-x: auto;
  color: var(--text-secondary);
}

.key {
  color: var(--accent-cyan);
}

.str {
  color: #6ee7b7;
}

.val {
  color: #e2e8f0;
}

.stack-section {
  border-top: 1px solid rgba(30, 41, 59, 0.55);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.35rem;
}

.skill-cmd {
  color: var(--accent-green);
}

.skill-count {
  font-size: 0.72rem;
}

.skill-body {
  padding: 1.25rem;
}

.skill-category {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 0.95rem;
  color: var(--text-primary);
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.skill-tag {
  font-size: 0.8rem;
  padding: 0.34rem 0.7rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  transition: all 0.15s ease;
}

.skill-tag:hover {
  color: var(--accent-cyan);
  border-color: rgba(56, 189, 248, 0.45);
  background: rgba(56, 189, 248, 0.08);
}

@media (max-width: 860px) {
  .about-grid,
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
