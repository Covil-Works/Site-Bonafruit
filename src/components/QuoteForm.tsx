import { useState, type FormEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import {
  QUOTE_PRODUCT_OPTIONS,
  buildWhatsAppUrl,
} from '../data/bonafruit';

interface QuoteFormProps {
  defaultProduct?: string;
}

export function QuoteForm({ defaultProduct }: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [product, setProduct] = useState(
    defaultProduct || QUOTE_PRODUCT_OPTIONS[0]
  );
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Olá! Sou ${name || 'comprador(a)'}${company ? ` (${company})` : ''}. Tenho interesse em: ${product}.${notes ? ` Observações: ${notes}` : ''}`
  );

  return (
    <div className="form-panel">
      <h3>Solicite sua cotação</h3>
      <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
        Preencha os dados comerciais para receber retorno da equipe Bonafruit ou
        envie direto pelo WhatsApp.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="quote-name">Seu nome</label>
            <input
              id="quote-name"
              type="text"
              required
              placeholder="Nome completo"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="quote-email">Seu melhor e-mail</label>
            <input
              id="quote-email"
              type="email"
              required
              placeholder="voce@empresa.com.br"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="quote-phone">Telefone / WhatsApp</label>
            <input
              id="quote-phone"
              type="tel"
              required
              placeholder="(00) 00000-0000"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="quote-company">Nome da empresa</label>
            <input
              id="quote-company"
              type="text"
              placeholder="Supermercado, distribuidora ou indústria"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field full">
            <label htmlFor="quote-product">Produto de interesse</label>
            <select
              id="quote-product"
              value={product}
              onChange={(e) => {
                setProduct(e.target.value);
                setSubmitted(false);
              }}
            >
              {QUOTE_PRODUCT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
              {defaultProduct &&
                !QUOTE_PRODUCT_OPTIONS.includes(
                  defaultProduct as (typeof QUOTE_PRODUCT_OPTIONS)[number]
                ) && <option value={defaultProduct}>{defaultProduct}</option>}
            </select>
          </div>

          <div className="form-field full">
            <label htmlFor="quote-notes">
              Volume estimado, cidade ou observações
            </label>
            <textarea
              id="quote-notes"
              rows={3}
              placeholder="Ex: cotação de balde 18kg ou tambor 170kg para entrega mensal"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div
            className="form-field full"
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '0.25rem',
            }}
          >
            <button type="submit" className="btn btn-primary">
              <Send size={17} />
              Enviar solicitação
            </button>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} />
              Enviar via WhatsApp
            </a>
          </div>
        </div>
      </form>

      {submitted && (
        <div className="form-success" role="status">
          <strong>Solicitação registrada no protótipo.</strong> Na versão final em
          produção, este formulário dispara o pedido diretamente para{' '}
          <span className="mono">contato@bonafruit.com.br</span>. Se desejar
          testar o contato imediato agora, clique em &ldquo;Enviar via
          WhatsApp&rdquo;.
        </div>
      )}
    </div>
  );
}
