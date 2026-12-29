/**
 * Projetos regionais de 2025: o que foi contratado, o que foi entregue, a
 * visibilidade que trouxe para o banco e a recomendação.
 *
 * Conferido à mão nos arquivos da pasta "Projetos 2025-2026" (pasta 2025 e
 * _DOCUMENTOS GERAIS). Valores: desembolso (94%) dos controles de investimento
 * de 2025 (Cálix) e do painel de projetos 2025 (Escala).
 *
 * Escopo, como em 2026: só os projetos fechados com veículos da região. Ficam
 * de fora as campanhas e os projetos nacionais (Metrópoles, Exame, Veja,
 * portais nacionais, Summit Estadão, Brasil 61, Anuário da Agricultura
 * Familiar e Amazônia para Sempre, da Globo).
 *
 * Decisões do usuário (29/12/2026): todos os projetos de 2025 foram faturados
 * e estão entregues; o selo de recomendação e o custo × mediana valem também
 * para 2025, com a régua de 2026; o Kallas é comparado só com aeroportos; o
 * saldo aparece nos três projetos que o painel de controle de janeiro de 2026
 * traz (Kallas, Grupo Liberal e Grupo Roma).
 *
 * Quantidades do custo × mediana: painel de controle de 2025 (JCDecaux, Kallas),
 * planos (rádio, TV), relatório de entregas da Escala (portais) e a medição dos
 * portais (Roma News, 14 a 31 de outubro).
 */
import type { Levantamento } from './projetos'

