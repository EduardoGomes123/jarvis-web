
import './style.css'
import { supabase } from './supabase.js'

document.querySelector('#app').innerHTML = `
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-symbol">J</div>
        <div>
          <h2>J.A.R.V.I.S.</h2>
          <span>STARK INTELLIGENCE</span>
        </div>
      </div>

      <button class="new-chat" id="newChat">＋ Novo chat</button>

      <div class="menu-label">WORKSPACE</div>
      <nav class="navigation">
        <button class="nav-item active">⌂ <span>Início</span></button>
        <button class="nav-item">◷ <span>Conversas</span></button>
        <button class="nav-item">◈ <span>Projetos</span></button>
        <button class="nav-item">⚙ <span>Configurações</span></button>
      </nav>

      <div class="sidebar-bottom">
        <div class="system-card">
          <div class="system-card-title">
            <span class="status-dot"></span>
            SISTEMA
          </div>
          <p id="connectionStatus">Verificando conexão...</p>
        </div>
        <div class="profile">
          <div class="avatar">S</div>
          <div>
            <strong>Senhor</strong>
            <span>Administrador</span>
          </div>
        </div>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <button class="mobile-menu" id="mobileMenu">☰</button>
        <div class="breadcrumb">J.A.R.V.I.S. <span>/</span> Início</div>
        <div class="topbar-right">
          <span class="online-label"><i></i> ONLINE</span>
          <div class="top-avatar">S</div>
        </div>
      </header>

      <section class="dashboard">
        <div class="welcome">
          <div class="eyebrow"><span></span> STARK INTELLIGENCE SYSTEM</div>
          <h1>À sua disposição,<br><span>Senhor.</span></h1>
          <p>Seu assistente pessoal está pronto para ajudar a organizar ideias, desenvolver projetos e explorar possibilidades.</p>
        </div>

        <div class="core-container">
          <div class="core-ring ring-one"></div>
          <div class="core-ring ring-two"></div>
          <div class="core-ring ring-three"></div>
          <div class="core-center">
            <div class="core-inner">J</div>
          </div>
          <div class="core-caption">JARVIS CORE</div>
        </div>

        <div class="section-heading">
          <div>
            <h2>Central de comando</h2>
            <p>O que vamos fazer hoje?</p>
          </div>
          <span class="section-tag">MÓDULO 01</span>
        </div>

        <div class="feature-grid">
          <button class="feature-card" data-prompt="Quero conversar com você.">
            <div class="feature-icon">✧</div>
            <h3>Assistente IA</h3>
            <p>Converse com seu assistente pessoal.</p>
            <span class="card-arrow">↗</span>
          </button>

          <button class="feature-card" data-prompt="Ajude-me a organizar meus projetos.">
            <div class="feature-icon">◈</div>
            <h3>Projetos</h3>
            <p>Organize ideias e acompanhe tarefas.</p>
            <span class="card-arrow">↗</span>
          </button>

          <button class="feature-card" data-prompt="Quero configurar minha experiência no JARVIS.">
            <div class="feature-icon">⚙</div>
            <h3>Personalização</h3>
            <p>Configure sua experiência.</p>
            <span class="card-arrow">↗</span>
          </button>
        </div>

        <section class="chat-panel">
          <div class="chat-heading">
            <div>
              <span class="chat-indicator"></span>
              <strong>Fale com o J.A.R.V.I.S.</strong>
            </div>
            <span class="chat-version">CORE v1.0</span>
          </div>

          <div class="messages" id="messages">
            <div class="assistant-message">
              Bom dia, Senhor. Estou aguardando suas instruções.
            </div>
          </div>

          <form class="command-form" id="commandForm">
            <input
              id="commandInput"
              type="text"
              placeholder="Digite um comando para o JARVIS..."
              autocomplete="off"
            />
            <button type="submit" aria-label="Enviar comando">➤</button>
          </form>
          <p class="input-disclaimer">O núcleo de inteligência artificial será conectado na próxima etapa.</p>
        </section>

        <footer class="footer">
          <span>J.A.R.V.I.S. © 2026</span>
          <span>JUST A RATHER VERY INTELLIGENT SYSTEM</span>
        </footer>
      </section>
    </main>
  </div>
`

const status = document.querySelector('#connectionStatus')

async function testarSupabase() {
  try {
    const { error } = await supabase.auth.getSession()
    if (error) throw error
    status.textContent = 'Supabase conectado'
  } catch (error) {
    status.textContent = 'Conexão indisponível'
    console.error('Supabase:', error.message)
  }
}

testarSupabase()

const input = document.querySelector('#commandInput')
const messages = document.querySelector('#messages')

function enviarMensagem(texto) {
  const mensagem = texto.trim()
  if (!mensagem) return

  const userMessage = document.createElement('div')
  userMessage.className = 'user-message'
  userMessage.textContent = mensagem
  messages.appendChild(userMessage)

  const reply = document.createElement('div')
  reply.className = 'assistant-message'
  reply.textContent = 'Recebi sua instrução, Senhor. Meu núcleo de IA ainda precisa ser conectado para responder a comandos.'
  messages.appendChild(reply)

  input.value = ''
  messages.scrollTop = messages.scrollHeight
}

document.querySelector('#commandForm').addEventListener('submit', (event) => {
  event.preventDefault()
  enviarMensagem(input.value)
})

document.querySelectorAll('[data-prompt]').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.prompt
    input.focus()
  })
})

document.querySelector('#newChat').addEventListener('click', () => {
  messages.innerHTML = '<div class="assistant-message">Novo canal iniciado, Senhor. Estou aguardando suas instruções.</div>'
  input.value = ''
})

document.querySelector('#mobileMenu').addEventListener('click', () => {
  document.querySelector('#sidebar').classList.toggle('sidebar-open')
})

document.querySelectorAll('.nav-item').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'))
    button.classList.add('active')
  })
})
