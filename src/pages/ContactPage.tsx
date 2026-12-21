import { Link, useSearchParams } from 'react-router-dom';
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/bonafruit';
import { AcaiPalmCanopy } from '../components/AcaiPalmCanopy';
import { PageMeta } from '../components/PageMeta';
import { QuoteForm } from '../components/QuoteForm';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('produto') || undefined;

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
        <div className="container">
          <div className="contact-grid">
            <QuoteForm defaultProduct={preselectedProduct} />

            <div className="info-stack">
              <div className="info-block">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MessageCircle size={19} color="var(--accent-whatsapp)" />
                  WhatsApp Comercial
                </h3>
                <p
                  className="tabular"
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    marginTop: '0.35rem',
                  }}
                >
                  {COMPANY.phoneDisplay}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  Canal direto para cotações rápidas, amostras e tabelas B2B.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                  style={{ marginTop: '0.85rem' }}
                >
                  <MessageCircle size={17} />
                  Iniciar conversa no WhatsApp
                </a>
              </div>

              <div className="info-block">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={19} color="var(--bg-acai)" />
                  E-mail Oficial & Redes
                </h3>
                <p style={{ marginTop: '0.35rem', color: 'var(--text-secondary)' }}>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </p>
                <p style={{ marginTop: '0.5rem' }}>
                  <a
                    href={COMPANY.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontWeight: 600,
                      color: 'var(--bg-acai)',
                    }}
                  >
                    <Instagram size={17} />
                    {COMPANY.instagramHandle}
                  </a>
                </p>
              </div>

              <div className="info-block">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={19} color="var(--bg-acai)" />
                  Localização da Fábrica
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  {COMPANY.address}
                  <br />
                  {COMPANY.cityState} · CEP {COMPANY.cep}
                </p>
                <p
                  className="tabular"
                  style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}
                >
                  CNPJ {COMPANY.cnpj} · CNAE {COMPANY.cnae}
                </p>
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ marginTop: '0.85rem' }}
                >
                  Abrir rota no Google Maps
                </a>
              </div>

              <div className="info-block">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={19} color="var(--bg-acai)" />
                  Representante Oficial ({COMPANY.representatives.name})
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', fontSize: '0.92rem' }}>
                  <strong>Brasil:</strong>{' '}
                  <span className="tabular">{COMPANY.representatives.brasil.phone}</span> ·{' '}
                  {COMPANY.representatives.brasil.email}
                  <br />
                  <strong>Internacional:</strong>{' '}
                  <span className="tabular">
                    {COMPANY.representatives.internacional.phone}
                  </span>{' '}
                  · {COMPANY.representatives.internacional.email}
                </p>
              </div>
            </div>
          </div>

          <div className="map-frame">
            <iframe
              title="Localização da fábrica Bonafruit em Inhangapi, Pará"
              src={COMPANY.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
