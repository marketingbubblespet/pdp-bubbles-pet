// Validação da construção do Google Ads de captação de distribuidores (3 campanhas de Pesquisa e 1 PMax).
// Mesmo padrão das páginas de distribuidor: rota que devolve um HTML pronto, fora do Google.
import { GOOGLE_ADS_DISTRIBUIDOR_HTML } from '@/lib/google-ads-distribuidor'
import { comFavicon } from '@/lib/favicon-html'

export async function GET() {
  return new Response(comFavicon(GOOGLE_ADS_DISTRIBUIDOR_HTML), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
