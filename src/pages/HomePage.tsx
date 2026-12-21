import { useEffect, useState, type CSSProperties, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Globe2,
  MessageCircle,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPANY,
  NUTRIENTS,
  buildWhatsAppUrl,
} from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { FluidWaveDivider } from '../components/FluidVectors';
import { ProcessShowcase } from '../components/ProcessShowcase';
import { PageMeta } from '../components/PageMeta';
import { useReveal } from '../hooks/useReveal';

const NUTRIENT_DELAYS = ['155ms', '210ms', '255ms', '290ms'];
const HERO_CERT_DELAYS = ['210ms', '255ms', '290ms', '320ms', '345ms'];

interface FeaturedProductSlide {
  slug: string;
  line: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  ctaTo: string;
  ctaLabel: string;
}

const FEATURED_SLIDES: FeaturedProductSlide[] = [
  {
    slug: 'polpa-1kg',
    line: 'Linha de Polpas',
    name: 'Polpa de Açaí 1kg',
    description:
      'Polpa pura pasteurizada e congelada em pacotes de 1kg (8%, 12% e 14% de sólidos) para food service e varejo.',
    image: '/images/polpa-1kg.webp',
    alt: 'Embalagem de Polpa de Açaí Bonafruit 1kg',
    ctaTo: '/produtos/polpa-1kg',
    ctaLabel: 'Ver Polpa 1kg',
  },
  {
    slug: 'sorbet-220g-tradicional',
    line: 'Linha Sorbet',
    name: 'Sorbet 220g Tradicional',
    description:
      'Açaí pronto para consumo em potes de 220g com granola nos sabores Tradicional, Banana, Morango e Guaraná.',
    image: '/images/sorbet-220g-tradicional.webp',
    alt: 'Pote de Sorbet Bonafruit 220g Tradicional',
    ctaTo: '/produtos/sorbet-220g-tradicional',
    ctaLabel: 'Ver Sorbet 220g',
  },
  {
    slug: 'polpa-170kg',
    line: 'Linha de Polpas',
    name: 'Polpa de Açaí 170kg',
    description:
      'Tambor industrial de 170kg com formulações convencional e orgânica para indústrias de alimentos e exportação.',
    image: '/images/polpa-170kg.webp',
    alt: 'Tambor de Polpa de Açaí Bonafruit 170kg',
    ctaTo: '/produtos/polpa-170kg',
    ctaLabel: 'Ver Polpa 170kg',
  },
  {
    slug: 'sorbet-caixa-5kg-10kg',
    line: 'Linha Sorbet',
    name: 'Sorbet Caixa 5kg e 10kg',
    description:
      'Caixas térmicas de 5kg e 10kg desenvolvidas para sorveterias, buffets, restaurantes e redes de food service.',
    image: '/images/sorbet-caixa-banana.webp',
    alt: 'Caixas de Sorbet Bonafruit 5kg e 10kg',
    ctaTo: '/produtos/sorbet-caixa-5kg-10kg',
    ctaLabel: 'Ver Caixa 5kg e 10kg',
  },
];

const SLIDE_TRACK_ITEMS = [
  ...FEATURED_SLIDES,
  FEATURED_SLIDES[0],
  FEATURED_SLIDES[1],
];

