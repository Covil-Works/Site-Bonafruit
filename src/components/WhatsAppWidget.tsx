import { useEffect, useId, useState } from 'react';
import { Globe, MessageCircle, Store, UtensilsCrossed } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/bonafruit';

const WHATSAPP_OPTIONS = [
  {
    id: 'varejo',
    title: 'Varejo & Supermercados',
    subtitle: 'Polpas 100g e Sorbet 220g',
    icon: Store,
    message:
      'Olá! Tenho interesse na linha de varejo da Bonafruit (Polpas 100g e Sorbet 220g) e gostaria de solicitar uma cotação.',
  },
  {
    id: 'food-service',
    title: 'Açaiterias & Food Service',
    subtitle: 'Polpas 1kg, Balde 18kg e Caixas 5kg/10kg',
    icon: UtensilsCrossed,
    message:
      'Olá! Tenho uma operação de food service/açaiteria e gostaria de cotar polpas de 1kg, baldes de 18kg ou sorbets em caixa da Bonafruit.',
  },
  {
    id: 'exportacao',
    title: 'Indústria & Exportação',
    subtitle: 'Tambores 170kg e Linha Orgânica',
    icon: Globe,
    message:
      'Olá! Gostaria de falar com o time comercial sobre fornecimento industrial (tambores 170kg), linha orgânica ou exportação da Bonafruit.',
  },
  {
    id: 'geral',
    title: 'Falar com Atendimento',
    subtitle: 'Dúvidas, catálogo e orçamento geral',
    icon: MessageCircle,
    message:
      'Olá! Vim pelo site da Bonafruit e gostaria de falar com a equipe comercial sobre produtos e cotações.',
  },
] as const;

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest('.whatsapp-widget')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <aside
      className={`whatsapp-widget ${isOpen ? 'is-open' : ''}`}
      aria-label="Atendimento pelo WhatsApp"
    >
      <div id={panelId} className="whatsapp-panel" aria-hidden={!isOpen}>
        <div className="whatsapp-panel-header">
          <span className="whatsapp-avatar" aria-hidden="true">
            B
          </span>
          <div className="whatsapp-header-info">
            <strong>{COMPANY.brand}</strong>
            <span>online · Atendimento comercial</span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar atendimento"
          >
            ×
          </button>
        </div>

        <div className="whatsapp-chat-body">
          <span className="whatsapp-chat-date">Hoje</span>

          <div className="whatsapp-message">
            <p>
              Olá! Quer comprar açaí {COMPANY.brand} ou solicitar uma cotação?
              Escolha como podemos te atender:
            </p>
            <time>agora</time>
          </div>

          <div className="whatsapp-choices">
            {WHATSAPP_OPTIONS.map((option) => {
              const Icon = option.icon;
              return (
                <a
                  key={option.id}
                  href={buildWhatsAppUrl(option.message)}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={isOpen ? 0 : -1}
                >
                  <span className="whatsapp-contact-avatar" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span className="whatsapp-choice-text">
                    <strong>{option.title}</strong>
                    <span>{option.subtitle}</span>
                  </span>
                  <span className="whatsapp-send-icon" aria-hidden="true">
                    ›
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <button
        className="whatsapp-trigger"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={
          isOpen
            ? 'Fechar atendimento pelo WhatsApp'
            : 'Abrir atendimento pelo WhatsApp'
        }
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2a9.84 9.84 0 0 0-8.52 14.76L2 22l5.38-1.41A9.96 9.96 0 0 0 12.04 22 9.84 9.84 0 0 0 12.04 2Zm0 18.34a8.27 8.27 0 0 1-4.22-1.16l-.3-.18-3.2.84.85-3.11-.2-.32a8.17 8.17 0 1 1 7.07 3.93Zm4.53-6.12c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.54.12.16 1.73 2.64 4.19 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29Z" />
        </svg>
      </button>
    </aside>
  );
}
