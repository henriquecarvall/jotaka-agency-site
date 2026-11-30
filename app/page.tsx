"use client";

import { useRef, useState } from "react";
import { Gift, Holly, Lights, Ornaments, Snow, Tree } from "./natal-decor";

type PortfolioCategory = "Todos" | "Marcas" | "Profissionais" | "Histórias" | "Eventos";

const portfolioItems = [
  {
    category: "Marcas",
    title: "Papelaria Tributária",
    subtitle: "Bastidores do comercial para TV · dezembro",
    className: "case-beauty",
    number: "01",
    href: "https://www.instagram.com/p/DfnzQWeEWEI/",
    kind: "Fotos",
  },
  {
    category: "Eventos",
    title: "Campanha Talles Barreto",
    subtitle: "Cobertura aérea pelas cidades de Goiás",
    className: "case-mission",
    number: "02",
    href: "https://www.instagram.com/p/DemZWkykYaa/",
    kind: "Fotos",
  },
  {
    category: "Histórias",
    title: "Gabriel & Hadassa",
    subtitle: "Pré-wedding entre campo, pinheiros e cachoeira",
    className: "case-garden",
    number: "03",
    href: "https://www.instagram.com/p/DgLZhfqmAlh/",
    kind: "Fotos",
  },
  {
    category: "Marcas",
    title: "Conheça a Jotaka",
    subtitle: "Apresentação da agência",
    className: "case-mission",
    number: "04",
    href: "https://www.instagram.com/p/DDQLT8RRWrl/",
    kind: "Fotos",
  },
  {
    category: "Marcas",
    title: "Quem somos",
    subtitle: "Equipe, essência e serviços",
    className: "case-editorial",
    number: "05",
    href: "https://www.instagram.com/p/DDQLP6KR0AW/",
    kind: "Fotos",
  },
  {
    category: "Marcas",
    title: "Sua marca em movimento",
    subtitle: "Conteúdo e presença digital",
    className: "case-beauty",
    number: "06",
    href: "https://www.instagram.com/p/DDQKtrhRiBi/",
    kind: "Fotos",
  },
  {
    category: "Histórias",
    title: "C&L",
    subtitle: "Casamento civil + chá",
    className: "case-sunset",
    number: "07",
    href: "https://www.instagram.com/p/DaDXYC2EfOM/",
    kind: "Fotos",
  },
  {
    category: "Histórias",
    title: "G&I",
    subtitle: "Casamento civil documental",
    className: "case-sunset",
    number: "08",
    href: "https://www.instagram.com/p/DZLGLU9kU_x/",
    kind: "Fotos",
  },
  {
    category: "Profissionais",
    title: "Instituto Venere",
    subtitle: "Imagem e reposicionamento",
    className: "case-editorial",
    number: "09",
    href: "https://www.instagram.com/p/Dage-OyEUae/",
    kind: "Fotos",
  },
  {
    category: "Histórias",
    title: "Ewerton & Ana Julia",
    subtitle: "Uma história contada em imagens",
    className: "case-garden",
    number: "10",
    href: "https://www.instagram.com/p/DaP72chkW0-/",
    kind: "Fotos",
  },
  {
    category: "Histórias",
    title: "Save the Date",
    subtitle: "Produção mobile para casais",
    className: "case-garden",
    number: "11",
    href: "https://www.instagram.com/reel/DaQQNxGR1-g/",
    kind: "Reel",
  },
  {
    category: "Marcas",
    title: "Marcas de beleza",
    subtitle: "Bastidores para redes sociais",
    className: "case-beauty",
    number: "12",
    href: "https://www.instagram.com/reel/DExQDLHxciE/",
    kind: "Reel",
  },
  {
    category: "Marcas",
    title: "Agência completa",
    subtitle: "Estratégia, criação e audiovisual",
    className: "case-mission",
    number: "13",
    href: "https://www.instagram.com/reel/DZPtF_2xMzW/",
    kind: "Reel",
  },
];

