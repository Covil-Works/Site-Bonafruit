import { type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Leaf,
  Mail,
  MessageCircle,
  Phone,
  Ship,
} from 'lucide-react';
import { CERTIFICATIONS, COMPANY, buildWhatsAppUrl } from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';
import { useReveal } from '../hooks/useReveal';

const PILLAR_DELAYS = ['75ms', '130ms', '180ms', '225ms'];
const CERT_DELAYS = ['80ms', '130ms', '175ms', '215ms', '250ms'];

const PILLARS = [
  {
    icon: Leaf,
    title: 'Açaí 100% Natural',
    text: 'Colhido e processado com controle rigoroso para preservar cor, sabor e nutrientes da Amazônia.',
  },
  {
    icon: CheckCircle2,
    title: 'Sustentabilidade',
    text: 'Cultivo que respeita a biodiversidade amazônica, promove o reflorestamento e valoriza produtores locais.',
  },
  {
    icon: Globe2,
    title: 'Qualidade Global',
    text: 'Produtos certificados e preparados para atender às exigências regulatórias dos mercados internacionais.',
  },
  {
    icon: Ship,
    title: 'Logística Eficiente',
    text: 'Parcerias estratégicas de cadeia fria e carga marítima para entregas seguras em qualquer continente.',
  },
];

const SEGMENTS = [
  'Distribuidores de Alimentos e Importadores',
  'Indústrias de Produtos Naturais e Orgânicos',
  'Redes de Supermercados e Varejo',
  'Empresas de Food Service (restaurantes, cafeterias, sorveterias e franquias)',
];

