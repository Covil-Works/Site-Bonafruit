import { useState, useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/bonafruit';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/sobre-nos', label: 'Sobre nós' },
  { to: '/produtos', label: 'Produtos' },
  { to: '/exportacao', label: 'Exportação' },
  { to: '/contato', label: 'Contato' },
];

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar uma cotação dos produtos Bonafruit.'
  );

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="Bonafruit — Página inicial">
            <img src="/images/logo-bonafruit.png" alt="Logo Bonafruit" />
            <div className="brand-wordmark">
              <span className="brand-name">Bonafruit</span>
              <span className="brand-sub">Inhangapi · PA</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label="Instagram oficial da Bonafruit"
              title={COMPANY.instagramHandle}
            >
              <Instagram size={18} />
            </a>
            <Link to="/contato" className="btn btn-primary">
              Solicitar cotação
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={menuOpen ? 'mobile-drawer open' : 'mobile-drawer'}>
          <nav className="mobile-nav-list" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mobile-nav-link"
            >
              Instagram ({COMPANY.instagramHandle})
            </a>
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
              style={{ marginTop: '0.5rem' }}
            >
              <MessageCircle size={18} />
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link
                to="/"
                className="brand-link"
                style={{ marginBottom: '1rem' }}
              >
                <img src="/images/logo-bonafruit.png" alt="Bonafruit" />
                <div className="brand-wordmark">
                  <span className="brand-name" style={{ color: '#FAF7F2' }}>
                    Bonafruit
                  </span>
                  <span className="brand-sub" style={{ color: '#D8C7E5' }}>
                    {COMPANY.slogan}
                  </span>
                </div>
              </Link>
              <p style={{ fontSize: '0.9rem', color: '#D8C7E5' }}>
                {COMPANY.fullAddress}
                <br />
                <span className="mono tabular" style={{ fontSize: '0.82rem' }}>
                  CNAE {COMPANY.cnae} · CNPJ {COMPANY.cnpj}
                </span>
              </p>
            </div>

            <div>
              <h2 className="footer-heading">Páginas</h2>
              <ul className="footer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Fábrica & Redes</h2>
              <ul className="footer-list">
                <li>
                  <a href={whatsappGeneralUrl} target="_blank" rel="noreferrer">
                    WhatsApp: {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </li>
                <li>
                  <a
                    href={COMPANY.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram: {COMPANY.instagramHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.mapsQueryUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver rota no Google Maps
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Representação Comercial</h2>
              <ul className="footer-list">
                <li style={{ fontWeight: 600, color: '#FAF7F2' }}>
                  {COMPANY.representatives.name}
                </li>
                <li>Brasil: {COMPANY.representatives.brasil.phone}</li>
                <li>
                  <a href={`mailto:${COMPANY.representatives.brasil.email}`}>
                    {COMPANY.representatives.brasil.email}
                  </a>
                </li>
                <li>
                  Internacional: {COMPANY.representatives.internacional.phone}
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY.representatives.internacional.email}`}
                  >
                    {COMPANY.representatives.internacional.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 {COMPANY.legalName} — Todos os direitos reservados.
            </span>
            <span>Protótipo Institucional · Baseado nos ativos oficiais</span>
          </div>
        </div>
      </footer>

      <a
        href={whatsappGeneralUrl}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Falar com a Bonafruit no WhatsApp"
      >
        <MessageCircle size={20} />
        <span>WhatsApp Comercial</span>
      </a>
    </div>
  );
}
