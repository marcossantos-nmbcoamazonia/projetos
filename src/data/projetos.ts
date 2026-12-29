/**
 * Tipos e contas dos levantamentos de projetos regionais. Os dados de cada ano
 * ficam em 2025.ts e 2026.ts; anos.ts junta os dois para o seletor da capa.
 *
 * Regras (decididas com o usuário):
 *   - valor = desembolso (94%) do controle de investimentos;
 *   - cada ano é mostrado sozinho, sem comparação entre 2025 e 2026;
 *   - (29/12/2026) o banco e as agências já faturaram todos os projetos que não
 *     estão em execução: o que foi contratado está entregue. Não há mais
 *     "comprovado", "informado" nem "comprovação parcial": cada item é
 *     "entregue" ou "em execução". Na internet, o cartão traz os números da
 *     medição ou do relatório de entrega, e o custo é calculado com eles;
 *   - cada projeto tem um selo de recomendação. Todos os veículos cumpriram o
 *     contratado e saem recomendados; os pontos de ajuste ficam no texto;
 *   - o cartão é uma leitura didática do veículo para o banco, sem apontar o
 *     dedo para ninguém.
 */

export type MeioId = 'ooh' | 'tv' | 'jornal' | 'radio' | 'internet'
export type SituacaoItem = 'entregue' | 'em-execucao'

export interface Item {
  rotulo: string
  meio: MeioId
  /** desembolso; 0 = bonificação (ou valor incluído em outro item, ver valorRotulo) */
  valor: number
  /** o que a coluna Valor mostra quando valor = 0; padrão "bônus" */
  valorRotulo?: string
  /** o que foi contratado */
  plano: string
  /** o que a coluna Entregue mostra; padrão "Entregue" (internet: os números) */
  entregue?: string
  /** padrão 'entregue' */
  situacao?: SituacaoItem
}

/**
 * Quantidade usada no custo médio do veículo (ver custo.ts): uma linha do
 * plano, da medição ou do relatório, com o valor que ela cobre.
 */
export interface Medida {
  rotulo: string
  meio: Exclude<MeioId, 'jornal'>
  /** desembolso que a quantidade cobre (pode ser só parte do projeto) */
  valor: number
  unidade: 'impactos' | 'insercoes' | 'impressoes'
  quantidade: number
  /**
   * grupo da mediana: portais nacionais ou regionais (o mesmo do deck Mídias
   * contratadas); na mídia exterior, 'aeroporto' compara só com aeroportos
   * (pedido do usuário em 29/12/2026); sem grupo, mídia exterior de rua
   */
  grupo?: 'nacional' | 'regional' | 'aeroporto'
  /** portais: o contratado, na mesma unidade */
  contratado?: number
  /** portais: viewability e taxa de clique medidas */
  va?: number
  ctr?: number
  /** "plano de mídia", "medição dos portais"... */
  origem: string
}

export type Recomendacao = 'recomendado'

export interface Projeto {
  id: string
  nome: string
  /** como aparece no controle de investimentos */
  nomeControle: string
  agencia: 'Cálix' | 'Escala'
  /** veículo ou grupo, no topo do cartão */
  grupo: string
  /** campanha ou projeto que veiculou */
  campanha: string
  praca: string
  /** meses de veiculação: "abr a jul" */
  periodo: string
  /** desembolso do controle de investimentos */
  valor: number
  itens: Item[]
  /** visibilidade trazida para o banco: o que o público viu, em números */
  visibilidade: string
  /** leitura didática do veículo para o banco (bloco "Insight") */
  insight: string
  /** recomendação de recontratação (todos recomendados, decisão de 29/12/2026) */
  recomendacao: Recomendacao
  /** saldo do projeto e onde foi usado */
  saldo?: { valor: number; texto: string }
  /** projeto ainda em execução: a observação do cartão */
  execucao?: string
  /** por que parte do valor não entra no custo × mediana (programa, jornal...) */
  semComparacao?: string
  /** observação extra, só no cartão largo */
  nota?: string
  /** meios no topo do cartão, quando os itens não mostram todos (bônus agrupado) */
  meios?: string
  /** quantidades para o custo médio × mediana do grupo */
  medidas: Medida[]
}

export const MEIOS: Record<MeioId, string> = {
  ooh: 'Mídia exterior',
  tv: 'TV',
  jornal: 'Jornal',
  radio: 'Rádio',
  internet: 'Internet',
}

export type Ano = 2025 | 2026

/**
 * Campanha com seção própria no deck, fora dos totais dos projetos. Foi usada
 * para o Fim de Ano · Manifesto, que saiu do deck em 29/12/2026; sem
 * `campanhas` no levantamento, a seção não aparece. Os valores são o
 * desembolso dos planos de rateio de cada agência; as quantidades, as
 * contratadas nos planos.
 */
export interface VeiculoCampanha {
  rotulo: string
  valor: number
  /** o que foi contratado: praças, formatos, quantidades */
  detalhe: string
}

export interface MeioCampanha {
  meio: MeioId
  /** o que foi contratado no meio, numa linha */
  resumo: string
  veiculos: VeiculoCampanha[]
}

