/**
 * Tipos e contas dos levantamentos de projetos regionais. Os dados de cada ano
 * ficam em 2025.ts e 2026.ts; anos.ts junta os dois para o seletor da capa.
 *
 * Regras (decididas com o usuário em 28/12/2026):
 *   - valor = desembolso (94%) do controle de investimentos;
 *   - cada ano é mostrado sozinho, sem comparação entre 2025 e 2026.
 *
 * Situação de cada item do plano:
 *   comprovado  foto, book fotográfico, comprovante de publicação, relatório
 *               do veículo com prints ou medição dos portais;
 *   informado   a agência ou o veículo diz que foi ao ar (planilha de
 *               veiculação ou relatório), sem comprovante anexado;
 *   parcial     parte entregue, na mesma unidade do plano (ex.: 141 de 146);
 *   no-ar       período ainda não terminou;
 *   sem         nenhum registro de entrega.
 * Item bonificado tem valor 0: aparece no cartão, mas não pesa na conta.
 */

export type MeioId = 'ooh' | 'tv' | 'jornal' | 'radio' | 'internet'
export type SituacaoItem = 'comprovado' | 'informado' | 'parcial' | 'no-ar' | 'sem'
export type Fonte = 'foto' | 'comprovante' | 'veiculo' | 'veiculado' | 'relatorio' | 'controle' | 'medicao'

export interface Item {
  rotulo: string
  meio: MeioId
  /** desembolso; 0 = bonificação (ou valor incluído em outro item, ver valorRotulo) */
  valor: number
  /** o que a coluna Valor mostra quando valor = 0; padrão "bônus" */
  valorRotulo?: string
  plano: string
  entregue: string
  situacao: SituacaoItem
  /** em 'parcial': quanto do valor tem entrega e de que tipo */
  parcial?: { valor: number; tipo: 'comprovado' | 'informado' }
  fonte?: Fonte
}

/**
 * Quantidade usada no custo-benefício (ver eficiencia.ts): uma linha de plano,
 * de medição ou de relatório, com o valor que ela cobre.
 */
export interface Medida {
  rotulo: string
  meio: Exclude<MeioId, 'jornal'>
  /** desembolso que a quantidade cobre (pode ser só parte do projeto) */
  valor: number
  unidade: 'impactos' | 'insercoes' | 'impressoes'
  quantidade: number
  /** portais: grupo da régua (o mesmo do deck Mídias contratadas) */
  grupo?: 'nacional' | 'regional'
  /** portais: o contratado, na mesma unidade, para a entrega contra o contratado */
  contratado?: number
  /** portais: viewability e taxa de clique medidas */
  va?: number
  ctr?: number
  /** "plano da Capital de Giro", "medição dos portais"... */
  origem: string
}

export interface Projeto {
  id: string
  nome: string
  /** como aparece no controle de investimentos */
  nomeControle: string
  agencia: 'Cálix' | 'Escala'
  praca: string
  /** "abr a jul" */
  periodo: string
  /** desembolso do controle de investimentos */
  valor: number
  itens: Item[]
  texto: string
  /** frase em linguagem do cliente, no bloco "Insight" do cartão (era o "Ou seja") */
  insight: string
  /** observação extra, só no cartão largo */
  nota?: string
  /** meios no topo do cartão, quando os itens não mostram todos (bônus agrupado) */
  meios?: string
  /**
   * Quantidades para o custo-benefício. Sem este campo o projeto não tem selo
   * de custo-benefício (2025); com a lista vazia, o selo sai pelas regras.
   */
  medidas?: Medida[]
}

export const MEIOS: Record<MeioId, string> = {
  ooh: 'Mídia exterior',
  tv: 'TV',
  jornal: 'Jornal',
  radio: 'Rádio',
  internet: 'Internet',
}

export const FONTES: Record<Fonte, string> = {
  foto: 'fotos e books do veículo',
  comprovante: 'comprovantes de publicação',
  veiculo: 'relatórios do próprio veículo',
  veiculado: 'planilha de veiculação da agência',
  relatorio: 'relatório de entrega da agência',
  controle: 'controle de execução da agência',
  medicao: 'medição dos portais',
}

export type Ano = 2025 | 2026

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
}

// ------------------------------------------------------------- contas

