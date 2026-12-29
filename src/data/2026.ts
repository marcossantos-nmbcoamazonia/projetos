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
 *     Na internet, a entrega mostra os números da medição ou do relatório. O
 *     único projeto em execução é o Roma (até 31/12). Todos saem recomendados;
 *     os pontos de ajuste ficam no insight, sem apontar o dedo.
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
  periodo: 'Fevereiro a dezembro',
  notaNumeros:
    'Patrocínios e propostas fechados com veículos de sete estados da Amazônia Legal (Pará, Amazonas, Mato Grosso, Acre, Amapá, Rondônia e Roraima), de fevereiro a dezembro. Fora da região, só as telas da Eletromídia em São Paulo (R$ 16 mil).',
  notaMeios: 'Mídia exterior junta painéis de LED, mobiliário urbano e aeroportos.',
  /**
   * Mídia exterior, os dois Diário do Pará lado a lado (para não confundir um
   * com o outro), os portais de Belém (O Liberal e Roma), Parintins, os dois do
   * Círio e, sozinho no cartão largo, o Carnaval.
   */
  ordem: [
    ['ultra', 'jcdecaux'],
    ['eletromidia', 'gol'],
    ['projeto-diario', 'proposta-diario'],
    ['proposta-liberal', 'roma'],
    ['norte-bumbas', 'rede-amazonica'],
    ['regionais-cirio', 'nazare-26'],
    ['carnaval-26'],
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
        'Circuito de mobiliário urbano em Belém com custo por mil impactos na mediana dos fornecedores de rua: alcance amplo por um preço de mercado. O plano ficou só em Belém, apesar do "SP" no nome da proposta.',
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
        'Presença nos aeroportos das regiões do agronegócio. Comparada só com outros aeroportos, a Gol tem custo por passageiro na faixa da mediana. Altamira estava na proposta e saiu do plano, sem custo.',
      recomendacao: 'recomendado',
      medidas: [
        // fluxo estimado no período, por aeroporto: Cuiabá 24.924, Carajás 34.800 e Marabá
        // 43.800 (o total do plano, 115.524, inclui os 12.000 de Altamira, que saiu)
        { rotulo: 'Aeroportos', meio: 'ooh', valor: 258315.94, unidade: 'impactos', quantidade: 103524, grupo: 'aeroporto', origem: 'plano de mídia' },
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
  ],
}