const featuredStories: {
  eyebrow: string;
  title: string;
  description: string;
  className: string;
  images: string[];
  badge?: string;
  href?: string;
}[] = [
  {
    eyebrow: "Campanha de marca",
    title: "Papelaria Tributária",
    description:
      "Bastidores da gravação do comercial que estreia na TV em dezembro, para um dos grandes clientes da Jotaka.",
    className: "story-papelaria",
    badge: "Na TV em dezembro",
    href: "https://www.instagram.com/p/DfnzQWeEWEI/",
    images: Array.from({ length: 5 }, (_, index) => `/jotaka-gallery/papelaria-${index + 1}.jpg`),
  },
  {
    eyebrow: "Marketing político",
    title: "Pelos céus de Goiás",
    description:
      "Cobertura da campanha do deputado eleito Talles Barreto: de helicóptero, avião e drone, cidade por cidade.",
    className: "story-campanha",
    badge: "Cobertura aérea",
    href: "https://www.instagram.com/p/DemZWkykYaa/",
    images: Array.from({ length: 8 }, (_, index) => `/jotaka-gallery/campanha-${index + 1}.jpg`),
  },
  {
    eyebrow: "Pré-wedding",
    title: "Gabriel & Hadassa",
    description:
      "Um campo, uma floresta de pinheiros e uma cachoeira de presente. Amor registrado em todo lugar.",
    className: "story-prewedding",
    badge: "Ensaio novo",
    href: "https://www.instagram.com/p/DgLZhfqmAlh/",
    images: Array.from({ length: 10 }, (_, index) => `/jotaka-gallery/prewedding-${index + 1}.jpg`),
  },
  {
    eyebrow: "Ensaio profissional",
    title: "Entre a força e a delicadeza",
    description:
      "Uma narrativa visual no universo veterinário, com luz quente, personalidade e conexão real.",
    className: "story-country",
    images: Array.from({ length: 6 }, (_, index) => `/jotaka-gallery/country-${index + 1}.jpg`),
  },
  {
    eyebrow: "Casamento",
    title: "Histórias escritas por Deus",
    description:
      "Retratos íntimos e espontâneos que guardam a emoção do começo de uma nova família.",
    className: "story-wedding",
    images: Array.from({ length: 5 }, (_, index) => `/jotaka-gallery/wedding-${index + 1}.jpg`),
  },
  {
    eyebrow: "Gestação",
    title: "Samuel, o filho da promessa",
    description:
      "Um ensaio leve e afetivo sobre espera, cumplicidade e a beleza de uma nova fase.",
    className: "story-maternity",
    images: Array.from({ length: 5 }, (_, index) => `/jotaka-gallery/maternity-${index + 1}.jpg`),
  },
  {
    eyebrow: "Kalleb & Julia",
    title: "Amor, fé e parceria",
    description:
      "Um ensaio ao ar livre sobre a história dos dois criadores que transformam momentos em memória.",
    className: "story-couple",
    images: Array.from({ length: 11 }, (_, index) => `/jotaka-gallery/couple-${index + 1}.jpg`),
  },
  {
    eyebrow: "Posicionamento profissional",
    title: "Imagem também comunica",
    description:
      "Retratos e bastidores pensados para traduzir autoridade, personalidade e presença de marca.",
    className: "story-professional",
    images: Array.from({ length: 5 }, (_, index) => `/jotaka-gallery/professional-${index + 1}.jpg`),
  },
];

const whatsappUrl =
  "https://wa.me/556298589463?text=Ol%C3%A1%21%20Conheci%20o%20trabalho%20da%20Jotaka%20pelo%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

