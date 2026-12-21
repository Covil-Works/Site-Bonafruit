import { type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Building2,
  ExternalLink,
  Globe2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';
import { QuoteForm } from '../components/QuoteForm';
import { useReveal } from '../hooks/useReveal';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('produto') || undefined;
  const mainReveal = useReveal();
  const locationReveal = useReveal();

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a equipe comercial da Bonafruit.'
  );

  return (
    <>
      <PageMeta
        title="Contato e Cotação — Bonafruit"
        description="Solicite cotação de polpas e sorbets de açaí Bonafruit. WhatsApp comercial, e-mail oficial e localização da fábrica em Inhangapi/PA."
      />

      <section className="page-banner">
        <AcaiPalmCanopy variant="banner" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contato</span>
          </nav>
          <h1>Fale Conosco e Solicite Cotação</h1>
          <p>
            Atendimento comercial direto da fábrica em Inhangapi/PA e mesas
            dedicadas para mercado nacional e exportação.
          </p>
        </div>
      </section>

      <section className="section">
        <div ref={mainReveal.ref} className="container">
          <div className="contact-grid">
            <div
              className={`contact-form-col reveal reveal-stage ${mainReveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
            >
              <QuoteForm defaultProduct={preselectedProduct} />
            </div>

            <aside className="contact-sidebar" aria-label="Canais diretos de atendimento">
              {/* WhatsApp Comercial */}
              <div
                className={`contact-whatsapp-card reveal reveal-support ${mainReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '80ms' } as CSSProperties}
              >
                <div className="contact-whatsapp-head">
                  <span className="contact-icon-pill contact-icon-pill--wa">
                    <MessageCircle size={20} />
                  </span>
                  <div>
                    <span className="contact-kicker">Atendimento imediato</span>
                    <h3>WhatsApp Comercial</h3>
                  </div>
                </div>

                <p className="contact-whatsapp-number tabular">
                  {COMPANY.phoneDisplay}
                </p>
                <p className="contact-card-desc">
                  Canal direto com nossa equipe para cotações rápidas, amostras e
                  tabelas B2B.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp contact-full-btn"
                >
                  <MessageCircle size={18} />
                  Iniciar conversa no WhatsApp
                </a>
              </div>

              {/* Canais diretos agrupados */}
              <div
                className={`contact-panel-card reveal reveal-support ${mainReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '140ms' } as CSSProperties}
              >
                <h3 className="contact-panel-title">E-mail Oficial &amp; Redes</h3>
                <div className="contact-channel-list">
                  <a href={`mailto:${COMPANY.email}`} className="contact-channel-row">
                    <span className="contact-icon-pill">
                      <Mail size={17} />
                    </span>
                    <span className="contact-channel-text">
                      <small>E-mail comercial</small>
                      <strong>{COMPANY.email}</strong>
                    </span>
                    <ExternalLink size={15} className="contact-channel-arrow" aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-row"
                  >
                    <span className="contact-icon-pill">
                      <Instagram size={17} />
                    </span>
                    <span className="contact-channel-text">
                      <small>Instagram oficial</small>
                      <strong>{COMPANY.instagramHandle}</strong>
                    </span>
                    <ExternalLink size={15} className="contact-channel-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Mesas comerciais — GoldenPlan */}
              <div
                className={`contact-panel-card reveal reveal-support ${mainReveal.visible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': '195ms' } as CSSProperties}
              >
                <div className="contact-panel-head">
                  <span className="contact-kicker">Representante Oficial</span>
                  <h3 className="contact-panel-title">{COMPANY.representatives.name}</h3>
                </div>

                <div className="contact-desks">
                  <div className="contact-desk-item">
                    <div className="contact-desk-label">
                      <Building2 size={16} color="var(--bg-acai)" />
                      <strong>Mesa Brasil</strong>
                    </div>
                    <div className="contact-desk-links">
                      <span className="tabular">
                        <Phone size={13} aria-hidden="true" />
                        {COMPANY.representatives.brasil.phone}
                      </span>
                      <a href={`mailto:${COMPANY.representatives.brasil.email}`}>
                        <Mail size={13} aria-hidden="true" />
                        {COMPANY.representatives.brasil.email}
                      </a>
                    </div>
                  </div>

                  <div className="contact-desk-item">
                    <div className="contact-desk-label">
                      <Globe2 size={16} color="var(--bg-acai)" />
                      <strong>Mesa Internacional</strong>
                    </div>
                    <div className="contact-desk-links">
                      <span className="tabular">
                        <Phone size={13} aria-hidden="true" />
                        {COMPANY.representatives.internacional.phone}
                      </span>
                      <a href={`mailto:${COMPANY.representatives.internacional.email}`}>
                        <Mail size={13} aria-hidden="true" />
                        {COMPANY.representatives.internacional.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div
            ref={locationReveal.ref}
            className={`location-showcase reveal reveal-stage ${locationReveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <div className="location-details">
              <span className="location-subtitle">
                <MapPin size={15} aria-hidden="true" />
                Fábrica e Plantação Própria
              </span>
              <h2 className="location-title">
                Unidade Industrial em Inhangapi/PA
              </h2>
              <p className="location-lead">
                Produção verticalizada no Pará, com fácil acesso logístico para
                distribuição nacional e embarques de exportação.
              </p>

              <dl className="location-meta">
                <div>
                  <dt>Endereço</dt>
                  <dd>
                    {COMPANY.address}
                    <br />
                    {COMPANY.cityState} · CEP {COMPANY.cep}
                  </dd>
                </div>
                <div>
                  <dt>Dados cadastrais</dt>
                  <dd className="tabular">
                    CNPJ {COMPANY.cnpj}
                    <br />
                    CNAE {COMPANY.cnae}
                  </dd>
                </div>
              </dl>

              <div className="location-actions">
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <Navigation size={16} />
                  Abrir rota no Google Maps
                </a>
              </div>
            </div>

            <div className="location-map-wrap">
              <iframe
                title="Localização da fábrica Bonafruit em Inhangapi, Pará"
                src={COMPANY.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
