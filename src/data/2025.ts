/**
 * Projetos regionais de 2025: o que foi contratado (plano aprovado) e o que
 * foi entregue, com a prova que existe.
 *
 * Conferido à mão nos arquivos da pasta "Projetos 2025-2026" (pasta 2025 e
 * _DOCUMENTOS GERAIS) em 28/12/2026. Valores: desembolso (94%) dos controles
 * de investimento de 2025 (Cálix) e do painel de projetos 2025 (Escala).
 *
 * Escopo, como em 2026: só os projetos fechados com veículos da região. Ficam
 * de fora as campanhas e os projetos nacionais (Metrópoles, Exame, Veja,
 * portais nacionais, Summit Estadão, Brasil 61, Anuário da Agricultura
 * Familiar e Amazônia para Sempre, da Globo).
 *
 * Como cada prova foi contada:
 *   - controle de execução da agência (painel de controle 2025, plano com a
 *     coluna EXECUÇÃO marcada) = informado: é a agência dizendo que rodou;
 *   - relatório do veículo com páginas publicadas = comprovado; números de
 *     rádio, TV e portal do mesmo relatório = informado (são do projeto
 *     inteiro, com vários patrocinadores);
 *   - Kallas: as fotos de abril de 2026 (comprovações da Capital de Giro,
 *     pp. 35-37) são do saldo deste projeto rodando em 2026 e contam como um
 *     mês de Belém digital e de Cuiabá;
 *   - Escala: o "Relatório de entregas 2025-2026" (compilado enviado pela
 *     Escala em 28/12/2026) repete as quantidades do plano, sem prints nem
 *     medição = informado. Bonificação sem número de entrega = sem registro.
 *     Valores dos itens: plano (Liberal, Nazaré, LibTalks, SBT) ou pedidos de
 *     inserção do controle consolidado, quando o plano não separa o custo
 *     (Horizonte, Banzeiro).
 */
import type { Levantamento } from './projetos'

