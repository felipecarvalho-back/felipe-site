<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { profile } from '../data/profile'

interface TerminalLine {
  id: number
  command?: string
  output: string[]
  accent?: 'green' | 'cyan' | 'amber'
}

let lineCounter = 1
const commandInput = ref('')
const terminalBodyRef = ref<HTMLElement | null>(null)

const initialLines: TerminalLine[] = [
  {
    id: lineCounter++,
    command: 'cat ./developer.json',
    output: [
      '{',
      `  "nome": "${profile.fullName}",`,
      `  "objetivo": "Estágio ou Júnior — Dev Back-end / Full Stack",`,
      `  "formacao": "ADS @ FATEC Carapicuíba | Técnico DS @ ETEC",`,
      `  "local": "${profile.location}",`,
      `  "disponibilidade": "Imediata para oportunidades"`,
      '}',
    ],
    accent: 'cyan',
  },
  {
    id: lineCounter++,
    output: ['Digite "help" ou clique em um atalho abaixo para explorar meu perfil.'],
    accent: 'green',
  },
]

const history = ref<TerminalLine[]>([...initialLines])

const quickCommands = ['help', 'skills', 'projects', 'cv', 'contact', 'clear']

function runCommand(rawCmd?: string) {
  const input = (rawCmd ?? commandInput.value).trim()
  if (!input) return

  const cmd = input.toLowerCase()
  commandInput.value = ''

  if (cmd === 'clear' || cmd === 'cls') {
    history.value = []
    return
  }

  let output: string[] = []
  let accent: TerminalLine['accent'] = undefined

  switch (cmd) {
    case 'help':
      output = [
        'Comandos disponíveis:',
        '  whoami     → Resumo profissional e formação',
        '  skills     → Lista minha stack tecnológica',
        '  projects   → Exibe projetos (Sentinela, APIs MVC...)',
        '  cv         → Abre/baixa meu currículo em PDF',
        '  contact    → Links de contato, LinkedIn e GitHub',
        '  clear      → Limpa o terminal',
      ]
      accent = 'cyan'
      break

    case 'cv':
      if (profile.socials.cvUrl) {
        window.open(profile.socials.cvUrl, '_blank', 'noopener,noreferrer')
        output = ['Abrindo Curriculo_Felipe_Oropeza.pdf em uma nova aba...']
        accent = 'green'
      } else {
        output = ['Currículo em PDF não configurado.']
        accent = 'amber'
      }
      break

    case 'whoami':
      output = [
        `${profile.name} (@${profile.handle})`,
        profile.role,
        profile.about[0] ?? '',
      ]
      accent = 'green'
      break

    case 'skills':
      output = profile.skills.map(
        (group) => `[${group.category}] -> ${group.items.join(', ')}`
      )
      accent = 'cyan'
      break

    case 'projects':
      output = profile.projects.map(
        (proj, idx) => `${idx + 1}. ${proj.name} (${proj.stack.slice(0, 3).join(', ')})`
      )
      accent = 'green'
      break

    case 'contact':
      output = [
        `GitHub   : ${profile.socials.github}`,
        `LinkedIn : ${profile.socials.linkedin}`,
        `Email    : ${profile.socials.email}`,
      ]
      accent = 'cyan'
      break

    case 'sudo hire felipe':
    case 'hire':
      output = [
        '[OK] Permissão concedida! Vamos conversar:',
        `-> Envie uma mensagem em ${profile.socials.email} ou pelo LinkedIn.`,
      ]
      accent = 'green'
      break

    default:
      output = [
        `bash: comando não encontrado: "${input}". Digite "help" para ver as opções.`,
      ]
      accent = 'amber'
  }

  history.value.push({
    id: lineCounter++,
    command: input,
    output,
    accent,
  })

  nextTick(() => {
    if (terminalBodyRef.value) {
      terminalBodyRef.value.scrollTop = terminalBodyRef.value.scrollHeight
    }
  })
}
</script>

