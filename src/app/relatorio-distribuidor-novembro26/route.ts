// Relatório de captação de distribuidores de novembro de 2026, na estrutura padrão (9 seções),
// com a proposta da nova estrutura de campanhas no fim.
// HTML montado em src/lib/relatorio-distribuidor/paginas-v3.ts.
import { comFavicon } from '@/lib/favicon-html'
import { paginaNovembro2026, respostaRelatorio } from '@/lib/relatorio-distribuidor/paginas-v3'

export async function GET() {
  return respostaRelatorio(comFavicon(paginaNovembro2026()))
}
