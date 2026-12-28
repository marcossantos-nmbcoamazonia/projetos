/**
 * Projetos regionais de 2026: o que foi contratado (plano aprovado) e o que
 * foi entregue, com a prova que existe.
 *
 * Os números foram conferidos à mão nos arquivos da pasta "Projetos 2025-2026"
 * (planos, comprovações, books e relatórios recebidos até 28/12/2026). Para
 * atualizar, edite este arquivo; o deck recalcula o resto.
 *
 * Decisões do usuário (28/12/2026):
 *   - o relatório do DOL (442.363 impressões) é da Proposta Diário do Pará
 *     (Escala), não do Projeto Diário do Pará (Cálix);
 *   - o Projeto Climate Protection Fórum não entra neste deck;
 *   - entram a Proposta O Liberal (1º semestre), a Fundação Nazaré 2026 e o
 *     Carnaval Amazônico, que estão no relatório de entregas da Escala de
 *     28/12/2026 e não estavam na primeira lista;
 *   - cada projeto ganha o selo de custo-benefício do deck Mídias contratadas,
 *     com a mesma régua (ver eficiencia.ts). As quantidades de cada projeto
 *     estão em `medidas`, tiradas do plano do projeto, da planilha de
 *     veiculação, da medição ou do relatório. No Ultra OOH os dois planos não
 *     batem, e fica a linha da Capital de Giro, a mesma daquele deck.
 *
 * Medição dos portais (AdServer, a mesma fonte do deck Mídias contratadas):
 *   - O Liberal: 7.897.900 impressões de 14/05 a 30/09, na linha da proposta da
 *     Escala (R$ 194.194,98). Substitui o relatório da Escala (5,46 mi);
 *   - Roma News: a única medição (20 de 30 diárias, 40.812 impressões) é de
 *     abril, na Capital de Giro, e já estava na planilha de portais de 22/07,
 *     antes do projeto (agosto a dezembro). Não é deste projeto.
 */
import type { Levantamento } from './projetos'

