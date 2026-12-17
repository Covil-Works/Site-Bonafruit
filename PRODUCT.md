# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite (deploy target: Vercel)

## Users

- **Compradores B2B nacionais e internacionais:** distribuidores de alimentos, redes de supermercados, atacadistas, indústrias de produtos naturais/orgânicos e setor de food service (sorveterias, cafeterias, restaurantes e franquias) avaliando a Bonafruit como fornecedora de polpas, sorbets e insumos de açaí.
- **Cliente avaliador (Bonafruit Ltda):** diretoria/equipe comercial avaliando este protótipo institucional antes da aprovação final da proposta comercial.

## Product Purpose

Apresentar um protótipo de Site Institucional multipágina para a **Bonafruit** (Inhangapi/PA), substituindo o site atual (`bonafruit.com.br`) com foco em credibilidade industrial, clareza comercial, SEO por página e conversão direta via WhatsApp e formulário de cotação.

## Positioning

Produtora verticalizada de açaí na Amazônia paraense (Inhangapi/PA) desde 2005/2010 — do plantio próprio e colheita controlada à pasteurização, envase e exportação global com certificações orgânicas e de segurança alimentar (Produto Orgânico Brasil, USDA Organic, IBD, FDA, EU Organic) e representação comercial internacional pela GoldenPlan International.

## Operating Context

- **5 páginas principais + páginas individuais de produto:**
  1. `Home`: destaques, linhas de produtos, prévia da linha do tempo de produção, diferenciais, certificações, nutrientes do açaí, exportação e CTA de cotação.
  2. `Sobre nós`: história (2005 agronegócio e reflorestamento; 2010 foco no açaí), missão, visão, valores, linha do tempo do processo de fabricação (Colheita, Lavagem, Despolpação, Pasteurização, Resfriamento, Envase).
  3. `Produtos` + detalhe individual: catálogo com filtro por linha (`Polpa` e `Sorbet`, além de referência a açaí em pó 100% puro RWD/FD na cotação) e página individual de cada produto.
  4. `Exportação`: mercados atendidos, públicos B2B, logística, certificações internacionais e contatos da representante oficial (GoldenPlan International).
  5. `Contato`: formulário de cotação, WhatsApp direto, e-mail oficial, mapa da fábrica na Rodovia PA-420, 16434, Inhangapi – PA (CEP 68.770-000), redes sociais (`@bonafruit_oficial`).
- **Correções obrigatórias sobre o site atual:** remover texto residual `"Edit Template"`, corrigir erros de ortografia (`"Açai"` -> `"Açaí"`, `"nosos"` -> `"nossos"`, `"IGREDIENTES"` -> `"INGREDIENTES"`, `"esabilizante"` -> `"estabilizante"`), corrigir descrições copiadas incorretamente nos sorbets de Guaraná/Banana/Tradicional, adicionar botão flutuante e CTAs de WhatsApp, destacar Instagram no cabeçalho e rodapé, e incluir mapa de localização da fábrica.
- **Restrição explícita do protótipo:** sem animações pesadas ou complexas por enquanto — manter apenas transições leves e limpas.

## Capabilities and Constraints

- **Modo:** Protótipo de apresentação ao cliente em português (Base Institucional + prévia da linha do tempo de produção).
- **Formulário de cotação:** funcional em nível de protótipo (validação, feedback visual e opção de envio direto para WhatsApp/e-mail sem backend proprietário).
- **Ativos reais:** utilizar exclusivamente logotipo, fotos de fábrica, embalagens de produtos e selos de certificação baixados de `bonafruit.com.br` (`scraped-assets/images/`).

## Brand Commitments

- **Nome oficial:** Bona Fruit / Bonafruit Ltda (CNPJ: 23.338.552/0001-00, CNAE A-0133-4/01).
- **Slogan original:** *"O Verdadeiro Sabor da Amazônia"*.
- **Endereço:** Rodovia PA-420, 16434, Inhangapi – PA, CEP 68.770-000.
- **Contatos reais:**
  - Geral / WhatsApp fábrica: `+55 91 98312-1400`
  - E-mail oficial: `contato@bonafruit.com.br`
  - Instagram: `@bonafruit_oficial` (`https://www.instagram.com/bonafruit_oficial/`)
  - Representante Comercial Oficial (GoldenPlan International): Brasil `+55 41 4141-0043` (`sales@goldenplantrading.com`) | Internacional `+1(705)230-8829` (`compliance@goldenplantrading.com`).

## Evidence on Hand

- Proposta comercial: `docs/Proposta Comercial - Novo Site Bonafruit (v2).pdf`
- Páginas e textos originais: `scraped-assets/pages/` e `scraped-assets/scrape_summary.json`
- Logotipo: `scraped-assets/images/logo_bona_transparente.png`
- Fotos reais: `fabrica_bona.png`, `acaitigela.png`, `1.png` (linha completa), `exportacao_bona.png`
- Embalagens de produtos: `polpa3.png`, `polpinha3.png`, `bolde3.png`, `tambor3.png`, `tradicional3.png`, `SORBERTMORANGO2.png`, `SORBETBANANA2.png`, `SORBETGUARANA2.png`, `SORBET-CAIXA2.png`, `acai_banana.png`, `acai_guarana.png`, `acai_morango.png`
- Selos de certificação: `2.png` (Orgânico Brasil), `3.png` (USDA Organic), `4.png` (IBD), `5.png` (FDA), `6.png` (EU Organic), `goldenplan.jpeg`.
- **Ausências conhecidas (não fabricar):** não inventar depoimentos de clientes, métricas de toneladas/ano não informadas ou tabelas nutricionais ausentes.

## Product Principles

1. **Credibilidade industrial antes de adorno:** compradores B2B e importadores precisam ver origem amazônica, controle de processo e certificações internacionais logo nos primeiros blocos.
2. **Hierarquia clara de conversão:** cada página e cada produto conduz naturalmente para cotação (WhatsApp direto ou formulário) sem ruído visual.
3. **Respeito ao ativo real:** embalagens, selos e foto da fábrica são protagonistas — nada de ilustrações genéricas ou textos inventados onde há dado oficial.
4. **Navegação institucional real:** arquitetura multipágina limpa com rotas dedicadas e SEO por página.
