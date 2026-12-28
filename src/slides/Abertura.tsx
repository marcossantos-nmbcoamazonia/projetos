/**
 * Abertura no formato do deck "Mídias contratadas 2026": capa (com a escolha
 * do ano), o ano em números, a situação da entrega por projeto e o
 * investimento por meio.
 */
import { ANOS, useAno } from '../data/anos'
import { partesProjeto, situacaoProjeto } from '../data/projetos'
import { useModoEstatico } from '../deck/modoEstatico'
import { Editavel } from '../textos/Textos'
import { Assinatura, Eyebrow, Folhagem, LARGURA_UTIL, MARGEM, Nota, NumeroHeroi, Palco } from './editorial'
import { BarraPartes, brl, brlCheio, Cabecalho, dataCurta, FaixaKpis, COR_PARTE, inteiro, LegendaPartes, LINHA, pct, SeloSituacao, TEXTO_FRACO, Tabela } from './ui'

export const SECAO = 'Projetos regionais'

/**
 * Os dois anos na capa. Escolher um redesenha o deck inteiro com aquele
 * levantamento. Some no PDF e nas miniaturas: o arquivo exportado é de um ano só.
 */
function EscolhaAno() {
  const { L, escolher } = useAno()
  if (useModoEstatico()) return null
  return (
    <div role="radiogroup" aria-label="Ano dos projetos" style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 30 }}>
      <span style={{ fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgb(245 240 226 / 58%)', marginRight: 6 }}>Ano</span>
      {ANOS.map((ano) => {
        const ativo = ano === L.ano
        return (
          <button
            key={ano}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={(e) => {
              escolher(ano)
              // com o botão em foco, as setas não navegariam (ver useDeckNav)
              e.currentTarget.blur()
            }}
            style={{
              cursor: ativo ? 'default' : 'pointer',
              padding: '8px 22px',
              borderRadius: 999,
              border: `1px solid ${ativo ? 'var(--lima)' : 'rgb(245 240 226 / 34%)'}`,
              background: ativo ? 'var(--lima)' : 'transparent',
              color: ativo ? 'var(--verde-noite)' : 'var(--areia)',
              fontFamily: 'inherit',
              fontSize: 18,
              fontWeight: ativo ? 700 : 400,
              fontVariantNumeric: 'tabular-nums',
              transition: 'background 160ms, color 160ms, border-color 160ms',
            }}
          >
            {ano}
          </button>
        )
      })}
    </div>
  )
}

