/**
 * Divisor da seção "Por projeto" (com a legenda do cartão), o resumo final e
 * o obrigado. O resumo é um apanhado simples do que a apresentação trouxe
 * (pedido do usuário em 29/12/2026): entregas, visibilidade, custo e
 * recomendação. Cada ponto é editável.
 */
import type { ReactNode } from 'react'
import { useAno } from '../data/anos'
import { indiceCusto } from '../data/custo'
import { situacaoProjeto, valorCampanha } from '../data/projetos'
import { Editavel } from '../textos/Textos'
import { Assinatura, Eyebrow, Folhagem, LARGURA_UTIL, MARGEM, Nota, Palco } from './editorial'
import { SECAO } from './Abertura'
import { brl, corRotuloSelo, ENTREGA, juntar, LegendaCusto, LINHA, RECOMENDACAO } from './ui'

export function Divisor({ id, titulo, subtitulo, foto, posicao, children }: { id: string; titulo: string; subtitulo: string; foto: string; posicao: string; children?: ReactNode }) {
  const { L } = useAno()
  return (
    <Palco foto={foto} alt="" posicao={posicao} veu="esquerda" escurecer={0.2}>
      <Folhagem lado="direita" largura={700} opacidade={0.85} />
      <div style={{ position: 'absolute', left: MARGEM, top: 140, width: 800 }}>
        <Eyebrow>{L.ano}</Eyebrow>
        <Editavel
          as="h2"
          id={`${id}.titulo`}
          campo="Título do divisor"
          padrao={titulo}
          style={{ margin: '18px 0 0', fontSize: 96, lineHeight: 0.98, fontWeight: 300, letterSpacing: '-0.04em', color: 'var(--areia)' }}
        />
        <div style={{ width: 96, height: 3, background: 'var(--verde-neon)', margin: '30px 0 22px' }} />
        <Editavel
          as="p"
          id={`${id}.texto`}
          campo="Subtítulo do divisor"
          padrao={subtitulo}
          style={{ margin: 0, fontSize: 21, lineHeight: 1.45, fontWeight: 300, color: 'rgb(245 240 226 / 78%)' }}
        />
        {children}
      </div>
    </Palco>
  )
}

