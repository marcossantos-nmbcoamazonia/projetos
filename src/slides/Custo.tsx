/**
 * Custo × mediana, um projeto por linha (substitui o slide de custo-benefício,
 * 29/12/2026). O número de cada projeto é o índice de custo.ts: o que ele
 * custou dividido pelo que custaria pagando a mediana do grupo nas mesmas
 * quantidades. Todas as linhas dividem a mesma escala, de 0 a 3×, com a
 * mediana (1×) tracejada; acima de 3×, a barra vai até o fim e o número diz
 * quanto. Não há selo: a leitura de cada veículo está no cartão.
 */
import { useAno } from '../data/anos'
import { AEROPORTOS, indiceCusto, leiturasCusto, REGUA, relacaoCurta } from '../data/custo'
import type { Projeto } from '../data/projetos'
import { Editavel } from '../textos/Textos'
import { Assinatura, LARGURA_UTIL, MARGEM, Nota, Palco } from './editorial'
import { SECAO } from './Abertura'
import { BarraIndice, brlCheio, Cabecalho, dataCurta, INDICE_MAX, juntar, LINHA, pct, TEXTO_FRACO } from './ui'

/** Abaixo disso, a parte comparada não representa o projeto (ex.: só a rádio do Banzeiro). */
const COBERTURA_MINIMA = 0.1

const COLUNAS = { projeto: 300, comparado: 236, grafico: 376, leitura: 140, gap: 20 }

/** "TV e rádio", "mídia exterior e aeroporto": o que entrou na comparação. */
function comparado(p: Projeto): string {
  const nomes = leiturasCusto(p).map((l) => {
    const m = l.medida
    if (m.meio === 'ooh') return m.grupo === 'aeroporto' ? 'aeroporto' : 'mídia exterior'
    return m.meio === 'tv' ? 'TV' : m.meio === 'radio' ? 'rádio' : 'portal'
  })
  return juntar([...new Set(nomes)])
}

export function CustoMediana() {
  const { L } = useAno()
  const todos = L.projetos.map((p) => ({ p, i: indiceCusto(p) }))
  const linhas = todos
    .filter((x): x is { p: Projeto; i: NonNullable<typeof x.i> } => !!x.i && x.i.cobertura >= COBERTURA_MINIMA)
    .sort((a, b) => a.i.razao - b.i.razao)
  const fora = todos.filter((x) => !x.i || x.i.cobertura < COBERTURA_MINIMA).map((x) => x.p.nome)
  const naMediana = linhas.filter((x) => x.i.razao <= 1.05).length
  const alturaLinha = Math.min(32, Math.floor(330 / Math.max(linhas.length, 1)))
  const xGrafico = COLUNAS.projeto + COLUNAS.comparado + COLUNAS.gap * 2
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-1.jpg">
      <Cabecalho
        secao="Custo × mediana"
        largura={LARGURA_UTIL}
        titulo={<Editavel id="mediana.titulo" campo="Título" padrao={`*${naMediana} de ${linhas.length}* veículos com custo na mediana do grupo ou abaixo`} />}
      />
      <div style={{ position: 'absolute', left: MARGEM, top: 170, width: LARGURA_UTIL }}>
        {/* cabeçalho, com a escala do gráfico */}
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: `${COLUNAS.projeto}px ${COLUNAS.comparado}px ${COLUNAS.grafico}px ${COLUNAS.leitura}px`,
            columnGap: COLUNAS.gap,
            alignItems: 'end',
            height: 34,
            paddingBottom: 7,
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: TEXTO_FRACO,
          }}
        >
          <span>Projeto</span>
          <span>Comparado em</span>
          <span />
          <span style={{ textAlign: 'right' }}>Custo</span>
          {[0, 1, 2, 3].map((t) => (
            <span
              key={t}
              style={{
                position: 'absolute',
                bottom: 7,
                left: xGrafico + (COLUNAS.grafico * t) / INDICE_MAX,
                transform: t === 0 ? undefined : t === INDICE_MAX ? 'translateX(-100%)' : 'translateX(-50%)',
                letterSpacing: t === 1 ? '0.12em' : 0,
                color: t === 1 ? 'rgb(245 240 226 / 80%)' : TEXTO_FRACO,
                whiteSpace: 'nowrap',
              }}
            >
              {t === 1 ? 'mediana' : `${t}×`}
            </span>
          ))}
        </div>
        {linhas.map(({ p, i }) => (
          <div
            key={p.id}
            title={`${p.nome}: custou ${relacaoCurta(i.razao)} da mediana do grupo`}
            style={{
              display: 'grid',
              gridTemplateColumns: `${COLUNAS.projeto}px ${COLUNAS.comparado}px ${COLUNAS.grafico}px ${COLUNAS.leitura}px`,
              columnGap: COLUNAS.gap,
              alignItems: 'center',
              height: alturaLinha,
              borderTop: LINHA,
              fontSize: 14,
              color: 'var(--areia)',
            }}
          >
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {p.nome} <span style={{ color: TEXTO_FRACO, fontSize: 12.5 }}>{brlCheio(p.valor)}</span>
            </span>
            <span style={{ color: TEXTO_FRACO, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {comparado(p)}
              {i.cobertura < 0.5 ? ` · ${pct(i.cobertura, 0)} do valor` : ''}
            </span>
            <BarraIndice razao={i.razao} />
            <span style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', fontWeight: i.razao > INDICE_MAX ? 600 : 400 }}>
              {relacaoCurta(i.razao)}
            </span>
          </div>
        ))}
        <Nota style={{ marginTop: 26, paddingTop: 12, borderTop: LINHA }}>
          Custo = o que o projeto custou dividido pelo que custaria pagando a mediana do grupo nas mesmas quantidades (mídia exterior de rua, aeroportos, canais de TV, emissoras de rádio e portais). Medianas do deck Mídias contratadas (dados até {dataCurta(REGUA.dadosAte)}); aeroportos só contra aeroportos ({juntar(AEROPORTOS.map((a) => a.veiculo))}).
          {fora.length > 0 && ` Fora do gráfico, porque a maior parte do valor não tem quantidade comparável: ${juntar(fora)}.`}
        </Nota>
      </div>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}
