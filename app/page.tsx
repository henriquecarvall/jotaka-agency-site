"use client";

import { useState } from "react";

type PortfolioCategory = "Todos" | "Marcas" | "Profissionais" | "Histórias" | "Eventos";

const portfolioItems = [
  {
    category: "Histórias",
    title: "C&L",
    subtitle: "Casamento civil + chá",
    className: "case-sunset",
    number: "01",
  },
  {
    category: "Profissionais",
    title: "Instituto Venere",
    subtitle: "Imagem e reposicionamento",
    className: "case-editorial",
    number: "02",
  },
  {
    category: "Eventos",
    title: "Banda Yang",
    subtitle: "10 dias de cobertura",
    className: "case-stage",
    number: "03",
  },
  {
    category: "Marcas",
    title: "Marcas de beleza",
    subtitle: "Bastidores para redes sociais",
    className: "case-beauty",
    number: "04",
  },
  {
    category: "Histórias",
    title: "Ewerton & Ana Julia",
    subtitle: "Uma história contada em imagens",
    className: "case-garden",
    number: "05",
  },
  {
    category: "Eventos",
    title: "Projeto IDE",
    subtitle: "Criativo, copy e audiovisual",
    className: "case-mission",
    number: "06",
  },
];

const services = [
  {
    number: "01",
    eyebrow: "Presença digital",
    title: "Marcas que precisam aparecer com intenção.",
    copy: "Planejamento, gestão e produção trabalhando juntos para transformar um perfil parado em uma presença coerente e ativa.",
    items: ["Gerenciamento de redes", "Social media", "Planejamento de conteúdo", "Design", "Campanhas", "Tráfego pago"],
    tone: "blue",
  },
  {
    number: "02",
    eyebrow: "Imagem profissional",
    title: "A imagem certa sustenta o valor do seu trabalho.",
    copy: "Conceito, direção e produção editorial para profissionais que querem alinhar percepção, posicionamento e presença.",
    items: ["Ensaio de posicionamento", "Direção criativa", "Fotografia", "Vídeo vertical", "Edição", "Conteúdo para lançamento"],
    tone: "cream",
  },
  {
    number: "03",
    eyebrow: "Casamentos & histórias",
    title: "Momentos reais, registrados para continuar vivos.",
    copy: "Uma linguagem quente, documental e espontânea para casais e famílias que não querem memórias com cara de pose.",
    items: ["Casamento civil", "Making of", "Save the Date mobile", "Fotografia de casal", "Vídeo", "Storymaker"],
    tone: "orange",
  },
  {
    number: "04",
    eyebrow: "Eventos & coberturas",
    title: "Do palco aos bastidores, sem perder o momento.",
    copy: "Cobertura integrada para eventos, bandas, igrejas e projetos que precisam registrar, publicar e fazer o acontecimento reverberar.",
    items: ["Fotografia", "Videomaker", "Storymaker", "Captação vertical", "Edição", "Imagens aéreas com drone"],
    tone: "dark",
  },
];

