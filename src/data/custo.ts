/**
 * Custo médio do veículo × mediana do grupo (pedido do usuário em 29/12/2026,
 * no lugar do selo de custo-benefício). Não gera selo: o gráfico mostra onde o
 * veículo ficou, e a leitura do cartão explica.
 *
 * Régua: medianas do deck "Mídias contratadas 2026" (snapshot gerado em
 * 28/12/2026, dados até 14/12/2026), a mesma para 2025 e 2026, porque não há
 * régua de 2025. O número de um projeto é julgado contra elas, mas não as move.
 *
 * Grupos:
 *   mídia exterior de rua  painéis, mobiliário urbano e shopping: custo por mil
 *                          impactos ou por inserção. As medianas foram
 *                          recalculadas sem as linhas de aeroporto (Kallas e
 *                          Gol), com a mesma regra do outro deck;
 *   aeroportos             só contra aeroportos (o usuário pediu, porque o
 *                          aeroporto é mais caro): custo por mil passageiros,
 *                          mediana das três compras de aeroporto do banco em
 *                          2025 e 2026 (AEROPORTOS, abaixo);
 *   TV e rádio             custo por inserção contra a mediana dos canais e das
 *                          emissoras;
 *   portais                custo por mil impressões contra a mediana dos portais
 *                          nacionais ou regionais;
 *   jornal                 sem tiragem comparável: fica fora do gráfico.
 */
import type { Medida, Projeto } from './projetos'

const mediana = (xs: number[]) => {
  const a = [...xs].sort((x, y) => x - y)
  const m = a.length >> 1
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2
}

/**
 * As três compras de aeroporto, com o fluxo de passageiros dos planos:
 *   - Kallas, projeto anual 2025: 2.776.140 passageiros por mês (painel de
 *     controle de 2025, somando os formatos nas 10 cidades) × 12 meses;
 *   - JCDecaux, aeroporto de Brasília (projeto 2025): 211.879 impactos em 8
 *     meses (painel de controle de 2025);
 *   - Gol Mídia, 2026: 103.524 passageiros no período (o plano soma 115.524,
 *     mas 12.000 são de Altamira, que saiu do plano).
 */
export const AEROPORTOS = [
  { veiculo: 'Kallas', valor: 1760278.75, passageiros: 2776140 * 12 },
  { veiculo: 'JCDecaux · Brasília', valor: 447120.55, passageiros: 211879 },
  { veiculo: 'Gol Mídia', valor: 258315.94, passageiros: 103524 },
] as const

export const REGUA = {
  origem: 'deck Mídias contratadas 2026',
  dadosAte: '2026-12-14',
  /** custo por mil impactos, mediana dos fornecedores de rua (sem aeroportos) */
  oohImpactos: 17.9349035,
  /** custo por inserção, mediana dos fornecedores de rua (sem aeroportos) */
  oohInsercao: 3.065979,
  /** custo por mil passageiros, mediana das compras de aeroporto */
  aeroporto: mediana(AEROPORTOS.map((a) => (a.valor / a.passageiros) * 1000)),
  /** custo médio por inserção, mediana dos canais de TV */
  tv: 426.00085,
  /** custo por inserção, mediana das emissoras de rádio */
  radio: 225.6,
  /** custo por mil impressões, mediana dos portais (AdServer) */
  portais: { nacional: 28.677633, regional: 19.534937 },
} as const

export interface LeituraCusto {
  medida: Medida
  /** R$ por inserção ou por mil impactos/passageiros/impressões */
  custo: number
  mediana: number
  razao: number
  /** "inserção na TV", "mil impactos"... */
  unidade: string
  /** "mediana dos canais" */
  referencia: string
}

/** R$ 2,22 · R$ 29,52 · R$ 426 · R$ 1.091 (centavos só abaixo de R$ 100). */
export function brlUnidade(v: number): string {
  const casas = v < 100 ? 2 : 0
  return `R$\u00a0${new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(v)}`
}