export const levantamento2025: Levantamento = {
  ano: 2025,
  /** arquivo mais recente usado (relatório de entregas da Escala) */
  dadosAte: '2026-12-28',
  levantadoEm: '2026-12-29T12:00:00-03:00',
  periodo: 'Abril de 2025 a agosto de 2026',
  notaNumeros:
    'Patrocínios e projetos com veículos do Pará e do Amazonas, mais aeroportos em outros sete estados da Amazônia Legal. Fora da região, só a JCDecaux em Brasília (R$ 1,1 milhão).',
  notaMeios: 'Mídia exterior inclui mobiliário urbano e aeroportos.',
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
      grupo: 'JCDecaux',
      campanha: 'Projeto anual de mídia exterior',
      praca: 'Belém e Brasília',
      periodo: 'mai/25 a jan/26',
      valor: 2569057.85,
      itens: [
        // estáticos R$ 663.264,00 (até 48 faces, 35 semanas) + digitais R$ 771.044,40 (15 telas, 24 semanas)
        { rotulo: 'Belém · MUPIs', meio: 'ooh', valor: 1434308.4, plano: '48 faces e 15 telas digitais' },
        { rotulo: 'Brasília · abrigos digitais', meio: 'ooh', valor: 687628.8, plano: 'abrigos de ônibus, 33 semanas' },
        { rotulo: 'Aeroporto de Brasília', meio: 'ooh', valor: 447120.55, plano: 'esteira de bagagem, 8 meses' },
      ],
      visibilidade: '35,5 milhões de impactos: 31,9 mi nos MUPIs de Belém, 3,4 mi nos abrigos de Brasília e 212 mil no aeroporto, além das telas digitais de Belém.',
      insight:
        'Belém e o aeroporto de Brasília na faixa de preço do mercado. Os abrigos de Brasília custaram mais por pessoa: numa renovação, vale rever esse formato.',
      recomendacao: 'recomendado',
      semComparacao: 'Telas digitais de Belém (R$ 771 mil): sem impactos no plano, fora da comparação.',
      medidas: [
        // impactos do painel de controle de 2025 (Cálix)
        { rotulo: 'Brasília · abrigos', meio: 'ooh', valor: 687628.8, unidade: 'impactos', quantidade: 3385455, origem: 'painel de controle da agência' },
        { rotulo: 'Belém · MUPIs estáticos', meio: 'ooh', valor: 663264, unidade: 'impactos', quantidade: 31938162, origem: 'painel de controle da agência' },
        { rotulo: 'Aeroporto de Brasília', meio: 'ooh', valor: 447120.55, unidade: 'impactos', quantidade: 211879, grupo: 'aeroporto', origem: 'painel de controle da agência' },
      ],
    },
    {
      id: 'kallas-25',
      nome: 'Aeroportos · Kallas',
      nomeControle: 'Aeroportos Amazônia Legal 2025',
      agencia: 'Cálix',
      grupo: 'Kallas',
      campanha: 'Projeto anual de aeroportos',
      praca: '10 aeroportos',
      periodo: 'jun/25 a jul/26',
      valor: 1760278.75,
      itens: [
        { rotulo: 'Belém · 6 formatos', meio: 'ooh', valor: 1014224.5, plano: 'telas, portas e painel, 12 meses' },
        { rotulo: 'Manaus', meio: 'ooh', valor: 256620, plano: '2 painéis, 12 meses' },
        { rotulo: 'Cuiabá · vídeo wall', meio: 'ooh', valor: 84600, plano: '12 meses' },
        { rotulo: 'Outras 7 cidades', meio: 'ooh', valor: 371112, plano: '1 formato em cada, 12 meses' },
      ],
      visibilidade: '14 formatos em 10 aeroportos da Amazônia Legal, com fluxo de 2,8 milhões de passageiros por mês, somando os formatos.',
      insight:
        'Presença o ano todo nos principais aeroportos da região, com o menor custo por passageiro entre os aeroportos que o banco comprou. O saldo foi aproveitado nas campanhas de 2026.',
      recomendacao: 'recomendado',
      saldo: { valor: 680707.6, texto: 'rodou em 2026, a partir da Capital de Giro, em abril' },
      medidas: [
        // painel de controle de 2025: 2.776.140 passageiros por mês, somando os formatos, × 12 meses
        { rotulo: 'Aeroportos', meio: 'ooh', valor: 1760278.75, unidade: 'impactos', quantidade: 2776140 * 12, grupo: 'aeroporto', origem: 'painel de controle da agência' },
      ],
    },

    // ---------------------------------------------------------- Pará (Cálix)
    {
      id: 'diario-25',
      nome: 'Projeto anual Diário do Pará',
      nomeControle: 'Projeto Anual Diário do Pará 2025',
      agencia: 'Cálix',
      grupo: 'Grupo RBA · Diário do Pará',
      campanha: 'Projetos editoriais do jornal',
      praca: 'Belém',
      periodo: 'mai/25 a jan/26',
      valor: 1505450.4,
      itens: [
        // Sustentabilidade, Tecnologias Sustentáveis, Varejo Sustentável, Círio, Pará que
        // Orgulha, Personalizado, Agropará, Anuário do Pará, Belém 410 anos, DOL Notícias
        // e páginas avulsas
        { rotulo: 'Jornal · 11 projetos e páginas', meio: 'jornal', valor: 1521465.77, plano: '60 anúncios' },
        { rotulo: 'Rádios e RBATV', meio: 'radio', valor: 0, plano: '5.595 spots e 2.285 VTs' },
        { rotulo: 'DOL, site e redes', meio: 'internet', valor: 0, plano: 'banners, logos e posts', entregue: '3,6 mi de impressões' },
      ],
      meios: 'Jornal, rádio, TV e internet',
      visibilidade: '60 anúncios no Diário do Pará (tiragem média de 25 mil nos dias úteis e 31 mil aos domingos) e, de bônus, 5.595 spots de rádio, 2.285 VTs na RBATV e 3,6 milhões de impressões no DOL.',
      insight:
        'Presença o ano todo no jornal, em 11 projetos editoriais, com bônus de rádio, TV e portal que ampliaram muito o alcance. Numa renovação, vale comparar a cota anual com projetos pontuais, de custo menor.',
      recomendacao: 'recomendado',
      medidas: [],
    },
    {
      id: 'roma-25',
      nome: 'Grupo Roma',
      nomeControle: 'Projetos Grupo Roma – Rádio e Internet',
      agencia: 'Cálix',
      grupo: 'Grupo Roma',
      campanha: 'Projeto anual de rádio e portal',
      praca: 'Belém',
      periodo: 'jun/25 a ago/26',
      valor: 175151.04,
      itens: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 122921.35, plano: '2.849 spots de 30"' },
        { rotulo: 'Portal Roma News', meio: 'internet', valor: 54093, plano: '365 diárias de banner', entregue: 'outubro: 30,8 mil impressões' },
        { rotulo: 'Bônus do portal e da rádio', meio: 'internet', valor: 0, plano: 'entrevistas, matérias e posts' },
      ],
      visibilidade: '2.849 spots na Roma FM e um ano de banners no Roma News, com entrevistas ao vivo, matérias e posts de bônus.',
      insight:
        'Rádio com custo por spot bem abaixo das emissoras da região. No portal, o custo por mil impressões medido ficou acima dos portais regionais: numa renovação, vale comprar por impressão.',
      recomendacao: 'recomendado',
      saldo: { valor: 59566.32, texto: 'seguiu rodando até agosto de 2026' },
      medidas: [
        { rotulo: 'Roma FM', meio: 'radio', valor: 122921.35, unidade: 'insercoes', quantidade: 2849, origem: 'plano de mídia' },
        // medição de 14 a 31 de outubro: 18 diárias (R$ 2.667,62), 93% das impressões previstas
        { rotulo: 'Portal Roma News', meio: 'internet', valor: 2667.62, unidade: 'impressoes', quantidade: 30817, contratado: 33137, grupo: 'regional', origem: 'medição dos portais' },
      ],
    },
    // ---------------------------------------------------- Grupo Liberal (Escala)
    {
      id: 'liberal-25',
      nome: 'Projetos Grupo Liberal',
      nomeControle: 'Projetos Grupo Liberal 2025 (COP30 e Círio)',
      agencia: 'Escala',
      grupo: 'Grupo Liberal',
      campanha: 'Riqueza (COP30 e Círio)',
      praca: 'Belém',
      periodo: 'abr/25 a mar/26',
      valor: 1153460.58,
      itens: [
        { rotulo: 'Jornal O Liberal', meio: 'jornal', valor: 734977.3, plano: '14 anúncios e 6 de bônus' },
        { rotulo: 'Jornal Amazônia', meio: 'jornal', valor: 278618.96, plano: '13 páginas duplas e 5 de bônus' },
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 95623.2, plano: '4 mi de impressões e 24 diárias', entregue: '4 mi de impressões' },
        { rotulo: 'Rádios Liberal FM e Liberal Mais', meio: 'radio', valor: 44241.12, plano: '396 spots de 30"' },
        { rotulo: 'Vídeos e posts no portal', meio: 'internet', valor: 0, plano: '72 diárias' },
      ],
      visibilidade: '38 anúncios nos jornais O Liberal e Amazônia (11 de bônus), 396 spots nas rádios do grupo e 4 milhões de impressões no portal, mais 72 diárias de vídeos e posts.',
      insight:
        'COP30 e Círio no Grupo Liberal, com jornal, rádio e portal. Rádio e portal saíram abaixo da mediana de preço, e o saldo virou anúncios no jornal no início de 2026.',
      recomendacao: 'recomendado',
      saldo: { valor: 440607.06, texto: 'virou anúncios no jornal em janeiro e março de 2026' },
      medidas: [
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 95623.2, unidade: 'impressoes', quantidade: 4000000, grupo: 'nacional', origem: 'relatório de entrega' },
        { rotulo: 'Rádios do grupo', meio: 'radio', valor: 44241.12, unidade: 'insercoes', quantidade: 396, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'libtalks-25',
      nome: 'LibTalks',
      nomeControle: 'Projeto LibTalks',
      agencia: 'Escala',
      grupo: 'Grupo Liberal',
      campanha: 'Riqueza',
      praca: 'Belém',
      periodo: 'out/25 a jan/26',
      valor: 170207.02,
      itens: [
        { rotulo: 'Jornal O Liberal', meio: 'jornal', valor: 135477.03, plano: '2 páginas e 2 meias páginas' },
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 34729.99, plano: '1,65 mi de impressões', entregue: '1,65 mi de impressões' },
        { rotulo: 'Evento, lives e redes', meio: 'internet', valor: 0, plano: 'lives, cortes, convites e posts' },
      ],
      visibilidade: 'Duas páginas e duas meias páginas no O Liberal, 1,65 milhão de impressões no portal e a marca no evento, nas lives e nas redes do grupo.',
      insight: 'Patrocínio do evento de entrevistas do Grupo Liberal, com a marca nas rodas de conversa e portal abaixo da mediana de preço.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'Portal OLiberal', meio: 'internet', valor: 34729.99, unidade: 'impressoes', quantidade: 1650000, grupo: 'nacional', origem: 'relatório de entrega' },
      ],
    },
    {
      id: 'horizonte-25',
      nome: 'Horizonte Amazônia',
      nomeControle: 'Projeto Horizonte Amazônia – TV Liberal',
      agencia: 'Escala',
      grupo: 'Grupo Liberal · TV Liberal',
      campanha: 'Riqueza',
      praca: 'Belém e interior do Pará',
      periodo: 'out a nov/25',
      valor: 49927.16,
      itens: [
        { rotulo: 'TV Liberal · 7 cidades', meio: 'tv', valor: 44906.79, plano: '266 inserções em 5 sábados' },
        { rotulo: 'G1 Pará', meio: 'internet', valor: 4671.8, plano: '231.510 impressões', entregue: '231 mil impressões e 255 cliques' },
      ],
      visibilidade: '266 inserções na TV Liberal em Belém e em seis cidades do interior e 231 mil impressões no G1 Pará, com 255 cliques.',
      insight: 'Série na TV Liberal com alcance no interior do Pará, a um custo por inserção bem abaixo da mediana dos canais. O portal também ficou abaixo.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'TV Liberal', meio: 'tv', valor: 44906.79, unidade: 'insercoes', quantidade: 266, origem: 'plano de mídia' },
        { rotulo: 'G1 Pará', meio: 'internet', valor: 4671.8, unidade: 'impressoes', quantidade: 231510, ctr: 255 / 231510, grupo: 'nacional', origem: 'relatório de entrega' },
      ],
    },

    // ------------------------------------------------------ COP30 na TV (Escala)
    {
      id: 'sbt-25',
      nome: 'SBT Amazônia na COP30',
      nomeControle: 'Projeto SBT Amazônia na COP30',
      agencia: 'Escala',
      grupo: 'Grupo Norte · SBT',
      campanha: 'Riqueza (COP30)',
      praca: 'Belém e Manaus',
      periodo: 'out a nov/25',
      valor: 940000,
      itens: [
        { rotulo: 'TV SBT', meio: 'tv', valor: 584998.66, plano: '1.012 chamadas e 40 comerciais' },
        { rotulo: 'Portal Norte', meio: 'internet', valor: 281365.5, plano: '51 diárias de 2 banners' },
        { rotulo: 'Rádio Norte FM', meio: 'radio', valor: 73635.84, plano: '1.020 chamadas de 5"' },
        { rotulo: 'Merchandising e entrevistas', meio: 'tv', valor: 0, plano: 'ações durante a cobertura' },
      ],
      visibilidade: '1.052 chamadas e comerciais na TV SBT, 1.020 chamadas na rádio Norte FM, em rede, e 51 diárias de banner no Portal Norte, durante a COP30.',
      insight:
        'Cobertura da COP30 em Belém e Manaus. A TV ficou um pouco acima da mediana dos canais; a rádio, bem abaixo da mediana das emissoras.',
      recomendacao: 'recomendado',
      semComparacao: 'Portal Norte (R$ 281 mil): comprado por diária, fora da comparação.',
      medidas: [
        { rotulo: 'TV SBT', meio: 'tv', valor: 584998.66, unidade: 'insercoes', quantidade: 1052, origem: 'plano de mídia' },
        { rotulo: 'Rádio Norte FM', meio: 'radio', valor: 73635.84, unidade: 'insercoes', quantidade: 1020, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'record-25',
      nome: 'Record COP30',
      nomeControle: 'Projeto COP 30 Record',
      agencia: 'Escala',
      grupo: 'Record TV Belém',
      campanha: 'Riqueza (COP30)',
      praca: 'Belém',
      periodo: 'nov/25',
      valor: 188077.82,
      itens: [
        { rotulo: 'Record TV Belém', meio: 'tv', valor: 188077.82, plano: '92 inserções e 30 merchandisings' },
        { rotulo: 'R7 Pará e YouTube', meio: 'internet', valor: 0, plano: '150 mil impressões', entregue: '150 mil impressões e 88 cliques' },
        { rotulo: 'Redes e lives', meio: 'internet', valor: 0, plano: '1,8 mi de impactos estimados' },
      ],
      visibilidade: '92 inserções e 30 merchandisings ao vivo na Record TV Belém e, de bônus, 150 mil impressões no R7 e 1,8 milhão de impactos nas redes.',
      insight:
        'Cobertura da COP30 com merchandising ao vivo nos programas locais, formato que custa mais que a inserção comum; por isso o preço fica acima da mediana dos canais. Portal e redes vieram de bônus.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'Record TV Belém', meio: 'tv', valor: 188077.82, unidade: 'insercoes', quantidade: 122, origem: 'plano de mídia' },
      ],
    },

    // ------------------------------------------------------------ outros (Escala)
    {
      id: 'banzeiro-25',
      nome: 'Banzeiro da Esperança',
      nomeControle: 'Projeto Banzeiro da Esperança – Rede Amazônica',
      agencia: 'Escala',
      grupo: 'Grupo Rede Amazônica',
      campanha: 'Riqueza (COP30)',
      praca: 'Região Norte',
      periodo: 'nov/25',
      valor: 299999.99,
      itens: [
        { rotulo: 'TV Amazon Sat', meio: 'tv', valor: 275734.89, plano: '8 programas de 45 min e 16 vinhetas' },
        { rotulo: 'Portal Amazônia', meio: 'internet', valor: 19762.69, plano: '19 diárias, 4 formatos' },
        { rotulo: 'Rádio CBN Belém', meio: 'radio', valor: 4502.41, plano: '250 chamadas de 5"' },
        { rotulo: 'Redes da Rede Amazônica', meio: 'internet', valor: 0, plano: '800 mil impactos estimados' },
      ],
      visibilidade: 'Oito programas de 45 minutos e 16 vinhetas na Amazon Sat, 250 chamadas na CBN Belém, banners no Portal Amazônia e 800 mil impactos estimados nas redes, de bônus.',
      insight:
        'Programa próprio durante a COP30: a marca do banco associada a conteúdo sobre a região, formato que vale pela exposição, e não pelo preço por inserção. A rádio saiu bem abaixo da mediana.',
      recomendacao: 'recomendado',
      semComparacao: 'TV (92% do valor): programa próprio, sem comparação por inserção; portal comprado por diária.',
      medidas: [
        { rotulo: 'Rádio CBN Belém', meio: 'radio', valor: 4502.41, unidade: 'insercoes', quantidade: 250, origem: 'plano de mídia' },
      ],
    },
    {
      id: 'nazare-25',
      nome: 'Fundação Nazaré · Círio',
      nomeControle: 'Projeto Fundação Nazaré 2025',
      agencia: 'Escala',
      grupo: 'Rede Nazaré',
      campanha: 'Círio 2025',
      praca: 'Belém',
      periodo: 'set a out/25',
      valor: 70000,
      itens: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.51, plano: '135 comerciais e 180 chamadas' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.22, plano: '135 spots e 180 chamadas' },
        { rotulo: 'Portal Nazaré', meio: 'internet', valor: 1985.28, plano: '44 diárias de banner' },
      ],
      visibilidade: '315 comerciais e chamadas na TV Nazaré (cinco comerciais de bônus), 315 na rádio Nazaré FM e banner no portal, com transmissões ao vivo da festa.',
      insight: 'Cobertura do Círio na emissora da própria festa, com inserções de TV e rádio bem abaixo da mediana de preço.',
      recomendacao: 'recomendado',
      medidas: [
        { rotulo: 'TV Nazaré', meio: 'tv', valor: 52104.51, unidade: 'insercoes', quantidade: 315, origem: 'plano de mídia' },
        { rotulo: 'Rádio Nazaré FM', meio: 'radio', valor: 15910.22, unidade: 'insercoes', quantidade: 315, origem: 'plano de mídia' },
      ],
    },
  ],
}
