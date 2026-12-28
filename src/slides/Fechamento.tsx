/**
 * Divisor da seção "Por projeto" (com a legenda dos selos), a observação sobre
 * o que ainda não tem registro e o obrigado. Como no deck de mídias
 * contratadas, não há recomendação de compra: decidir fica a cargo do banco.
 */
import type { ReactNode } from 'react'
import { useAno } from '../data/anos'
import { eficiencia, type Selo } from '../data/eficiencia'
import { situacaoProjeto, type SituacaoProjeto } from '../data/projetos'
import { Editavel } from '../textos/Textos'
import { Assinatura, Eyebrow, Folhagem, MARGEM, Nota, Palco } from './editorial'
import { SECAO } from './Abertura'
import { brl, corRotuloSelo, dataCurta, ITEM, SELO, SITUACAO } from './ui'

function Divisor({ id, titulo, subtitulo, foto, posicao, children }: { id: string; titulo: string; subtitulo: string; foto: string; posicao: string; children?: ReactNode }) {
  const { L } = useAno()
  return (
    <Palco foto={foto} alt="" posicao={posicao} veu="esquerda" escurecer={0.2}>
      <Folhagem lado="direita" largura={700} opacidade={0.85} />
      <div style={{ position: 'absolute', left: MARGEM, top: 150, width: 780 }}>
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
          id={`${id}.subtitulo`}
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
  // só entram na legenda os selos que algum cartão usa: o de custo-benefício
  // quando o ano tem essa leitura (2026), senão o da situação da entrega
  const selos = new Set(projetos.map((p) => eficiencia(p)?.selo).filter((s): s is Selo => !!s))
  const usados = new Set(projetos.map(situacaoProjeto))
  const itens = selos.size
    ? (Object.keys(SELO) as Selo[]).filter((k) => selos.has(k)).map((k) => ({ k, ...SELO[k] }))
    : (Object.keys(SITUACAO) as SituacaoProjeto[]).filter((k) => usados.has(k)).map((k) => ({ k, ...SITUACAO[k] }))
  return (
    <Divisor
      id="divisor.projetos"
      titulo="Por projeto"
      subtitulo={
        selos.size
          ? `Os ${projetos.length} projetos, dois por slide: o que estava no plano, o que foi entregue, de onde vem a prova e o custo-benefício.`
          : `Os ${projetos.length} projetos, dois por slide: o que estava no plano, o que foi entregue e de onde vem a prova.`
      }
      foto="/assets/retrato-1.jpg"
      posicao="62% 26%"
    >
      <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '230px 1fr', rowGap: 10, columnGap: 16, alignItems: 'center' }}>
        {itens.map((x) => (
          <div key={x.k} style={{ display: 'contents' }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: corRotuloSelo(x) }}>{x.rotulo}</span>
            <span style={{ fontSize: 14, color: 'rgb(245 240 226 / 72%)' }}>{x.regra}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontSize: 13, color: 'rgb(245 240 226 / 60%)' }}>
        <span>Em cada item do plano:</span>
        {(['comprovado', 'informado', 'no-ar', 'sem'] as const).filter((k) => projetos.some((p) => p.itens.some((i) => i.situacao === k || i.parcial?.tipo === k))).map((k) => (
          <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: ITEM[k].marca }} />
            {ITEM[k].rotulo.toLowerCase()}
          </span>
        ))}
      </div>
      <Nota style={{ marginTop: 16, maxWidth: 740 }}>
        Prova de entrega: fotos e books dos veículos, comprovantes de publicação, planilhas de veiculação das agências, relatório de entrega e medição dos portais, recebidos até {dataCurta(L.dadosAte)}.
        {selos.size > 0 && ' O selo de custo-benefício é leitura de eficiência, com a régua do deck Mídias contratadas, e não indicação de compra.'}
      </Nota>
    </Divisor>
  )
}

// ------------------------------------------------------------ observação

/** O que ainda não tem nenhum registro: fato, não lista de ações. */
export function Observacao() {
  const { L, R } = useAno()
  const T = R.partes
  // somado por projeto: um projeto com vários itens sem registro aparece uma vez
  const porProjeto = new Map<string, { nome: string; sem: number }>()
  for (const x of R.semRegistro) {
    const atual = porProjeto.get(x.p.id) ?? { nome: x.p.nome, sem: 0 }
    atual.sem += (x.sem / x.p.itens.reduce((a, i) => a + i.valor, 0)) * x.p.valor
    porProjeto.set(x.p.id, atual)
  }
  const maiores = [...porProjeto.values()]
    .sort((a, b) => b.sem - a.sem)
    .slice(0, 4)
    .map((x) => `${x.nome}, ${brl(x.sem)}`)
  const informado = T.informado > 0 ? ` Outros ${brl(T.informado)} têm a entrega só informada pela agência ou pelo veículo, sem comprovante.` : ''
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-3.jpg">
      <div style={{ position: 'absolute', left: MARGEM, top: 190, width: 980 }}>
        <Eyebrow>Observação</Eyebrow>
        <Editavel
          as="h2"
          id="observacao.titulo"
          campo="Observação"
          padrao={`*${brl(T.sem)}* dos projetos ainda não têm nenhum registro de entrega.`}
          style={{ margin: '22px 0 0', fontSize: 46, lineHeight: 1.14, fontWeight: 300, letterSpacing: '-0.025em', color: 'var(--areia)' }}
        />
        <div style={{ width: 96, height: 3, background: 'var(--verde-neon)', margin: '34px 0 24px' }} />
        <Editavel
          as="p"
          id="observacao.texto"
          campo="Detalhe da observação"
          padrao={`Sem registro quer dizer que não chegou foto, comprovante, planilha de veiculação nem medição. Por projeto: ${maiores.join('; ')}.${informado}`}
          style={{ margin: 0, maxWidth: 860, fontSize: 20, lineHeight: 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 78%)' }}
        />
      </div>
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: 1112 }}>
        Levantamento de {dataCurta(L.levantadoEm)} nos arquivos recebidos das agências e dos veículos até {dataCurta(L.dadosAte)} · Valores: desembolso do controle de investimentos.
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
