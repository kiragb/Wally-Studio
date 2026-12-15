import { useState } from 'react'
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Palette,
  ShoppingBag, Sparkles, Instagram, MessageCircle, Mail,
  CheckCircle2, Send, Monitor
} from 'lucide-react'

import brilhakidsImg from './assets/logo_brilhakids.png'
import wallyLogo from './assets/logo_deitada.png'
const EMAIL = 'wallystudio00@gmail.com'

const WHATSAPP = '5519987250026' // TROQUE pelo seu número com DDI e DDD, somente números.
const INSTAGRAM = 'https://instagram.com/seuinstagram' // TROQUE pelo seu perfil.

const projects = [
  {
    number: '01',
    name: 'BrilhaKids',
    type: 'Aplicativo educacional',
    description: 'Uma experiência digital acolhedora para apoiar o desenvolvimento infantil.',
    tags: ['Educação', 'Aplicativo'],
    style: 'project-lilac',
    symbol: '✳',
    image: brilhakidsImg,
    link: 'https://github.com/kiragb/BrilhaKids/releases/download/v1.1.0/app-release.apk',
  },
  {
    number: '02',
    name: 'Aura Beauty',
    type: 'Site institucional · Conceito',
    description: 'Uma presença online elegante para um estúdio de beleza, com apresentação de serviços e contato rápido.',
    tags: ['Institucional', 'Responsivo'],
    style: 'project-peach',
    symbol: '✿',
  },
  {
    number: '03',
    name: 'Casa do Grão',
    type: 'Cardápio digital · Conceito',
    description: 'Cardápio online pensado para facilitar a descoberta de produtos e os pedidos pelo WhatsApp.',
    tags: ['Cardápio', 'Comércio local'],
    style: 'project-mint',
    symbol: '◒',
  },
]