export function DivisorProjetos() {
  const { L } = useAno()
  const projetos = L.projetos
  const temExecucao = projetos.some((p) => situacaoProjeto(p) === 'em-execucao')
  const legenda: { k: string; rotulo: ReactNode; regra: string }[] = [
    { k: 'rec', rotulo: <span style={{ color: corRotuloSelo(RECOMENDACAO.recomendado) }}>{RECOMENDACAO.recomendado.rotulo}</span>, regra: RECOMENDACAO.recomendado.regra },
    { k: 'ent', rotulo: <span style={{ color: corRotuloSelo(ENTREGA.entregue) }}>{ENTREGA.entregue.rotulo}</span>, regra: ENTREGA.entregue.regra },
    ...(temExecucao ? [{ k: 'exe', rotulo: <span style={{ color: corRotuloSelo(ENTREGA['em-execucao']) }}>{ENTREGA['em-execucao'].rotulo}</span>, regra: ENTREGA['em-execucao'].regra }] : []),
    { k: 'custo', rotulo: <span style={{ color: 'var(--verde-neon)' }}>Custo × mediana</span>, regra: 'custo médio do veículo contra a mediana do mesmo grupo' },
  ]
  return (
    <Divisor
      id="divisor.projetos"
      titulo="Por projeto"
      subtitulo={`Os ${projetos.length} projetos, dois por slide: o veículo, o que foi contratado e entregue, a visibilidade para o banco, o custo contra a mediana do grupo e a nossa recomendação.`}
      foto="/assets/retrato-1.jpg"
      posicao="62% 26%"
    >
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '290px 1fr', rowGap: 10, columnGap: 16, alignItems: 'center' }}>
        {legenda.map((x) => (
          <div key={x.k} style={{ display: 'contents' }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{x.rotulo}</span>
            <span style={{ fontSize: 14, color: 'rgb(245 240 226 / 72%)' }}>{x.regra}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <LegendaCusto style={{ fontSize: 13 }} />
      </div>
      <Nota style={{ marginTop: 14, maxWidth: 760 }}>
        Os números de cada cartão vêm dos planos de mídia aprovados e dos painéis de controle das agências; na internet, da medição dos portais e dos relatórios de entrega. Mediana do grupo: o preço típico que o banco paga no mesmo tipo de mídia (régua do deck Mídias contratadas 2026); aeroportos só contra aeroportos.
      </Nota>
    </Divisor>
  )
}

// ------------------------------------------------------------------ resumo

/** 25,7 milhões · 3.056 · 297 mil */
function quantidade(v: number): string {
  const nf = (casas: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas })
  if (v >= 1e6) return `${nf(1).format(v / 1e6)} milhões`
  if (v >= 1e4) return `${nf(0).format(v / 1e3)} mil`
  return nf(0).format(v)
}

/** Apanhado do que a apresentação trouxe, em quatro pontos, mais um por campanha com seção própria. */
export function Resumo() {
  const { L, R } = useAno()
  const ps = L.projetos
  const emExecucao = ps.filter((p) => situacaoProjeto(p) === 'em-execucao')
  const indices = ps.map((p) => ({ p, i: indiceCusto(p) })).filter((x) => x.i && x.i.cobertura >= 0.1) as { p: (typeof ps)[number]; i: NonNullable<ReturnType<typeof indiceCusto>> }[]
  const naMediana = indices.filter((x) => x.i.razao <= 1.05).length
  const acima = indices.filter((x) => x.i.razao > 1.05).sort((a, b) => b.i.razao - a.i.razao).slice(0, 2).map((x) => x.p.nome)
  const temJornal = ps.some((p) => p.itens.some((i) => i.meio === 'jornal' && i.valor > 0))
  const v = R.volume
  const temAeroporto = ps.some((p) => p.medidas.some((m) => m.grupo === 'aeroporto'))
  const recomendados = ps.filter((p) => p.recomendacao === 'recomendado').length

  const entregas =
    (emExecucao.length
      ? `Todas as entregas contratadas foram realizadas; ${juntar(emExecucao.map((p) => p.nome))} ${emExecucao.length === 1 ? 'segue' : 'seguem'} no ar até o fim do período.`
      : 'Todas as entregas contratadas foram realizadas.') +
    (R.saldo > 0 ? ` O saldo de ${brl(R.saldo)} de ${ps.filter((p) => p.saldo).length} projetos foi aproveitado nas campanhas seguintes.` : '')
  const partesVolume = [
    v.impactos > 0 && `${quantidade(v.impactos)} de impactos em mídia exterior${temAeroporto ? ' e aeroportos' : ''}`,
    v.insercoes > 0 && `${quantidade(v.insercoes)} inserções de TV e rádio`,
    v.impressoes > 0 && `${quantidade(v.impressoes)} de impressões em portais`,
  ].filter((x): x is string => !!x)
  const visibilidade = `Só no que foi pago, a marca do banco teve ${juntar(partesVolume)}${temJornal ? ', além dos anúncios nos jornais do Pará' : ''}. As bonificações ampliaram esse alcance.`
  const custo =
    `${naMediana} de ${indices.length} veículos ficaram na mediana do grupo ou abaixo.` +
    (acima.length ? ` Os que ficaram acima, como ${juntar(acima)}, têm o motivo no cartão e são os pontos a negociar na próxima compra.` : '')
  const recomendacao = `Recomendamos a recontratação dos ${recomendados} veículos: todos cumpriram o que foi contratado. Os ajustes sugeridos estão em cada cartão.`
  const campanhas = (L.campanhas ?? []).map((c) => ({
    id: `campanha-${c.id}`,
    titulo: 'Campanha',
    texto: `${c.nome}: ${brl(valorCampanha(c))} em ${c.veiculos} veículos, no ar até janeiro e fora dos totais dos projetos.`,
  }))

  const pontos = [
    { id: 'entregas', titulo: 'Entregas', texto: entregas },
    { id: 'visibilidade', titulo: 'Visibilidade', texto: visibilidade },
    { id: 'custo', titulo: 'Custo', texto: custo },
    { id: 'recomendacao', titulo: 'Recomendação', texto: recomendacao },
    ...campanhas,
  ]
  // com a linha da campanha, os pontos ficam mais juntos para caber acima da nota
  const apertado = pontos.length > 4
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-3.jpg">
      <div style={{ position: 'absolute', left: MARGEM, top: 70, width: LARGURA_UTIL }}>
        <Eyebrow>Em resumo</Eyebrow>
        <Editavel
          as="h2"
          id="resumo.titulo"
          campo="Título do resumo"
          padrao={`*${ps.length} projetos regionais*, ${brl(R.total)} investidos`}
          style={{ margin: '16px 0 0', fontSize: 44, lineHeight: 1.1, fontWeight: 300, letterSpacing: '-0.025em', color: 'var(--areia)' }}
        />
      </div>
      <div style={{ position: 'absolute', left: MARGEM, top: apertado ? 192 : 200, width: LARGURA_UTIL }}>
        {pontos.map((x, n) => (
          <div key={x.id} style={{ display: 'grid', gridTemplateColumns: '64px 200px 1fr', columnGap: 20, alignItems: 'baseline', padding: apertado ? '11px 0' : '16px 0', borderTop: LINHA }}>
            <span style={{ fontSize: 30, fontWeight: 300, color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }}>{String(n + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 21, fontWeight: 500, color: 'var(--areia)' }}>{x.titulo}</span>
            <Editavel as="p" id={`resumo.${x.id}`} campo={`Resumo · ${x.titulo}`} padrao={x.texto} style={{ margin: 0, fontSize: apertado ? 16 : 17, lineHeight: apertado ? 1.42 : 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 84%)' }} />
          </div>
        ))}
      </div>
      <Nota style={{ position: 'absolute', left: MARGEM, top: 618, width: LARGURA_UTIL }}>
        Valores: desembolso do controle de investimentos · Volumes: quantidades pagas dos planos, da medição dos portais e dos relatórios de entrega.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}

export function Obrigado() {
  return (
    <Palco foto="/assets/retrato-2.jpg" alt="Retrato amazônida em luz natural" posicao="70% 30%" veu="esquerda" escurecer={0.2}>
      <Folhagem lado="direita" largura={760} opacidade={0.9} />
      <img
        src="/assets/logo-basa-claro.png"
        alt="Banco da Amazônia"
        style={{ position: 'absolute', left: MARGEM, top: 62, width: 300, height: 52, objectFit: 'contain' }}
      />
      <div style={{ position: 'absolute', left: MARGEM, top: 270, width: 700 }}>
        <Eyebrow>Núcleo de Mídia</Eyebrow>
        <Editavel
          as="h2"
          id="obrigado.titulo"
          campo="Título"
          padrao="Obrigado"
          style={{ margin: '18px 0 0', fontSize: 110, lineHeight: 0.96, fontWeight: 300, letterSpacing: '-0.045em', color: 'var(--areia)' }}
        />
        <div style={{ width: 96, height: 3, background: 'var(--verde-neon)', margin: '30px 0 0' }} />
      </div>
    </Palco>
  )
}
