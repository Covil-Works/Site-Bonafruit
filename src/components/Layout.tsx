import { useState, useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/bonafruit';
import { WhatsAppWidget } from './WhatsAppWidget';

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
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    if (location.hash) {
      const id = location.hash.slice(1);
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar uma cotação dos produtos Bonafruit.'
  );

  return (
    <div className="app-shell">
      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="Bonafruit — Página inicial">
            <img src="/images/logo-bonafruit.webp" alt="Logo Bonafruit" />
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

        <div className={menuOpen ? 'mobile-drawer open' : 'mobile-drawer'} aria-hidden={!menuOpen}>
          <div className="mobile-drawer-inner">
            <nav className="mobile-nav-list" aria-label="Menu mobile">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={menuOpen ? 0 : -1}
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
                tabIndex={menuOpen ? 0 : -1}
                className="mobile-nav-link"
              >
                Instagram ({COMPANY.instagramHandle})
              </a>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                className="btn btn-whatsapp"
                style={{ marginTop: '0.5rem' }}
              >
                <MessageCircle size={18} />
                Falar no WhatsApp
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main key={location.pathname} className="page-enter">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link
                to="/"
                className="brand-link"
                style={{ marginBottom: '1rem' }}
              >
                <img src="/images/logo-bonafruit.webp" alt="Bonafruit" />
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
                <span className="tabular" style={{ fontSize: '0.85rem' }}>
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
            <span>
              Protótipo confidencial · Propriedade intelectual exclusiva da Covil
              Works (Lei nº 9.610/1998) · Sem licença à marca exibida ·
              Proibidas alterações e reprodução não autorizadas (acesso
              exclusivo via repositório Git privado da Covil Works)
            </span>
          </div>
        </div>
      </footer>

      <WhatsAppWidget />

      <aside className="print-legal-notice" aria-hidden="true">
        <h1>Protótipo Confidencial — Propriedade Exclusiva da Covil Works</h1>
        <p>
          Copyright (c) 2026 Covil Works. Todos os direitos reservados (Lei nº
          9.610/1998 e Lei nº 9.609/1998).
        </p>
        <p>
          A impressão, exportação em PDF, cópia ou reprodução deste protótipo
          comercial sem autorização expressa da Covil Works são proibidas.
          Nenhuma licença foi concedida a terceiros ou à marca exibida durante a
          fase de avaliação.
        </p>
      </aside>
    </div>
  );
}
