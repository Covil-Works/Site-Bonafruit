import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Target } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPANY,
  PRODUCTION_STEPS,
} from '../data/bonafruit';
import { PageMeta } from '../components/PageMeta';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="Sobre nós — Bonafruit"
        description="Conheça a história da Bonafruit em Inhangapi/PA, nossa plantação própria desde 2005, valores e processo industrial de fabricação de açaí."
      />

      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Sobre nós</span>
          </nav>
          <h1>Sobre a Bonafruit</h1>
          <p>
            Plantação própria, reflorestamento e beneficiamento industrial em
            Inhangapi, no coração produtivo do Pará.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-feature">
          <div>
            <h2 className="section-title">Como surgimos</h2>
            <p className="section-lead" style={{ marginBottom: '1rem' }}>
              A Bonafruit nasceu para entregar a experiência autêntica do açaí
              de forma natural, saudável e sustentável.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Nossa jornada começou em <strong className="tabular">2005</strong>
              , com foco em agronegócio e reflorestamento sustentável. Em{' '}
              <strong className="tabular">2010</strong>, direcionamos nossa
              operação para a paixão pelo açaí e seus benefícios nutricionais.
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Desde então, verticalizamos nossos esforços na plantação, colheita
              e beneficiamento do fruto em {COMPANY.cityState}, garantindo
              controle rigoroso de origem até o envase final.
            </p>
          </div>

          <div className="media-frame">
            <img
              src="/images/fabrica-bonafruit.webp"
              alt="Estrutura industrial e linha de seleção da Bonafruit"
            />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Compromisso e Ética</h2>
              <p className="section-lead">
                Diretrizes que orientam nossa relação com a floresta, produtores
                locais e compradores.
              </p>
            </div>
          </div>

          <div className="products-grid">
            <article className="info-block">
              <div style={{ color: 'var(--bg-acai)', marginBottom: '0.75rem' }}>
                <Target size={24} />
              </div>
              <h3>Missão</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Produzir e oferecer um açaí puro, natural e sustentável,
                promovendo saúde e bem-estar com respeito ao meio ambiente e
                compromisso com as comunidades locais.
              </p>
            </article>

            <article className="info-block">
              <div style={{ color: 'var(--bg-acai)', marginBottom: '0.75rem' }}>
                <ShieldCheck size={24} />
              </div>
              <h3>Visão</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Ser referência nacional e internacional na produção e
                comercialização de açaí, destacando-se pela qualidade,
                inovação e responsabilidade socioambiental.
              </p>
            </article>

            <article className="info-block">
              <div style={{ color: 'var(--accent-leaf)', marginBottom: '0.75rem' }}>
                <Leaf size={24} />
              </div>
              <h3>Valores</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                <strong>Sustentabilidade:</strong> preservamos a biodiversidade
                e incentivamos o reflorestamento. <strong>Qualidade:</strong>{' '}
                açaí fresco, nutritivo e livre de conservantes artificiais.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Processo de Fabricação</h2>
              <p className="section-lead">
                Cada lote passa por seis etapas padronizadas para garantir
                segurança microbiológica e preservar sabor e nutrientes.
              </p>
            </div>
            <Link to="/produtos" className="btn btn-primary">
              Ver catálogo resultante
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

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Certificações obtidas</h2>
              <p className="section-lead">
                Auditagem independente para comercialização no mercado interno e
                exportação.
              </p>
            </div>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="cert-item">
                <img src={cert.image} alt={cert.name} />
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-scope">{cert.scope}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