export const levantamento2026: Levantamento = {
  ano: 2026,
  /** arquivo mais recente usado (relatório de entregas 2025-2026 da Escala) */
  dadosAte: '2026-12-28',
  levantadoEm: '2026-12-28T12:00:00-03:00',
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
      praca: 'Belém',
      periodo: 'abr a ago',
      valor: 299999.37,
      itens: [
        { rotulo: 'Abril', meio: 'ooh', valor: 74999.84, plano: '5 painéis de LED, 1 semana', entregue: 'fotos dos 5 painéis', situacao: 'comprovado', fonte: 'foto' },
        {
          rotulo: 'Maio e junho',
          meio: 'ooh',
          valor: 149999.69,
          plano: '5 painéis, 1 semana por mês',
          entregue: 'sem foto; agosto tem book, fora do plano',
          situacao: 'parcial',
          parcial: { valor: 74999.84, tipo: 'comprovado' },
          fonte: 'foto',
        },
        { rotulo: 'Julho', meio: 'ooh', valor: 74999.84, plano: '5 painéis de LED, 1 semana', entregue: 'book fotográfico', situacao: 'comprovado', fonte: 'foto' },
      ],
      texto:
        'Cinco painéis de LED em Belém, uma semana por mês. Abril tem fotos no relatório da Capital de Giro; julho e agosto têm book com data e local de cada foto. Nos books, três dos cinco endereços não são os do plano.',
      ouSeja: '*Ou seja,* três dos quatro meses pagos têm foto, mas só 11% do valor tem números para comparar o preço com outros fornecedores.',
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
      praca: 'Belém',
      periodo: 'abr a jun',
      valor: 283416.26,
      itens: [
        { rotulo: 'Abril', meio: 'ooh', valor: 118209.04, plano: '18 faces estáticas e 11 digitais', entregue: 'fotos do circuito', situacao: 'comprovado', fonte: 'foto' },
        { rotulo: 'Maio e junho', meio: 'ooh', valor: 165207.22, plano: 'mesmo circuito', entregue: 'sem foto', situacao: 'sem' },
      ],
      texto:
        'Circuito de mobiliário urbano em Belém, de abril a junho. As fotos de abril estão no relatório de comprovação da Capital de Giro. Apesar do nome da proposta, o plano não tem faces em São Paulo.',
      ouSeja: '*Ou seja,* pagamos um pouco menos que a média dos fornecedores, mas dos três meses pagos só o primeiro tem prova de que foi ao ar.',
      medidas: [
        // fluxo estimado do plano do projeto (29 faces). O deck Mídias contratadas usou a
        // linha da Capital de Giro (51.011.064 impactos para R$ 141.708), que não bate com este plano
        { rotulo: 'Mobiliário urbano', meio: 'ooh', valor: 283416.26, unidade: 'impactos', quantidade: 16058270, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'eletromidia',
      nome: 'Eletromídia',
      nomeControle: 'Proposta Eletromídia (BLM/SP)',
      agencia: 'Cálix',
      praca: 'Belém e São Paulo',
      periodo: 'abr a jul',
      valor: 281985.54,
      itens: [
        { rotulo: 'Belém · abril', meio: 'ooh', valor: 65875.56, plano: '4 painéis de LED de rua', entregue: 'fotos dos 4 painéis', situacao: 'comprovado', fonte: 'foto' },
        { rotulo: 'Belém · maio a julho', meio: 'ooh', valor: 199822.26, plano: '4 painéis de LED de rua', entregue: 'sem foto', situacao: 'sem' },
        { rotulo: 'São Paulo', meio: 'ooh', valor: 16287.72, plano: 'telas em 5 prédios comerciais', entregue: 'sem foto', situacao: 'sem' },
      ],
      texto:
        'Painéis de LED nas ruas de Belém, de abril a julho, e telas em prédios comerciais de São Paulo. As fotos de abril estão no relatório de comprovação da Capital de Giro, campanha em que esse mês foi usado.',
      ouSeja: '*Ou seja,* pagamos o preço médio dos fornecedores, mas dos quatro meses em Belém só um tem prova de que foi ao ar.',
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
      praca: 'Cuiabá, Carajás e Marabá',
      periodo: 'abr a mai',
      valor: 258315.94,
      itens: [
        { rotulo: 'Cuiabá (MT)', meio: 'ooh', valor: 60328.56, plano: 'telas da sala VIP, 6 semanas', entregue: 'foto em abril', situacao: 'comprovado', fonte: 'foto' },
        { rotulo: 'Carajás (PA)', meio: 'ooh', valor: 98719.46, plano: '3 painéis estáticos, 6 semanas', entregue: 'sem foto', situacao: 'sem' },
        { rotulo: 'Marabá (PA)', meio: 'ooh', valor: 99267.92, plano: '3 painéis estáticos, 6 semanas', entregue: 'sem foto', situacao: 'sem' },
      ],
      texto:
        'Mídia em aeroportos, por seis semanas a partir de abril. Altamira estava na proposta e saiu do plano. Carajás e Marabá entraram nas campanhas de Agronegócio e Custeio.',
      ouSeja: '*Ou seja,* pagamos um pouco acima do preço médio dos fornecedores, mas só o aeroporto de Cuiabá tem foto.',
      medidas: [
        // total de inserções do plano do projeto. O deck Mídias contratadas usou 115.524,
        // que é o fluxo estimado de pessoas, como se fossem inserções
        { rotulo: 'Aeroportos', meio: 'ooh', valor: 258315.94, unidade: 'insercoes', quantidade: 53760, origem: 'plano de mídia' },
      ],
    },
  
    // ------------------------------------------------------ Diário do Pará
    {
      id: 'projeto-diario',
      nome: 'Projeto Diário do Pará',
      nomeControle: 'Projeto Diário do Pará · Pará que Orgulha',
      agencia: 'Cálix',
      praca: 'Belém',
      periodo: 'mai a ago',
      valor: 188000,
      itens: [
        { rotulo: 'Jornal Diário do Pará', meio: 'jornal', valor: 188000, plano: '1 página e 4 meias páginas', entregue: 'publicadas', situacao: 'comprovado', fonte: 'comprovante' },
        { rotulo: 'Rádios 99 FM, Diário FM e Clube', meio: 'radio', valor: 0, plano: '660 spots (bônus)', entregue: '660 spots', situacao: 'informado', fonte: 'veiculado' },
        { rotulo: 'RBATV', meio: 'tv', valor: 0, plano: '220 VTs (bônus)', entregue: '220 VTs', situacao: 'informado', fonte: 'veiculado' },
        { rotulo: 'DOL, edição digital e redes', meio: 'internet', valor: 0, plano: 'banners, logos e posts (bônus)', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'O valor pago é todo de jornal. Rádio, TV, portal e redes vieram de bonificação: rádio e TV foram ao ar por inteiro, segundo a Cálix; portal, edição digital e redes não têm números.',
      ouSeja: '*Ou seja,* tudo o que o banco pagou tem comprovante; só parte do bônus ficou sem registro.',
      // só jornal pago: sem tiragem para comparar, o selo é "Entrega comprovada"
      medidas: [],
    },
    {
      id: 'proposta-diario',
      nome: 'Proposta Diário do Pará',
      nomeControle: 'Proposta Diário do Pará',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'mai a jul',
      valor: 202449.68,
      itens: [
        {
          rotulo: 'Portal DOL',
          meio: 'internet',
          valor: 202449.68,
          plano: '167 diárias de banner (300x600 e 970x90)',
          entregue: '442.363 impressões e 378 cliques',
          situacao: 'informado',
          fonte: 'relatorio',
        },
      ],
      texto:
        'Banners no portal DOL de maio a julho, usados na campanha de Custeio. O relatório de entrega da Escala cobre de 08/05 a 30/09. É deste projeto o relatório do DOL, e não do Projeto Diário do Pará, ao lado.',
      ouSeja: '*Ou seja,* o veículo diz que entregou o combinado, mas pagamos muito mais caro que em portais parecidos.',
      medidas: [
        // relatório do veículo (previsto 442.741). Grupo nacional, como o DOL no deck Mídias contratadas
        { rotulo: 'Portal DOL', meio: 'internet', valor: 202449.68, unidade: 'impressoes', quantidade: 442363, contratado: 442741, ctr: 378 / 442363, grupo: 'nacional', origem: 'relatório do veículo' },
      ],
    },
  
    // ------------------------------------------------------------ Parintins
    {
      id: 'norte-bumbas',
      nome: 'Norte Bumbás',
      nomeControle: 'Projeto Norte Bumbás',
      agencia: 'Cálix',
      praca: 'Manaus e Parintins',
      periodo: 'mai a jun',
      valor: 282000,
      itens: [
        { rotulo: 'SBT Norte Amazonas', meio: 'tv', valor: 271777.36, plano: '249 inserções e ações', entregue: 'tudo', situacao: 'informado', fonte: 'veiculado' },
        { rotulo: 'Rádio Liga FM', meio: 'radio', valor: 10222.64, plano: '226 inserções', entregue: '226 inserções', situacao: 'informado', fonte: 'veiculado' },
        { rotulo: 'Portal NC News', meio: 'internet', valor: 0, plano: 'posts, reels e 49 mil impressões (bônus)', entregue: 'tudo', situacao: 'informado', fonte: 'veiculado' },
      ],
      texto:
        'Patrocínio do festival no SBT do Amazonas, com chamadas, transmissão e cobertura em Parintins, e apoio na rádio Liga FM e no portal NC News. A planilha de veiculação da Cálix repete o plano aprovado, item por item.',
      ouSeja: '*Ou seja,* tudo foi ao ar, segundo a agência; a inserção de TV saiu mais cara que a média, mas inclui a transmissão do festival.',
      medidas: [
        { rotulo: 'SBT Norte Amazonas', meio: 'tv', valor: 271777.36, unidade: 'insercoes', quantidade: 249, origem: 'planilha de veiculação da agência' },
        { rotulo: 'Rádio Liga FM', meio: 'radio', valor: 10222.64, unidade: 'insercoes', quantidade: 226, origem: 'planilha de veiculação da agência' },
      ],
    },
    {
      id: 'rede-amazonica',
      nome: 'Rede Amazônica',
      nomeControle: 'Projeto Rede Amazônica (Parintins)',
      agencia: 'Cálix',
      praca: 'Amazonas',
      periodo: 'mai a jul',
      valor: 96168.35,
      itens: [
        {
          rotulo: 'TV Amazon Sat',
          meio: 'tv',
          valor: 89061.94,
          plano: '146 inserções',
          entregue: '141 inserções',
          situacao: 'parcial',
          parcial: { valor: 87844.83, tipo: 'informado' },
          fonte: 'veiculado',
        },
        { rotulo: 'Portal Amazônia', meio: 'internet', valor: 7106.41, plano: '18 diárias de banner, posts e série', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'Festival de Parintins na Amazon Sat, com chamadas e vinhetas, e banners no Portal Amazônia. Na TV, faltaram as cinco vinhetas do Amazon Sat News. A produção, de R$ 8,3 mil, foi paga à parte.',
      ouSeja: '*Ou seja,* a TV foi ao ar quase inteira, segundo a agência, a um preço um pouco acima da média; do portal não há registro.',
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
      praca: 'Belém',
      periodo: 'ago a dez',
      valor: 59611.27,
      itens: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 42691.27, plano: '500 spots de 30"', entregue: '500 spots', situacao: 'informado', fonte: 'veiculado' },
        // a medição do Roma News (20 de 30 diárias) é de abril, de outra compra
        { rotulo: 'Portal Roma News', meio: 'internet', valor: 16920, plano: '80 diárias de banner', entregue: 'sem números', situacao: 'sem' },
        { rotulo: 'Roma News · bônus', meio: 'internet', valor: 0, plano: 'publieditoriais, posts e videocast', entregue: 'sem números', situacao: 'sem' },
      ],
      texto:
        'Spots na Roma FM e banners no portal Roma News, de agosto a dezembro. A veiculação da rádio é informada pela Cálix. A única medição do portal é de abril, de outra compra, antes do projeto.',
      ouSeja: '*Ou seja,* a rádio foi ao ar por inteiro e saiu mais barata que a média das emissoras; o portal não tem nenhum registro.',
      medidas: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 42691.27, unidade: 'insercoes', quantidade: 500, origem: 'planilha de veiculação da agência' },
      ],
    },
    {
      id: 'regionais-cirio',
      nome: 'Projetos Regionais · Círio',
      nomeControle: 'Projetos Regionais – 2S',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'out',
      valor: 441330,
      itens: [
        // relatório de entregas da Escala (28/12/2026), linha "Projetos regionais - Grupo
      // Norte": 392 inserções de 12/09 a 11/10. O investimento ali (1.500.400) tem um
      // zero a mais; o controle e o plano dão 150.400
      { rotulo: 'SBT Pará', meio: 'tv', valor: 150400, plano: '297 chamadas e comerciais', entregue: '392 inserções', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Jornal Diário do Pará', meio: 'jornal', valor: 149930, plano: '2 páginas', entregue: 'publicadas', situacao: 'comprovado', fonte: 'comprovante' },
        { rotulo: 'Jornais O Liberal e Amazônia', meio: 'jornal', valor: 141000, plano: '4 páginas', entregue: 'publicadas', situacao: 'comprovado', fonte: 'comprovante' },
        // os bônus dos três grupos numa linha só, para o cartão caber ao lado do Roma:
        // Grupo RBA (94 diárias no DOL, 94 spots, 38 inserções na TV RBA), Grupo Liberal
        // (252 inserções de rádio, 300 mil impressões no portal) e SBT (80 merchandisings, videomapping)
        { rotulo: 'Bônus dos três grupos', meio: 'radio', valor: 0, plano: 'rádio, portais e merchandising', entregue: 'sem números', situacao: 'sem' },
      ],
      meios: 'TV, jornal, rádio e internet',
      texto:
        'Pacotes do Círio com Diário do Pará, O Liberal e SBT, mais bônus em rádio, portais e ações; custaram de 26% a 70% menos que a mídia avulsa, segundo a Escala.',
      ouSeja: '*Ou seja,* o jornal está comprovado; a TV do SBT, um terço do valor, foi ao ar segundo a agência, perto do preço médio dos canais.',
      medidas: [
        { rotulo: 'SBT Pará', meio: 'tv', valor: 150400, unidade: 'insercoes', quantidade: 297, origem: 'plano de mídia' },
      ],
    },
    // ---------------------------- incluídos em 28/12/2026 (relatório da Escala)
    {
      id: 'proposta-liberal',
      nome: 'Proposta O Liberal',
      nomeControle: 'Proposta O Liberal (Projetos 2026 – 1º semestre)',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'mai a set',
      valor: 194194.98,
      itens: [
        // plano: 3,4 mi de billboard + 2,8 mi de square (compra por impressão) e 32
        // diárias de lightbox. Entrega: medição dos portais, 7.897.900 impressões e 81
        // diárias com entrega (o relatório da Escala soma 5,46 mi)
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 194194.98, plano: '6,2 mi de impressões e 32 diárias de lightbox', entregue: '7,9 mi de impressões', situacao: 'comprovado', fonte: 'medicao' },
      ],
      texto:
        'Banners no portal OLiberal de maio a setembro, usados nas campanhas de Agronegócio e Capital de Giro. A medição dos portais registrou 7,9 milhões de impressões, mais que os 6,2 milhões comprados; o relatório da Escala soma 5,46 milhões.',
      ouSeja: '*Ou seja,* entregou mais que o comprado, a um preço menor que o de portais parecidos, mas o anúncio foi menos visto e menos clicado que a média.',
      medidas: [
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 194194.98, unidade: 'impressoes', quantidade: 7897900, contratado: 6200000, va: 0.427476, ctr: 0.000257, grupo: 'nacional', origem: 'medição dos portais' },
      ],
    },
    {
      id: 'nazare-26',
      nome: 'Fundação Nazaré · Círio',
      nomeControle: 'Projeto Fundação Nazaré 2026',
      agencia: 'Escala',
      praca: 'Belém',
      periodo: 'set a out',
      valor: 69999.99,
      itens: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.5, plano: '135 comerciais e 180 chamadas', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.21, plano: '135 spots e 180 chamadas', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, plano: '44 diárias de banner', entregue: 'tudo', situacao: 'informado', fonte: 'relatorio' },
      ],
      texto:
        'Cobertura do Círio na Rede Nazaré, de 18 de setembro a 20 de outubro: comerciais e chamadas na TV e na rádio Nazaré FM e banner no portal. O relatório da Escala repete as quantidades do plano.',
      ouSeja: '*Ou seja,* cada inserção saiu mais barata que a média, mas só a agência informa a entrega e não há dado de audiência.',
      medidas: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.5, unidade: 'insercoes', quantidade: 315, origem: 'relatório de entrega da agência' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.21, unidade: 'insercoes', quantidade: 315, origem: 'relatório de entrega da agência' },
        // impressões do relatório dos veículos de 23/12/2026 (o mesmo do deck Mídias contratadas)
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, unidade: 'impressoes', quantidade: 296587, grupo: 'regional', origem: 'relatório do veículo' },
      ],
    },
    {
      id: 'carnaval-26',
      nome: 'Carnaval Amazônico',
      nomeControle: 'Projeto Carnaval Amazônico 2026',
      agencia: 'Escala',
      praca: '5 estados',
      periodo: 'fev',
      valor: 146947.18,
      itens: [
        // valores: desembolso da Base Detalhada do controle consolidado (linhas 804-810);
        // a soma, 146.947,18, é o mesmo total do relatório da Escala.
        // TV = TV Amazonas 49.638,19 + TV Acre 8.361,08 + TV Amapá 10.306,55
        //      + TV Rondônia 23.366,44 + TV Roraima 9.698,31 (o relatório não separa)
        { rotulo: 'TVs Globo · 5 estados', meio: 'tv', valor: 101370.57, plano: 'sem plano na pasta', entregue: '545 inserções', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Rádio CBN Manaus', meio: 'radio', valor: 10093.05, plano: 'sem plano na pasta', entregue: '368 inserções', situacao: 'informado', fonte: 'relatorio' },
        { rotulo: 'Globo.com', meio: 'internet', valor: 35483.56, plano: 'sem plano na pasta', entregue: '1,35 mi de impressões', situacao: 'informado', fonte: 'relatorio' },
      ],
      meios: 'TV, rádio e internet',
      texto:
        'Carnaval de 14 a 28 de fevereiro, na campanha da Maquininha: TVs Globo do Amazonas, Acre, Amapá, Rondônia e Roraima, rádio CBN Manaus e portal Globo.com. Não há plano nem pedido de inserção na pasta, só o relatório de entregas da Escala.',
      ouSeja: '*Ou seja,* as inserções e o portal saíram mais baratos que a média, mas só a agência informa a entrega e não há plano para conferir.',
      medidas: [
        { rotulo: 'TVs Globo', meio: 'tv', valor: 101370.57, unidade: 'insercoes', quantidade: 545, origem: 'relatório de entrega da agência' },
        { rotulo: 'Globo.com', meio: 'internet', valor: 35483.56, unidade: 'impressoes', quantidade: 1352596, grupo: 'nacional', origem: 'relatório de entrega da agência' },
        { rotulo: 'Rádio CBN Manaus', meio: 'radio', valor: 10093.05, unidade: 'insercoes', quantidade: 368, origem: 'relatório de entrega da agência' },
      ],
      nota:
        'Valores do controle de investimentos; a soma é a mesma do relatório da Escala. O relatório dá um só total de inserções para as cinco TVs, sem separar por estado.',
    },
  ],
}