const services = [
  { icon: Monitor, title: 'Sites institucionais', text: 'Apresente sua empresa, seus serviços e os motivos para escolher sua marca.' },
  { icon: Sparkles, title: 'Landing pages', text: 'Páginas estratégicas para divulgar produtos, serviços e campanhas.' },
  { icon: ShoppingBag, title: 'Lojas e catálogos', text: 'Organize seus produtos em uma vitrine digital simples e atraente.' },
  { icon: Palette, title: 'Design digital', text: 'Interfaces, identidade visual e peças criativas para sua presença online.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)

const goTo = (event, id) => {
  event?.preventDefault()
  setMenuOpen(false)

  if (id === 'inicio') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
    return
  }

  const el = document.getElementById(id)
  if (!el) return

  const headerEl = document.querySelector('.header')
  const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 86
  const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: 'smooth',
  })
}

  const sendWhatsApp = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const service = form.get('service')
    const message = form.get('message')
    const text = `Olá! Meu nome é ${name}.\nE-mail: ${email}\nServiço: ${service}\nProjeto: ${message}`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="header">
        <a
          className="brand"
          href="#inicio"
          aria-label="Wally Studio - início"
          onClick={(e) => goTo(e, 'inicio')}
        >
          <img
            src={wallyLogo}
            alt="Logo Wally Studio"
            className="brand-mark"
          />
        </a>
        <button
          className="menu-toggle"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#inicio" onClick={(e) => goTo(e, 'inicio')}>Início</a>
          <a href="#sobre" onClick={(e) => goTo(e, 'sobre')}>Sobre</a>
          <a href="#servicos" onClick={(e) => goTo(e, 'servicos')}>Serviços</a>
          <a href="#projetos" onClick={(e) => goTo(e, 'projetos')}>Projetos</a>
          <a className="nav-cta" href="#contato" onClick={(e) => goTo(e, 'contato')}>
            Vamos conversar <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section space-theme" id="inicio">
          <div className="hero section-wrap">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> ESTÚDIO CRIATIVO DIGITAL
              </div>
              <h1>
                Ideias incríveis merecem uma <span className="gradient-text">presença digital.</span>
              </h1>
              <p className="hero-lead">
                Criamos sites e experiências digitais que dão vida às suas ideias e aproximam sua marca das pessoas.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contato" onClick={(e) => goTo(e, 'contato')}>
                  Quero tirar minha ideia do papel <ArrowUpRight size={18} />
                </a>
                <a className="button text-link" href="#projetos" onClick={(e) => goTo(e, 'projetos')}>
                  Explorar projetos <ArrowDownRight size={17} />
                </a>
              </div>
              <div className="hero-note">
                <span className="note-avatars"><b>W</b><b>✳</b><b>✦</b></span>
                <span>Design com intenção. Tecnologia com criatividade.</span>
              </div>
            </div>

            <div className="hero-art" aria-label="Composição abstrata colorida da Wally Studio">
              <div className="art-orbit orbit-one"></div>
              <div className="art-orbit orbit-two"></div>
              <div className="art-card art-card-back">
                <span>IDEIAS EM MOVIMENTO</span>
                <div className="mini-bars"><i></i><i></i><i></i><i></i><i></i></div>
              </div>
              <div className="art-flower">✿</div>
              <div className="art-card art-card-front">
                <div className="art-card-top"><span>WALLY STUDIO®</span><span>✳</span></div>
                <div className="art-big-type">Faça<br /><em>Florescer.</em></div>
                <div className="art-card-bottom"><span>CRIATIVIDADE DIGITAL</span><ArrowUpRight size={19} /></div>
              </div>
              <div className="floating-pill pill-top"><Sparkles size={15} /> Feito para florescer</div>
              <div className="floating-pill pill-bottom"><span className="pill-dot"></span> Ideias + tecnologia</div>
            </div>

            <a className="scroll-cue" href="#sobre" onClick={(e) => goTo(e, 'sobre')}>
              <span></span> ROLE PARA DESCOBRIR
            </a>
          </div>
        </section>

        <section className="intro section-wrap" id="sobre">
          <div className="section-kicker">01 / UM POUCO SOBRE NÓS</div>
          <div className="intro-content">
            <h2>
              Seu negócio tem uma história. <span>Vamos criar o espaço digital para contá-la.</span>
            </h2>
            <div className="intro-side">
              <p>
                A Wally Studio é um estúdio independente de criação e desenvolvimento web. Unimos tecnologia, cuidado visual e criatividade para construir experiências digitais funcionais e cheias de personalidade.
              </p>
            </div>
          </div>

          <div className="values-row">
            <span>✳ Criatividade</span>
            <span>✳ Funcionalidade</span>
            <span>✳ Proximidade</span>
            <span>✳ Evolução</span>
          </div>
        </section>

        <section className="services section-wrap" id="servicos">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / O QUE FAZEMOS</div>
              <h2>Boas ideias, <span>boas soluções.</span></h2>
            </div>
            <p>Do primeiro rascunho à publicação, cada detalhe é pensado para fazer sua marca florescer.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <article className="service-card" key={service.title}>
                  <div className={`service-icon icon-${index}`}><Icon size={23} /></div>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a
                    href="#contato"
                    onClick={(e) => goTo(e, 'contato')}
                    aria-label={`Solicitar ${service.title}`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </article>
              )
            })}
          </div>
        </section>

        <section className="projects section-wrap" id="projetos">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / PROJETOS SELECIONADOS</div>
              <h2>Ideias que<span> ganharam forma.</span></h2>
            </div>
            <p>Uma seleção de projetos e conceitos que mostram um pouco do nosso universo criativo.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-item" key={project.number}>
                <div className={`project-visual ${project.style}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`Projeto ${project.name}`}
                      className="project-image"
                    />
                  ) : (
                    <>
                      <span className="project-visual-label">WALLYSTUDIO / CONCEPT</span>
                      <div className="project-symbol">{project.symbol}</div>
                      <div className="project-visual-name">{project.name}</div>
                      <span className="project-visual-bottom">
                        EXPERIÊNCIAS DIGITAIS ✳
                      </span>
                    </>
                  )}
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.number} — {project.type}</span>
                    <ArrowUpRight size={19} />
                  </div>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      className="project-download"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Baixar aplicativo <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">
            * Aura Beauty e Casa do Grão são conceitos demonstrativos. BrilhaKids é um projeto autoral.
          </p>
        </section>

        <section className="process section-wrap" id="processo">
          <div className="section-kicker">04 / COMO FUNCIONA</div>
          <h2>Do primeiro papo ao <span>site no ar.</span></h2>
          <div className="process-grid">
            <div><b>01</b><h3>Entendemos sua ideia</h3><p>Conversamos sobre seu negócio, objetivos e referências.</p></div>
            <div><b>02</b><h3>Planejamos e criamos</h3><p>Desenhamos a experiência e desenvolvemos cada parte.</p></div>
            <div><b>03</b><h3>Publicamos juntos</h3><p>Revisamos os detalhes e preparamos seu projeto para o mundo.</p></div>
          </div>
        </section>

        <section className="contact section-wrap" id="contato">
          <div className="contact-copy">
            <div className="section-kicker">05 / VAMOS CONVERSAR?</div>
            <h2>Sua próxima ideia pode <span>começar aqui.</span></h2>
            <p>
              Conte um pouquinho sobre o que você está imaginando. Vamos pensar juntos em como transformar isso em uma experiência digital.
            </p>
            <div className="contact-links">
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp <ArrowUpRight size={15} />
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                <Instagram size={18} /> Instagram <ArrowUpRight size={15} />
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={18} /> E-mail <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={sendWhatsApp}>
            <h3>Vamos tirar sua ideia do papel?</h3>
            <p>Preencha o formulário e continue a conversa pelo WhatsApp.</p>
            <label>Seu nome<input name="name" placeholder="Como podemos te chamar?" required /></label>
            <label>Seu e-mail<input name="email" type="email" placeholder="voce@email.com" required /></label>
            <label>
              O que você precisa?
              <select name="service" defaultValue="" required>
                <option value="" disabled>Selecione um serviço</option>
                <option>Site institucional</option>
                <option>Landing page</option>
                <option>Loja virtual ou catálogo</option>
                <option>Design digital</option>
                <option>Outro projeto</option>
              </select>
            </label>
            <label>Conte sobre sua ideia<textarea name="message" rows="4" placeholder="O que você gostaria de criar?" required /></label>
            <button className="button button-primary form-button" type="submit">
              Enviar pelo WhatsApp <Send size={17} />
            </button>
            {sent && (
              <span className="form-success">
                <CheckCircle2 size={16} /> Seu WhatsApp foi aberto para continuar o contato.
              </span>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio" onClick={(e) => goTo(e, 'inicio')}>
          <img src={wallyLogo} alt="Wally Studio" />
        </a>

        <div className="footer-meta">
          <p>Ideias incríveis merecem uma presença digital.</p>
          <span>© {new Date().getFullYear()} wallystudio. Feito com criatividade.</span>
          <a className="back-top" href="#inicio" onClick={(e) => goTo(e, 'inicio')}>
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App