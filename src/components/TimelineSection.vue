<script setup lang="ts">
import { profile } from '../data/profile'

function typeBadge(type: 'work' | 'education' | 'cert') {
  if (type === 'work') return 'experiência'
  if (type === 'education') return 'formação'
  return 'certificação'
}
</script>

<template>
  <section id="trajetoria" class="section timeline-section">
    <div class="container">
      <div class="section-header">
        <span class="section-prompt">$ git log --graph --oneline</span>
        <h2 class="section-title">Experiência & Formação</h2>
        <p class="section-subtitle">
          Minha evolução profissional, estudos acadêmicos e marcos técnicos.
        </p>
      </div>

      <div class="timeline-list">
        <div
          v-for="(item, idx) in profile.timeline"
          :key="idx"
          class="timeline-item"
        >
          <div class="timeline-rail" aria-hidden="true">
            <span class="commit-node"></span>
            <span v-if="idx < profile.timeline.length - 1" class="commit-line"></span>
          </div>

          <div class="terminal-window timeline-card">
            <div class="terminal-bar">
              <div class="commit-meta">
                <span class="commit-hash">#c0{{ profile.timeline.length - idx }}f9a</span>
                <span class="commit-type" :class="`type-${item.type}`">
                  {{ typeBadge(item.type) }}
                </span>
              </div>
              <span class="commit-period">{{ item.period }}</span>
            </div>

            <div class="timeline-body">
              <h3 class="timeline-role">{{ item.role }}</h3>
              <p class="timeline-org mono">
                {{ item.organization }}
                <span v-if="item.location"> · {{ item.location }}</span>
              </p>
              <p class="timeline-summary">{{ item.summary }}</p>

              <div v-if="item.tags?.length" class="timeline-tags">
                <span v-for="tag in item.tags" :key="tag" class="tl-tag mono">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-section {
  border-top: 1px solid rgba(30, 41, 59, 0.55);
}

.timeline-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 860px;
}

.timeline-item {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 1rem;
}

.timeline-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 0.8rem;
}

.commit-node {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 3px solid var(--accent-green);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.45);
  flex-shrink: 0;
}

.commit-line {
  width: 2px;
  flex: 1;
  margin-top: 0.45rem;
  background: linear-gradient(to bottom, var(--accent-green), rgba(56, 189, 248, 0.2));
}

.commit-meta {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.commit-hash {
  color: var(--accent-amber);
}

.commit-type {
  padding: 0.1rem 0.5rem;
  border-radius: 999px;
  font-size: 0.7rem;
}

.type-work {
  color: var(--accent-green);
  background: var(--accent-green-dim);
}

.type-education {
  color: var(--accent-cyan);
  background: var(--accent-cyan-dim);
}

.type-cert {
  color: var(--accent-purple);
  background: rgba(167, 139, 250, 0.14);
}

.timeline-body {
  padding: 1.3rem;
}

.timeline-role {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.timeline-org {
  font-size: 0.84rem;
  color: var(--accent-cyan);
  margin-bottom: 0.8rem;
}

.timeline-summary {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.68;
}

.timeline-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1rem;
}

.tl-tag {
  font-size: 0.74rem;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

@media (max-width: 640px) {
  .timeline-item {
    grid-template-columns: 1fr;
  }
  .timeline-rail {
    display: none;
  }
}
</style>