const faqs = [
  {
    question: "A Jotaka atende marcas e eventos?",
    answer:
      "Sim. A operação reúne estratégia, conteúdo e audiovisual. Para facilitar a escolha, o site organiza a atuação em duas jornadas: fortalecer uma marca ou registrar uma história e um evento.",
  },
  {
    question: "Quais serviços podem fazer parte de um projeto?",
    answer:
      "O escopo pode incluir planejamento, social media, design, fotografia, vídeo, storymaker, edição, campanhas, tráfego pago, ensaios, Save the Date e captação com drone. A disponibilidade e a combinação ideal devem ser confirmadas no briefing.",
  },
  {
    question: "Onde a equipe atua?",
    answer:
      "Os trabalhos públicos analisados mostram atuação em Goiânia e Nova Veneza, Goiás. Para outras cidades ou deslocamentos, a disponibilidade precisa ser consultada diretamente com a equipe.",
  },
  {
    question: "Como pedir um orçamento?",
    answer:
      "Escolha a jornada que mais combina com seu projeto e fale com a Jotaka pelo Instagram. Informe o tipo de serviço, cidade, data ou prazo e o principal objetivo para tornar a conversa mais rápida.",
  },
  {
    question: "Pacotes, prazos e valores são fixos?",
    answer:
      "Essas informações não estão publicamente confirmadas. Cada projeto deve começar com um briefing para que escopo, entregáveis, prazo e investimento sejam definidos com clareza.",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("Todos");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredPortfolio =
    activeCategory === "Todos"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Jotaka — início">
          <span className="brand-mark">JK</span>
          <span className="brand-name">
            JOTAKA
            <small>AGENCY</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Navegação principal">
          <a href="#jornadas" onClick={() => setMenuOpen(false)}>Jornadas</a>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfólio</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
        </nav>

        <a className="header-cta" href="#contato">
          Iniciar projeto <span>↗</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-copy">
          <p className="eyebrow light">
            <span className="eyebrow-dot" />
            Estratégia, conteúdo & audiovisual
          </p>
          <h1>
            Sua marca merece ser <em>vista.</em>
            <br />
            Sua história, <span>lembrada.</span>
          </h1>
          <p className="hero-description">
            Uma equipe criativa para transformar presença em percepção,
            ideias em conteúdo e momentos em histórias que continuam vivas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#jornadas">
              Encontrar meu caminho <span>↓</span>
            </a>
            <a
              className="button button-ghost"
              href="https://www.instagram.com/jotakaagency/"
              target="_blank"
              rel="noreferrer"
            >
              Ver Instagram <span>↗</span>
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars" aria-hidden="true">
              <span>J</span><span>K</span><span>+</span>
            </div>
            <p>
              <strong>Equipe multidisciplinar</strong>
              <small>Foto · vídeo · edição · social media</small>
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Painel visual dos serviços Jotaka">
          <div className="visual-card visual-card-main">
            <div className="visual-topline">
              <span>PROJETO EM MOVIMENTO</span>
              <span className="status-pill"><i /> AO VIVO</span>
            </div>
            <div className="visual-scene">
              <div className="scene-sun" />
              <div className="scene-frame scene-frame-left">
                <span>HISTÓRIAS</span>
                <strong>O instante<br />é a mensagem.</strong>
              </div>
              <div className="scene-frame scene-frame-right">
                <span>PRESENÇA</span>
                <strong>Conteúdo com<br />direção.</strong>
              </div>
              <div className="scene-signature">JK</div>
            </div>
            <div className="visual-footer">
              <div>
                <small>FRENTES CRIATIVAS</small>
                <strong>04</strong>
              </div>
              <div className="mini-bars" aria-hidden="true">
                <i /><i /><i /><i /><i /><i />
              </div>
              <span className="round-arrow">↗</span>
            </div>
          </div>
          <div className="visual-card visual-card-float">
            <span className="float-icon">✦</span>
            <div>
              <small>IDEIA CENTRAL</small>
              <strong>Estratégia que<br />ganha imagem.</strong>
            </div>
          </div>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
        </div>

        <div className="hero-marquee" aria-label="Áreas de atuação">
          <span>GOIÂNIA — GO</span><i />
          <span>MARCA & PRESENÇA</span><i />
          <span>CASAMENTOS & HISTÓRIAS</span><i />
          <span>EVENTOS & COBERTURAS</span><i />
          <span>IMAGEM PROFISSIONAL</span>
        </div>
      </section>

      <section className="journeys section-pad" id="jornadas">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />Comece por aqui</p>
            <h2>Uma equipe.<br /><em>Duas jornadas.</em></h2>
          </div>
          <p>
            Você não precisa decifrar uma lista de serviços. Escolha o que quer
            transformar e a Jotaka organiza o caminho.
          </p>
        </div>

        <div className="journey-grid">
          <a className="journey-card journey-brand" href="#marcas">
            <div className="journey-top">
              <span className="journey-index">01</span>
              <span className="journey-arrow">↗</span>
            </div>
            <div className="journey-art brand-art" aria-hidden="true">
              <span className="brand-chip chip-one">CONTEÚDO</span>
              <span className="brand-chip chip-two">ESTRATÉGIA</span>
              <span className="brand-chip chip-three">PRESENÇA</span>
              <div className="brand-disc"><b>JK</b></div>
            </div>
            <div className="journey-content">
              <p>Para marcas & profissionais</p>
              <h3>Quero ser percebido<br />do tamanho do meu valor.</h3>
              <span>Fortalecer minha marca</span>
            </div>
          </a>

          <a className="journey-card journey-story" href="#historias">
            <div className="journey-top">
              <span className="journey-index">02</span>
              <span className="journey-arrow">↗</span>
            </div>
            <div className="journey-art story-art" aria-hidden="true">
              <div className="story-window"><span>UM DIA.<br />PARA SEMPRE.</span></div>
              <div className="story-ring ring-a" />
              <div className="story-ring ring-b" />
            </div>
            <div className="journey-content">
              <p>Para casais & eventos</p>
              <h3>Quero sentir tudo<br />de novo quando olhar.</h3>
              <span>Registrar minha história</span>
            </div>
          </a>
        </div>
      </section>

      <section className="manifesto">
        <p>Não fazemos conteúdo por fazer.</p>
        <h2>
          Encontramos o que merece ser dito.<br />
          E damos a isso uma forma <em>impossível de ignorar.</em>
        </h2>
        <div className="manifesto-line">
          <span>IDEIA</span><i>→</i><span>DIREÇÃO</span><i>→</i><span>IMAGEM</span><i>→</i><span>MEMÓRIA</span>
        </div>
      </section>

      <section className="services section-pad" id="servicos">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />O que fazemos</p>
            <h2>O serviço certo<br />para cada <em>intenção.</em></h2>
          </div>
          <p>
            Estratégia e execução vivem no mesmo lugar. Isso diminui ruído,
            preserva a ideia e torna cada entrega mais coerente.
          </p>
        </div>

        <div className="service-list">
          {services.map((service, index) => (
            <article
              className={`service-row service-${service.tone}`}
              id={index === 0 ? "marcas" : index === 2 ? "historias" : undefined}
              key={service.number}
            >
              <div className="service-number">{service.number}</div>
              <div className="service-main">
                <p>{service.eyebrow}</p>
                <h3>{service.title}</h3>
              </div>
              <div className="service-detail">
                <p>{service.copy}</p>
                <div className="service-tags">
                  {service.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio section-pad" id="portfolio">
        <div className="portfolio-intro">
          <p className="eyebrow light"><span className="eyebrow-dot" />Trabalhos observados</p>
          <h2>Portfólio que fala<br />antes da <em>promessa.</em></h2>
          <p>
            Negócios, profissionais, casais e eventos. Contextos diferentes
            conectados pela mesma atenção à imagem e à história.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filtrar portfólio">
          {(["Todos", "Marcas", "Profissionais", "Histórias", "Eventos"] as PortfolioCategory[]).map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? "filter-active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredPortfolio.map((item) => (
            <article className={`portfolio-card ${item.className}`} key={item.title}>
              <div className="case-no">{item.number}</div>
              <div className="case-orb" aria-hidden="true" />
              <div className="case-lines" aria-hidden="true"><i /><i /><i /></div>
              <div className="case-copy">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <span>{item.subtitle}</span>
              </div>
              <span className="case-arrow">↗</span>
            </article>
          ))}
        </div>

        <p className="portfolio-note">
          Seleção baseada nos trabalhos públicos encontrados no perfil da Jotaka.
        </p>
      </section>

      <section className="proof section-pad">
        <div className="proof-header">
          <p className="eyebrow"><span className="eyebrow-dot" />O que já existe</p>
          <h2>Repertório real.<br /><em>Sem números inventados.</em></h2>
        </div>
        <div className="proof-grid">
          <div className="proof-stat">
            <strong>10</strong>
            <span>dias</span>
            <p>Cobertura pública observada no trabalho com a Banda Yang.</p>
          </div>
          <div className="proof-stat">
            <strong>04</strong>
            <span>frentes</span>
            <p>Marcas, profissionais, histórias e eventos organizados com clareza.</p>
          </div>
          <div className="proof-stat">
            <strong>01</strong>
            <span>equipe</span>
            <p>Fotografia, vídeo, edição e social media sob a mesma direção.</p>
          </div>
          <div className="proof-quote">
            <span>“</span>
            <p>
              A autoridade da Jotaka nasce do portfólio, dos bastidores,
              das colaborações e da proximidade percebida com quem confia uma história à equipe.
            </p>
            <small>Leitura estratégica da presença pública</small>
          </div>
        </div>
      </section>

      <section className="process section-pad">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />Como começamos</p>
            <h2>Menos ruído.<br />Mais <em>direção.</em></h2>
          </div>
          <p>
            Um caminho simples para transformar necessidade em projeto.
            Escopo, prazo e entregáveis são definidos depois do briefing.
          </p>
        </div>
        <div className="process-grid">
          {[
            ["01", "Contexto", "Você conta o que quer transformar, registrar ou comunicar."],
            ["02", "Direção", "A equipe organiza objetivo, linguagem, formatos e prioridades."],
            ["03", "Produção", "Estratégia, captação e criação avançam com uma visão integrada."],
            ["04", "Entrega", "O projeto ganha forma para ser publicado, vivido e lembrado."],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span>
              <div className="process-icon" aria-hidden="true">{number === "01" ? "●" : number === "02" ? "↗" : number === "03" ? "✦" : "✓"}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-pad" id="sobre">
        <div className="about-visual" aria-label="Representação editorial da equipe Jotaka">
          <div className="about-frame frame-one">
            <span>ROSTOS<br />POR TRÁS<br />DA IDEIA</span>
          </div>
          <div className="about-frame frame-two"><span>JK</span></div>
          <div className="about-label">GOIÂNIA · GOIÁS</div>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Sobre a Jotaka</p>
          <h2>Uma agência<br />com <em>olhar humano.</em></h2>
          <p className="about-lead">
            A Jotaka se apresenta como uma equipe formada por fotógrafos,
            videomakers, editores e social media. Uma combinação criada para
            aproximar estratégia e sensibilidade.
          </p>
          <p>
            A comunicação pública mostra uma marca jovem, próxima, afetiva e
            colaborativa — com trabalhos para negócios, profissionais, casais,
            bandas e projetos.
          </p>
          <div className="people-tags">
            <span>@okalleboficial</span>
            <span>@jullinhaoficial</span>
            <span>@gabrielh.xmp · colaborador recorrente</span>
          </div>
          <small className="about-caveat">
            Funções e vínculos devem ser confirmados diretamente com a equipe.
          </small>
        </div>
      </section>

      <section className="faq section-pad">
        <div className="faq-title">
          <p className="eyebrow"><span className="eyebrow-dot" />Antes de conversar</p>
          <h2>Perguntas<br /><em>frequentes.</em></h2>
          <p>O que já pode ser respondido com segurança a partir das informações públicas.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {faq.question}
                <i>+</i>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contact-orbit" />
        <p className="eyebrow light"><span className="eyebrow-dot" />Seu próximo projeto</p>
        <h2>
          Vamos dar forma ao que<br />
          você quer <em>fazer acontecer?</em>
        </h2>
        <p className="contact-copy">
          Diga se você quer fortalecer uma marca, reposicionar sua imagem
          ou registrar uma história. A conversa começa pelo Instagram.
        </p>
        <div className="contact-actions">
          <a
            className="button button-primary"
            href="https://www.instagram.com/jotakaagency/"
            target="_blank"
            rel="noreferrer"
          >
            Falar com a Jotaka <span>↗</span>
          </a>
          <a className="button button-ghost" href="#portfolio">
            Rever trabalhos <span>↑</span>
          </a>
        </div>
        <div className="contact-brief">
          <span>Para agilizar, envie:</span>
          <p>tipo de serviço · cidade · data ou prazo · objetivo principal</p>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">JK</span>
          <div>
            <strong>JOTAKA AGENCY</strong>
            <small>Estratégia, conteúdo & audiovisual.</small>
          </div>
        </div>
        <div className="footer-links">
          <a href="#jornadas">Jornadas</a>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#sobre">Sobre</a>
          <a href="https://www.instagram.com/jotakaagency/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Jotaka Marketing Digital</span>
          <span>Goiânia · Goiás</span>
          <span>@jotakaagency</span>
        </div>
      </footer>
    </main>
  );
}