export const levantamento2025: Levantamento = {
  ano: 2025,
  /** arquivo mais recente usado (relatório de entregas da Escala) */
  dadosAte: '2026-12-28',
  levantadoEm: '2026-12-28T12:00:00-03:00',
  periodo: 'Abril de 2025 a julho de 2026',
  notaNumeros:
    'Patrocínios e projetos com veículos do Pará e do Amazonas, mais aeroportos em outros sete estados da Amazônia Legal. Fora da região, só a JCDecaux em Brasília (R$ 1,1 milhão).',
  notaMeios: 'Mídia exterior junta mobiliário urbano e aeroportos.',
  /**
   * Mídia exterior, Pará pela Cálix, o Grupo Liberal (o projeto anual sozinho,
   * no cartão largo), os dois projetos de TV da COP30 e, por fim, Banzeiro e
   * Nazaré.
   */
  ordem: [
    ['jcdecaux-25', 'kallas-25'],
    ['diario-25', 'roma-25'],
    ['liberal-25'],
    ['libtalks-25', 'horizonte-25'],
    ['sbt-25', 'record-25'],
    ['banzeiro-25', 'nazare-25'],
  ],
  projetos: [
    // ------------------------------------------------ mídia exterior (Cálix)
    {
      id: 'jcdecaux-25',
      nome: 'JCDecaux',
      nomeControle: 'Mobiliário Urbano 2025 – JCDecaux',
      agencia: 'Cálix',
      praca: 'Belém e Brasília',
      periodo: 'mai/25 a jan/26',
      valor: 2569057.85,
      itens: [
        { rotulo: 'Belém · MUPIs estáticos', meio: 'ooh', valor: 663264, plano: 'até 48 faces, 35 semanas', entregue: 'tudo', situacao: 'informado', fonte: 'controle' },
        { rotulo: 'Belém · MUPIs digitais', meio: 'ooh', valor: 771044.4, plano: '15 telas, 24 semanas', entregue: 'tudo', situacao: 'informado', fonte: 'controle' },
        { rotulo: 'Brasília · abrigos digitais', meio: 'ooh', valor: 687628.8, plano: 'abrigos de ônibus, 33 semanas', entregue: 'tudo', situacao: 'informado', fonte: 'controle' },
        { rotulo: 'Aeroporto de Brasília', meio: 'ooh', valor: 447120.55, plano: 'esteira de bagagem, 8 meses', entregue: 'tudo', situacao: 'informado', fonte: 'controle' },
      ],
      texto:
        'Mobiliário urbano em Belém e, fora da região, abrigos de ônibus e o aeroporto de Brasília, de maio de 2025 a janeiro de 2026. A Cálix marcou tudo como executado, com 35,5 milhões de impactos estimados, mas não mandou foto nem relatório do veículo.',
      ouSeja: '*Ou seja,* o maior projeto do ano não tem prova de que foi ao ar, e 44% dele ficou fora da região.',
    },
    {
      id: 'kallas-25',
      nome: 'Aeroportos · Kallas',
      nomeControle: 'Aeroportos Amazônia Legal 2025',
      agencia: 'Cálix',
      praca: '10 aeroportos',
      periodo: 'jun/25 a jul/26',
      valor: 1760278.75,
      itens: [
        {
          rotulo: 'Belém · telas digitais',
          meio: 'ooh',
          valor: 866814.08,
          plano: '3 formatos, 12 meses',
          entregue: 'foto só de abril/26',
          situacao: 'parcial',
          parcial: { valor: 72234.51, tipo: 'comprovado' },
          fonte: 'foto',
        },
        {
          rotulo: 'Cuiabá · vídeo wall',
          meio: 'ooh',
          valor: 84600,
          plano: '12 meses',
          entregue: 'foto só de abril/26',
          situacao: 'parcial',
          parcial: { valor: 7050, tipo: 'comprovado' },
          fonte: 'foto',
        },
        { rotulo: 'Manaus', meio: 'ooh', valor: 256620, plano: '2 painéis, 12 meses', entregue: 'sem foto', situacao: 'sem' },
        { rotulo: 'Outras 7 cidades', meio: 'ooh', valor: 371112, plano: '1 formato em cada, 12 meses', entregue: 'sem foto', situacao: 'sem' },
        { rotulo: 'Belém · estáticos', meio: 'ooh', valor: 147410.42, plano: 'portas e painel do check-in', entregue: 'sem foto', situacao: 'sem' },
      ],
      texto:
        'Mídia em 10 aeroportos da Amazônia Legal, em ciclos mensais a partir de junho de 2025. A agência informou saldo de R$ 681 mil, que passou a rodar em 2026. As fotos que existem, de abril de 2026, mostram Belém e Cuiabá com a peça da Capital de Giro.',
      ouSeja: '*Ou seja,* nenhum mês de 2025 tem prova de entrega; só um mês do saldo, em duas cidades, tem foto.',
    },

    // ---------------------------------------------------------- Pará (Cálix)
    {
      id: 'diario-25',
      nome: 'Projeto anual Diário do Pará',
      nomeControle: 'Projeto Anual Diário do Pará 2025',
      agencia: 'Cálix',
      praca: 'Belém',
      periodo: 'mai/25 a jan/26',
      valor: 1505450.4,
      itens: [
        // Sustentabilidade (5 páginas), Tecnologias Sustentáveis (12 rodapés), Varejo
        // Sustentável (1), Círio (1) e Pará que Orgulha (2): os relatórios do grupo
        { rotulo: 'Jornal · 5 projetos com relatório', meio: 'jornal', valor: 621424.14, plano: '21 anúncios', entregue: 'páginas no relatório do veículo', situacao: 'comprovado', fonte: 'veiculo' },
        // Personalizado, Agropará, Anuário do Pará, Belém 410 anos, DOL Notícias e 9
        // páginas avulsas. O painel da agência dá as 60 inserções, com 5 rodapés
        // pendentes (R$ 10.716,06 cada, preço do rodapé no plano)
        {
          rotulo: 'Jornal · outros 6 projetos e páginas',
          meio: 'jornal',
          valor: 900041.63,
          plano: '39 anúncios',
          entregue: '34; 5 pendentes',
          situacao: 'parcial',
          parcial: { valor: 846461.35, tipo: 'informado' },
          fonte: 'controle',
        },
        { rotulo: 'Rádios e RBATV', meio: 'radio', valor: 0, plano: '5.595 spots e 2.285 VTs (bônus)', entregue: 'contagem do veículo em 4 projetos', situacao: 'informado', fonte: 'veiculo' },
        { rotulo: 'DOL, site e redes', meio: 'internet', valor: 0, plano: 'banners, logos e posts (bônus)', entregue: '3,6 mi de impressões em banners', situacao: 'informado', fonte: 'veiculo' },
      ],
      meios: 'Jornal, rádio, TV e internet',
      texto:
        'Cota anual no Grupo RBA: 60 anúncios pagos no jornal, em 11 projetos e cadernos, com rádio, TV, portal e redes de bonificação. Os relatórios do veículo dão a mesma contagem de rádio e TV para todas as emissoras e somam todos os patrocinadores de cada projeto.',
      ouSeja: '*Ou seja,* dos 60 anúncios pagos, 21 têm comprovante; o resto, a agência diz que saiu, menos cinco rodapés ainda pendentes.',
    },
    {
      id: 'roma-25',
      nome: 'Grupo Roma',
      nomeControle: 'Projetos Grupo Roma – Rádio e Internet',
      agencia: 'Cálix',
      praca: 'Belém',
      periodo: 'jun/25 a mar/26',
      valor: 175151.04,
      itens: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 122921.35, plano: '2.849 spots de 30"', entregue: 'sem checking', situacao: 'sem' },
        {
          rotulo: 'Portal Roma News',
          meio: 'internet',
          valor: 54093,
          plano: '365 diárias de banner',
          entregue: '18 diárias, 30.817 impressões',
          situacao: 'parcial',
          parcial: { valor: 2667.62, tipo: 'comprovado' },
          fonte: 'medicao',
        },
        { rotulo: 'Bônus do portal e da rádio', meio: 'internet', valor: 0, plano: 'matérias, entrevistas e posts', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'Spots na Roma FM e banners no portal Roma News, de junho de 2025 a março de 2026. O portal tem medição de 14 a 31 de outubro, com 93% das impressões contratadas para o período. A rádio não tem checking.',
      ouSeja: '*Ou seja,* do portal há prova de duas semanas e meia; da rádio, dois terços do valor, nenhuma.',
    },
    // ---------------------------------------------------- Grupo Liberal (Escala)
    {
      id: 'liberal-25',
      nome: 'Projetos Grupo Liberal',
      nomeControle: 'Projetos Grupo Liberal 2025 (COP30 e Círio)',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'abr a nov/25',
      valor: 1153460.58,
      itens: [
        { rotulo: 'Jornal O Liberal', meio: 'jornal', valor: 734977.3, plano: '14 anúncios e 6 de bônus', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Jornal Amazônia', meio: 'jornal', valor: 278618.96, plano: '13 páginas duplas e 5 de bônus', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 95623.2, plano: '4 mi de impressões e 24 diárias', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádios Liberal FM e Liberal Mais', meio: 'radio', valor: 44241.12, plano: '396 spots de 30"', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Vídeos e posts no portal', meio: 'internet', valor: 0, plano: '72 diárias (bônus)', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
      ],
      texto:
        'COP30 e Círio no Grupo Liberal: jornais O Liberal e Amazônia, rádios e portal, de abril a novembro de 2025. A Escala dá tudo como entregue até novembro, mas o painel de janeiro de 2026 ainda tinha R$ 441 mil pendentes, e o jornal desse saldo foi pedido para janeiro e março de 2026.',
      ouSeja: '*Ou seja,* a agência diz que tudo saiu, mas não mandou nenhuma página publicada, e as datas dos próprios documentos não batem.',
      nota:
        'Pendente no painel de janeiro: 4 páginas no O Liberal, 7 páginas duplas no Amazônia, 12 posts, 12 stories e 5 conteúdos de marca. O relatório fala em 36 anúncios; são 38 (a soma do plano deixa de fora os 2 do Amazônia no Círio). O checking de outubro só tinha 4 anúncios realizados.',
    },
    {
      id: 'libtalks-25',
      nome: 'LibTalks',
      nomeControle: 'Projeto LibTalks',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'out/25 a jan/26',
      valor: 170207.02,
      itens: [
        { rotulo: 'Jornal O Liberal', meio: 'jornal', valor: 135477.03, plano: '2 páginas e 2 quartos de página', entregue: '4, de nov/25 a jan/26', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 34729.99, plano: '1,65 mi de impressões', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Evento, lives e redes', meio: 'internet', valor: 0, plano: 'lives, cortes, convites e posts (bônus)', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'Patrocínio do LibTalks, evento de entrevistas do Grupo Liberal, com anúncios no jornal e banners no portal. Segundo a Escala, os anúncios saíram de novembro de 2025 a janeiro de 2026, depois do fim do plano, em 30 de novembro.',
      ouSeja: '*Ou seja,* a agência informa a mídia paga inteira; do evento e das redes, que vieram de bônus, não há nenhum registro.',
    },
    {
      id: 'horizonte-25',
      nome: 'Horizonte Amazônia',
      nomeControle: 'Projeto Horizonte Amazônia – TV Liberal',
      agencia: 'Escala',
      praca: 'Belém e interior do Pará',
      periodo: 'out a nov/25',
      valor: 49927.16,
      itens: [
        { rotulo: 'TV Liberal · 7 cidades', meio: 'tv', valor: 44906.79, plano: '266 inserções em 5 sábados', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'G1 Pará', meio: 'internet', valor: 4671.8, plano: '231.510 impressões', entregue: 'tudo e 255 cliques', situacao: 'informado', fonte: 'relatorio' },
      ],
      texto:
        'Série Horizonte Amazônia na TV Liberal, em cinco sábados, com chamadas em Belém e em seis cidades do interior, e banners e vídeos no G1 Pará. O relatório da Escala repete as quantidades do plano.',
      ouSeja: '*Ou seja,* a agência informa que tudo foi ao ar; não há comprovante da emissora nem medição do portal.',
    },

    // ------------------------------------------------------ COP30 na TV (Escala)
    {
      id: 'sbt-25',
      nome: 'SBT Amazônia na COP30',
      nomeControle: 'Projeto SBT Amazônia na COP30',
      agencia: 'Escala',
      praca: 'Belém e Manaus',
      periodo: 'out a nov/25',
      valor: 940000,
      itens: [
        { rotulo: 'TV SBT', meio: 'tv', valor: 584998.66, plano: '1.012 chamadas e 40 comerciais', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal Norte', meio: 'internet', valor: 281365.5, plano: '51 diárias de 2 banners', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádio Norte FM', meio: 'radio', valor: 73635.84, plano: '1.020 chamadas de 5"', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Merchandising e entrevistas', meio: 'tv', valor: 0, plano: 'sem quantidade (bônus)', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'Cobertura da COP30 no Grupo Norte, de 10 de outubro a 30 de novembro: chamadas e comerciais na TV SBT, chamadas na rádio Norte FM, em rede, e banners no Portal Norte. O merchandising prometido na defesa de mídia não tem quantidade.',
      ouSeja: '*Ou seja,* TV, rádio e portal foram ao ar segundo a agência; nada disso tem comprovante do veículo.',
    },
    {
      id: 'record-25',
      nome: 'Record COP30',
      nomeControle: 'Projeto COP 30 Record',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'nov/25',
      valor: 188077.82,
      itens: [
        { rotulo: 'Record TV Belém', meio: 'tv', valor: 188077.82, plano: '92 inserções e 30 merchandisings', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'R7 Pará e YouTube', meio: 'internet', valor: 0, plano: '150 mil impressões (bônus)', entregue: 'tudo e 88 cliques', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Redes e lives', meio: 'internet', valor: 0, plano: '1,8 mi de impactos estimados (bônus)', entregue: 'a mesma estimativa', situacao: 'informado', fonte: 'relatorio' },
      ],
      texto:
        'Cobertura da COP30 na Record TV Belém, com assinaturas, inserções no Fala Pará, no Balanço Geral e no Cidade Alerta e merchandising ao vivo, de 10 a 30 de novembro. Portal, YouTube e redes vieram de bonificação.',
      ouSeja: '*Ou seja,* o relatório da Escala repete o plano e diz que tudo foi ao ar, sem comprovante da emissora.',
    },

    // ------------------------------------------------------------ outros (Escala)
    {
      id: 'banzeiro-25',
      nome: 'Banzeiro da Esperança',
      nomeControle: 'Projeto Banzeiro da Esperança – Rede Amazônica',
      agencia: 'Escala',
      praca: 'Região Norte',
      periodo: 'nov/25',
      valor: 299999.99,
      itens: [
        { rotulo: 'TV Amazon Sat', meio: 'tv', valor: 275734.89, plano: '8 programas de 45 min e 16 vinhetas', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal Amazônia', meio: 'internet', valor: 19762.69, plano: '19 diárias, 4 formatos', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádio CBN Belém', meio: 'radio', valor: 4502.41, plano: '250 chamadas de 5"', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Redes da Rede Amazônica', meio: 'internet', valor: 0, plano: '800 mil impactos estimados (bônus)', entregue: 'só a estimativa', situacao: 'sem' },
      ],
      texto:
        'Programa Banzeiro da Esperança na Amazon Sat, em oito episódios, com chamadas na CBN Belém e banners no Portal Amazônia, em novembro, durante a COP30. A TV é 92% do valor.',
      ouSeja: '*Ou seja,* a agência informa que tudo foi ao ar; das redes, que vieram de bônus, só existe a estimativa do plano.',
    },
    {
      id: 'nazare-25',
      nome: 'Fundação Nazaré · Círio',
      nomeControle: 'Projeto Fundação Nazaré 2025',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'set a out/25',
      valor: 70000,
      itens: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.51, plano: '135 comerciais e 180 chamadas', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.22, plano: '135 spots e 180 chamadas', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, plano: '44 diárias de banner', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
      ],
      texto:
        'Cobertura do Círio na Rede Nazaré, de 18 de setembro a 31 de outubro. Os comerciais de 30 segundos da TV e da rádio aparecem como realizados no checking de outubro; as chamadas e o banner, só no relatório da Escala.',
      ouSeja: '*Ou seja,* segundo a agência, tudo foi ao ar; a emissora não mandou comprovante.',
    },
  ],
}
