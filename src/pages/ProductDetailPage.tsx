import { type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { PRODUCTS, buildWhatsAppUrl } from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';
import { useReveal } from '../hooks/useReveal';

const RELATED_DELAYS = ['0ms', '55ms', '100ms'];

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const relatedReveal = useReveal();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <h1>Produto não encontrado</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
            O item solicitado não está disponível no catálogo.
          </p>
          <Link
            to="/produtos"
            className="btn btn-primary"
            style={{ marginTop: '1.5rem' }}
          >
            <ArrowLeft size={17} className="icon-arrow-left" />
            Voltar ao catálogo
          </Link>
        </div>
      </section>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const whatsappProductUrl = buildWhatsAppUrl(
    `Olá! Gostaria de solicitar uma cotação para: ${product.name} (${product.packaging}).`
  );

  return (
    <>
      <PageMeta
        title={`${product.name} — Bonafruit`}
        description={product.description}
      />

      <section className="page-banner">
        <AcaiPalmCanopy variant="banner" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/produtos">Produtos</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
          <h1>{product.name}</h1>
          <p>{product.shortSpec}</p>
        </div>
      </section>

      <section className="section">
        <div className="container product-detail-grid">
          <div className="detail-image-box">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <span className="product-tag">{product.categoryLabel}</span>
            <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
              Especificações do produto
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.9rem' }}>
              {product.description}
            </p>

            <table className="spec-table">
              <tbody>
                <tr>
                  <th>Embalagem</th>
                  <td>{product.packaging}</td>
                </tr>
                {product.solids && (
                  <tr>
                    <th>Concentração</th>
                    <td>{product.solids}</td>
                  </tr>
                )}
                {product.certificationTypes && (
                  <tr>
                    <th>Versões</th>
                    <td>{product.certificationTypes.join(' · ')}</td>
                  </tr>
                )}
                <tr>
                  <th>Pesos disponíveis</th>
                  <td className="tabular">{product.weights.join(' · ')}</td>
                </tr>
                <tr>
                  <th>Indicado para</th>
                  <td>{product.targetAudience}</td>
                </tr>
                {product.ingredients && (
                  <tr>
                    <th>Ingredientes</th>
                    <td>{product.ingredients}</td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a
                href={whatsappProductUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Cotar este produto no WhatsApp
              </a>
              <Link
                to={`/contato?produto=${encodeURIComponent(product.name)}`}
                className="btn btn-primary"
              >
                <Send size={17} />
                Solicitar proposta por e-mail
              </Link>
              <Link to="/produtos" className="btn btn-outline">
                <ArrowLeft size={17} className="icon-arrow-left" />
                Voltar ao catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Outros formatos da linha</h2>
              </div>
            </div>

            <div ref={relatedReveal.ref} className="products-grid">
              {related.map((item, idx) => (
                <article
                  key={item.id}
                  className={`product-card reveal ${relatedReveal.visible ? 'is-visible' : ''}`}
                  style={
                    {
                      '--reveal-delay': RELATED_DELAYS[idx] ?? '100ms',
                    } as CSSProperties
                  }
                >
                  <Link
                    to={`/produtos/${item.slug}`}
                    className="product-thumb"
                  >
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="product-body">
                    <span className="product-tag">{item.categoryLabel}</span>
                    <h3 className="product-title">{item.name}</h3>
                    <div className="product-spec">{item.shortSpec}</div>
                    <div className="product-footer">
                      <Link
                        to={`/produtos/${item.slug}`}
                        className="btn btn-outline"
                        style={{ padding: '0.55rem 0.9rem', fontSize: '0.88rem' }}
                      >
                        Ver detalhes
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
