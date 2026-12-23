const BLOCKED_UA_PATTERN =
  /(claudebot|claude-web|claude-user|anthropic-ai|gptbot|chatgpt-user|oai-searchbot|google-extended|perplexitybot|perplexity-user|ccbot|bytespider|amazonbot|applebot-extended|meta-externalagent|meta-externalfetcher|firecrawl|diffbot|mistralai-user|cohere-ai|duckassistbot|youbot|scrapy|ahrefsbot|semrushbot|mj12bot|dataforseobot|petalbot|curl\/|wget\/|python-requests|python-urllib|httpx|aiohttp|axios\/|node-fetch|undici|go-http-client|headlesschrome|playwright|puppeteer|phantomjs|selenium|httrack|webcopier|sitesucker|cyotekwebcopy)/i;

const LEGAL_BLOCK_MESSAGE = [
  '403 Forbidden — Propriedade Intelectual Exclusiva da Covil Works',
  '',
  'Copyright (c) 2026 Covil Works. Todos os direitos reservados (Lei nº 9.610/1998 e Lei nº 9.609/1998).',
  'Este endereço hospeda um protótipo confidencial de apresentação comercial.',
  'Nenhuma licença foi concedida a terceiros ou à marca exibida durante a avaliação.',
  'Acesso, extração automatizada, raspagem ou clonagem via URL pública são proibidos.',
  'O desenvolvimento autorizado ocorre exclusivamente no repositório Git privado oficial da Covil Works.',
].join('\n');

export const config = {
  matcher: ['/((?!robots\\.txt|llms\\.txt).*)'],
};

export default function middleware(request) {
  const userAgent = request.headers.get('user-agent') || '';

  if (!userAgent.trim() || BLOCKED_UA_PATTERN.test(userAgent)) {
    return new Response(LEGAL_BLOCK_MESSAGE, {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag':
          'noindex, nofollow, noarchive, nosnippet, noimageindex, noai, noimageai',
        'TDM-Reservation': '1',
        'Cache-Control': 'no-store',
      },
    });
  }

  return new Response(null, {
    headers: {
      'x-middleware-next': '1',
    },
  });
}