function ProductShowcaseCarousel({ visible }: { visible: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = FEATURED_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const timer = window.setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((prev) => prev + 1);
    }, isMobile ? 2200 : 3400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTransitionEnd = () => {
    if (activeIndex >= total) {
      setIsTransitioning(false);
      setActiveIndex(activeIndex % total);
    }
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev + 1 > total ? 1 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (deltaX < -38) {
        handleNext();
      } else if (deltaX > 38) {
        handlePrev();
      }
    }
    setTouchStartX(null);
    setPaused(false);
  };

  const currentDot = activeIndex % total;

  return (
    <div
      className={`product-carousel reveal reveal-stage ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': '170ms' } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-stage">
        <button
          type="button"
          className="carousel-arrow carousel-arrow--prev"
          aria-label="Produto anterior"
          onClick={handlePrev}
        >
          <ArrowLeft size={18} />
        </button>

        <div
          className="carousel-viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="carousel-track"
            onTransitionEnd={handleTransitionEnd}
            style={
              {
                '--slide-index': activeIndex,
                transition: isTransitioning
                  ? 'transform 520ms cubic-bezier(0.23, 1, 0.32, 1)'
                  : 'none',
              } as CSSProperties
            }
          >
            {SLIDE_TRACK_ITEMS.map((item, idx) => (
              <div key={`${item.slug}-${idx}`} className="carousel-slide">
                <article className="fluid-line-card">
                  <div className="fluid-line-body">
                    <span className="carousel-line-label">{item.line}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <Link to={item.ctaTo} className="btn btn-primary">
                      {item.ctaLabel}
                      <ArrowRight size={16} className="icon-arrow-right" />
                    </Link>
                  </div>
                  <div className="fluid-line-media">
                    <Link to={item.ctaTo} className="line-slide-link">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="line-slide-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow--next"
          aria-label="Próximo produto"
          onClick={handleNext}
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="carousel-dots-row" role="tablist" aria-label="Selecionar produto em destaque">
        {FEATURED_SLIDES.map((slide, idx) => (
          <button
            key={slide.slug}
            type="button"
            role="tab"
            aria-selected={idx === currentDot}
            aria-label={`Ver ${slide.name}`}
            className={`line-carousel-dot ${idx === currentDot ? 'is-active' : ''}`}
            onClick={() => {
              setIsTransitioning(true);
              setActiveIndex(idx);
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface HomePageProps {
  variant?: 'default' | 'purple';
}

export function HomePage({ variant = 'default' }: HomePageProps) {
  const isPurple = variant === 'purple';
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vi o site da Bonafruit e gostaria de solicitar uma cotação.'
  );
  const linesReveal = useReveal();
  const nutrientsReveal = useReveal();
  const exportReveal = useReveal();

  return (
    <div className={isPurple ? 'home-v2' : undefined}>
      <PageMeta
        title="Bonafruit — Polpa e Sorbet de Açaí da Amazônia desde 2005"
        description="Produção verticalizada em Inhangapi/PA desde 2005, com certificações orgânicas internacionais e exportação para o mundo todo."
      />

      {/* 1. Hero: Hierarquia clara (Desde 2005 + Exportação + Certificações logo no início) */}
      <section className="fluid-hero">
        <AcaiPalmCanopy />
        <div className="container fluid-hero-grid">
          <div className="hero-copy-col">
            <h1 className="fluid-hero-title">
              Polpa e Sorbet de Açaí da Amazônia
            </h1>

            <p className="fluid-hero-lead">
              Cultivo próprio em Inhangapi/PA desde 2005, envase industrial sem
              conservantes e exportação para supermercados, food service e
              importadores.
            </p>

            <div className="fluid-hero-actions">
              <Link to="/produtos" className="btn btn-primary btn-lg">
                Explorar catálogo
                <ArrowRight size={18} className="icon-arrow-right" />
              </Link>
              <Link to="/contato" className="btn btn-outline btn-lg">
                Solicitar cotação
              </Link>
            </div>

            <div className="hero-certs-strip" aria-label="Certificações e origem">
              <div className="hero-trust-row">
                <span>Desde 2005 no Pará</span>
                <span className="hero-dot" aria-hidden="true" />
                <span>Exportação Global</span>
                <span className="hero-dot" aria-hidden="true" />
                <span>5 Certificações Internacionais</span>
              </div>
              <div className="hero-certs-marquee">
                <div className="hero-certs-logos">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <Link
                      key={cert.id}
                      to="/sobre-nos#certificacoes"
                      className="hero-cert-pill"
                      title={`${cert.name} — ver certificações`}
                      style={{ '--cert-delay': HERO_CERT_DELAYS[idx] ?? '345ms' } as CSSProperties}
                    >
                      <img src={cert.image} alt={cert.name} decoding="async" />
                    </Link>
                  ))}
                  {CERTIFICATIONS.map((cert) => (
                    <Link
                      key={`${cert.id}-clone`}
                      to="/sobre-nos#certificacoes"
                      className="hero-cert-pill hero-cert-pill--clone"
                      aria-hidden="true"
                      tabIndex={-1}
                    >
                      <img src={cert.image} alt="" decoding="async" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="fluid-hero-visual">
            <img
              src="/images/linha-produtos.webp"
              alt="Linha completa de embalagens Bonafruit: polpas e sorbets de açaí"
              className="hero-product-img"
              decoding="async"
            />
          </div>
        </div>

        <FluidWaveDivider
          topColor="transparent"
          bottomColor={isPurple ? '#1A4D20' : '#FFFFFF'}
          className="fluid-divider--overlay-bottom"
        />
      </section>

      {/* 2. Carrossel unificado de produtos (2 itens visíveis por vez) */}
      <section
        className="section"
        style={{ backgroundColor: isPurple ? '#1A4D20' : '#FFFFFF' }}
      >
        <div ref={linesReveal.ref} className="container">
          <div className="section-header">
            <div>
              <h2
                className={`section-title reveal reveal-lead ${linesReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '0ms' } as CSSProperties}
              >
                Conheça nossas linhas de produtos
              </h2>
              <p
                className={`section-lead reveal reveal-support ${linesReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '70ms' } as CSSProperties}
              >
                Formatos que vão do varejo em potes de 220g e sachês de 100g ao
                fornecimento industrial em tambores de 170kg.
              </p>
            </div>
            <Link
              to="/produtos"
              className={`btn btn-outline reveal reveal-support ${linesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '125ms' } as CSSProperties}
            >
              Ver todos os 9 produtos
              <ArrowRight size={17} className="icon-arrow-right" />
            </Link>
          </div>

          <ProductShowcaseCarousel visible={linesReveal.visible} />
        </div>
      </section>

      <FluidWaveDivider
        topColor={isPurple ? '#1A4D20' : '#FFFFFF'}
        bottomColor={isPurple ? '#36134B' : '#F4EDF9'}
        flip
      />

      {/* 3. Processo em 6 etapas com ilustrações vetoriais animadas */}
      <ProcessShowcase />

      {/* 4. Benefícios e nutrientes do açaí */}
      <section className="section section-acai-royal section-acai-royal--waves">
        <FluidWaveDivider
          topColor={isPurple ? '#36134B' : '#F4EDF9'}
          fillTop
          className="fluid-divider--overlay-top"
        />
        <div ref={nutrientsReveal.ref} className="container split-feature">
          <div
            className={`bowl-showcase reveal reveal-stage ${nutrientsReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <img
              src="/images/acai-tigela.webp"
              alt="Tigela de açaí Bonafruit com frutos frescos e folhas de palmeira"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <h2
              className={`section-title reveal reveal-lead ${nutrientsReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '50ms' } as CSSProperties}
            >
              Benefícios e nutrientes do açaí
            </h2>
            <p
              className={`section-lead reveal reveal-support ${nutrientsReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '110ms' } as CSSProperties}
            >
              Superfruta amazônica reconhecida pelo alto poder antioxidante e
              perfil nutricional preservado pela pasteurização térmica rápida.
            </p>
            <div className="nutrients-grid">
              {NUTRIENTS.map((nut, idx) => (
                <div
                  key={nut.title}
                  className={`nutrient-box nutrient-box--interactive reveal reveal-support ${nutrientsReveal.visible ? 'is-visible' : ''}`}
                  style={
                    {
                      '--reveal-delay': NUTRIENT_DELAYS[idx] ?? '290ms',
                    } as CSSProperties
                  }
                >
                  <h4>{nut.title}</h4>
                  <p>{nut.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <FluidWaveDivider
          topColor="transparent"
          bottomColor={isPurple ? '#240B33' : '#FAF7F2'}
          flip
          className="fluid-divider--overlay-bottom"
        />
      </section>

      {/* 5. Exportação global */}
      <section className={isPurple ? 'section home-v2-export' : 'section'}>
        <div ref={exportReveal.ref} className="container split-feature">
          <div>
            <h2
              className={`section-title reveal reveal-lead ${exportReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
            >
              Da Amazônia para mercados globais
            </h2>
            <p
              className={`section-lead reveal reveal-support ${exportReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '70ms' } as CSSProperties}
            >
              Atendemos distribuidores, redes de supermercados e indústrias com
              logística dedicada e representação comercial internacional oficial
              pela {COMPANY.representatives.name}.
            </p>
            <div
              className={`fluid-hero-actions reveal reveal-support ${exportReveal.visible ? 'is-visible' : ''}`}
              style={{ marginTop: '1.75rem', marginBottom: 0, '--reveal-delay': '125ms' } as CSSProperties}
            >
              <Link to="/exportacao" className="btn btn-primary">
                <Globe2 size={18} />
                Ver estrutura de exportação
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div
            className={`fluid-export-frame reveal reveal-stage ${exportReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <img
              src="/images/exportacao-bonafruit.webp"
              alt="Operação logística e exportação marítima Bonafruit"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
