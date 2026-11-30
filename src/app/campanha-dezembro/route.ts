// Validação das imagens da campanha de dezembro (Outlet Bubbles), no padrão da validação da Black Week. Sem senha, fora do Google.
// Gerado por campanhas-do-mes/2026-12_outlet/gerar_pagina.py --site no projeto bubbles-gerador-de-ads.
import { CAMPANHA_DEZEMBRO_HTML } from '@/lib/campanha-dezembro'
import { comFavicon } from '@/lib/favicon-html'

export async function GET() {
  return new Response(comFavicon(CAMPANHA_DEZEMBRO_HTML), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
