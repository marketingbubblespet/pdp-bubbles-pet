// Validação dos anúncios de aquisição da Care em dezembro (AQ-09 a AQ-20 e vídeos). Sem senha, fora do Google.
// Gerado por brand/campaigns/care-b2c-dezembro/gerar_pagina.py --site no projeto bubbles-gerador-de-ads.
import { ANUNCIOS_CARE_DEZEMBRO_HTML } from '@/lib/anuncios-care-dezembro'
import { comFavicon } from '@/lib/favicon-html'

export async function GET() {
  return new Response(comFavicon(ANUNCIOS_CARE_DEZEMBRO_HTML), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