<template>
  <section id="inicio" class="hero">
    <div class="container hero-grid">
      <!-- Coluna Esquerda: Apresentação -->
      <div class="hero-content">
        <div class="hero-badge mono">
          <span class="prompt-arrow">$</span> whoami --verbose
        </div>

        <h1 class="hero-title">
          Olá, eu sou <span class="highlight">{{ profile.name }}</span>
        </h1>

        <p class="hero-role mono">{{ profile.role }}</p>

        <p class="hero-headline">
          {{ profile.headline }}
        </p>

        <div class="hero-actions">
          <a href="#projetos" class="btn btn-primary">
            <span>./ver-projetos.sh</span>
          </a>

          <a
            :href="profile.socials.github"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline"
          >
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            :href="profile.socials.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline"
          >
            <span>LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            v-if="profile.socials.cvUrl"
            :href="profile.socials.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline"
          >
            <span>Currículo.pdf</span>
          </a>
        </div>

        <div class="hero-metrics">
          <div v-for="metric in profile.metrics" :key="metric.label" class="metric-card">
            <span class="metric-label mono">{{ metric.label }}</span>
            <strong class="metric-value mono">{{ metric.value }}</strong>
          </div>
        </div>
      </div>

      <!-- Coluna Direita: Terminal Interativo -->
      <div class="terminal-window hero-terminal">
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <span>{{ profile.handle }}@server: ~ (zsh)</span>
          <span>UTF-8</span>
        </div>

        <div ref="terminalBodyRef" class="terminal-body mono">
          <div v-for="entry in history" :key="entry.id" class="term-entry">
            <div v-if="entry.command" class="term-cmd-line">
              <span class="term-user">felipe@dev</span>:<span class="term-path">~</span>$
              <span class="term-cmd">{{ entry.command }}</span>
            </div>
            <div
              v-for="(line, idx) in entry.output"
              :key="idx"
              class="term-out"
              :class="entry.accent ? `out-${entry.accent}` : ''"
            >
              {{ line }}
            </div>
          </div>

          <form class="term-input-row" @submit.prevent="runCommand()">
            <label for="cli-input" class="term-prompt">
              <span class="term-user">felipe@dev</span>:<span class="term-path">~</span>$
            </label>
            <input
              id="cli-input"
              v-model="commandInput"
              type="text"
              class="term-input mono"
              placeholder="digite 'help' e aperte Enter..."
              autocomplete="off"
              spellcheck="false"
            />
          </form>
        </div>

        <div class="terminal-shortcuts mono">
          <span class="shortcuts-label">atalhos:</span>
          <button
            v-for="cmd in quickCommands"
            :key="cmd"
            type="button"
            class="chip-btn mono"
            @click="runCommand(cmd)"
          >
            {{ cmd }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 4.5rem 0 5rem;
  scroll-margin-top: 4.5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 2.75rem;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--accent-cyan);
  background: var(--accent-cyan-dim);
  border: 1px solid rgba(56, 189, 248, 0.25);
  padding: 0.3rem 0.78rem;
  border-radius: 999px;
  margin-bottom: 1.15rem;
}

.prompt-arrow {
  color: var(--accent-green);
  font-weight: 700;
}

.hero-title {
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 0.65rem;
}

.highlight {
  background: linear-gradient(125deg, var(--accent-green), var(--accent-cyan));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-role {
  font-size: 1.05rem;
  color: var(--accent-green);
  font-weight: 600;
  margin-bottom: 1rem;
}

.hero-headline {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 540px;
  margin-bottom: 1.85rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2.2rem;
}

.hero-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.metric-card {
  background: rgba(15, 21, 32, 0.75);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 0.75rem 0.9rem;
}

.metric-label {
  display: block;
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}

.metric-value {
  font-size: 0.86rem;
  color: var(--text-primary);
}

/* Interactive Terminal */
.hero-terminal {
  display: flex;
  flex-direction: column;
}

.terminal-body {
  padding: 1.1rem 1.15rem;
  height: 320px;
  overflow-y: auto;
  font-size: 0.82rem;
  line-height: 1.6;
}

.term-entry {
  margin-bottom: 0.8rem;
}

.term-cmd-line {
  margin-bottom: 0.2rem;
}

.term-user {
  color: var(--accent-green);
  font-weight: 600;
}

.term-path {
  color: var(--accent-cyan);
}

.term-cmd {
  color: var(--text-primary);
  margin-left: 0.35rem;
}

.term-out {
  color: var(--text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}

.out-cyan {
  color: #bae6fd;
}

.out-green {
  color: #6ee7b7;
}

.out-amber {
  color: #fcd34d;
}

.term-input-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.35rem;
}

.term-prompt {
  flex-shrink: 0;
}

.term-input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-size: 0.82rem;
}

.term-input::placeholder {
  color: var(--text-muted);
}

.terminal-shortcuts {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  padding: 0.65rem 1rem;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-subtle);
  font-size: 0.75rem;
}

.shortcuts-label {
  color: var(--text-muted);
  margin-right: 0.2rem;
}

.chip-btn {
  background: var(--bg-elevated);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: 5px;
  padding: 0.18rem 0.55rem;
  font-size: 0.74rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chip-btn:hover {
  color: var(--accent-green);
  border-color: var(--accent-green);
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .hero-metrics {
    grid-template-columns: 1fr;
  }
}
</style>