export interface Partes {
  comprovado: number
  informado: number
  noAr: number
  sem: number
}

/** Quanto do valor de um item está em cada situação. */
export function partesItem(i: Item): Partes {
  const p: Partes = { comprovado: 0, informado: 0, noAr: 0, sem: 0 }
  if (i.situacao === 'comprovado') p.comprovado = i.valor
  else if (i.situacao === 'informado') p.informado = i.valor
  else if (i.situacao === 'no-ar') p.noAr = i.valor
  else if (i.situacao === 'sem') p.sem = i.valor
  else if (i.parcial) {
    p[i.parcial.tipo] = i.parcial.valor
    p.sem = i.valor - i.parcial.valor
  } else p.sem = i.valor
  return p
}

export function somar(lista: Partes[]): Partes {
  return lista.reduce(
    (a, p) => ({ comprovado: a.comprovado + p.comprovado, informado: a.informado + p.informado, noAr: a.noAr + p.noAr, sem: a.sem + p.sem }),
    { comprovado: 0, informado: 0, noAr: 0, sem: 0 },
  )
}

/**
 * Partes do projeto, na escala do valor do controle. Os itens somam o plano,
 * que em quatro projetos de 2025 não bate com o controle (Kallas, Diário do
 * Pará, Grupo Roma e Horizonte); a proporção é aplicada ao valor.
 */
export function partesProjeto(p: Projeto): Partes {
  const s = somar(p.itens.map(partesItem))
  const base = s.comprovado + s.informado + s.noAr + s.sem
  if (!base) return { comprovado: 0, informado: 0, noAr: 0, sem: p.valor }
  const k = p.valor / base
  return { comprovado: s.comprovado * k, informado: s.informado * k, noAr: s.noAr * k, sem: s.sem * k }
}

export type SituacaoProjeto = 'comprovada' | 'informada' | 'em-veiculacao' | 'parcial' | 'sem'

/** Selo do projeto pela parte do valor que tem entrega. */
export function situacaoProjeto(p: Projeto): SituacaoProjeto {
  const s = partesProjeto(p)
  const f = (v: number) => v / p.valor
  if (f(s.comprovado) >= 0.95) return 'comprovada'
  if (f(s.comprovado + s.informado + s.noAr) >= 0.95) return s.noAr > 0 ? 'em-veiculacao' : 'informada'
  if (s.comprovado + s.informado > 0) return 'parcial'
  return 'sem'
}

export interface Resumo {
  total: number
  partes: Partes
  porAgencia: { agencia: Projeto['agencia']; valor: number; projetos: number }[]
  /** investimento por meio, somando os itens pagos de todos os projetos */
  porMeio: { id: MeioId; rotulo: string; valor: number; partes: Partes; projetos: number }[]
  /** itens pagos sem nenhum registro, do maior para o menor */
  semRegistro: { p: Projeto; i: Item; sem: number }[]
}

export function resumir(projetos: Projeto[]): Resumo {
  const porMeio = (Object.keys(MEIOS) as MeioId[])
    .map((id) => {
      const doMeio = projetos.flatMap((p) => p.itens.filter((i) => i.meio === id && i.valor > 0).map((i) => ({ p, i })))
      const partes = somar(doMeio.map(({ i }) => partesItem(i)))
      return {
        id,
        rotulo: MEIOS[id],
        valor: partes.comprovado + partes.informado + partes.noAr + partes.sem,
        partes,
        projetos: new Set(doMeio.map(({ p }) => p.id)).size,
      }
    })
    .filter((m) => m.valor > 0)
    .sort((a, b) => b.valor - a.valor)

  return {
    total: projetos.reduce((a, p) => a + p.valor, 0),
    partes: somar(projetos.map(partesProjeto)),
    porAgencia: (['Cálix', 'Escala'] as const)
      .map((agencia) => ({
        agencia,
        valor: projetos.filter((p) => p.agencia === agencia).reduce((a, p) => a + p.valor, 0),
        projetos: projetos.filter((p) => p.agencia === agencia).length,
      }))
      .filter((a) => a.projetos > 0),
    porMeio,
    semRegistro: projetos
      .flatMap((p) => p.itens.map((i) => ({ p, i, sem: partesItem(i).sem })))
      .filter((x) => x.sem > 0)
      .sort((a, b) => b.sem - a.sem),
  }
}
