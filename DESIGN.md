# Design System — Bonafruit

## Direction & World

- **Conceito:** Dossiê Técnico de Indústria Exportadora Amazônica (`seed: deb97d00`).
- **Tom:** Industrial, confiável e direto, sem adornos genéricos ou kickers decorativos acima de títulos.

## Palette & Surfaces

- **Fundo mineral (`--bg-page`):** `#FAF7F2`
- **Superfície elevada (`--bg-surface`):** `#FFFFFF`
- **Superfície secundária (`--bg-surface-muted`):** `#F2ECE2`
- **Açaí profundo (`--bg-acai-deep`):** `#240B33` (hero, banners internos, seção exportação e rodapé)
- **Roxo institucional (`--bg-acai`):** `#36134B`
- **Texto principal (`--text-primary`):** `#1A1122`
- **Texto secundário (`--text-secondary`):** `#4E4259`
- **Acento folha-da-palmeira (`--accent-leaf`):** `#266B2B`
- **Acento ouro-colheita (`--accent-gold`):** `#D9A404`
- **Acento WhatsApp (`--accent-whatsapp`):** `#188642`

## Typography

- **Display (`--font-display`):** `Bricolage Grotesque` (weights 500–800, tracking `-0.025em`)
- **Corpo e UI (`--font-sans`):** `Work Sans` (weights 400–700, medida `68ch`)
- **Especificações e dados (`--font-mono`):** `JetBrains Mono` (CNPJs, CNAE, etapas `01–06`, tags de linha)

## Layout & Elevation

- **Container máximo:** `1200px` com padding fluido `clamp(1.25rem, 4vw, 2.5rem)`.
- **Elevação:** Declarada uma única vez — borda `1px solid var(--border-subtle)` nos painéis e cards; sombra apenas no botão flutuante de WhatsApp.
- **Raios:** `8px` em botões/inputs, `12px` em cards de produto e linhas de processo, `16px` em painéis principais e frames de mídia.

## Browser Surfaces

- `::selection` em `#36134B` com texto `#FAF7F2`.
- `:focus-visible` em `2px solid #D9A404` com offset `3px`.
- Scrollbar customizada na paleta mineral/açaí e `tabular-nums` em métricas e pesos.