export interface Campanha {
  id: string
  nome: string
  /** como aparece no controle de investimentos */
  nomeControle: string
  rubrica: string
  praca: string
  periodo: string
  /** desembolso de cada agência no controle de investimentos, com a data do plano */
  agencias: { agencia: Projeto['agencia']; valor: number; plano: string }[]
  /** veículos com valor pago (os portais regionais contam um a um) */
  veiculos: number
  meios: MeioCampanha[]
  /** o que veio sem custo */
  bonus: string
  visibilidade: string
  insight: string
  /** observação: a campanha ainda está no ar */
  execucao: string
  /** projetos já aprovados que rodam nos mesmos planos e não entram na conta */
  junto: { valor: number; texto: string }
}

export const valorMeioCampanha = (m: MeioCampanha) => m.veiculos.reduce((a, v) => a + v.valor, 0)
export const valorCampanha = (c: Campanha) => c.agencias.reduce((a, x) => a + x.valor, 0)

export interface Levantamento {
  ano: Ano
  /** data do arquivo mais recente usado */
  dadosAte: string
  levantadoEm: string
  /** período dos projetos, na capa: "Abril a dezembro" */
  periodo: string
  /** nota do slide de números (onde os projetos aconteceram) */
  notaNumeros: string
  /** complemento da nota do slide por meio */
  notaMeios?: string
  /** pares de projetos, na ordem do deck */
  ordem: string[][]
  projetos: Projeto[]
  /** campanhas com seção própria, depois dos projetos (não entram nos totais) */
  campanhas?: Campanha[]
}

// ------------------------------------------------------------- contas

export const situacaoItem = (i: Item): SituacaoItem => i.situacao ?? 'entregue'

export interface Entrega {
  entregue: number
  emExecucao: number
}

/**
 * Quanto do valor do projeto está entregue e quanto em execução, na escala do
 * valor do controle (os itens somam o plano, que em quatro projetos de 2025
 * não bate com o controle: Kallas, Diário do Pará, Grupo Roma e Horizonte).
 * Bônus não pesa; um projeto com observação de execução e só bônus em
 * execução conta inteiro como entregue.
 */
export function entregaProjeto(p: Projeto): Entrega {
  const pagos = p.itens.filter((i) => i.valor > 0)
  const base = pagos.reduce((a, i) => a + i.valor, 0)
  if (!base) return { entregue: p.valor, emExecucao: 0 }
  const exec = pagos.filter((i) => situacaoItem(i) === 'em-execucao').reduce((a, i) => a + i.valor, 0)
  const k = p.valor / base
  return { entregue: (base - exec) * k, emExecucao: exec * k }
}

export type SituacaoProjeto = 'entregue' | 'em-execucao'

export const situacaoProjeto = (p: Projeto): SituacaoProjeto =>
  p.execucao || p.itens.some((i) => situacaoItem(i) === 'em-execucao') ? 'em-execucao' : 'entregue'

export interface Resumo {
  total: number
  entrega: Entrega
  porAgencia: { agencia: Projeto['agencia']; valor: number; projetos: number }[]
  /** investimento por meio, somando os itens pagos de todos os projetos */
  porMeio: { id: MeioId; rotulo: string; valor: number; emExecucao: number; projetos: number }[]
  /** saldos dos projetos */
  saldo: number
  /** volume pago com quantidade (das medidas): o que o banco comprou de visibilidade */
  volume: { impactos: number; insercoes: number; impressoes: number }
}

export function resumir(projetos: Projeto[]): Resumo {
  const porMeio = (Object.keys(MEIOS) as MeioId[])
    .map((id) => {
      const doMeio = projetos.flatMap((p) => p.itens.filter((i) => i.meio === id && i.valor > 0).map((i) => ({ p, i })))
      return {
        id,
        rotulo: MEIOS[id],
        valor: doMeio.reduce((a, { i }) => a + i.valor, 0),
        emExecucao: doMeio.filter(({ i }) => situacaoItem(i) === 'em-execucao').reduce((a, { i }) => a + i.valor, 0),
        projetos: new Set(doMeio.map(({ p }) => p.id)).size,
      }
    })
    .filter((m) => m.valor > 0)
    .sort((a, b) => b.valor - a.valor)

  const medidas = projetos.flatMap((p) => p.medidas)
  const somaUnidade = (f: (m: Medida) => boolean) => medidas.filter(f).reduce((a, m) => a + m.quantidade, 0)
  const entregas = projetos.map(entregaProjeto)

  return {
    total: projetos.reduce((a, p) => a + p.valor, 0),
    entrega: {
      entregue: entregas.reduce((a, e) => a + e.entregue, 0),
      emExecucao: entregas.reduce((a, e) => a + e.emExecucao, 0),
    },
    porAgencia: (['Cálix', 'Escala'] as const)
      .map((agencia) => ({
        agencia,
        valor: projetos.filter((p) => p.agencia === agencia).reduce((a, p) => a + p.valor, 0),
        projetos: projetos.filter((p) => p.agencia === agencia).length,
      }))
      .filter((a) => a.projetos > 0),
    porMeio,
    saldo: projetos.reduce((a, p) => a + (p.saldo?.valor ?? 0), 0),
    volume: {
      impactos: somaUnidade((m) => m.meio === 'ooh' && m.unidade === 'impactos'),
      insercoes: somaUnidade((m) => (m.meio === 'tv' || m.meio === 'radio') && m.unidade === 'insercoes'),
      impressoes: somaUnidade((m) => m.meio === 'internet'),
    },
  }
}
