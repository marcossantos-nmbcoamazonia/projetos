/**
 * Projetos regionais de 2026: o que foi contratado, o que foi entregue, a
 * visibilidade que trouxe para o banco e a recomendação.
 *
 * Os números foram conferidos à mão nos arquivos da pasta "Projetos 2025-2026"
 * (planos, books e relatórios recebidos até 28/12/2026). Para atualizar, edite
 * este arquivo; o deck recalcula o resto.
 *
 * Decisões do usuário:
 *   - (28/12) o relatório do DOL (442.363 impressões) é da Proposta Diário do
 *     Pará (Escala), não do Projeto Diário do Pará (Cálix); o Climate
 *     Protection Fórum não entra; entram a Proposta O Liberal, a Fundação
 *     Nazaré 2026 e o Carnaval Amazônico;
 *   - (29/12) tudo o que não está em execução foi faturado e está entregue.
 *     Na internet, a entrega mostra os números da medição ou do relatório.
 *     Em execução: o Roma (até 31/12), o Projeto JCDecaux e o Kallas do 2º
 *     semestre (até 31/01/2027). Todos saem
 *     recomendados; os pontos de ajuste ficam no insight, sem apontar o dedo;
 *   - (29/12) entra o Projeto JCDecaux: comprado para o Círio, veiculou, e o
 *     bônus de novembro foi passado para o Fim de Ano (22 a 28/12 e 5 a
 *     11/01), por isso segue em execução. A campanha Fim de Ano · Manifesto
 *     ganha seção própria depois dos projetos, fora dos totais (`campanhas`);
 *   - (29/12) entram o Kallas do 2º semestre (plano de 19/08/2026) e a
 *     Proposta Legacy, que antes estavam só na planilha: o usuário esperava
 *     vê-los no deck.
 *
 * Custo × mediana (custo.ts): as quantidades estão em `medidas`. No Ultra OOH
 * os dois planos não batem, e fica a linha da Capital de Giro (11% do valor).
 * A Gol é comparada só com aeroportos. Medição dos portais (AdServer): O
 * Liberal, 7.897.900 impressões de 14/05 a 30/09; a única medição do Roma News
 * é de abril, de outra compra, e não entra.
 */
import type { Levantamento } from './projetos'