export function Capa() {
  const { L } = useAno()
  return (
    <Palco foto="/assets/retrato-1.jpg" alt="Mulher amazônida em luz de fim de tarde, olhando para cima" posicao="62% 26%" veu="esquerda">
      <Folhagem lado="direita" largura={760} opacidade={0.9} />
      <img
        src="/assets/logo-basa-claro.png"
        alt="Banco da Amazônia"
        style={{ position: 'absolute', left: MARGEM, top: 62, width: 300, height: 52, objectFit: 'contain' }}
      />
      <div style={{ position: 'absolute', left: MARGEM, top: 214, width: 760 }}>
        <Eyebrow>Núcleo de Mídia · {L.ano}</Eyebrow>
        <Editavel
          as="h1"
          id="capa.titulo"
          campo="Título da capa"
          padrao={`Projetos regionais\n*em ${L.ano}*`}
          style={{ margin: '22px 0 0', fontSize: 92, lineHeight: 0.96, fontWeight: 300, letterSpacing: '-0.04em', color: 'var(--areia)' }}
        />
        <div style={{ width: 96, height: 3, background: 'var(--verde-neon)', margin: '34px 0 24px' }} />
        <Editavel
          as="p"
          id="capa.subtitulo"
          campo="Subtítulo da capa"
          padrao="O que foi contratado e o que foi entregue"
          style={{ margin: 0, fontSize: 26, fontWeight: 300, color: 'rgb(245 240 226 / 80%)' }}
        />
        <p style={{ margin: '10px 0 0', fontSize: 18, fontWeight: 400, color: 'rgb(245 240 226 / 58%)' }}>
          {L.periodo} · dados até {dataCurta(L.dadosAte)}
        </p>
        <EscolhaAno />
      </div>
      <p style={{ position: 'absolute', left: MARGEM, bottom: 56, margin: 0, fontSize: 14, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgb(245 240 226 / 52%)' }}>
        Documento interno
      </p>
    </Palco>
  )
}

// ------------------------------------------------------------ o ano em números

export function Numeros() {
  const { L, R } = useAno()
  const projetos = L.projetos
  const propostas = projetos.filter((p) => p.nomeControle.startsWith('Proposta')).length
  const agencias = R.porAgencia.map((a) => `${a.agencia} ${brl(a.valor)}`).join(' · ')
  const detalheQtd =
    propostas > 0
      ? `${projetos.length - propostas} projetos e ${propostas} propostas comerciais`
      : R.porAgencia.map((a) => `${a.projetos} pela ${a.agencia}`).join(' e ')
  const colunas = [
    { valor: projetos.length, formatar: (n: number) => inteiro(Math.round(n)), rotulo: 'projetos regionais', detalhe: detalheQtd },
    { valor: R.total, formatar: (n: number) => brl(n), rotulo: 'investidos', detalhe: agencias },
  ]
  return (
    <Palco foto="/assets/produtores.jpg" alt="Produtores rurais trabalhando a lavoura ao entardecer" posicao="center 38%" veu="moldura" escurecer={0.25}>
      <Folhagem lado="esquerda" largura={620} opacidade={0.7} />
      <div style={{ position: 'absolute', left: MARGEM, top: 78 }}>
        <Eyebrow>{L.ano} · Projetos regionais</Eyebrow>
        <Editavel
          as="p"
          id="numeros.titulo"
          campo="Título"
          padrao="O ano em *números*"
          style={{ margin: '18px 0 0', fontSize: 50, lineHeight: 1.08, fontWeight: 300, letterSpacing: '-0.03em', color: 'var(--areia)' }}
        />
      </div>
      <div style={{ position: 'absolute', left: MARGEM, right: MARGEM, top: 280, display: 'grid', gridTemplateColumns: '300px auto', justifyContent: 'start' }}>
        {colunas.map((c, i) => (
          <div key={c.rotulo} style={{ paddingLeft: i === 0 ? 0 : 36, borderLeft: i === 0 ? undefined : '1px solid rgb(245 240 226 / 18%)' }}>
            <NumeroHeroi valor={c.valor} formatar={c.formatar} tamanho={64} titulo={i === 0 ? undefined : brlCheio(c.valor)} style={{ whiteSpace: 'nowrap' }} />
            <div style={{ fontSize: 24, fontWeight: 500, color: 'var(--areia)', marginTop: 16 }}>{c.rotulo}</div>
            <div style={{ fontSize: 15, fontWeight: 300, color: 'rgb(245 240 226 / 68%)', marginTop: 6 }}>{c.detalhe}</div>
          </div>
        ))}
      </div>
      <Editavel
        as="p"
        id="numeros.nota"
        campo="Nota"
        padrao={L.notaNumeros}
        style={{ position: 'absolute', left: MARGEM, top: 560, width: 900, margin: 0, fontSize: 16, lineHeight: 1.45, fontWeight: 300, color: 'rgb(245 240 226 / 74%)' }}
      />
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: LARGURA_UTIL }}>
        Investido: valor desembolso (94%) de cada projeto no controle de investimentos.
      </Nota>
    </Palco>
  )
}

// ------------------------------------------------------- situação da entrega

