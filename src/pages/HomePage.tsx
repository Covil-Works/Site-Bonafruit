import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  CERTIFICATIONS,
  NUTRIENTS,
  PRODUCTION_STEPS,
  buildWhatsAppUrl,
} from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vi o site da Bonafruit e gostaria de solicitar uma cotação.'
  );

  return (
    <>
      <PageMeta
        title="Bonafruit — Fabricante de Polpas e Sorbet de Açaí da Amazônia"
        description="Produção verticalizada de polpas e sorbet de açaí em Inhangapi/PA. Linhas convencional e orgânica certificadas para varejo, food service e exportação."
      />

      <section className="hero">
        <AcaiPalmCanopy />
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">
              Polpa e Sorbet de Açaí da Amazônia
            </h1>
            <p className="hero-lead">
              Cultivo próprio em Inhangapi/PA e envase industrial para
              supermercados, food service e exportação.
            </p>
            <div className="hero-actions">
              <Link to="/produtos" className="btn btn-gold">
                Explorar catálogo de produtos
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Solicitar cotação
              </a>
            </div>
            <div className="hero-facts">
              <div>
                <span className="hero-fact-value tabular">Desde 2005</span>
                <span className="hero-fact-label">
                  Agronegócio, reflorestamento e cultivo no Pará
                </span>
              </div>
              <div>
                <span className="hero-fact-value tabular">8% / 12% / 14%</span>
                <span className="hero-fact-label">
                  Teores de sólidos nas versões convencional e orgânica
                </span>
              </div>
              <div>
                <span className="hero-fact-value tabular">5 selos</span>
                <span className="hero-fact-label">
                  Orgânico Brasil, IBD, USDA, FDA e União Europeia
                </span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/images/linha-produtos.webp"
              alt="Linha completa de embalagens Bonafruit: polpas e sorbets de açaí"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Conheça nossas linhas de produtos</h2>
              <p className="section-lead">
                Formatos que atendem do consumo individual ao fornecimento
                industrial em tambores de 170kg.
              </p>
            </div>
            <Link to="/produtos" className="btn btn-outline">
              Ver todos os 9 produtos
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="line-split">
            <article className="line-panel">
              <div>
                <h3>Linha de Polpas</h3>
                <p>
                  Polpa pura pasteurizada e congelada em sachês de 100g, pacotes
                  de 1kg, baldes de 18kg e tambores de 170kg. Opções
                  convencional e orgânica.
                </p>
                <Link to="/produtos?linha=polpa" className="btn btn-primary">
                  Ver linha Polpas
                </Link>
              </div>
              <img
                src="/images/polpa-1kg.webp"
                alt="Embalagem de Polpa de Açaí Bonafruit 1kg"
                loading="lazy"
                decoding="async"
              />
            </article>

            <article className="line-panel">
              <div>
                <h3>Linha Sorbet</h3>
                <p>
                  Açaí pronto para consumo em potes de 220g com granola
                  (Tradicional, Banana, Morango e Guaraná) e caixas de 5kg e
                  10kg para food service.
                </p>
                <Link to="/produtos?linha=sorbet" className="btn btn-primary">
                  Ver linha Sorbet
                </Link>
              </div>
              <img
                src="/images/sorbet-220g-tradicional.webp"
                alt="Pote de Sorbet Bonafruit 220g Tradicional"
                loading="lazy"
                decoding="async"
              />
            </article>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Da plantação própria ao produto final
              </h2>
              <p className="section-lead">
                Plantamos, cultivamos, colhemos e beneficiamos o fruto em
                cadeia controlada de seis etapas.
              </p>
            </div>
            <Link to="/sobre-nos" className="btn btn-outline">
              Conhecer nossa fábrica
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="timeline-list">
            {PRODUCTION_STEPS.map((item) => (
              <div key={item.step} className="timeline-row">
                <span className="timeline-step tabular">{item.step}</span>
                <span className="timeline-title">{item.title}</span>
                <p className="timeline-summary">{item.summary}</p>
                <span className="timeline-control">{item.controlPoint}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Certificações e conformidade</h2>
              <p className="section-lead">
                Padrões orgânicos e de segurança alimentar reconhecidos no Brasil,
                nos Estados Unidos e na União Europeia.
              </p>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--accent-leaf)',
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={20} />
              <span>Rastreabilidade do campo ao envase</span>
            </div>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="cert-item">
                <img src={cert.image} alt={cert.name} loading="lazy" decoding="async" />
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-scope">{cert.scope}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-feature">
          <div className="bowl-showcase">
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
              perfil nutricional completo preservado pela pasteurização rápida.
            </p>
            <div className="nutrients-grid">
              {NUTRIENTS.map((nut) => (
                <div key={nut.title} className="nutrient-box">
                  <h4>{nut.title}</h4>
                  <p>{nut.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split-feature">
          <div>
            <h2 className="section-title">
              Açaí Bonafruit da Amazônia para o mundo
            </h2>
            <p className="section-lead">
              Atendemos distribuidores, redes de varejo, indústrias de produtos
              naturais e operações de food service com logística dedicada e
              representação comercial internacional pela GoldenPlan International.
            </p>
            <div className="hero-actions" style={{ marginTop: '1.75rem', marginBottom: 0 }}>
              <Link to="/exportacao" className="btn btn-gold">
                <Globe2 size={18} />
                Ver estrutura de exportação
              </Link>
              <Link to="/contato" className="btn btn-outline-light">
                Falar com um especialista
              </Link>
            </div>
          </div>

          <div className="media-frame" style={{ borderColor: 'var(--border-on-dark)' }}>
            <img
              src="/images/fabrica-bonafruit.webp"
              alt="Linha de seleção e processamento de açaí na fábrica Bonafruit"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </>
  );
}