const vezes = (r: number) => `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(r)}×`

/** "62% abaixo da mediana" · "na mediana" · "2,6× a mediana". */
export function relacao(r: number, de = 'mediana'): string {
  if (r < 0.95) return `${Math.round((1 - r) * 100)}% abaixo da ${de}`
  if (r <= 1.05) return `na ${de}`
  return `${vezes(r)} a ${de}`
}

/** "62% abaixo" · "na mediana" · "2,6×": a versão curta, para tabelas. */
export function relacaoCurta(r: number): string {
  if (r < 0.95) return `${Math.round((1 - r) * 100)}% abaixo`
  if (r <= 1.05) return 'na mediana'
  return `${vezes(r)} a mediana`
}

function ler(m: Medida): LeituraCusto | null {
  if (!(m.quantidade > 0) || !(m.valor > 0)) return null
  const de = (custo: number, mediana: number, unidade: string, referencia: string): LeituraCusto => ({
    medida: m, custo, mediana, razao: custo / mediana, unidade, referencia,
  })
  if (m.meio === 'ooh') {
    if (m.grupo === 'aeroporto') return de((m.valor / m.quantidade) * 1000, REGUA.aeroporto, 'mil passageiros', 'mediana dos aeroportos')
    if (m.unidade === 'impactos') return de((m.valor / m.quantidade) * 1000, REGUA.oohImpactos, 'mil impactos', 'mediana da mídia exterior')
    return de(m.valor / m.quantidade, REGUA.oohInsercao, 'inserção', 'mediana da mídia exterior')
  }
  if (m.meio === 'tv') return de(m.valor / m.quantidade, REGUA.tv, 'inserção na TV', 'mediana dos canais')
  if (m.meio === 'radio') return de(m.valor / m.quantidade, REGUA.radio, 'inserção no rádio', 'mediana das emissoras')
  const grupo = m.grupo === 'nacional' ? 'nacional' : 'regional'
  return de((m.valor / m.quantidade) * 1000, REGUA.portais[grupo], 'mil impressões', `mediana dos portais ${grupo === 'nacional' ? 'nacionais' : 'regionais'}`)
}

/** As leituras do projeto, da que cobre mais valor para a que cobre menos. */
export const leiturasCusto = (p: Projeto): LeituraCusto[] =>
  p.medidas.map(ler).filter((l): l is LeituraCusto => !!l).sort((a, b) => b.medida.valor - a.medida.valor)

export interface IndiceCusto {
  /** quanto o projeto custou contra o que custaria pagando a mediana: 0,41 = 59% abaixo */
  razao: number
  /** parte do valor pago (sem jornal) que tem quantidade para comparar */
  cobertura: number
}

/**
 * Um número por projeto, para o slide de resumo: o valor das linhas com
 * quantidade dividido pelo que elas custariam pagando a mediana do grupo.
 */
export function indiceCusto(p: Projeto): IndiceCusto | null {
  const ls = leiturasCusto(p)
  if (!ls.length) return null
  const pago = ls.reduce((a, l) => a + l.medida.valor, 0)
  const naMediana = ls.reduce((a, l) => a + l.medida.valor / l.razao, 0)
  const comparavel = p.itens.filter((i) => i.meio !== 'jornal').reduce((a, i) => a + i.valor, 0)
  return { razao: pago / naMediana, cobertura: comparavel > 0 ? Math.min(pago / comparavel, 1) : 0 }
}

/** Texto do cartão quando não há nada para comparar, ou o que ficou de fora. */
export function textoSemComparacao(p: Projeto): string | null {
  if (p.semComparacao) return p.semComparacao
  if (!leiturasCusto(p).length && p.itens.some((i) => i.meio === 'jornal' && i.valor > 0)) return 'Jornal não entra na comparação: não há régua de preço por tiragem.'
  return null
}
