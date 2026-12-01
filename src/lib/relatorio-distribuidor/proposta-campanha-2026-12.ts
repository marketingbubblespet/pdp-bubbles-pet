// src/lib/relatorio-distribuidor/proposta-campanha-2026-12.ts
// Proposta da nova estrutura de campanhas (dezembro de 2026 em diante), apresentada no fim do
// relatório de novembro. Gerada a partir de
// bubbles-gerador-de-ads/claude-gerador-anuncio/brand/campaigns/entregas/2026-12_distribuidor_proposta-nova-campanha.html
// (classes com prefixo pp- e CSS restrito a .proposta, para não colidir com o relatório).
// Plano completo: entregas/2026-12_distribuidor_plano-de-midia.md no mesmo projeto.
import type { PropostaCampanha } from './render-v3'

export const PROPOSTA_CAMPANHA_DEZ26: PropostaCampanha = {
  titulo: 'Proposta · Nova estrutura de campanhas a partir de dezembro',
  html: `<p class="pp-intro">Menos cadastros, mais distribuidores de rua. A campanha passa a buscar a distribuidora com equipe de vendas, e deixa de contar como lead quem só vende pela internet. <span class="pp-rascunho">Proposta para validação · projeções são hipótese</span></p>
<div class="pp-section">
<div class="pp-grade pp-g4">
<div class="pp-card pp-kpi pp-meta"><div class="pp-rot">Meta Ads</div><div class="pp-num">R$ 7.000</div><div class="pp-obs">por mês · 2 campanhas</div></div>
<div class="pp-card pp-kpi pp-google"><div class="pp-rot">Google Ads</div><div class="pp-num">R$ 3.000</div><div class="pp-obs">por mês · PMax nova + Pesquisa</div></div>
<div class="pp-card pp-kpi"><div class="pp-rot">Dezembro</div><div class="pp-num">Teste</div><div class="pp-obs">de criativos e da estrutura</div></div>
<div class="pp-card pp-kpi pp-bom"><div class="pp-rot">Janeiro</div><div class="pp-num">Escala</div><div class="pp-obs">no que venceu em dezembro</div></div>
</div>
</div>
<div class="pp-section">
<span class="pp-olho">Por que mudar</span>
<h4 class=\"pp-h2\">O investimento subiu e os fechamentos caíram</h4>
<p class="pp-sub">De agosto a novembro, no Meta: 670 leads, 85 reuniões e 12 novos distribuidores, 8 deles em agosto.</p>
<div class="pp-grade pp-g3">
<div class="pp-card pp-kpi pp-ruim"><div class="pp-rot">Novos distribuidores por mês</div><div class="pp-num">8 → 2 → 2 → 0</div><div class="pp-obs">de agosto a novembro</div></div>
<div class="pp-card pp-kpi pp-ruim"><div class="pp-rot">Leads que viram reunião</div><div class="pp-num">13%</div><div class="pp-obs">85 reuniões para 670 leads</div></div>
<div class="pp-card pp-kpi pp-ruim"><div class="pp-rot">Verba em um anúncio só</div><div class="pp-num">57%</div><div class="pp-obs">do gasto de novembro (65% em outubro)</div></div>
</div>
</div>
<div class="pp-section">
<span class="pp-olho">O que muda</span>
<h4 class=\"pp-h2\">De cadastro barato para lead qualificado</h4>
<p class="pp-sub">Os estudos dessas melhorias no filtro de leads estão em desenvolvimento pelo marketing. A nova estrutura será enviada para o Ivan aprovar.</p>
<div class="pp-cab-troca"><span>Hoje</span><span></span><span>Novo</span></div>
<div class="pp-troca"><div class="pp-antes">Conta como lead quem declara ter R$ 10 mil</div><div class="pp-seta">→</div><div class="pp-depois">Conta como lead quem passa nas perguntas qualificatórias</div></div>
<div class="pp-troca"><div class="pp-antes">Lojista de marketplace entra igual ao distribuidor</div><div class="pp-seta">→</div><div class="pp-depois">E-commerce é desviado: política da Bubbles desde dezembro</div></div>
<div class="pp-troca"><div class="pp-antes">O vendedor faz a triagem por telefone</div><div class="pp-seta">→</div><div class="pp-depois">O lead chega com nota A ou B e fila ordenada</div></div>
<div class="pp-troca"><div class="pp-antes">O lead espera o vendedor ligar</div><div class="pp-seta">→</div><div class="pp-depois">O lead agenda a reunião na hora (a validar com o Ivan)</div></div>
<div class="pp-troca"><div class="pp-antes">1 anúncio com mais da metade da verba</div><div class="pp-seta">→</div><div class="pp-depois">9 conceitos, e o anúncio já diz para quem é</div></div>
<div class="pp-troca"><div class="pp-antes">Google parado, com PMax restrita</div><div class="pp-seta">→</div><div class="pp-depois">PMax nova e Pesquisa no ar</div></div>
<div class="pp-troca"><div class="pp-antes">Meta e Google só sabem quem se cadastrou</div><div class="pp-seta">→</div><div class="pp-depois">Meta e Google sabem quem virou reunião e cliente</div></div>
</div>
<div class="pp-section">
<span class="pp-olho">Como funciona</span>
<h4 class=\"pp-h2\">O caminho do lead, do anúncio ao primeiro pedido</h4>
<div class="pp-fluxo">
<div class="pp-passo"><h5 class="pp-h3">Anúncio</h5><p>Fala com a distribuidora que tem CNPJ e equipe de rua. Metade das peças cita o pedido inicial a partir de R$ 10 mil.</p></div>
<div class="pp-passo"><h5 class="pp-h3">Página</h5><p>Logo no início diz para quem é e para quem não é. Sai o simulador de retorno, entram prova e perguntas frequentes.</p></div>
<div class="pp-passo pp-novo"><span class="pp-tag-novo">Novo</span><h5 class="pp-h3">Formulário com perguntas qualificatórias</h5><p>Perfil da empresa, canal de venda, equipe e lojas atendidas, região, faixa de investimento e aceite da política sem marketplace.</p></div>
<div class="pp-passo pp-novo"><span class="pp-tag-novo">A validar</span><h5 class="pp-h3">Agendamento</h5><p>O lead qualificado escolhe dia e horário da reunião com o vendedor da região. Etapa a validar com o Ivan.</p></div>
<div class="pp-passo"><h5 class="pp-h3">Reunião e 1º pedido</h5><p>Margem, exclusividade e condições são apresentadas pelo vendedor, com os números da região.</p></div>
</div>
<div class="pp-grade pp-g3 pp-destinos">
<div class="pp-destino pp-ok"><h5 class="pp-h3">Qualificado</h5><p>Distribuidora ou atacado com CNPJ ativo, venda para lojistas e R$ 10 mil ou mais. Vai para a Sellum com nota A ou B e conta como lead.</p></div>
<div class="pp-destino pp-talvez"><h5 class="pp-h3">Em análise</h5><p>Passa no CNPJ e no investimento, mas ainda não atua no pet. Vai para uma fila separada e não conta como lead.</p></div>
<div class="pp-destino pp-nao"><h5 class="pp-h3">Desviado</h5><p>Só vende online, não tem CNPJ ou não tem o investimento. Pet shop e banho e tosa seguem para a loja profissional.</p></div>
</div>
<div class="pp-volta"><b>Vamos implementar o sistema de conversão offline.</b> Todo lead recebe um ID no cadastro. Quando o comercial aprova o lead, faz a reunião ou fecha o 1º pedido, esse ID volta para o Google e para a Meta, que passam a reconhecer aquele lead como qualificado. Com isso as plataformas procuram gente parecida com quem comprou, e não com quem só se cadastrou.</div>
</div>
<div class="pp-section">
<div class="pp-canal-cab"><h4 class=\"pp-h2\">Meta Ads</h4><span class="pp-selo pp-meta">R$ 7.000 por mês · cerca de R$ 233 por dia</span></div>
<div class="pp-barra"><span style="flex:215;background:#3B5BDB">Brasil · R$ 6.450</span><span style="flex:18;background:#A5B4FC;color:#1e2a78">Rmkt</span></div>
<div class="pp-grade pp-g2">
<div class="pp-card pp-campanha pp-meta"><h5 class="pp-h3">Brasil</h5><code>[GX] [Conv] [Lead Qualificado] [Distribuidor] Brasil</code><div class="pp-verba">R$ 215 <small>por dia</small></div>
<ul class="pp-lista"><li>Brasil inteiro, público amplo, 25 anos ou mais</li><li>Um conjunto só, com os 9 conceitos de anúncio</li><li>Os estados sem distribuidor ganham anúncio com o nome do estado, dentro desta campanha</li><li>Excluídos: quem já é lead ou cliente e quem foi desviado</li></ul></div>
<div class="pp-card pp-campanha pp-meta"><h5 class="pp-h3">Remarketing</h5><code>[GX] [Conv] [Remarketing] [Distribuidor]</code><div class="pp-verba">R$ 18 <small>por dia · R$ 540 por mês</small></div>
<ul class="pp-lista"><li>Quem visitou a página ou abriu o formulário e não enviou</li><li>Depoimento de distribuidor e convite para a reunião</li><li>Verba pequena de propósito: o público é de cerca de 2.000 pessoas por mês</li></ul></div>
</div>
<p class="pp-nota">As duas otimizam para o lead qualificado. São duas campanhas, e não três, porque a Meta aprende melhor com cerca de 25 conversões por semana por campanha, e a projeção é de 9 a 16 na conta inteira. Mesmo assim a campanha Brasil vai rodar abaixo desse número: é um risco assumido.</p>
<h5 class="pp-h3" style="margin-top:20px">9 conceitos de anúncio na largada</h5>
<p class="pp-sub">As temáticas e os ganchos ainda estão em estudo. A lista abaixo é o ponto de partida.</p>
<div class="pp-grade pp-g3">
<div class="pp-criativo"><span class="pp-tipo pp-reuso">Reuso</span><div><b>Mapa do Brasil, "Estamos selecionando distribuidores"</b><small>O campeão atual, agora com a faixa de requisito</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-reuso">Reuso</span><div><b>"Sua distribuição precisa de mais do que um produto"</b><small>Estático com qualidade acima da média</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-reuso">Reuso</span><div><b>"Toda grande parceria começa com um primeiro pedido"</b><small>O vídeo que mais gerou leads, com novo começo e corte quadrado</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-gravar">Gravar</span><div><b>Como funciona ser distribuidor, em 40 segundos</b><small>Vendedor do comercial, no armazém</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-gravar">Gravar</span><div><b>"Não é para todo mundo"</b><small>Diretoria comercial explica os requisitos</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-gravar">Gravar</span><div><b>Depoimento de distribuidor atual</b><small>Com um dos parceiros que já deram depoimento</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-gravar">Gravar</span><div><b>Bastidor da expedição</b><small>Pedido saindo, gravado no celular</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-arte">Arte</span><div><b>O que você recebe</b><small>Material de PDV, treinamento e marketing</small></div></div>
<div class="pp-criativo"><span class="pp-tipo pp-arte">Arte</span><div><b>"Procuramos distribuidor em [estado]"</b><small>Uma versão por estado foco</small></div></div>
</div>
<p class="pp-nota">"Vagas limitadas por região" continua no Meta como gatilho de conversão. Na largada também entra o vídeo do comercial que já existe, para ter uma pessoa falando desde o primeiro dia. A cada 3 semanas entram 2 a 3 conceitos novos. Um anúncio só sai depois de 7 dias e R$ 250 de gasto sem lead qualificado.</p>
</div>
<div class="pp-section">
<div class="pp-canal-cab"><h4 class=\"pp-h2\">Google Ads</h4><span class="pp-selo pp-google">R$ 3.000 por mês · cerca de R$ 100 por dia</span></div>
<div class="pp-barra"><span style="flex:80;background:#0F9D58">PMax · R$ 2.400</span><span style="flex:20;background:#7BC9A0;color:#0b4a2b">Pesquisa · R$ 600</span></div>
<div class="pp-grade pp-g2">
<div class="pp-card pp-campanha pp-google"><h5 class="pp-h3">Performance Max (nova)</h5><code>CAPTACAO_PMAX_DISTRIBUIDOR_BR</code><div class="pp-verba">R$ 80 <small>por dia</small></div>
<ul class="pp-lista"><li>Aparece no YouTube, Gmail, Discover e na Pesquisa</li><li>Criada do zero: a anterior ficou restrita por política</li><li>Texto sem promessa de margem, retorno ou garantia</li><li>Público de partida: donos de distribuidora e gente do trade pet</li><li>15 imagens e 4 vídeos, com cortes dos anúncios que já funcionaram no Meta</li></ul></div>
<div class="pp-card pp-campanha pp-google"><h5 class="pp-h3">Pesquisa (3 campanhas)</h5><code>CAPTACAO_SEARCH_CANAL_PET · CONQUISTA · MARCA</code><div class="pp-verba">R$ 20 <small>por dia, somadas</small></div>
<ul class="pp-lista"><li><b>Canal pet (R$ 12):</b> quem busca "distribuidor de produtos pet" ou representação</li><li><b>Conquista (R$ 5):</b> quem busca ser distribuidor de marca concorrente</li><li><b>Marca (R$ 3):</b> quem busca "distribuidor bubbles"</li><li>O volume de busca é baixo (cerca de 10 buscas por mês para "quero ser distribuidor pet"), mas é quem procura com intenção. Os R$ 20 por dia garantem presença o dia todo</li></ul></div>
</div>
<p class="pp-nota">A PMax leva 80% da verba porque é ela que alcança o dono de distribuidora que não está buscando. O lance automático do Google trabalha melhor com 1 conversão por dia; com R$ 80 por dia a projeção é de 16 a 22 leads por mês, abaixo disso. É um risco assumido. As 6 semanas de avaliação contam a partir de 05/01. O que a Pesquisa não gastar nos primeiros 30 dias pode ser passado para a PMax.</p>
</div>
<div class="pp-section">
<span class="pp-olho">Comportamento esperado</span>
<h4 class=\"pp-h2\">O que vai acontecer com os números</h4>
<div class="pp-tempo">
<div class="pp-fase"><span class="pp-quando">7 a 10 dias</span><h5 class="pp-h3">Produção</h5><p>Roteiros, ajustes no site, criação das imagens e gravação dos vídeos.</p></div>
<div class="pp-fase"><span class="pp-quando">Em seguida</span><h5 class="pp-h3">Validação e largada</h5><p>O material vai para o Ivan validar. Aprovado, sobem as campanhas novas e a conversão offline.</p></div>
<div class="pp-fase"><span class="pp-quando">Até 04/01</span><h5 class="pp-h3">Teste em andamento</h5><p>Dezembro testa criativos e estrutura. No recesso, só sinais de clique e de formulário são lidos.</p></div>
<div class="pp-fase pp-escala"><span class="pp-quando">A partir de 05/01</span><h5 class="pp-h3">Escala</h5><p>Verba concentrada no que venceu, com aumento de no máximo 20% por vez.</p></div>
</div>
<div class="pp-aviso" style="margin-top:12px"><b>Prazo de produção:</b> os roteiros, os ajustes no site, a criação das imagens e a gravação levam de 7 a 10 dias para ficar prontos. Tudo será enviado para o Ivan validar antes de ir ao ar.</div>
<div class="pp-card" style="margin-top:12px">
<div class="pp-tabela-wrap"><table>
<thead><tr><th>Indicador</th><th class="pp-n">Média de agosto a novembro</th><th class="pp-n">Esperado a partir de janeiro</th><th>Como ler</th></tr></thead>
<tbody>
<tr><td>Leads por mês</td><td class="pp-n">168</td><td class="pp-n">50 a 95</td><td>Cai de propósito: só entra quem passa nos filtros</td></tr>
<tr><td>Custo por lead</td><td class="pp-n">R$ 31</td><td class="pp-n">R$ 105 a R$ 200</td><td>Sobe, porque o lead é outro</td></tr>
<tr><td>Leads que viram reunião</td><td class="pp-n">13%</td><td class="pp-n">25% a 40%</td><td>O número que mostra se o filtro funcionou</td></tr>
<tr><td>Custo por reunião</td><td class="pp-n">R$ 246</td><td class="pp-n">até R$ 400</td><td>Passa a ser a régua da campanha</td></tr>
<tr><td>Novos distribuidores</td><td class="pp-n">3</td><td class="pp-n">4 a 5</td><td>Meta da casa: 6</td></tr>
</tbody>
</table></div>
</div>
<p class="pp-nota">A média de agosto a novembro soma o investimento do Meta (R$ 20.909,59), os leads (670), as reuniões (85) e os novos distribuidores (12) dos quatro meses. Nas primeiras semanas da estrutura nova o relatório vai mostrar menos leads e custo por lead maior: é o comportamento esperado, não uma piora.</p>
</div>
<div class="pp-section">
<span class="pp-olho">Projeção</span>
<h4 class=\"pp-h2\">Três cenários com R$ 10 mil por mês</h4>
<div class="pp-grade pp-g2">
<div class="pp-card"><h5 class="pp-h3">Meta · R$ 7.000</h5>
<div class="pp-tabela-wrap"><table><thead><tr><th>Cenário</th><th class="pp-n">Custo por lead qualificado</th><th class="pp-n">Leads</th></tr></thead>
<tbody><tr><td>Conservador</td><td class="pp-n">R$ 190</td><td class="pp-n">37</td></tr><tr class="pp-base"><td>Base</td><td class="pp-n">R$ 127</td><td class="pp-n">55</td></tr><tr><td>Otimista</td><td class="pp-n">R$ 103</td><td class="pp-n">68</td></tr></tbody></table></div></div>
<div class="pp-card"><h5 class="pp-h3">Google · R$ 3.000</h5>
<div class="pp-tabela-wrap"><table><thead><tr><th>Cenário</th><th class="pp-n">Custo por lead qualificado</th><th class="pp-n">Leads</th></tr></thead>
<tbody><tr><td>Conservador</td><td class="pp-n">R$ 230</td><td class="pp-n">13</td></tr><tr class="pp-base"><td>Base</td><td class="pp-n">R$ 150</td><td class="pp-n">20</td></tr><tr><td>Otimista</td><td class="pp-n">R$ 110</td><td class="pp-n">27</td></tr></tbody></table></div></div>
</div>
<div class="pp-card" style="margin-top:12px"><h5 class="pp-h3">Funil somando os dois canais</h5>
<div class="pp-tabela-wrap"><table>
<thead><tr><th>Cenário</th><th class="pp-n">Leads qualificados</th><th class="pp-n">Reuniões</th><th class="pp-n">Novos distribuidores</th><th class="pp-n">Primeiros pedidos</th></tr></thead>
<tbody>
<tr><td>Conservador</td><td class="pp-n">50</td><td class="pp-n">12</td><td class="pp-n">1 a 2</td><td class="pp-n">R$ 22 mil</td></tr>
<tr class="pp-base"><td>Base</td><td class="pp-n">75</td><td class="pp-n">25</td><td class="pp-n">4 a 5</td><td class="pp-n">R$ 67 mil</td></tr>
<tr><td>Otimista</td><td class="pp-n">95</td><td class="pp-n">38</td><td class="pp-n">8</td><td class="pp-n">R$ 119 mil</td></tr>
</tbody>
</table></div>
</div>
<p class="pp-nota">Hipótese de trabalho. Nunca houve medição de lead qualificado, e o Google nunca rodou com verba nesta conta. O pedido médio de R$ 14,9 mil (12 aberturas de agosto a outubro) inclui um pedido de R$ 40,3 mil; sem ele, o cenário base fica em cerca de R$ 57 mil. A projeção é refeita em janeiro com o dado de dezembro.</p>
</div>
<div class="pp-section">
<span class="pp-olho">O que muda no dia a dia do comercial</span>
<h4 class=\"pp-h2\">Menos triagem por telefone, mais reunião</h4>
<div class="pp-grade pp-g3">
<div class="pp-card"><h5 class="pp-h3">O lead chega com nota</h5><p>Cada lead vem com as respostas das perguntas qualificatórias e uma nota A ou B. A fila já abre ordenada por prioridade.</p></div>
<div class="pp-card"><h5 class="pp-h3">A reunião já vem marcada</h5><p>O lead qualificado escolhe dia e horário na página. O primeiro contato deixa de depender de ligação. Etapa a validar com o Ivan.</p></div>
<div class="pp-card"><h5 class="pp-h3">Uma planilha por semana</h5><p>Lead aprovado, reunião realizada e 1º pedido. É essa informação que ensina a Meta e o Google a trazer leads melhores.</p></div>
</div>
</div>
<div class="pp-section">
<span class="pp-olho">Para alinhar com o comercial</span>
<h4 class=\"pp-h2\">Dúvidas que precisamos responder juntos</h4>
<p class="pp-sub">As respostas entram no formulário, na página e nos anúncios. Sem elas, a campanha sobe com informação que pode estar errada.</p>
<div class="pp-grupo-duvidas"><h5 class="pp-h3">Região e exclusividade</h5>
<ol class="pp-duvidas">
<li data-n="1">Quais estados e cidades já têm distribuidor e não devem receber anúncio?<small>Hoje sabemos de Uberlândia, Goiânia e Dourados.</small></li>
<li data-n="2">O Sul continua fora da campanha?<small>Foi excluído em agosto, mas houve fechamento em Santa Catarina.</small></li>
<li data-n="3">Qual é a regra de exclusividade por região?<small>Um distribuidor por cidade, por região, por carteira?</small></li>
<li data-n="4">Podemos anunciar "vagas limitadas por região"?<small>Só usamos se a regra existir de fato.</small></li>
</ol>
</div>
<div class="pp-grupo-duvidas"><h5 class="pp-h3">O que podemos afirmar no anúncio e na página</h5>
<ol class="pp-duvidas">
<li data-n="5">Quantos parceiros ativos temos hoje?<small>A página atual diz "+150 parceiros" em um ponto e "+50 distribuidores" em outro.</small></li>
<li data-n="6">O pedido inicial continua em R$ 10 mil? Existe pedido mínimo de reposição?</li>
<li data-n="7">Podemos afirmar: material de PDV gratuito, expedição em 5 dias úteis, política de preço mínimo e treinamento contínuo?</li>
<li data-n="8">O que responder a "vocês vendem direto para o meu cliente?"<small>A Bubbles vende para o groomer pela loja online, e o distribuidor vai perguntar.</small></li>
</ol>
</div>
<div class="pp-grupo-duvidas"><h5 class="pp-h3">Quem é o lead bom</h5>
<ol class="pp-duvidas">
<li data-n="9">Quais perguntas vocês fazem na primeira conversa para saber se o lead serve?<small>Elas entram no formulário como perguntas qualificatórias.</small></li>
<li data-n="10">Representante comercial com empresa e R$ 10 mil interessa?</li>
<li data-n="11">E a empresa de outro ramo que ainda não atua no pet?</li>
<li data-n="12">Quais são os motivos mais comuns de um lead não avançar?<small>Hoje o CRM não registra o motivo de perda.</small></li>
</ol>
</div>
<div class="pp-grupo-duvidas"><h5 class="pp-h3">Atendimento e rotina</h5>
<ol class="pp-duvidas">
<li data-n="13">Como os leads devem ser divididos entre os vendedores?<small>Por região, por ordem de chegada, por nota?</small></li>
<li data-n="14">O lead pode agendar a reunião direto na agenda de vocês?<small>Com qual ferramenta e em quais horários?</small></li>
<li data-n="15">Quem fica responsável pelo primeiro atendimento do lead: um membro fixo da equipe, ou os leads são distribuídos entre todos?</li>
<li data-n="16">Quais são as datas do recesso de fim de ano?</li>
</ol>
</div>
<div class="pp-grupo-duvidas"><h5 class="pp-h3">Material para os anúncios</h5>
<ol class="pp-duvidas">
<li data-n="17">Quais distribuidores atuais topam gravar um depoimento em vídeo?</li>
<li data-n="18">Podemos contar com toda a equipe comercial para gravar os vídeos explicando como funciona ser distribuidor?</li>
</ol>
</div>
</div>
<div class="pp-section">
<span class="pp-olho">Do lado do marketing</span>
<h4 class=\"pp-h2\">O que resolvemos antes de subir</h4>
<div class="pp-grade pp-g2">
<div class="pp-card"><h5 class="pp-h3">Formulário e página novos no ar</h5><p>Com as perguntas qualificatórias e o agendamento da reunião.</p></div>
<div class="pp-card"><h5 class="pp-h3">Produção validada</h5><p>Roteiros, imagens e vídeos prontos em 7 a 10 dias e enviados para o Ivan validar.</p></div>
</div>
<p class="pp-nota">Base do desenho: resultados de agosto a outubro (Meta, Google e relatório do comercial), estudo de busca de setembro e conferência contra as boas práticas de Google e Meta usadas no projeto.</p>
</div>`,
  css: `.proposta { --meta: #3B5BDB; --meta-bg: #EEF2FF; --google: #0F9D58; --google-bg: #E9F7EF; }
.proposta .pp-olho { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--rosa-accent); }
.proposta .pp-h2 { font-size: 1.25rem; margin: 4px 0 6px; font-weight: 600; }
.proposta .pp-h3 { font-size: 1rem; margin: 0 0 6px; font-weight: 600; }
.proposta p { margin: 0 0 10px; color: var(--texto); }
.proposta .pp-sub { max-width: 720px; }
.proposta .pp-rascunho { display: inline-block; margin-top: 8px; font-size: 0.78rem; font-weight: 500; color: var(--atencao-fg); background: var(--atencao-bg); border: 1px solid var(--atencao-borda); border-radius: 999px; padding: 4px 12px; }
.proposta .pp-section { margin-top: 36px; }
.proposta .pp-card { background: var(--card); border: 1px solid var(--borda); border-radius: 14px; padding: 16px 18px; }
.proposta .pp-grade { display: grid; gap: 12px; }
.proposta .pp-g4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.proposta .pp-g3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.proposta .pp-g2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.proposta .pp-kpi .pp-rot { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--texto); }
.proposta .pp-kpi .pp-num { font-size: 1.55rem; font-weight: 700; line-height: 1.2; margin: 4px 0 2px; }
.proposta .pp-kpi .pp-obs { font-size: 0.8rem; color: var(--texto); }
.proposta .pp-kpi.pp-ruim { border-left: 4px solid var(--ruim-fg); }
.proposta .pp-kpi.pp-bom { border-left: 4px solid var(--bom-fg); }
.proposta .pp-kpi.pp-meta { border-left: 4px solid var(--meta); }
.proposta .pp-kpi.pp-google { border-left: 4px solid var(--google); }
.proposta /* Antes e depois */
  .pp-troca { display: grid; grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); gap: 8px; align-items: stretch; margin-bottom: 8px; }
.proposta .pp-troca > div { border-radius: 10px; padding: 10px 14px; font-size: 0.88rem; }
.proposta .pp-troca .pp-antes { background: var(--ruim-bg); border: 1px solid var(--ruim-borda); color: var(--ruim-fg); }
.proposta .pp-troca .pp-depois { background: var(--bom-bg); border: 1px solid var(--bom-borda); color: var(--bom-fg); font-weight: 500; }
.proposta .pp-troca .pp-seta { display: flex; align-items: center; justify-content: center; color: var(--texto); padding: 0; }
.proposta .pp-cab-troca { display: grid; grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); gap: 8px; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--texto); margin-bottom: 6px; }
.proposta /* Fluxo */
  .pp-fluxo { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; counter-reset: passo; }
.proposta .pp-passo { position: relative; background: var(--card); border: 1px solid var(--borda); border-radius: 14px; padding: 14px; }
.proposta .pp-passo::before { counter-increment: passo; content: counter(passo); display: flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; background: var(--rosa-accent); color: #fff; font-size: 0.8rem; font-weight: 600; margin-bottom: 8px; }
.proposta .pp-passo .pp-h3 { font-size: 0.92rem; }
.proposta .pp-passo p { font-size: 0.82rem; margin: 0; }
.proposta .pp-passo.pp-novo { border-color: var(--rosa-accent); background: var(--rosa-fundo); }
.proposta .pp-tag-novo { display: inline-block; font-size: 0.66rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--rosa-accent); border: 1px solid var(--rosa-accent); border-radius: 999px; padding: 1px 8px; margin-bottom: 6px; }
.proposta .pp-destinos { margin-top: 12px; }
.proposta .pp-destino { border-radius: 14px; padding: 14px 16px; border: 1px solid; }
.proposta .pp-destino .pp-h3 { font-size: 0.95rem; }
.proposta .pp-destino p { font-size: 0.84rem; margin: 0; color: inherit; opacity: 0.9; }
.proposta .pp-destino.pp-ok { background: var(--bom-bg); border-color: var(--bom-borda); color: var(--bom-fg); }
.proposta .pp-destino.pp-talvez { background: var(--atencao-bg); border-color: var(--atencao-borda); color: var(--atencao-fg); }
.proposta .pp-destino.pp-nao { background: var(--ruim-bg); border-color: var(--ruim-borda); color: var(--ruim-fg); }
.proposta .pp-volta { margin-top: 12px; border: 1px dashed var(--rosa-accent); border-radius: 14px; padding: 12px 16px; background: var(--rosa-fundo); font-size: 0.88rem; color: var(--preto); }
.proposta /* Canais */
  .pp-canal-cab { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px; margin-bottom: 10px; }
.proposta .pp-selo { font-size: 0.74rem; font-weight: 600; border-radius: 999px; padding: 3px 12px; }
.proposta .pp-selo.pp-meta { color: var(--meta); background: var(--meta-bg); }
.proposta .pp-selo.pp-google { color: var(--google); background: var(--google-bg); }
.proposta .pp-barra { display: flex; height: 30px; border-radius: 8px; overflow: hidden; margin: 6px 0 14px; font-size: 0.72rem; font-weight: 600; color: #fff; }
.proposta .pp-barra span { display: flex; align-items: center; justify-content: center; white-space: nowrap; overflow: hidden; padding: 0 6px; }
.proposta .pp-barra span:last-child { min-width: max-content; }
.proposta .pp-campanha { border-top: 4px solid var(--borda); }
.proposta .pp-campanha.pp-meta { border-top-color: var(--meta); }
.proposta .pp-campanha.pp-google { border-top-color: var(--google); }
.proposta .pp-campanha .pp-verba { font-size: 1.2rem; font-weight: 700; margin: 2px 0 2px; }
.proposta .pp-campanha .pp-verba small { font-size: 0.78rem; font-weight: 500; color: var(--texto); }
.proposta .pp-campanha code { font-family: ui-monospace, Consolas, monospace; font-size: 0.72rem; color: var(--texto); word-break: break-word; display: block; margin-bottom: 8px; }
.proposta ul.pp-lista { margin: 8px 0 0; padding-left: 18px; color: var(--texto); font-size: 0.86rem; }
.proposta ul.pp-lista li { margin-bottom: 4px; }
.proposta /* Criativos */
  .pp-criativo { display: flex; gap: 10px; align-items: flex-start; background: var(--card); border: 1px solid var(--borda); border-radius: 12px; padding: 10px 12px; font-size: 0.85rem; }
.proposta .pp-criativo b { display: block; color: var(--preto); font-weight: 600; }
.proposta .pp-criativo span.pp-tipo { flex: none; font-size: 0.66rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; border-radius: 6px; padding: 3px 7px; margin-top: 2px; }
.proposta .pp-tipo.pp-reuso { background: var(--bom-bg); color: var(--bom-fg); }
.proposta .pp-tipo.pp-gravar { background: var(--atencao-bg); color: var(--atencao-fg); }
.proposta .pp-tipo.pp-arte { background: var(--rosa-fundo); color: var(--rosa-accent); }
.proposta .pp-criativo small { color: var(--texto); }
.proposta /* Linha do tempo */
  .pp-tempo { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.proposta .pp-fase { background: var(--card); border: 1px solid var(--borda); border-radius: 14px; padding: 14px; border-top: 4px solid var(--rosa); }
.proposta .pp-fase.pp-escala { border-top-color: var(--bom-fg); }
.proposta .pp-fase .pp-quando { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--rosa-accent); }
.proposta .pp-fase.pp-escala .pp-quando { color: var(--bom-fg); }
.proposta .pp-fase p { font-size: 0.84rem; margin: 4px 0 0; }
.proposta table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
.proposta th { text-align: left; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--texto); padding: 8px 10px; border-bottom: 1px solid var(--borda); white-space: nowrap; }
.proposta td { padding: 9px 10px; border-bottom: 1px solid var(--borda); vertical-align: top; }
.proposta tr:last-child td { border-bottom: 0; }
.proposta td.pp-n { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.proposta th.pp-n { text-align: right; }
.proposta tr.pp-base td { background: var(--rosa-fundo); font-weight: 600; }
.proposta .pp-tabela-wrap { overflow-x: auto; }
.proposta .pp-nota { font-size: 0.8rem; color: var(--texto); margin-top: 8px; }
.proposta .pp-aviso { background: var(--atencao-bg); border: 1px solid var(--atencao-borda); color: var(--atencao-fg); border-radius: 12px; padding: 12px 16px; font-size: 0.88rem; }
.proposta .pp-aviso b { color: inherit; }
.proposta /* Dúvidas para o comercial */
  .pp-grupo-duvidas { margin-top: 14px; }
.proposta .pp-grupo-duvidas .pp-h3 { font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--rosa-accent); margin-bottom: 8px; }
.proposta ol.pp-duvidas { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; counter-reset: none; }
.proposta ol.pp-duvidas li { background: var(--card); border: 1px solid var(--borda); border-radius: 12px; padding: 12px 14px 12px 46px; position: relative; font-size: 0.9rem; color: var(--preto); }
.proposta ol.pp-duvidas li::before { content: attr(data-n); position: absolute; left: 12px; top: 12px; width: 24px; height: 24px; border-radius: 50%; background: var(--rosa-fundo); color: var(--rosa-accent); font-size: 0.74rem; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.proposta ol.pp-duvidas li small { display: block; color: var(--texto); font-size: 0.8rem; margin-top: 3px; }
@media (max-width: 620px) {
.proposta ol.pp-duvidas { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 900px) {
.proposta .pp-g4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.proposta .pp-g3 { grid-template-columns: minmax(0, 1fr); }
.proposta .pp-fluxo { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.proposta .pp-tempo { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
.proposta .pp-g2 { grid-template-columns: minmax(0, 1fr); }
.proposta .pp-fluxo, .proposta .pp-tempo { grid-template-columns: minmax(0, 1fr); }
.proposta .pp-troca, .proposta .pp-cab-troca { grid-template-columns: minmax(0, 1fr); }
.proposta .pp-troca .pp-seta { transform: rotate(90deg); height: 18px; }
.proposta .pp-cab-troca span:nth-child(2), .proposta .pp-cab-troca span:nth-child(3) { display: none; }
.proposta .pp-barra { font-size: 0.64rem; }
}
@media print {
.proposta .pp-section { break-inside: avoid; }
}
.proposta { margin-top: 8px; }
.proposta .pp-intro { color: var(--texto); max-width: 760px; }
.proposta .pp-rascunho { display: inline-block; margin-left: 6px; font-size: 0.74rem; }
.proposta h4.pp-h2 { font-size: 1.1rem; font-weight: 600; margin: 4px 0 6px; color: var(--preto); }
.proposta h5.pp-h3 { font-size: 0.95rem; font-weight: 600; margin: 0 0 6px; color: var(--preto); }
.proposta .pp-section { margin-top: 28px; }
`,
}
