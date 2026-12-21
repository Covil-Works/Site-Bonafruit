import { useMemo, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  type ProductCategory,
  buildWhatsAppUrl,
} from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';

const CARD_DELAYS = ['0ms', '40ms', '75ms', '105ms', '130ms', '150ms'];

type FilterValue = 'all' | ProductCategory;

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramLine = searchParams.get('linha');
  const activeFilter: FilterValue =
    paramLine === 'polpa' || paramLine === 'sorbet' ? paramLine : 'all';

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  function setFilter(next: FilterValue) {
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ linha: next });
    }
  }

  return (
    <>
      <PageMeta
        title="Produtos — Catálogo Bonafruit (Polpas e Sorbet)"
        description="Catálogo completo de polpas puras congeladas (100g, 1kg, 18kg, 170kg) e sorbets de açaí prontos para consumo (220g, 5kg e 10kg)."
      />

      <section className="page-banner">
        <AcaiPalmCanopy variant="banner" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Produtos</span>
          </nav>
          <h1>Catálogo de Produtos</h1>
          <p>
            Soluções completas à base de açaí: polpas puras congeladas
            (convencional e orgânica), sorbets prontos para consumo e insumos
            em pó 100% puros (RWD e FD) sob consulta.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filtrar por linha">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={activeFilter === 'all' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('all')}
            >
              Todos os produtos ({PRODUCTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'polpa'}
              className={activeFilter === 'polpa' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('polpa')}
            >
              Linha Polpas ({PRODUCTS.filter((p) => p.category === 'polpa').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'sorbet'}
              className={activeFilter === 'sorbet' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('sorbet')}
            >
              Linha Sorbet ({PRODUCTS.filter((p) => p.category === 'sorbet').length})
            </button>
          </div>

          <div className="products-grid">
            {filteredProducts.map((product, idx) => (
              <article
                key={`${activeFilter}-${product.id}`}
                className="product-card product-card--animate"
                style={
                  {
                    '--card-delay': CARD_DELAYS[idx] ?? '160ms',
                  } as CSSProperties
                }
              >
                <Link to={`/produtos/${product.slug}`} className="product-thumb">
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="product-body">
                  <span className="product-tag">{product.categoryLabel}</span>
                  <h2 className="product-title">{product.name}</h2>
                  <div className="product-spec">{product.shortSpec}</div>
                  <p className="product-desc">{product.summary}</p>

                  <div className="product-footer">
                    <Link
                      to={`/produtos/${product.slug}`}
                      className="btn btn-outline"
                      style={{ padding: '0.55rem 0.9rem', fontSize: '0.88rem' }}
                    >
                      Ver detalhes
                      <ArrowRight size={15} className="icon-arrow-right" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de cotar o produto: ${product.name}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-whatsapp"
                      style={{ padding: '0.55rem 0.9rem', fontSize: '0.88rem' }}
                    >
                      <MessageCircle size={15} />
                      Cotar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div
            className="info-block"
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <h3>Procurando Açaí em Pó 100% Puro (RWD / FD)?</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                Também fornecemos açaí em pó e fruta em pó RWD sob especificação
                comercial para indústrias de alimentos, bebidas e nutracêuticos.
              </p>
            </div>
            <Link to="/contato" className="btn btn-primary">
              Solicitar cotação industrial
              <ArrowRight size={17} className="icon-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
