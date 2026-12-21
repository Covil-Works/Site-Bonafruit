import { type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Leaf, ShieldCheck, Target } from 'lucide-react';
import { CERTIFICATIONS, COMPANY } from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';
import { useReveal } from '../hooks/useReveal';

const VALUE_DELAYS = ['0ms', '60ms', '110ms'];
const CERT_DELAYS = ['0ms', '50ms', '95ms', '130ms', '160ms'];

export function AboutPage() {
  const valuesReveal = useReveal();
  const certsReveal = useReveal();
  return (
    <>
      <PageMeta
        title="Sobre nós — Bonafruit"
        description="Conheça a história da Bonafruit em Inhangapi/PA, nossa plantação própria desde 2005, valores e processo industrial de fabricação de açaí."
      />

      <section className="page-banner">
        <AcaiPalmCanopy variant="banner" />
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

          <div ref={valuesReveal.ref} className="products-grid">
            <article
              className={`info-block reveal ${valuesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': VALUE_DELAYS[0] } as CSSProperties}
            >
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

            <article
              className={`info-block reveal ${valuesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': VALUE_DELAYS[1] } as CSSProperties}
            >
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

            <article
              className={`info-block reveal ${valuesReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': VALUE_DELAYS[2] } as CSSProperties}
            >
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

      <section id="certificacoes" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Certificações obtidas</h2>
              <p className="section-lead">
                Auditagem independente para comercialização no mercado interno e
                exportação. Clique em cada selo para consultar a entidade
                certificadora oficial.
              </p>
            </div>
          </div>

          <div ref={certsReveal.ref} className="certs-grid">
            {CERTIFICATIONS.map((cert, idx) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className={`cert-item reveal reveal-support ${certsReveal.visible ? 'is-visible' : ''}`}
                style={
                  { '--reveal-delay': CERT_DELAYS[idx] ?? '160ms' } as CSSProperties
                }
              >
                <img src={cert.image} alt={cert.name} />
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-scope">{cert.scope}</div>
                </div>
                <span className="cert-link-hint">
                  Ver oficial
                  <ExternalLink size={13} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