export const levantamento2026: Levantamento = {
  ano: 2026,
  /** arquivo mais recente usado (relatório de entregas 2025-2026 da Escala) */
  dadosAte: '2026-12-28',
  levantadoEm: '2026-12-29T12:00:00-03:00',
  periodo: 'Fevereiro de 2026 a janeiro de 2027',
  notaNumeros:
    'Patrocínios e propostas com mídia nos nove estados da Amazônia Legal, de fevereiro de 2026 a janeiro de 2027. Fora da região, só as telas da Eletromídia em São Paulo (R$ 16 mil). A campanha Fim de Ano · Manifesto tem seção própria e fica fora destes números.',
  notaMeios: 'Mídia exterior inclui painéis de LED, mobiliário urbano e aeroportos.',
  /**
   * Mídia exterior (os painéis de LED juntos, e os dois aeroportos lado a
   * lado, comparáveis entre si), os dois Diário do Pará lado a lado (para não
   * confundir um com o outro), os portais de Belém (O Liberal e Roma),
   * Parintins, os dois do Círio e, por fim, o Carnaval e o Projeto JCDecaux,
   * que leva à seção da campanha Fim de Ano.
   */
  ordem: [
    ['ultra', 'legacy'],
    ['jcdecaux', 'eletromidia'],
    ['gol', 'kallas-2s'],
    ['projeto-diario', 'proposta-diario'],
    ['proposta-liberal', 'roma'],
    ['norte-bumbas', 'rede-amazonica'],
    ['regionais-cirio', 'nazare-26'],
    ['carnaval-26', 'jcdecaux-cirio'],
  ],
  projetos: [
    // ------------------------------------------------ mídia exterior (Cálix)
    {
      id: 'ultra',
      nome: 'Ultra OOH',
      nomeControle: 'Proposta Ultra OOH (Belém)',
      agencia: 'Cálix',
      grupo: 'UltraOOH',
      campanha: 'Capital de Giro',
      praca: 'Belém',
      periodo: 'abr a ago',
      valor: 299999.37,
      itens: [
        { rotulo: 'Painéis de LED', meio: 'ooh', valor: 299999.37, plano: '5 painéis, 1 semana por mês, 4 meses' },
      ],
      visibilidade: 'Cinco painéis de LED nas ruas de Belém, uma semana por mês, de abril a agosto.',
      insight:
        'Painéis de LED com preço por inserção bem abaixo da média dos fornecedores. Ponto de ajuste: nos books, três dos cinco painéis aparecem em endereços diferentes dos do plano.',
      recomendacao: 'recomendado',
      medidas: [
        // linha do plano da Capital de Giro (a mesma do deck Mídias contratadas). O plano
        // do projeto dá 7.200 inserções para R$ 299.999 (R$ 41,67 cada), conta que não fecha
        // com a da Capital de Giro: sem uma quantidade confiável, fica só esta linha (11%)
        { rotulo: 'Painéis de LED', meio: 'ooh', valor: 34163.36, unidade: 'insercoes', quantidade: 32400, origem: 'plano da Capital de Giro' },
      ],
    },
    {
      id: 'jcdecaux',
      nome: 'JC Decaux',
      nomeControle: 'Proposta JC Decaux (BLM/SP)',
      agencia: 'Cálix',
      grupo: 'JCDecaux',
      campanha: 'Capital de Giro',
      praca: 'Belém',
      periodo: 'abr a jun',
      valor: 283416.26,
      itens: [
        { rotulo: 'Mobiliário urbano', meio: 'ooh', valor: 283416.26, plano: '18 faces estáticas e 11 digitais, 3 meses' },
      ],
      visibilidade: '29 faces de mobiliário urbano em Belém, com 16 milhões de impactos estimados de abril a junho.',
      insight:
        'Circuito de mobiliário urbano em Belém com custo por mil impactos na mediana dos fornecedores de rua: alcance amplo por um preço de mercado.',
      recomendacao: 'recomendado',
      medidas: [
        // fluxo estimado do plano do projeto (29 faces)
        { rotulo: 'Mobiliário urbano', meio: 'ooh', valor: 283416.26, unidade: 'impactos', quantidade: 16058270, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'eletromidia',
      nome: 'Eletromídia',
      nomeControle: 'Proposta Eletromídia (BLM/SP)',
      agencia: 'Cálix',
      grupo: 'Eletromídia',
      campanha: 'Capital de Giro',
      praca: 'Belém e São Paulo',
      periodo: 'abr a jul',
      valor: 281985.54,
      itens: [
        { rotulo: 'Belém · painéis de LED', meio: 'ooh', valor: 265697.82, plano: '4 painéis de rua, abril a julho' },
        { rotulo: 'São Paulo · telas', meio: 'ooh', valor: 16287.72, plano: 'telas em 5 prédios comerciais' },
      ],
      visibilidade: 'Quatro painéis de LED nas ruas de Belém e telas em cinco prédios comerciais de São Paulo: 9,6 milhões de impactos estimados.',
      insight:
        'Painéis de LED em pontos de rua de Belém, com custo por mil impactos acima da mediana, mas dentro da faixa do mercado. Numa renovação, vale negociar o preço.',
      recomendacao: 'recomendado',
      medidas: [
        // fluxo estimado do plano: 8.051.547 em Belém + 1.501.595 em São Paulo
        { rotulo: 'Painéis e telas', meio: 'ooh', valor: 281985.54, unidade: 'impactos', quantidade: 9553142, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'gol',
      nome: 'Gol Mídia',
      nomeControle: 'Proposta Gol Mídia (Amaz. Legal)',
      agencia: 'Cálix',
      grupo: 'Gol Mídia',
      campanha: 'Capital de Giro e Custeio Agrícola',
      praca: 'Cuiabá, Carajás e Marabá',
      periodo: 'abr a mai',
      valor: 258315.94,
      itens: [
        { rotulo: 'Cuiabá (MT)', meio: 'ooh', valor: 60328.56, plano: 'telas da sala VIP, 6 semanas' },
        { rotulo: 'Carajás (PA)', meio: 'ooh', valor: 98719.46, plano: '3 painéis estáticos, 6 semanas' },
        { rotulo: 'Marabá (PA)', meio: 'ooh', valor: 99267.92, plano: '3 painéis estáticos, 6 semanas' },
      ],
      visibilidade: 'Telas na sala VIP de Cuiabá e seis painéis nos aeroportos de Carajás e Marabá, com fluxo estimado de 104 mil passageiros em seis semanas.',
      insight:
        'Presença nos aeroportos das regiões do agronegócio, onde circula o público do Custeio Agrícola. Comparada só com outros aeroportos, a Gol tem custo por passageiro na faixa da mediana.',
      recomendacao: 'recomendado',
      medidas: [
        // fluxo estimado no período, por aeroporto: Cuiabá 24.924, Carajás 34.800 e Marabá
        // 43.800 (o total do plano, 115.524, inclui os 12.000 de Altamira, que saiu)
        { rotulo: 'Aeroportos', meio: 'ooh', valor: 258315.94, unidade: 'impactos', quantidade: 103524, grupo: 'aeroporto', origem: 'plano de mídia' },
      ],
    },

    // ------------------------------------- incluído em 29/12/2026 (Legacy)
    // Comparativo de mídia exterior 2026 da Escala (plano): 10 painéis de LED,
    // cada um com 1 mês + 15 dias. Por praça: Manaus R$ 84.444,79 (3 painéis),
    // Palmas R$ 56.985,76 (2), Porto Velho R$ 51.147,45 (2), Boa Vista
    // R$ 25.630,94, Rio Branco R$ 24.944,40 e Macapá R$ 24.607,85. Impactos:
    // relatório do veículo (88.320.000, o mesmo do deck Mídias contratadas).
    {
      id: 'legacy',
      nome: 'Legacy',
      nomeControle: 'Proposta Legacy',
      agencia: 'Escala',
      grupo: 'Legacy',
      campanha: 'Custeio Agrícola',
      praca: '6 capitais',
      periodo: 'mar a jun',
      valor: 267761.19,
      itens: [
        { rotulo: 'Manaus', meio: 'ooh', valor: 84444.79, plano: '3 painéis de LED, 45 dias' },
        { rotulo: 'Palmas e Porto Velho', meio: 'ooh', valor: 108133.21, plano: '4 painéis de LED, 45 dias' },
        { rotulo: 'Boa Vista, Rio Branco e Macapá', meio: 'ooh', valor: 75183.19, plano: '3 painéis de LED, 45 dias' },
      ],
      visibilidade: '10 painéis de LED em seis capitais da região, 45 dias cada, entre março e junho, com 88,3 milhões de impactos.',
      insight:
        'Painéis de LED em seis capitais fora do Pará levaram o Custeio Agrícola a mais estados da região, com muito alcance por um preço baixo.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'Painéis de LED', meio: 'ooh', valor: 267761.19, unidade: 'impactos', quantidade: 88320000, origem: 'relatório do veículo' },
      ],
    },

    // --------------------------------- incluído em 29/12/2026 (Kallas 2º semestre)
    // Plano de mídia do projeto, versão 2 (19/08/2026, Escala): 9 peças em 7
    // aeroportos, as mesmas nos seis meses, R$ 49.473,68 por mês (desembolso).
    // Passageiros para o custo: fluxo mensal do plano somando as peças
    // (1.735.699; 1.071.147 contando cada aeroporto uma vez) × 6 meses, a mesma
    // conta do Kallas 2025. O pacote sai a R$ 296.842,05 contra R$ 994.322,95
    // das mesmas peças a preço avulso. De novembro a janeiro as peças levam o
    // Fim de Ano · Manifesto (o plano da Escala lista R$ 148.421,03 da Kallas
    // como projeto já aprovado). O plano não diz o que rodou de agosto a outubro.
    {
      id: 'kallas-2s',
      nome: 'Aeroportos · Kallas',
      nomeControle: 'Aeroportos Kallas - 2S',
      agencia: 'Escala',
      grupo: 'Kallas',
      campanha: 'Aeroportos do 2º semestre e Fim de Ano',
      praca: '7 aeroportos',
      periodo: 'ago a jan/27',
      valor: 296842.05,
      itens: [
        { rotulo: 'Belém · 3 peças', meio: 'ooh', valor: 103390.05, plano: 'portas adesivadas e painel digital, 6 meses', entregue: 'até 31/01', situacao: 'em-execucao' },
        { rotulo: 'Cuiabá e Manaus', meio: 'ooh', valor: 78960, plano: 'vídeo wall e painel premium, 6 meses', entregue: 'até 31/01', situacao: 'em-execucao' },
        { rotulo: 'Macapá e Porto Velho', meio: 'ooh', valor: 63732, plano: 'portas adesivadas, 6 meses', entregue: 'até 31/01', situacao: 'em-execucao' },
        { rotulo: 'São Luís e Palmas', meio: 'ooh', valor: 50760, plano: 'backlight e painel premium, 6 meses', entregue: 'até 31/01', situacao: 'em-execucao' },
      ],
      visibilidade: '9 peças nos desembarques de 7 aeroportos da Amazônia Legal, com fluxo de 1,07 milhão de passageiros por mês, de agosto de 2026 a janeiro de 2027.',
      insight:
        'Sete aeroportos da região por seis meses, com o menor custo por passageiro entre as compras de aeroporto do banco. Comprado como projeto, o pacote saiu 70% abaixo do preço das mesmas peças avulsas.',
      recomendacao: 'recomendado',
      execucao: 'Em execução até 31/01/2027: seis meses de veiculação, desde 19/08/2026. De novembro a janeiro, as peças levam a campanha Fim de Ano · Manifesto.',
      medidas: [
        { rotulo: 'Aeroportos', meio: 'ooh', valor: 296842.05, unidade: 'impactos', quantidade: 1735699 * 6, grupo: 'aeroporto', origem: 'plano de mídia' },
      ],
    },

    // ------------------------------------------------------ Diário do Pará
    {
      id: 'projeto-diario',
      nome: 'Projeto Diário do Pará',
      nomeControle: 'Projeto Diário do Pará · Pará que Orgulha',
      agencia: 'Cálix',
      grupo: 'Grupo RBA · Diário do Pará',
      campanha: 'Pará que Orgulha (projeto editorial)',
      praca: 'Belém',
      periodo: 'mai a ago',
      valor: 188000,
      itens: [
        { rotulo: 'Jornal Diário do Pará', meio: 'jornal', valor: 188000, plano: '1 página e 4 meias páginas' },
        { rotulo: 'Rádios 99 FM, Diário FM e Clube', meio: 'radio', valor: 0, plano: '660 spots' },
        { rotulo: 'RBATV', meio: 'tv', valor: 0, plano: '220 VTs' },
        { rotulo: 'DOL, edição digital e redes', meio: 'internet', valor: 0, plano: 'banners, logos e posts' },
      ],
      visibilidade: 'Cinco anúncios no Diário do Pará e, de bônus, 660 spots em três rádios, 220 VTs na RBATV e presença no DOL, na edição digital e nas redes do grupo.',
      insight:
        'O banco pagou só o jornal e levou rádio, TV, portal e redes de bônus: o pacote valia R$ 1,86 milhão em tabela e saiu por R$ 200 mil negociados.',
      recomendacao: 'recomendado',
      // só jornal pago: fora do custo × mediana
      medidas: [],
    },
    {
      id: 'proposta-diario',
      nome: 'Proposta Diário do Pará',
      nomeControle: 'Proposta Diário do Pará',
      agencia: 'Escala',
      grupo: 'Grupo RBA · portal DOL',
      campanha: 'Agronegócio e Capital de Giro',
      praca: 'Belém',
      periodo: 'mai a jul',
      valor: 202449.68,
      itens: [
        { rotulo: 'Portal DOL', meio: 'internet', valor: 202449.68, plano: '167 diárias de banner', entregue: '442 mil impressões e 378 cliques' },
      ],
      visibilidade: '442 mil impressões e 378 cliques em banners no portal DOL, de maio a setembro.',
      insight:
        'O portal entregou as impressões combinadas, mas, comprado por diária, o preço por mil impressões ficou bem acima dos portais parecidos. Numa próxima compra, vale negociar por impressão.',
      recomendacao: 'recomendado',
      medidas: [
        // relatório de entrega (previsto 442.741). Grupo nacional, como o DOL no deck Mídias contratadas
        { rotulo: 'Portal DOL', meio: 'internet', valor: 202449.68, unidade: 'impressoes', quantidade: 442363, contratado: 442741, ctr: 378 / 442363, grupo: 'nacional', origem: 'relatório de entrega' },
      ],
    },

    // ------------------------------------------------------------ Parintins
    {
      id: 'norte-bumbas',
      nome: 'Norte Bumbás',
      nomeControle: 'Projeto Norte Bumbás',
      agencia: 'Cálix',
      grupo: 'Grupo Norte · SBT Amazonas',
      campanha: 'Patrocínio do festival',
      praca: 'Manaus e Parintins',
      periodo: 'mai a jun',
      valor: 282000,
      itens: [
        { rotulo: 'SBT Norte Amazonas', meio: 'tv', valor: 271777.36, plano: '249 inserções e a transmissão' },
        { rotulo: 'Rádio Liga FM', meio: 'radio', valor: 10222.64, plano: '226 inserções' },
        { rotulo: 'Portal NC News', meio: 'internet', valor: 0, plano: 'posts, reels e banners', entregue: '49 mil impressões e 215 posts' },
      ],
      visibilidade: '249 inserções e a transmissão do festival no SBT do Amazonas, 226 inserções na rádio Liga FM e, no NC News, 49 mil impressões, 77 posts, 108 stories e 30 reels.',
      insight:
        'Patrocínio completo do festival: além das inserções, a marca esteve na transmissão de Parintins, por isso a inserção de TV sai acima da média dos canais. A rádio ficou bem abaixo.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'SBT Norte Amazonas', meio: 'tv', valor: 271777.36, unidade: 'insercoes', quantidade: 249, origem: 'planilha de veiculação' },
        { rotulo: 'Rádio Liga FM', meio: 'radio', valor: 10222.64, unidade: 'insercoes', quantidade: 226, origem: 'planilha de veiculação' },
      ],
    },
    {
      id: 'rede-amazonica',
      nome: 'Rede Amazônica',
      nomeControle: 'Projeto Rede Amazônica (Parintins)',
      agencia: 'Cálix',
      grupo: 'Grupo Rede Amazônica',
      campanha: 'Festival de Parintins',
      praca: 'Amazonas',
      periodo: 'mai a jul',
      valor: 96168.35,
      itens: [
        { rotulo: 'TV Amazon Sat', meio: 'tv', valor: 89061.94, plano: '146 chamadas e vinhetas' },
        { rotulo: 'Portal Amazônia', meio: 'internet', valor: 7106.41, plano: '18 diárias de banner, posts e série' },
      ],
      visibilidade: '146 chamadas e vinhetas na Amazon Sat durante o Festival de Parintins e 18 diárias no Portal Amazônia, com série especial e posts de bônus.',
      insight:
        'Cobertura do festival na TV da região, com inserção um pouco acima da mediana dos canais, na faixa dos patrocínios de evento. A produção, de R$ 8,3 mil, foi paga à parte.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'TV Amazon Sat', meio: 'tv', valor: 89061.94, unidade: 'insercoes', quantidade: 146, origem: 'plano de mídia' },
      ],
    },

    // --------------------------------------------------- outros projetos
    {
      id: 'roma',
      nome: 'Roma · Andando pelo Pará',
      nomeControle: 'Projeto Roma – Andando pelo Pará',
      agencia: 'Cálix',
      grupo: 'Grupo Roma',
      campanha: 'Andando pelo Pará (projeto especial)',
      praca: 'Belém',
      periodo: 'ago a dez',
      valor: 59611.27,
      itens: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 42691.27, plano: '500 spots de 30"', entregue: '500 spots' },
        { rotulo: 'Portal Roma News', meio: 'internet', valor: 16920, plano: '80 diárias de banner', entregue: 'até 31/12', situacao: 'em-execucao' },
        { rotulo: 'Roma News · bônus', meio: 'internet', valor: 0, plano: 'publieditoriais, posts e videocasts', entregue: 'até 31/12', situacao: 'em-execucao' },
      ],
      visibilidade: '500 spots na Roma FM e 80 diárias de banner no Roma News, com publieditoriais, posts e videocasts de bônus.',
      insight:
        'A rádio já completou os spots, com custo por inserção bem abaixo das emissoras da região. Os números do portal entram no fechamento do período.',
      recomendacao: 'recomendado',
      execucao: 'Em execução até 31/12: a Roma FM já completou os 500 spots; o portal e o bônus seguem no ar até o fim do período.',
      medidas: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 42691.27, unidade: 'insercoes', quantidade: 500, origem: 'planilha de veiculação' },
      ],
    },
    {
      id: 'regionais-cirio',
      nome: 'Projetos Regionais · Círio',
      nomeControle: 'Projetos Regionais – 2S',
      agencia: 'Escala',
      grupo: 'Grupos RBA, Liberal e Norte',
      campanha: 'Círio 2026',
      praca: 'Belém',
      periodo: 'set a out',
      valor: 441330,
      itens: [
        // relatório de entregas da Escala (28/12/2026), linha "Projetos regionais - Grupo
        // Norte": 392 inserções de 12/09 a 11/10. O investimento ali (1.500.400) tem um
        // zero a mais; o controle e o plano dão 150.400
        { rotulo: 'SBT Pará', meio: 'tv', valor: 150400, plano: '297 chamadas e comerciais', entregue: '392 inserções' },
        { rotulo: 'Jornal Diário do Pará', meio: 'jornal', valor: 149930, plano: '2 páginas' },
        { rotulo: 'Jornais O Liberal e Amazônia', meio: 'jornal', valor: 141000, plano: '4 páginas' },
        // os bônus dos três grupos numa linha só, para o cartão caber ao lado do Nazaré:
        // Grupo RBA (94 diárias no DOL, 94 spots, 38 inserções na TV RBA), Grupo Liberal
        // (122 assinaturas no jornal, 252 na rádio, 300 mil impressões no portal) e SBT
        // (80 merchandisings, videomapping)
        { rotulo: 'Bônus dos três grupos', meio: 'radio', valor: 0, plano: 'rádio, portais e merchandising' },
      ],
      meios: 'TV, jornal, rádio e internet',
      visibilidade: '392 inserções no SBT Pará, seis páginas nos jornais Diário do Pará, O Liberal e Amazônia e bônus de rádio, portal e merchandising nos três grupos.',
      insight:
        'Pacotes do Círio comprados de 26% a 70% abaixo da mídia avulsa, com bônus nos três grupos. A TV entregou mais inserções que as do plano, com preço abaixo da mediana dos canais.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'SBT Pará', meio: 'tv', valor: 150400, unidade: 'insercoes', quantidade: 392, origem: 'relatório de entrega' },
      ],
    },
    // ---------------------------- incluídos em 28/12/2026 (relatório da Escala)
    {
      id: 'proposta-liberal',
      nome: 'Proposta O Liberal',
      nomeControle: 'Proposta O Liberal (Projetos 2026 – 1º semestre)',
      agencia: 'Escala',
      grupo: 'Grupo Liberal · portal OLiberal',
      campanha: 'Agronegócio e Capital de Giro',
      praca: 'Belém',
      periodo: 'mai a set',
      valor: 194194.98,
      itens: [
        // plano: 3,4 mi de billboard + 2,8 mi de square (compra por impressão) e 32
        // diárias de lightbox. Entrega: medição dos portais, 7.897.900 impressões
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 194194.98, plano: '6,2 mi de impressões e 32 diárias de lightbox', entregue: '7,9 mi de impressões (127%)' },
      ],
      visibilidade: '7,9 milhões de impressões no portal OLiberal, 27% a mais que o comprado.',
      insight:
        'Entregou mais do que o comprado, com preço por mil impressões abaixo dos portais parecidos. Ponto de ajuste: o anúncio foi menos visto e clicado que a média; vale rever formatos e posições.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 194194.98, unidade: 'impressoes', quantidade: 7897900, contratado: 6200000, va: 0.427476, ctr: 0.000257, grupo: 'nacional', origem: 'medição dos portais' },
      ],
    },
    {
      id: 'nazare-26',
      nome: 'Fundação Nazaré · Círio',
      nomeControle: 'Projeto Fundação Nazaré 2026',
      agencia: 'Escala',
      grupo: 'Rede Nazaré',
      campanha: 'Círio 2026',
      praca: 'Belém',
      periodo: 'set a out',
      valor: 69999.99,
      itens: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.5, plano: '135 comerciais e 180 chamadas' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.21, plano: '135 spots e 180 chamadas' },
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, plano: '44 diárias de banner', entregue: '297 mil impressões' },
      ],
      visibilidade: '315 comerciais e chamadas na TV Nazaré, 315 na rádio Nazaré FM e 297 mil impressões no portal, de 18 de setembro a 20 de outubro.',
      insight:
        'Cobertura do Círio na emissora da própria festa, com TV, rádio e portal bem abaixo da mediana de preço: um dos menores custos do ano.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.5, unidade: 'insercoes', quantidade: 315, origem: 'relatório de entrega' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.21, unidade: 'insercoes', quantidade: 315, origem: 'relatório de entrega' },
        // impressões do relatório dos veículos de 23/12/2026 (o mesmo do deck Mídias contratadas)
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, unidade: 'impressoes', quantidade: 296587, grupo: 'regional', origem: 'relatório do veículo' },
      ],
    },
    {
      id: 'carnaval-26',
      nome: 'Carnaval Amazônico',
      nomeControle: 'Projeto Carnaval Amazônico 2026',
      agencia: 'Escala',
      grupo: 'Rede Amazônica e Globo',
      campanha: 'Maquininha',
      praca: '5 estados',
      periodo: 'fev',
      valor: 146947.18,
      itens: [
        // valores: desembolso da Base Detalhada do controle consolidado (linhas 804-810);
        // a soma, 146.947,18, é o mesmo total do relatório da Escala.
        // TV = TV Amazonas 49.638,19 + TV Acre 8.361,08 + TV Amapá 10.306,55
        //      + TV Rondônia 23.366,44 + TV Roraima 9.698,31 (o relatório não separa)
        { rotulo: 'TVs da Rede Amazônica · 5 estados', meio: 'tv', valor: 101370.57, plano: '545 inserções' },
        { rotulo: 'Rádio CBN Manaus', meio: 'radio', valor: 10093.05, plano: '368 inserções' },
        { rotulo: 'Globo.com', meio: 'internet', valor: 35483.56, plano: 'banners no portal', entregue: '1,35 mi de impressões' },
      ],
      meios: 'TV, rádio e internet',
      visibilidade: '545 inserções nas TVs da Rede Amazônica no Amazonas, Acre, Amapá, Rondônia e Roraima, 368 na CBN Manaus e 1,35 milhão de impressões no Globo.com.',
      insight: 'Carnaval em cinco estados da região, com preço abaixo da mediana em TV, rádio e portal: alcance amplo por um custo baixo.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'TVs da Rede Amazônica', meio: 'tv', valor: 101370.57, unidade: 'insercoes', quantidade: 545, origem: 'relatório de entrega' },
        { rotulo: 'Globo.com', meio: 'internet', valor: 35483.56, unidade: 'impressoes', quantidade: 1352596, grupo: 'nacional', origem: 'relatório de entrega' },
        { rotulo: 'Rádio CBN Manaus', meio: 'radio', valor: 10093.05, unidade: 'insercoes', quantidade: 368, origem: 'relatório de entrega' },
      ],
      nota:
        'TV Amazonas, TV Acre, TV Amapá, TV Rondônia e TV Roraima, afiliadas da Globo na Rede Amazônica, somam R$ 101 mil; a CBN Manaus, R$ 10 mil; o Globo.com, R$ 35 mil.',
    },
    // ------------------------------------- incluído em 29/12/2026 (JCDecaux)
    {
      id: 'jcdecaux-cirio',
      nome: 'JCDecaux · Círio',
      nomeControle: 'Projeto JCDecaux',
      agencia: 'Cálix',
      grupo: 'JCDecaux',
      campanha: 'Círio 2026 e Fim de Ano',
      praca: 'Belém',
      periodo: 'set a jan/27',
      valor: 92461.22,
      itens: [
        // plano do Círio aprovado em 16/09/2026: um roteiro de MUPI digital (30 telas) e
        // um de MUPI estático (25 faces), duas semanas cada, pagos em setembro e outubro,
        // e as mesmas quatro semanas de bônus em novembro (R$ 227.157,50 em tabela). O
        // bônus foi passado para o Fim de Ano: o plano da Cálix de 22/12 traz os pedidos
        // de 22 a 28/12 e de 5 a 11/01, como projeto já aprovado
        { rotulo: 'MUPI digital', meio: 'ooh', valor: 63450, plano: '30 telas, 2 semanas' },
        { rotulo: 'MUPI estático', meio: 'ooh', valor: 29011.22, plano: '25 faces, 2 semanas' },
        { rotulo: 'Bônus de novembro', meio: 'ooh', valor: 0, plano: 'as mesmas telas e faces, 2 semanas', entregue: '22/12 a 11/01', situacao: 'em-execucao' },
      ],
      visibilidade: '30 telas digitais e 25 faces estáticas de MUPI em Belém, duas semanas no Círio, com 1,3 milhão de impactos estimados.',
      insight:
        'Comprado por semana, no período do Círio, o mobiliário urbano saiu acima da mediana de custo da mídia de rua. O bônus de novembro, de R$ 227 mil em tabela, dobra os impactos nas festas de fim de ano.',
      recomendacao: 'recomendado',
      execucao: 'Em execução até 11/01/2027: o Círio já veiculou, e o bônus de novembro passou para o Fim de Ano (22 a 28/12 e 5 a 11/01).',
      medidas: [
        // impactos do plano: 328.577 por semana em cada roteiro, nas quatro semanas pagas
        { rotulo: 'MUPIs', meio: 'ooh', valor: 92461.22, unidade: 'impactos', quantidade: 1314308, origem: 'plano de mídia' },
      ],
    },
  ],

  // ------------------------------------------------- campanha (seção própria)
  campanhas: [
    {
      // Planos de rateio: Cálix de 22/12/2026 (com os pedidos de inserção) e Escala de
      // 26/11/2026 (versão 4). "Orçamento de campanha": Cálix R$ 1.363.521,37 e Escala
      // R$ 1.333.963,69 (R$ 2.697.485,06), os valores por veículo abaixo; o controle de
      // investimentos dá R$ 1.363.538,85 e R$ 1.333.965,93. Ficam fora os "projetos já
      // aprovados" que os planos trazem junto (ver `junto`).
      // Quantidades: TV, coluna INS das grades (a Band, linha a linha: o total do plano
      // está com erro); mídia exterior, impactos das linhas pagas; internet, impressões,
      // viagens e cliques contratados.
      id: 'fim-de-ano',
      nome: 'Fim de Ano · Manifesto',
      nomeControle: 'Campanha Fim de Ano - Manifesto',
      rubrica: 'Institucional',
      praca: 'Amazônia Legal, Brasília e São Paulo',
      periodo: 'dez/26 a jan/27',
      agencias: [
        { agencia: 'Cálix', valor: 1363538.85, plano: '22/12/2026' },
        { agencia: 'Escala', valor: 1333965.93, plano: '26/11/2026' },
      ],
      veiculos: 44,
      meios: [
        {
          meio: 'internet',
          resumo: 'streaming, aplicativos de transporte, redes sociais e 20 portais regionais',
          veiculos: [
            { rotulo: 'Netflix', valor: 187999.95, detalhe: '2,2 mi de impressões' },
            { rotulo: 'Prime Video', valor: 177221.14, detalhe: '1,65 mi de impressões' },
            { rotulo: '99', valor: 151162.94, detalhe: '6,9 mi de impressões' },
            { rotulo: 'Zap Media', valor: 131600, detalhe: 'programática · 43,8 mil cliques' },
            { rotulo: 'Kwai', valor: 129996.36, detalhe: '9,4 mi de impressões' },
            { rotulo: 'Uber', valor: 129248.73, detalhe: '131 mil viagens' },
            { rotulo: 'TikTok', valor: 117500, detalhe: '20,8 mi de impressões' },
            { rotulo: 'Valor Econômico', valor: 101011.55, detalhe: '807 mil impressões' },
            { rotulo: 'Pinterest', valor: 93060, detalhe: '9 mi de impressões' },
            // 19 portais da Escala e a linha do DOL nos portais regionais (R$ 7.858,40)
            { rotulo: 'Portais regionais', valor: 75653.73, detalhe: '20 portais nos 9 estados' },
            { rotulo: 'Grupo Diário do Pará · DOL', valor: 47996.4, detalhe: 'portal; jornal, rádio e TV de bônus' },
            { rotulo: 'Metrópoles', valor: 36848, detalhe: 'portal, evento e redes' },
            { rotulo: 'Grupo Liberal · OLiberal', valor: 15641.6, detalhe: 'portal' },
          ],
        },
        {
          meio: 'ooh',
          resumo: 'aeroportos de Brasília e São Paulo, painéis em Brasília e shoppings em 6 cidades',
          veiculos: [
            { rotulo: 'JCDecaux', valor: 242943.45, detalhe: 'aeroportos de Brasília e Guarulhos · 13,5 mi de impactos' },
            { rotulo: 'Helloo', valor: 154299.23, detalhe: 'shoppings de Belém, Manaus, São Luís e Cuiabá' },
            { rotulo: 'NEOOH', valor: 148836.75, detalhe: 'aeroportos de Brasília e Congonhas · 9,6 mi de impactos' },
            { rotulo: 'Metrópoles', valor: 81657.8, detalhe: 'painéis digitais em Brasília · 1,9 mi de impactos' },
            { rotulo: 'LedMe', valor: 66527.75, detalhe: 'painel digital em Brasília · 2,7 mi de impactos' },
            { rotulo: 'Eletromídia', valor: 49766.46, detalhe: 'shoppings de Belém e Porto Velho' },
            { rotulo: 'PO Mídia', valor: 24185.22, detalhe: 'shopping em Brasília' },
          ],
        },
        {
          meio: 'tv',
          resumo: 'Globo, Record, SBT, Band e RedeTV!, de 20/12 a 03/01',
          veiculos: [
            { rotulo: 'Globo e afiliadas', valor: 205468.92, detalhe: '161 inserções · 9 estados' },
            { rotulo: 'Record', valor: 124637.65, detalhe: '234 inserções · 9 estados' },
            { rotulo: 'SBT', valor: 100139.33, detalhe: '236 inserções · 9 estados' },
            { rotulo: 'Band', valor: 53421.71, detalhe: '185 inserções · 8 estados' },
            { rotulo: 'RedeTV!', valor: 19248.49, detalhe: '208 inserções · 8 estados' },
          ],
        },
        {
          meio: 'jornal',
          resumo: 'O Liberal, em Belém',
          veiculos: [{ rotulo: 'Grupo Liberal · O Liberal', valor: 27095.41, detalhe: 'anúncios em dezembro' }],
        },
        {
          meio: 'radio',
          resumo: 'Rádio do Grupo Liberal, em Belém',
          veiculos: [{ rotulo: 'Grupo Liberal · rádio', valor: 4316.48, detalhe: 'dezembro' }],
        },
      ],
      bonus:
        'Mídia interna em prédios de São Paulo (3,8 milhões de impactos), semanas extras nos aeroportos, painéis e shoppings e, no Grupo Diário do Pará, jornal, rádio e TV.',
      visibilidade:
        '1.024 inserções de TV aberta nos nove estados da região, 27,7 milhões de impactos em mídia exterior e 52 milhões de impressões na internet, além de 131 mil viagens com anúncio na Uber e 44 mil cliques.',
      insight:
        'Campanha de marca para as festas: o digital lidera, e a TV aberta se concentra entre o Natal e o Ano-Novo, quando a família está reunida. Nos aeroportos de Brasília e São Paulo, a marca aparece para quem viaja no fim do ano.',
      execucao:
        'Em execução: TV e internet até 03/01; mídia exterior até o fim de janeiro. A entrega e o custo de cada veículo entram no fechamento da campanha.',
      junto: {
        // Cálix: Times Brasil R$ 94.000, JCDecaux Belém R$ 92.461,22, Meta R$ 59.400 e
        // LinkedIn R$ 42.300 (R$ 288.161,22). Escala: Kallas R$ 148.421,03, Google
        // R$ 141.570, Mídia Minds R$ 113.971,99, Metrópoles R$ 83.155,41 e Valor
        // R$ 81.717,19 (R$ 568.835,61)
        valor: 856996.83,
        texto: 'Nos mesmos planos rodam projetos já aprovados, que não entram nesta conta: o bônus da JCDecaux em Belém, os aeroportos da Kallas, Google, Mídia Minds, Metrópoles, Valor Econômico, Meta, LinkedIn e Times Brasil.',
      },
    },
  ],
}
