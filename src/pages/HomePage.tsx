import { type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, MessageCircle } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPANY,
  NUTRIENTS,
  buildWhatsAppUrl,
} from '../data/bonafruit';
import { FluidWaveDivider, HeroFluidBackdrop } from '../components/FluidVectors';
import { ProcessShowcase } from '../components/ProcessShowcase';
import { PageMeta } from '../components/PageMeta';
import { useReveal } from '../hooks/useReveal';

const LINE_DELAYS = ['0ms', '75ms'];
const NUTRIENT_DELAYS = ['0ms', '55ms', '100ms', '140ms'];

export function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vi o site da Bonafruit e gostaria de solicitar uma cotação.'
  );
  const linesReveal = useReveal();
  const nutrientsReveal = useReveal();
  const exportReveal = useReveal();

  return (
    <>
      <PageMeta
        title="Bonafruit — Polpa e Sorbet de Açaí da Amazônia desde 2005"
        description="Produção verticalizada em Inhangapi/PA desde 2005, com certificações orgânicas internacionais e exportação para o mundo todo."
      />

      {/* 1. Hero: Hierarquia clara (Desde 2005 + Exportação + Certificações logo no início) */}
      <section className="fluid-hero">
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
              <div className="hero-certs-logos">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="hero-cert-pill" title={cert.name}>
                    <img src={cert.image} alt={cert.name} decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="fluid-hero-visual">
            <HeroFluidBackdrop />
            <img
              src="/images/linha-produtos.webp"
              alt="Linha completa de embalagens Bonafruit: polpas e sorbets de açaí"
              className="hero-product-img"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <FluidWaveDivider topColor="#FAF7F2" bottomColor="#FFFFFF" />

      {/* 2. Linhas de Produto */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Conheça nossas linhas de produtos</h2>
              <p className="section-lead">
                Formatos que vão do varejo em potes de 220g e sachês de 100g ao
                fornecimento industrial em tambores de 170kg.
              </p>
            </div>
            <Link to="/produtos" className="btn btn-outline">
              Ver todos os 9 produtos
              <ArrowRight size={17} className="icon-arrow-right" />
            </Link>
          </div>

          <div ref={linesReveal.ref} className="line-split">
            <article
              className={`fluid-line-card reveal ${linesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': LINE_DELAYS[0] } as CSSProperties}
            >
              <div className="fluid-line-body">
                <h3>Linha de Polpas</h3>
                <p>
                  Polpa pura pasteurizada e congelada em sachês de 100g, pacotes
                  de 1kg, baldes de 18kg e tambores de 170kg (8%, 12% e 14% de
                  sólidos).
                </p>
                <Link to="/produtos?linha=polpa" className="btn btn-primary">
                  Ver linha Polpas
                  <ArrowRight size={16} className="icon-arrow-right" />
                </Link>
              </div>
              <div className="fluid-line-media">
                <img
                  src="/images/polpa-1kg.webp"
                  alt="Embalagem de Polpa de Açaí Bonafruit 1kg"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>

            <article
              className={`fluid-line-card reveal ${linesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': LINE_DELAYS[1] } as CSSProperties}
            >
              <div className="fluid-line-body">
                <h3>Linha Sorbet</h3>
                <p>
                  Açaí pronto para consumo em potes de 220g com granola
                  (Tradicional, Banana, Morango e Guaraná) e caixas de 5kg e
                  10kg.
                </p>
                <Link to="/produtos?linha=sorbet" className="btn btn-primary">
                  Ver linha Sorbet
                  <ArrowRight size={16} className="icon-arrow-right" />
                </Link>
              </div>
              <div className="fluid-line-media">
                <img
                  src="/images/sorbet-220g-tradicional.webp"
                  alt="Pote de Sorbet Bonafruit 220g Tradicional"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <FluidWaveDivider topColor="#FFFFFF" bottomColor="#F4EDF9" flip />

      {/* 3. Processo em 6 etapas com ilustrações vetoriais animadas */}
      <ProcessShowcase />

      <FluidWaveDivider topColor="#F4EDF9" bottomColor="#240B33" />

      {/* 4. Benefícios e nutrientes do açaí */}
      <section className="section section-acai-royal">
        <div ref={nutrientsReveal.ref} className="container split-feature">
          <div
            className={`bowl-showcase reveal ${nutrientsReveal.visible ? 'is-visible' : ''}`}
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
            <h2 className="section-title">Benefícios e nutrientes do açaí</h2>
            <p className="section-lead">
              Superfruta amazônica reconhecida pelo alto poder antioxidante e
              perfil nutricional preservado pela pasteurização térmica rápida.
            </p>
            <div className="nutrients-grid">
              {NUTRIENTS.map((nut, idx) => (
                <div
                  key={nut.title}
                  className={`nutrient-box nutrient-box--interactive reveal ${nutrientsReveal.visible ? 'is-visible' : ''}`}
                  style={
                    {
                      '--reveal-delay': NUTRIENT_DELAYS[idx] ?? '140ms',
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
      </section>

      <FluidWaveDivider topColor="#240B33" bottomColor="#FAF7F2" flip />

      {/* 5. Exportação global */}
      <section className="section">
        <div ref={exportReveal.ref} className="container split-feature">
          <div
            className={`reveal ${exportReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <h2 className="section-title">
              Da Amazônia para mercados globais
            </h2>
            <p className="section-lead">
              Atendemos distribuidores, redes de supermercados e indústrias com
              logística dedicada e representação comercial internacional oficial
              pela {COMPANY.representatives.name}.
            </p>
            <div className="fluid-hero-actions" style={{ marginTop: '1.75rem', marginBottom: 0 }}>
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
            className={`fluid-export-frame reveal ${exportReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '80ms' } as CSSProperties}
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
    </>
  );
}
