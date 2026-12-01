// src/lib/relatorio-distribuidor/2026-11.ts
// Dados do relatório de captação de distribuidores de novembro de 2026 (estrutura padrão).
// Meta: extração de 01/12 ("DIST Analise - 01 a 09", 01/11 a 30/11). O valor gasto, R$ 1.773,70,
// é o mesmo nos relatórios 01, 03, 05, 06 e 07.
// Comercial: "Relatorio_Captacao_Distribuidores_11-2026.docx" (Diretoria Comercial).
// Região: Meta "07 Conjuntos por regiao" e Google "19 Campanhas por estado e mes".
// Anúncios: Meta "06 Anuncios por mes". Google: "DIST Analise - 10/11/13/19" de novembro.
// Arquivos em bubbles-gerador-de-ads/claude-gerador-anuncio/brand/dados/distribuidor/2026-12-01/.
import type { RelatorioDistribuidor } from './tipos'
import { relatorioOutubro2026 } from './2026-10'

export const relatorioNovembro2026: RelatorioDistribuidor = {
  mes: { ano: 2026, mes: 11 },
  periodo: '01/11 a 30/11',

  redes: {
    meta: {
      campanhas: [
        {
          id: 'distribuidor-tradicional',
          nome: 'Distribuidor Tradicional',
          status: { tipo: 'reduzida', texto: 'Ativa, verba menor' },
          investimento: 1773.7,
          impressoes: 41426,
          cliques: 655,
          leads: 88,
          destaque: 'Única campanha com veiculação no mês, com cerca de R$ 60 por dia somando os três conjuntos (R$ 40 no de campeões e R$ 10 em cada teste).',
        },
      ],
      // Export de região: a soma (41.397 + 29 sem estado) bate com as 41.426 impressões.
      impressoesPorUF: {
        SP: 15753, MG: 6117, BA: 2226, RJ: 1894, GO: 1734, PE: 1661, MT: 1594, ES: 1231, AM: 1210, MA: 1156, MS: 1015,
        PB: 882, DF: 789, RO: 714, RN: 665, AL: 616, PI: 515, SE: 505, TO: 378, RR: 287, AC: 264, AP: 191,
      },
    },
    google: {
      campanhas: [
        {
          id: 'pmax-cadastro-distribuidor',
          nome: 'PMax · Cadastro Distribuidor',
          status: { tipo: 'ativa', texto: 'Ativa, R$ 1/dia' },
          investimento: 17.16,
          impressoes: 352,
          cliques: 38,
          leads: 0,
          destaque: 'Segue "Qualificada (limitada)" e sem conversões. Vários títulos e imagens aparecem como limitados. As campanhas de Pesquisa seguem sem anúncios.',
        },
      ],
      impressoesPorUF: { SP: 118, RJ: 77, ES: 62, AL: 41, SE: 29, TO: 13, DF: 9, MG: 2, BA: 1 },
    },
  },

  funilComercial: {
    alcance: null,
    leadsQualificados: null,
    reunioes: null,
    novosDistribuidores: null,
  },
  notaFunil: 'Os leads qualificados por vendedor não vieram no relatório do comercial de novembro.',

  leituraHtml: 'Novembro teve <strong>R$ 1.773,70 de investimento</strong> no Meta, 76% menos que em outubro, e <strong>88 leads</strong>. O custo por lead caiu para <strong>R$ 20,16</strong>, o menor do ano, e <strong>13,4% dos cliques viraram lead</strong> (9,85% em outubro). O volume ficou estável até o dia 22 (20 a 28 leads por semana) e caiu para 9 leads na semana de 23 a 29/11, a semana da Black November. No comercial, foram <strong>10 reuniões e nenhum novo distribuidor</strong>, contra 21 reuniões e 2 aberturas em outubro. A taxa de lead que vira reunião ficou em 11,4%, perto dos meses anteriores: a queda de reuniões acompanhou a queda de leads e a agenda do mês, que coincidiu com a Black November.',

  ufsZeroConhecido: ['SC', 'RS'],
  impressoesNaoAtribuidas: 29,

  criterioRanking: 'Anúncios com pelo menos 3 leads e 1.000 impressões no mês, ordenados por número de leads. O mesmo anúncio em mais de um conjunto, ou duplicado como cópia, é somado.',
  criativos: [
    { nome: 'ad35|img|continuo|CAMP. DISTRIBUIDORES NACIONAL| artes internas', rede: 'meta', formato: 'Imagem', investimento: 1002.71, impressoes: 23460, cliques: 323, leads: 62,
      link: 'https://www.facebook.com/?feed_demo_ad=120245330485470677&h=AQIflXO2RC-MBpsQME-qcN0yg9Y', conjuntos: ['adv+|brasil - campeoes'] },
    { nome: 'ad41|img|continuo|ESTÁTICO 02 - CAMPANHA NOVOS DISTRIBUIDORES', rede: 'meta', formato: 'Imagem', investimento: 301.78, impressoes: 11961, cliques: 104, leads: 12,
      link: 'https://www.facebook.com/?feed_demo_ad=120249469537810677&h=AQKBgJ43eE663s1KN_OmopTDyYs', conjuntos: ['adv+|brasil - ad41 (teste)'] },
    { nome: 'ad41|img|continuo|ESTÁTICO 02 - CAMPANHA NOVOS DISTRIBUIDORES — Cópia', rede: 'meta', formato: 'Imagem', investimento: 66.31, impressoes: 1344, cliques: 32, leads: 7,
      link: 'https://www.facebook.com/?feed_demo_ad=120249668551540677&h=AQIcs3ggzuoVCbueOzAt0v1Kt0Y', conjuntos: ['adv+|brasil - campeoes'] },
    { nome: 'ad22|vid|continuo|VÍDEO 05- TRÁFEGO DISTRIBUIDORES NACIONAL', rede: 'meta', formato: 'Vídeo', investimento: 126.57, impressoes: 1509, cliques: 61, leads: 4,
      link: 'https://www.facebook.com/?feed_demo_ad=120249417462890677&h=AQKovZA1X2kpsLqf64qE481ximQ', conjuntos: ['adv+|brasil - campeoes'] },
  ],

  // Relatório da Diretoria Comercial de novembro. Nenhum fechamento no mês, pela campanha ou
  // por outra origem. Leads qualificados não informados.
  comercial: [
    { nome: 'Cláudio', leadsQualificados: null, reunioes: 3, novosDistribuidores: 0 },
    { nome: 'Guilherme', leadsQualificados: null, reunioes: 1, novosDistribuidores: 0 },
    { nome: 'Paulo', leadsQualificados: null, reunioes: 6, novosDistribuidores: 0 },
  ],
  notaComercial: 'Nenhum novo distribuidor foi aberto em novembro, pela campanha ou por outra origem. Nenhum press kit enviado no mês. De agosto a novembro, foram 85 reuniões e 12 aberturas.',

  timeline: {
    marcos: [
      { dia: 23, rotulo: '23/11 · Início da Black Week da Bubbles' },
    ],
    itens: [
      { nome: 'Distribuidor Tradicional', diaInicio: 1, diaFim: 30, descricao: '01/11 → 30/11 · contínua, com verba menor' },
    ],
  },

  desafios: [
    { titulo: 'Nenhum novo distribuidor no mês', texto: '10 reuniões e nenhuma abertura, o primeiro mês sem fechamento desde agosto. Também não houve envio de press kit.' },
    { titulo: 'Agenda de reuniões pela metade', texto: 'As reuniões com leads da campanha foram de 21 em outubro para 10 em novembro. O mês coincidiu com a Black November.' },
    { titulo: 'Menos investimento, menos leads', texto: 'Com cerca de R$ 60 por dia no Meta, o investimento caiu 76% e os leads, 57%. O custo por lead melhorou, mas o volume não sustenta a meta de 6 novos distribuidores.' },
    { titulo: 'Um anúncio com a maior parte da verba', texto: 'O ad35 levou 57% do investimento do mês e 62 dos 88 leads.' },
    { titulo: 'Google Ads sem escala', texto: 'A PMax Cadastro Distribuidor seguiu com R$ 1 por dia, limitada, e sem conversões. As campanhas de Pesquisa seguem sem anúncios.' },
  ],

  planoAnterior: {
    origem: 'Plano de ação definido no relatório de outubro e o que aconteceu com cada item.',
    itens: [
      { texto: 'Comercial: informar os leads qualificados por vendedor e registrar no CRM o motivo de quem não avança', status: 'nao-implementado', nota: 'Os leads qualificados por vendedor não vieram, e o CRM ainda registra só a etapa do lead, sem motivo de perda.' },
      { texto: 'Comercial: registrar no CRM a data de cadastro de todo lead que fechar', status: 'andamento', nota: 'Não houve fechamento em novembro para conferir.' },
      { texto: 'Google Ads: resolver a política "Declarações não confiáveis", publicar os anúncios das campanhas de Pesquisa e trocar o recurso de WhatsApp reprovado', status: 'nao-implementado', nota: 'A PMax segue limitada e a Pesquisa, sem anúncios. O item foi incorporado à nova estrutura de campanhas, com PMax nova e Pesquisa reconstruída.' },
      { texto: 'Linha Care: subir os anúncios da nova página de captação', status: 'nao-implementado', nota: 'Nenhuma campanha da Linha Care teve investimento em novembro.' },
    ],
  },

  // Rascunho a partir da proposta de campanha: confirmar com o gestor antes de apresentar.
  planoProximo: {
    titulo: 'Plano de ação · Dezembro',
    itens: [
      { texto: 'Produzir a nova estrutura em 7 a 10 dias e enviar para o Ivan validar', subitens: ['Roteiros e gravação dos vídeos', 'Criação das imagens', 'Formulário com perguntas qualificatórias e agendamento da reunião na página'], destaque: true },
      { texto: 'Implementar a conversão offline: todo lead recebe um ID, e lead aprovado, reunião e 1º pedido voltam para o Google e a Meta' },
      { texto: 'Depois da validação, subir as campanhas novas: Meta com R$ 7.000 por mês e Google com R$ 3.000 por mês' },
      { texto: 'Comercial: retomar a agenda de reuniões e responder às dúvidas da proposta abaixo' },
    ],
  },

  paginas: [
    { nome: 'Captação tradicional', url: 'captacao.bubbles.com.br' },
    { nome: 'Linha Care (nova página)', url: 'ofertas.bubbles.com.br/distribuidor-care', selo: 'sem anúncios no mês' },
    { nome: 'Linha Care (A)', url: 'ofertas.bubbles.com.br/care', selo: 'pausada' },
    { nome: 'Linha Care (B)', url: 'ofertas.bubbles.com.br/care-b', selo: 'pausada' },
  ],

  regioesFoco: null,

  relatoriosAnteriores: [],
  anterior: relatorioOutubro2026,
}