export function ExportPage() {
  const introReveal = useReveal();
  const pillarsReveal = useReveal();
  const certsReveal = useReveal();
  const repReveal = useReveal();
  const whatsappExportUrl = buildWhatsAppUrl(
    'Olá! Tenho interesse na linha de exportação da Bonafruit.'
  );

  return (
    <>
      <PageMeta
        title="Exportação — Bonafruit Internacional"
        description="Exportação de polpa e sorbet de açaí da Amazônia para distribuidores, indústrias e varejo internacional com certificações USDA, FDA, IBD e EU Organic."
      />

      <section className="page-banner">
        <AcaiPalmCanopy variant="banner" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Exportação</span>
          </nav>
          <h1>Exportação e Alcance Internacional</h1>
          <p>
            Levando o autêntico açaí de Inhangapi/PA para distribuidores,
            indústrias e redes de varejo ao redor do mundo.
          </p>
        </div>
      </section>

      <section className="section">
        <div ref={introReveal.ref} className="container split-feature">
          <div>
            <h2
              className={`section-title reveal reveal-lead ${introReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
            >
              Da Amazônia para o mercado internacional
            </h2>
            <p
              className={`section-lead reveal reveal-support ${introReveal.visible ? 'is-visible' : ''}`}
              style={{ marginBottom: '1.25rem', '--reveal-delay': '65ms' } as CSSProperties}
            >
              Com experiência consolidada na produção sustentável, a Bonafruit
              atende compradores internacionais com tambores de 170kg, baldes de
              18kg, embalagens de varejo e insumos em pó.
            </p>
            <ul
              className={`reveal reveal-support ${introReveal.visible ? 'is-visible' : ''}`}
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'grid',
                gap: '0.65rem',
                '--reveal-delay': '120ms',
              } as CSSProperties}
            >
              {SEGMENTS.map((seg) => (
                <li
                  key={seg}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                  }}
                >
                  <CheckCircle2 size={18} color="var(--accent-leaf)" />
                  <span>{seg}</span>
                </li>
              ))}
            </ul>
            <div
              className={`hero-actions reveal reveal-support ${introReveal.visible ? 'is-visible' : ''}`}
              style={{ marginTop: '1.75rem', marginBottom: 0, '--reveal-delay': '175ms' } as CSSProperties}
            >
              <a
                href={whatsappExportUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Atendimento Exportação
              </a>
              <Link to="/contato" className="btn btn-primary">
                Solicitar cotação FOB / CIF
              </Link>
            </div>
          </div>

          <div
            className={`media-frame media-frame--elevated reveal reveal-stage ${introReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '95ms' } as CSSProperties}
          >
            <img
              src="/images/exportacao-bonafruit.webp"
              alt="Logística internacional e container Bonafruit"
            />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div ref={pillarsReveal.ref} className="container">
          <div className="section-header">
            <div>
              <h2
                className={`section-title reveal reveal-lead ${pillarsReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '0ms' } as CSSProperties}
              >
                Por que importar com a Bonafruit?
              </h2>
            </div>
          </div>

          <div className="nutrients-grid">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`info-block info-block--interactive reveal reveal-support ${pillarsReveal.visible ? 'is-visible' : ''}`}
                  style={
                    {
                      '--reveal-delay': PILLAR_DELAYS[idx] ?? '225ms',
                    } as CSSProperties
                  }
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      color: 'var(--bg-acai)',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <Icon size={20} />
                    <h3>{item.title}</h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="certificacoes-exportacao" className="section">
        <div ref={certsReveal.ref} className="container">
          <div className="section-header">
            <div>
              <h2
                className={`section-title reveal reveal-lead ${certsReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '0ms' } as CSSProperties}
              >
                Qualidade e Certificações Internacionais
              </h2>
              <p
                className={`section-lead reveal reveal-support ${certsReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '60ms' } as CSSProperties}
              >
                Selos independentes que garantem rastreabilidade orgânica e
                conformidade documental para entrada nos mercados brasileiro,
                norte-americano e europeu.
              </p>
            </div>
          </div>

          <div className="export-certs-list">
            {CERTIFICATIONS.map((cert, idx) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className={`export-cert-row reveal reveal-support ${certsReveal.visible ? 'is-visible' : ''}`}
                style={
                  {
                    '--reveal-delay': CERT_DELAYS[idx] ?? '250ms',
                  } as CSSProperties
                }
              >
                <div className="export-cert-seal">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="export-cert-identity">
                  <h3>{cert.name}</h3>
                  <span className="export-cert-region">{cert.scope}</span>
                </div>

                <p className="export-cert-desc">{cert.description}</p>

                <span className="export-cert-action">
                  Ver oficial
                  <ExternalLink size={14} aria-hidden="true" className="export-cert-ext" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div ref={repReveal.ref} className="container split-feature">
          <div
            className={`media-frame media-frame--elevated reveal reveal-stage ${repReveal.visible ? 'is-visible' : ''}`}
            style={{ backgroundColor: '#ffffff', padding: '1rem', '--reveal-delay': '60ms' } as CSSProperties}
          >
            <img
              src="/images/goldenplan-representante.jpeg"
              alt="GoldenPlan International — Representante Comercial Oficial"
            />
          </div>

          <div>
            <h2
              className={`section-title reveal reveal-lead ${repReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
            >
              Representante Comercial Oficial
            </h2>
            <p
              className={`section-lead reveal reveal-support ${repReveal.visible ? 'is-visible' : ''}`}
              style={{ marginBottom: '1.25rem', '--reveal-delay': '65ms' } as CSSProperties}
            >
              Operações comerciais nacionais e internacionais conduzidas em
              parceria com a {COMPANY.representatives.name}.
            </p>

            <div className="info-stack">
              <div
                className={`info-block info-block--interactive reveal reveal-support ${repReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '120ms' } as CSSProperties}
              >
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building2 size={18} color="var(--bg-acai)" />
                  Mesa Brasil
                </h3>
                <p style={{ marginTop: '0.4rem', color: 'var(--text-secondary)' }}>
                  <Phone size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
                  <span className="tabular">{COMPANY.representatives.brasil.phone}</span>
                  <br />
                  <Mail size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
                  <a href={`mailto:${COMPANY.representatives.brasil.email}`}>
                    {COMPANY.representatives.brasil.email}
                  </a>
                </p>
              </div>

              <div
                className={`info-block info-block--interactive reveal reveal-support ${repReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '175ms' } as CSSProperties}
              >
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Globe2 size={18} color="var(--bg-acai)" />
                  Mesa Internacional
                </h3>
                <p style={{ marginTop: '0.4rem', color: 'var(--text-secondary)' }}>
                  <Phone size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
                  <span className="tabular">
                    {COMPANY.representatives.internacional.phone}
                  </span>
                  <br />
                  <Mail size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
                  <a href={`mailto:${COMPANY.representatives.internacional.email}`}>
                    {COMPANY.representatives.internacional.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