const services = [
  {
    number: "01",
    eyebrow: "Presença digital",
    title: "Marcas que precisam aparecer com intenção.",
    copy: "Planejamento, gestão e produção trabalhando juntos para transformar um perfil parado em uma presença coerente e ativa.",
    items: ["Gerenciamento completo de perfil", "Storymaker", "Planejamento de conteúdo", "Criação de sites", "Design", "Tráfego pago"],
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

const teamMembers = [
  {
    name: "Kalleb",
    role: "Fundador & direção criativa",
    badge: "Fundador",
    image: "/jotaka-gallery/kalleb-profile-novo.jpg",
    position: "50% 40%",
    description:
      "À frente da Jotaka ao lado da Julia, conecta direção, relacionamento e visão criativa para transformar cada ideia em uma entrega com identidade.",
    instagram: "https://www.instagram.com/okalleboficial/",
    handle: "@okalleboficial",
  },
  {
    name: "Julia",
    role: "Fundadora & direção criativa",
    badge: "Fundadora",
    image: "/jotaka-gallery/julia-profile-novo.jpg",
    position: "50% 40%",
    description:
      "Conduz projetos com sensibilidade e atenção aos detalhes, ajudando a traduzir pessoas, marcas e momentos em narrativas que permanecem.",
    instagram: "https://www.instagram.com/jullinhaoficial/",
    handle: "@jullinhaoficial",
  },
  {
    name: "Gabriel Henrique",
    role: "Videomaker, fotógrafo & editor",
    badge: "Audiovisual",
    image: "/jotaka-gallery/gabriel-henrique.jpeg",
    position: "50% 42%",
    description:
      "Atua em casamentos, eventos, campanhas e produções institucionais, acompanhando cada projeto do planejamento da captação à edição final.",
  },
  {
    name: "Fotógrafo da equipe",
    role: "Fotografia & identidade visual",
    badge: "Fotografia",
    image: "/jotaka-gallery/team-photographer.jpeg",
    position: "50% 46%",
    description:
      "Especialista em narrativas visuais de tons quentes e terrosos, com trabalhos em casamentos, moda, eventos e ensaios no Brasil, Chile e Argentina.",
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
      "Escolha a jornada que mais combina com seu projeto e fale com a Jotaka pelo WhatsApp. Informe o tipo de serviço, cidade, data ou prazo e o principal objetivo para tornar a conversa mais rápida.",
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
  const portfolioRef = useRef<HTMLDivElement>(null);

  const filteredPortfolio =
    activeCategory === "Todos"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const movePortfolio = (direction: number) => {
    portfolioRef.current?.scrollBy({
      left: direction * Math.min(window.innerWidth * 0.84, 430),
      behavior: "smooth",
    });
  };

  return (
    <main className="xmas">
      <Snow />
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
          <a href="#ensaios" onClick={() => setMenuOpen(false)}>Ensaios</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfólio</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#equipe" onClick={() => setMenuOpen(false)}>Equipe</a>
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
        <Lights />
        <Ornaments />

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

      <section className="natal" id="natal">
        <div className="natal-scene natal-scene-left" aria-hidden="true">
          <Tree />
        </div>
        <div className="natal-scene natal-scene-right" aria-hidden="true">
          <Gift />
          <Gift color="#1f6b4a" ribbon="#c8202f" />
          <Gift color="#e3b65a" ribbon="#c8202f" />
        </div>
        <div className="natal-card">
          <Holly className="natal-holly-a" />
          <Holly className="natal-holly-b" />
          <p className="natal-eyebrow">✦ Natal Jotaka ✦</p>
          <h2>Um fim de ano para <em>guardar.</em></h2>
          <p className="natal-text">
            Ensaios de família, retratos e conteúdo para a sua marca com
            condições especiais de Natal. Vagas limitadas até dezembro.
          </p>
          <a
            className="natal-cta"
            href="https://wa.me/556298589463?text=Ol%C3%A1%21%20Vi%20as%20condi%C3%A7%C3%B5es%20especiais%20de%20Natal%20no%20site%20da%20Jotaka%20e%20quero%20saber%20mais."
            target="_blank"
            rel="noreferrer"
          >
            Quero as condições de Natal
          </a>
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

      <section className="featured-stories section-pad" id="ensaios">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />Histórias em destaque</p>
            <h2>Trabalhos reais.<br />Imagens que <em>ficam.</em></h2>
          </div>
          <p>
            Uma seleção de ensaios fotografados pela Jotaka. No celular,
            deslize cada história para ver as próximas imagens.
          </p>
        </div>

        <div className="featured-story-list">
          {featuredStories.map((story, storyIndex) => (
            <article className={`featured-story ${story.className}`} key={story.title}>
              <div className="featured-story-copy">
                <span>{String(storyIndex + 1).padStart(2, "0")}</span>
                {story.badge && <em className="story-badge">{story.badge}</em>}
                <p>{story.eyebrow}</p>
                <h3>{story.title}</h3>
                <small>{story.description}</small>
                {story.href && (
                  <a className="story-link" href={story.href} target="_blank" rel="noreferrer">
                    Ver no Instagram ↗
                  </a>
                )}
              </div>
              <div className="featured-story-rail" aria-label={`Galeria: ${story.title}`}>
                {story.images.map((image, imageIndex) => (
                  <figure key={image}>
                    <img
                      src={image}
                      alt={`${story.title} — fotografia ${imageIndex + 1}`}
                      loading="lazy"
                    />
                    <figcaption>{String(imageIndex + 1).padStart(2, "0")} / {String(story.images.length).padStart(2, "0")}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>

      </section>

      <section className="portfolio section-pad" id="portfolio">
        <div className="portfolio-intro">
          <p className="eyebrow light"><span className="eyebrow-dot" />Trabalhos publicados</p>
          <h2>Portfólio que fala<br />antes da <em>promessa.</em></h2>
          <p>
            Fotos, carrosséis e Reels publicados pelo perfil oficial da Jotaka.
          </p>
        </div>

        <div className="portfolio-tools">
          <div className="filter-bar" role="group" aria-label="Filtrar portfólio">
            {(["Todos", "Marcas", "Profissionais", "Histórias", "Eventos"] as PortfolioCategory[]).map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "filter-active" : ""}
                onClick={() => {
                  setActiveCategory(category);
                  portfolioRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="carousel-buttons" aria-label="Navegar pelo portfólio">
            <button type="button" onClick={() => movePortfolio(-1)} aria-label="Trabalho anterior">←</button>
            <button type="button" onClick={() => movePortfolio(1)} aria-label="Próximo trabalho">→</button>
          </div>
        </div>

        <div className="portfolio-grid" ref={portfolioRef}>
          {filteredPortfolio.map((item) => (
            <article className={`portfolio-card ${item.className}`} key={item.href}>
              <iframe
                className="case-embed"
                src={`${item.href}embed/`}
                title={`Publicação da Jotaka: ${item.title}`}
                loading="lazy"
                allowFullScreen
              />
              <div className="case-topline">
                <div className="case-no">{item.number}</div>
                <span className={`case-type ${item.kind === "Reel" ? "is-reel" : ""}`}>
                  {item.kind === "Reel" ? "▶ Reel" : "▦ Fotos"}
                </span>
              </div>
              <div className="case-copy">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <span>{item.subtitle}</span>
              </div>
              <a
                className="case-arrow"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver ${item.title} no Instagram`}
              >
                ↗
              </a>
            </article>
          ))}
        </div>

        <p className="portfolio-note">
          13 publicações do perfil oficial da Jotaka.
          Toque em um trabalho para abrir o conteúdo original.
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
        <div className="about-visual" aria-label="Kalleb e Julia, fundadores da Jotaka">
          <img
            className="about-media"
            src="/jotaka-gallery/founders-kalleb-julia.jpg"
            alt="Kalleb e Julia, fundadores da Jotaka"
            loading="lazy"
          />
          <div className="about-media-shade" />
          <p className="about-media-title">Kalleb & Julia</p>
          <div className="about-label">GOIÂNIA · GOIÁS</div>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Quem está por trás</p>
          <h2>Você conhece o trabalho.<br /><em>Agora conheça quem faz.</em></h2>
          <p className="about-lead">
            Kalleb e Julia são os fundadores da Jotaka e os profissionais que
            acompanham de perto cada projeto.
          </p>
          <p>
            A parceria dos dois atravessa a vida e o trabalho. Além de conduzirem
            a agência juntos, o casamento civil do casal também aparece entre as
            histórias registradas pela própria Jotaka. Dessa combinação entre
            proximidade, sensibilidade e direção criativa nasce o jeito da agência
            de cuidar de marcas, pessoas e momentos importantes.
          </p>
          <div className="founders-list">
            <a href="https://www.instagram.com/okalleboficial/" target="_blank" rel="noreferrer">
              <span>K</span><div><strong>Kalleb</strong><small>@okalleboficial</small></div><i>↗</i>
            </a>
            <a href="https://www.instagram.com/jullinhaoficial/" target="_blank" rel="noreferrer">
              <span>J</span><div><strong>Julia</strong><small>@jullinhaoficial</small></div><i>↗</i>
            </a>
          </div>
          <small className="about-caveat">
            Fundadores e CEOs apresentados publicamente no perfil oficial da Jotaka.
          </small>
        </div>
      </section>

      <section className="team section-pad" id="equipe">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />Equipe JK</p>
            <h2>Quem pensa, cria<br />e registra <em>com você.</em></h2>
          </div>
          <p>
            Aqui, Kalleb e Julia também aparecem como parte ativa da operação,
            somando direção e visão criativa aos profissionais que executam cada projeto.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-photo">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  style={{ objectPosition: member.position }}
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="team-card-copy">
                <span className="team-role-badge">{member.badge}</span>
                <p>{member.role}</p>
                <h3>{member.name}</h3>
                <small>{member.description}</small>
                {member.instagram && (
                  <a href={member.instagram} target="_blank" rel="noreferrer">
                    {member.handle} <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="team-services">
          <span>Serviços JK</span>
          <p>
            Storymaker · gerenciamento completo de perfil · criação de sites ·
            tráfego pago · imagens aéreas com drone · fotografia profissional ·
            videomaker mobile e profissional · cobertura completa de eventos
          </p>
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
        <Holly className="contact-holly" />
        <div className="contact-orbit" />
        <p className="eyebrow light"><span className="eyebrow-dot" />Seu próximo projeto</p>
        <h2>
          Vamos dar forma ao que<br />
          você quer <em>fazer acontecer?</em>
        </h2>
        <p className="contact-copy">
          Diga se você quer fortalecer uma marca, reposicionar sua imagem
          ou registrar uma história. A conversa começa pelo WhatsApp.
        </p>
        <div className="contact-actions">
          <a
            className="button button-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Chamar no WhatsApp <span>↗</span>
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
          <a href="#equipe">Equipe</a>
          <a href="https://www.instagram.com/jotakaagency/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Jotaka Marketing Digital</span>
          <span>Goiânia · Goiás</span>
          <span>@jotakaagency</span>
        </div>
        <div className="apice-credit">
          <div className="apice-credit-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/apice-symbol-white.svg" alt="" width={34} height={34} />
            <p>
              Site com tecnologia <strong>Apice</strong>
              <span>Curtiu? A gente faz um desses pra você também.</span>
            </p>
          </div>
          <a
            className="apice-credit-cta"
            href="https://wa.me/5562997008813?text=Ol%C3%A1%21%20Vi%20o%20site%20da%20Jotaka%20e%20quero%20um%20site%20assim%20pra%20mim."
            target="_blank"
            rel="noreferrer"
          >
            Quero meu site <span aria-hidden="true">→</span>
          </a>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chamar a Jotaka no WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3a12.8 12.8 0 0 0-11 19.4L3.5 28.5l6.3-1.5A12.9 12.9 0 1 0 16 3Zm0 23.4c-2 0-4-.6-5.7-1.6l-.4-.2-3.7.9.9-3.6-.2-.4a10.5 10.5 0 1 1 9.1 4.9Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.8.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-1.9-.9-3.2-1.7-4.5-3.9-.3-.6.3-.6.9-1.7.1-.2.1-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.8-.5h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 3s1.3 3.5 1.5 3.7c.2.2 2.6 4 6.4 5.6.9.4 1.6.6 2.1.8.9.3 1.7.2 2.4.1.7-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4Z" />
        </svg>
        <span>Orçamento</span>
      </a>
    </main>
  );
}
