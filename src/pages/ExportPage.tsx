import { type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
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

const PILLAR_DELAYS = ['0ms', '55ms', '100ms', '135ms'];
const CERT_DELAYS = ['0ms', '45ms', '85ms', '115ms', '140ms'];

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
  const pillarsReveal = useReveal();
  const certsReveal = useReveal();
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
        <div className="container split-feature">
          <div>
            <h2 className="section-title">
              Da Amazônia para o mercado internacional
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              Com experiência consolidada na produção sustentável, a Bonafruit
              atende compradores internacionais com tambores de 170kg, baldes de
              18kg, embalagens de varejo e insumos em pó.
            </p>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'grid',
                gap: '0.65rem',
              }}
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
            <div className="hero-actions" style={{ marginTop: '1.75rem', marginBottom: 0 }}>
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

          <div className="media-frame">
            <img
              src="/images/exportacao-bonafruit.webp"
              alt="Logística internacional e container Bonafruit"
            />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Por que importar com a Bonafruit?</h2>
            </div>
          </div>

          <div ref={pillarsReveal.ref} className="nutrients-grid">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`info-block reveal ${pillarsReveal.visible ? 'is-visible' : ''}`}
                  style={
                    {
                      '--reveal-delay': PILLAR_DELAYS[idx] ?? '135ms',
                    } as CSSProperties
                  }
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      color: 'var(--bg-acai)',
                      marginBottom: '0.5rem',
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

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Qualidade e Certificações Internacionais
              </h2>
              <p className="section-lead">
                Conformidade documentada para entrada nos mercados brasileiro,
                norte-americano e europeu.
              </p>
            </div>
          </div>

          <div ref={certsReveal.ref} className="timeline-list">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                className={`timeline-row reveal ${certsReveal.visible ? 'is-visible' : ''}`}
                style={
                  {
                    gridTemplateColumns: '96px 220px 1fr 160px',
                    '--reveal-delay': CERT_DELAYS[idx] ?? '140ms',
                  } as CSSProperties
                }
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  style={{ height: '54px', width: 'auto', objectFit: 'contain' }}
                />
                <span className="timeline-title">{cert.name}</span>
                <p className="timeline-summary">{cert.description}</p>
                <span className="timeline-control">{cert.scope}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-feature">
          <div className="media-frame" style={{ backgroundColor: '#ffffff', padding: '1rem' }}>
            <img
              src="/images/goldenplan-representante.jpeg"
              alt="GoldenPlan International — Representante Comercial Oficial"
            />
          </div>

          <div>
            <h2 className="section-title">Representante Comercial Oficial</h2>
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              Operações comerciais nacionais e internacionais conduzidas em
              parceria com a {COMPANY.representatives.name}.
            </p>

            <div className="info-stack">
              <div className="info-block">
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

              <div className="info-block">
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
