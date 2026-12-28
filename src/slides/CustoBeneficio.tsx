/**
 * Custo-benefício por projeto: o selo de cada um, com a mesma régua e os
 * mesmos nomes do deck "Mídias contratadas 2026" (ver data/eficiencia.ts).
 * Só aparece no ano que tem essa leitura (2026). Como no outro deck, o selo é
 * leitura de eficiência, não indicação de compra.
 */
import { useAno } from '../data/anos'
import { brlUnidade, eficiencia, REGUA, sinaisCurtos, type Eficiencia, type LeituraCusto, type Selo } from '../data/eficiencia'
import type { Projeto } from '../data/projetos'
import { Editavel } from '../textos/Textos'
import { Assinatura, LARGURA_UTIL, MARGEM, Nota, Palco } from './editorial'
import { SECAO } from './Abertura'
import { brl, brlCheio, Cabecalho, COR_PIOR, dataCurta, FaixaKpis, SELO, SeloCusto, TEXTO_FRACO, Tabela } from './ui'

const ORDEM_SELO: Selo[] = ['bom', 'medio', 'baixo', 'solicitar', 'comprovada']

/** O ano tem leitura de custo-benefício? */
export const temCustoBeneficio = (projetos: Projeto[]) => projetos.some((p) => !!p.medidas)

/** "Inserção na TV", "Mil impactos", "Mil impressões" */
function comparado(l: LeituraCusto): string {
  const m = l.medida
  if (m.meio === 'tv') return 'inserção na TV'
  if (m.meio === 'radio') return 'inserção no rádio'
  if (m.meio === 'internet') return 'mil impressões'
  return m.unidade === 'impactos' ? 'mil impactos' : 'inserção'
}

function Relacao({ l }: { l: LeituraCusto }) {
  const r = l.razao
  const txt = r < 0.95 ? `${Math.round((1 - r) * 100)}% abaixo` : r <= 1.05 ? 'na mediana' : `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(r)}× a mediana`
  const cor = r >= 2 ? COR_PIOR : r <= 0.5 ? 'var(--lima)' : 'var(--areia)'
  const motivo = sinaisCurtos(l)
  return (
    <span>
      <span style={{ color: cor }}>{txt}</span>
      {motivo && <span style={{ color: COR_PIOR }}> · {motivo}</span>}
    </span>
  )
}

export function CustoBeneficio() {
  const { L, R } = useAno()
  const linhas = L.projetos
    .map((p) => ({ p, e: eficiencia(p) }))
    .filter((x): x is { p: Projeto; e: Eficiencia } => !!x.e)
    .sort((a, b) => ORDEM_SELO.indexOf(b.e.selo) - ORDEM_SELO.indexOf(a.e.selo) || b.p.valor - a.p.valor)
  const porSelo = ORDEM_SELO.map((s) => {
    const ds = linhas.filter((x) => x.e.selo === s)
    return { s, n: ds.length, valor: ds.reduce((a, x) => a + x.p.valor, 0) }
  }).filter((x) => x.n > 0)
  const baixo = porSelo.find((x) => x.s === 'baixo')
  const bom = porSelo.find((x) => x.s === 'bom')
  const titulo = baixo
    ? `*${brl(baixo.valor)}* em projetos com baixo custo-benefício, de ${brl(R.total)}`
    : bom
      ? `*${brl(bom.valor)}* em projetos com bom custo-benefício, de ${brl(R.total)}`
      : `Custo-benefício dos ${linhas.length} projetos`
  const alturaLinha = Math.min(31, Math.floor(340 / Math.max(linhas.length, 1)))
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-1.jpg">
      <Cabecalho secao="Custo-benefício" largura={LARGURA_UTIL} titulo={<Editavel id="custo.titulo" campo="Título" padrao={titulo} />} />
      <FaixaKpis
        top={160}
        tamanho={24}
        itens={porSelo.map((x) => ({
          rotulo: SELO[x.s].rotulo,
          valor: brl(x.valor),
          detalhe: `${x.n} ${x.n === 1 ? 'projeto' : 'projetos'}`,
          cor: x.s === 'bom' ? 'var(--lima)' : x.s === 'baixo' ? COR_PIOR : undefined,
        }))}
      />
      <Tabela
        top={262}
        alturaLinha={alturaLinha}
        fonte={14}
        linhas={linhas}
        chave={(x) => x.p.id}
        colunas={[
          { titulo: 'Projeto', largura: '1fr', render: ({ p }) => p.nome },
          { titulo: 'Valor', largura: '104px', alinhar: 'right', render: ({ p }) => brlCheio(p.valor) },
          {
            titulo: 'Custo comparado',
            largura: '196px',
            render: ({ e }) => {
              const l = e.leituras[0]
              return l ? (
                <span>
                  {brlUnidade(l.custo)} <span style={{ color: TEXTO_FRACO }}>por {comparado(l)}</span>
                </span>
              ) : (
                <span style={{ color: TEXTO_FRACO }}>{e.temJornal ? 'jornal, sem tiragem' : 'sem quantidade'}</span>
              )
            },
          },
          { titulo: 'Mediana', largura: '76px', alinhar: 'right', render: ({ e }) => (e.leituras[0] ? <span style={{ color: TEXTO_FRACO }}>{brlUnidade(e.leituras[0].mediana)}</span> : '') },
          { titulo: 'Leitura', largura: '214px', render: ({ e }) => (e.leituras[0] ? <Relacao l={e.leituras[0]} /> : '') },
          { titulo: 'Selo', largura: '222px', render: ({ e }) => <SeloCusto tipo={e.selo} compacto /> },
        ]}
      />
      <Nota style={{ position: 'absolute', left: MARGEM, top: 628, width: LARGURA_UTIL }}>
        Mesma régua do deck Mídias contratadas (dados até {dataCurta(REGUA.dadosAte)}): custo contra a mediana dos fornecedores do mesmo meio, na mesma unidade de compra. Na tabela, a maior linha de cada projeto; o cartão do projeto traz as outras.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}
