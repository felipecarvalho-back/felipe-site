<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  updated_at: string
}

const activeTab = ref<'featured' | 'github'>('featured')
const githubRepos = ref<GitHubRepo[]>([])
const loadingRepos = ref(false)
const repoError = ref('')
let fetchedOnce = false

async function selectTab(tab: 'featured' | 'github') {
  activeTab.value = tab
  if (tab === 'github' && !fetchedOnce) {
    await fetchGitHubRepos()
  }
}

async function fetchGitHubRepos() {
  loadingRepos.value = true
  repoError.value = ''
  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.socials.githubUsername}/repos?sort=updated&per_page=12`
    )
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const data = (await res.json()) as GitHubRepo[]
    githubRepos.value = data.filter((r) => !r.fork).slice(0, 6)
    fetchedOnce = true
  } catch {
    repoError.value =
      'Não foi possível carregar os repositórios da API do GitHub neste momento.'
  } finally {
    loadingRepos.value = false
  }
}

function statusLabel(status: 'production' | 'in-dev' | 'open-source') {
  if (status === 'production') return 'em produção'
  if (status === 'open-source') return 'open source'
  return 'em desenvolvimento'
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    month: 'short',
    year: 'numeric',
  })
}
</script>

<template>
  <section id="projetos" class="section projects-section">
    <div class="container">
      <div class="projects-top">
        <div class="section-header" style="margin-bottom: 0">
          <span class="section-prompt">$ git log --projects</span>
          <h2 class="section-title">Projetos em Destaque</h2>
          <p class="section-subtitle">
            Principais arquiteturas, APIs e sistemas desenvolvidos — além dos repositórios públicos direto do meu GitHub.
          </p>
        </div>

        <div class="tab-switcher mono" role="tablist" aria-label="Modo de visualização de projetos">
          <button
            type="button"
            class="tab-btn mono"
            :class="{ active: activeTab === 'featured' }"
            @click="selectTab('featured')"
          >
            --destaque ({{ profile.projects.length }})
          </button>
          <button
            type="button"
            class="tab-btn mono"
            :class="{ active: activeTab === 'github' }"
            @click="selectTab('github')"
          >
            --github-live
          </button>
        </div>
      </div>

      <!-- Aba: Projetos Curados (profile.ts) -->
      <div v-if="activeTab === 'featured'" class="projects-grid">
        <article
          v-for="project in profile.projects"
          :key="project.slug"
          class="terminal-window project-card"
        >
          <div class="terminal-bar">
            <span class="proj-slug">~/repos/{{ project.slug }}</span>
            <span class="status-tag" :class="`status-${project.status}`">
              {{ statusLabel(project.status) }}
            </span>
          </div>

          <div class="project-body">
            <h3 class="project-title">{{ project.name }}</h3>
            <p v-if="project.subtitle" class="project-subtitle mono">{{ project.subtitle }}</p>
            <p class="project-desc">{{ project.description }}</p>

            <ul class="project-highlights">
              <li v-for="item in project.highlights" :key="item">
                <span class="bullet mono">&gt;</span>
                <span>{{ item }}</span>
              </li>
            </ul>

            <div class="project-footer">
              <div class="project-stack">
                <span v-for="tech in project.stack" :key="tech" class="stack-chip mono">
                  {{ tech }}
                </span>
              </div>

              <div class="project-links mono">
                <template v-if="project.repos?.length">
                  <a
                    v-for="repo in project.repos"
                    :key="repo.url"
                    :href="repo.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="proj-link"
                  >
                    [{{ repo.label }} ↗]
                  </a>
                </template>
                <a
                  v-else-if="project.repoUrl"
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="proj-link"
                >
                  [código ↗]
                </a>
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="proj-link proj-link-live"
                >
                  [demo ↗]
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Aba: Repositórios ao vivo do GitHub -->
      <div v-else>
        <div v-if="loadingRepos" class="terminal-state mono">
          $ curl https://api.github.com/users/{{ profile.socials.githubUsername }}/repos ... Buscando dados...
        </div>

        <div v-else-if="repoError" class="terminal-state error mono">
          [erro] {{ repoError }}
        </div>

        <div v-else-if="githubRepos.length === 0" class="terminal-state mono">
          Nenhum repositório público encontrado para @{{ profile.socials.githubUsername }}.
        </div>

        <div v-else class="projects-grid">
          <article
            v-for="repo in githubRepos"
            :key="repo.id"
            class="terminal-window project-card"
          >
            <div class="terminal-bar">
              <span class="proj-slug">github/{{ repo.name }}</span>
              <span class="repo-updated">{{ formatDate(repo.updated_at) }}</span>
            </div>

            <div class="project-body">
              <h3 class="project-title">{{ repo.name }}</h3>
              <p class="project-desc">
                {{ repo.description || 'Repositório público hospedado no GitHub.' }}
              </p>

              <div class="project-footer">
                <div class="project-stack">
                  <span v-if="repo.language" class="stack-chip mono">
                    {{ repo.language }}
                  </span>
                  <span v-if="repo.stargazers_count > 0" class="stack-chip mono">
                    ★ {{ repo.stargazers_count }}
                  </span>
                </div>

                <div class="project-links mono">
                  <a
                    :href="repo.html_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="proj-link"
                  >
                    [abrir repo ↗]
                  </a>
                  <a
                    v-if="repo.homepage"
                    :href="repo.homepage"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="proj-link proj-link-live"
                  >
                    [deploy ↗]
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  border-top: 1px solid rgba(30, 41, 59, 0.55);
}

.projects-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

.tab-switcher {
  display: inline-flex;
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 0.25rem;
  gap: 0.25rem;
}

.tab-btn {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  padding: 0.45rem 0.85rem;
  font-size: 0.8rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn.active {
  background: var(--bg-elevated);
  color: var(--accent-green);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 1.4rem;
}

.project-card {
  display: flex;
  flex-direction: column;
}

.proj-slug {
  color: var(--accent-cyan);
}

.status-tag {
  font-size: 0.7rem;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
}

.status-production {
  color: var(--accent-green);
  background: var(--accent-green-dim);
}

.status-open-source {
  color: var(--accent-cyan);
  background: var(--accent-cyan-dim);
}

.status-in-dev {
  color: var(--accent-amber);
  background: rgba(245, 158, 11, 0.14);
}

.project-body {
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-title {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  color: var(--text-primary);
}

.project-subtitle {
  font-size: 0.78rem;
  color: var(--accent-green);
  margin-bottom: 0.65rem;
}

.project-desc {
  color: var(--text-secondary);
  font-size: 0.93rem;
  margin-bottom: 1rem;
  line-height: 1.65;
}

.project-highlights {
  list-style: none;
  margin-bottom: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.project-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #cbd5e1;
}

.bullet {
  color: var(--accent-green);
  font-weight: 700;
}

.project-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px dashed rgba(148, 163, 184, 0.14);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.stack-chip {
  font-size: 0.74rem;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  background: var(--bg-elevated);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
}

.project-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 0.9rem;
  font-size: 0.82rem;
}

.proj-link {
  color: var(--accent-cyan);
  transition: opacity 0.15s ease;
}

.proj-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.proj-link-live {
  color: var(--accent-green);
}

.terminal-state {
  padding: 2rem;
  background: var(--bg-terminal);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 0.88rem;
}

.terminal-state.error {
  color: var(--accent-amber);
}
</style>