export function Situacao() {
  const { L, R } = useAno()
  const { total, partes: T } = R
  const linhas = [...L.projetos].sort((a, b) => b.valor - a.valor)
  // até 11 linhas cabem entre a faixa de números e a nota
  const alturaLinha = Math.min(31, Math.floor(340 / Math.max(linhas.length, 1)))
  const fr = (v: number) => pct(v / total, 0)
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-3.jpg">
      <Cabecalho
        secao="Entrega"
        largura={1112}
        titulo={<Editavel id="situacao.titulo" campo="Título" padrao={`*${brl(T.comprovado)}* com entrega comprovada, de ${brl(total)}`} />}
      />
      <FaixaKpis
        top={160}
        tamanho={24}
        itens={[
          { rotulo: 'Comprovado', valor: brl(T.comprovado), detalhe: `${fr(T.comprovado)} · foto, comprovante ou medição`, cor: 'var(--lima)', marca: COR_PARTE.comprovado },
          { rotulo: 'Informado', valor: brl(T.informado), detalhe: `${fr(T.informado)} · pela agência ou pelo veículo`, marca: COR_PARTE.informado },
          ...(T.noAr > 0 ? [{ rotulo: 'Em veiculação', valor: brl(T.noAr), detalhe: `${fr(T.noAr)} · ainda no ar`, marca: COR_PARTE.noAr }] : []),
          { rotulo: 'Sem registro', valor: brl(T.sem), detalhe: `${fr(T.sem)} · nenhuma prova de entrega`, marca: COR_PARTE.sem },
        ]}
      />
      <Tabela
        top={262}
        alturaLinha={alturaLinha}
        fonte={14}
        linhas={linhas}
        chave={(p) => p.id}
        colunas={[
          { titulo: 'Projeto', largura: '1fr', render: (p) => p.nome },
          { titulo: 'Agência', largura: '70px', render: (p) => <span style={{ color: TEXTO_FRACO }}>{p.agencia}</span> },
          { titulo: 'Período', largura: '116px', render: (p) => <span style={{ color: TEXTO_FRACO }}>{p.periodo}</span> },
          { titulo: 'Valor', largura: '104px', alinhar: 'right', render: (p) => brlCheio(p.valor) },
          {
            titulo: 'Valor com entrega',
            largura: '218px',
            render: (p) => {
              const s = partesProjeto(p)
              return (
                <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <BarraPartes partes={s} altura={8} style={{ flex: 1 }} />
                  <span style={{ minWidth: 40, textAlign: 'right', color: 'var(--areia)' }}>{pct((s.comprovado + s.informado) / p.valor, 0)}</span>
                </span>
              )
            },
          },
          { titulo: 'Situação', largura: '190px', render: (p) => <SeloSituacao tipo={situacaoProjeto(p)} compacto /> },
        ]}
      />
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: LARGURA_UTIL }}>
        Percentual = parte do valor com entrega comprovada ou informada. Bonificações aparecem nos cartões de cada projeto, mas não pesam na conta.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}

// ----------------------------------------------------------- por meio

export function InvestimentoMeios() {
  const { L, R } = useAno()
  const { total, partes: T, porMeio } = R
  const max = Math.max(...porMeio.map((m) => m.valor), 1)
  const maior = porMeio[0]
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-1.jpg">
      <Cabecalho
        secao="Investimentos"
        largura={1112}
        titulo={
          <Editavel
            id="meios.titulo"
            campo="Título"
            padrao={maior ? `*${pct(maior.valor / total, 0)}* do valor foi para ${maior.rotulo.toLowerCase()}` : 'Investimento por meio'}
          />
        }
      />
      <div style={{ position: 'absolute', left: MARGEM, top: 176, width: LARGURA_UTIL }}>
        {porMeio.map((m) => (
          <div key={m.id} style={{ display: 'grid', gridTemplateColumns: '250px 1fr 190px', alignItems: 'center', columnGap: 24, height: 74, borderTop: LINHA }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 500, color: 'var(--areia)' }}>{m.rotulo}</div>
              <div style={{ fontSize: 12.5, color: TEXTO_FRACO, marginTop: 3 }}>
                {m.projetos} {m.projetos === 1 ? 'projeto' : 'projetos'} · {pct((m.partes.comprovado + m.partes.informado) / m.valor, 0)} com entrega
              </div>
            </div>
            <div style={{ width: `${(m.valor / max) * 100}%`, minWidth: 3 }}>
              <BarraPartes partes={m.partes} altura={14} />
            </div>
            <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--lima)' }}>{brl(m.valor)}</span>
              <span style={{ fontSize: 13, color: TEXTO_FRACO, marginLeft: 8 }}>{pct(m.valor / total, 0)}</span>
            </div>
          </div>
        ))}
      </div>
      <LegendaPartes partes={(['comprovado', 'informado', 'noAr', 'sem'] as const).filter((k) => T[k] > 0)} style={{ position: 'absolute', left: MARGEM, top: 176 + porMeio.length * 74 + 18 }} />
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: LARGURA_UTIL }}>
        Itens pagos dos planos aprovados, somados por meio. Um projeto com TV e jornal conta nos dois.{L.notaMeios ? ` ${L.notaMeios}` : ''}
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}
