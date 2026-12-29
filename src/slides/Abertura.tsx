/**
 * Abertura no formato do deck "Mídias contratadas 2026": capa (com a escolha
 * do ano), o ano em números, as entregas e a recomendação de cada projeto e o
 * investimento por meio.
 */
import { ANOS, useAno } from '../data/anos'
import { situacaoProjeto } from '../data/projetos'
import { useModoEstatico } from '../deck/modoEstatico'
import { Editavel } from '../textos/Textos'
import { Assinatura, Eyebrow, Folhagem, LARGURA_UTIL, MARGEM, Nota, NumeroHeroi, Palco } from './editorial'
import { BarraEntrega, brl, brlCheio, Cabecalho, COR_ENTREGA, dataCurta, FaixaKpis, inteiro, juntar, LegendaEntrega, LINHA, pct, SeloEntrega, SeloRecomendacao, TEXTO_FRACO, Tabela } from './ui'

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
          padrao="O que foi contratado, o que foi entregue e o que recomendamos"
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

// ------------------------------------------------------------------ entregas

/**
 * Todos os projetos que não estão em execução foram faturados: as entregas
 * contratadas foram realizadas (decisão do usuário em 29/12/2026). A tabela
 * traz a entrega e a recomendação de cada projeto.
 */
export function Entregas() {
  const { L, R } = useAno()
  const { total, entrega: E } = R
  const linhas = [...L.projetos].sort((a, b) => b.valor - a.valor)
  const emExecucao = linhas.filter((p) => situacaoProjeto(p) === 'em-execucao')
  const recomendados = linhas.filter((p) => p.recomendacao === 'recomendado').length
  const comSaldo = linhas.filter((p) => p.saldo)
  // até 13 linhas cabem entre a faixa de números e a nota
  const alturaLinha = Math.min(31, Math.floor(344 / Math.max(linhas.length, 1)))
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-3.jpg">
      <Cabecalho
        secao="Entregas"
        largura={1112}
        titulo={
          <Editavel
            id="entregas.titulo"
            campo="Título"
            padrao={emExecucao.length ? '*Todas as entregas* dos projetos encerrados foram realizadas' : '*Todas as entregas* contratadas foram realizadas'}
          />
        }
      />
      <FaixaKpis
        top={160}
        tamanho={24}
        itens={[
          { rotulo: 'Entregue', valor: brl(E.entregue), detalhe: `${pct(E.entregue / total, 0)} do valor · ${linhas.length - emExecucao.length} projetos encerrados`, cor: 'var(--lima)', marca: COR_ENTREGA.entregue },
          ...(E.emExecucao > 0
            ? [{ rotulo: 'Em execução', valor: brl(E.emExecucao), detalhe: `${juntar(emExecucao.map((p) => p.nome))}, até o fim do período`, marca: COR_ENTREGA['em-execucao'] }]
            : []),
          { rotulo: 'Recomendados', valor: `${recomendados} de ${linhas.length}`, detalhe: 'veículos que cumpriram o contratado' },
          ...(R.saldo > 0 ? [{ rotulo: 'Saldo', valor: brl(R.saldo), detalhe: comSaldo.length === 1 ? '1 projeto, usado na campanha seguinte' : `${comSaldo.length} projetos, usados nas campanhas seguintes` }] : []),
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
          { titulo: 'Veículo / grupo', largura: '260px', render: (p) => <span style={{ color: TEXTO_FRACO }}>{p.grupo}</span> },
          { titulo: 'Período', largura: '116px', render: (p) => <span style={{ color: TEXTO_FRACO }}>{p.periodo}</span> },
          { titulo: 'Investido', largura: '104px', alinhar: 'right', render: (p) => brlCheio(p.valor) },
          { titulo: 'Entrega', largura: '118px', render: (p) => <SeloEntrega tipo={situacaoProjeto(p)} compacto /> },
          { titulo: 'Recomendação', largura: '132px', render: (p) => <SeloRecomendacao tipo={p.recomendacao} compacto /> },
        ]}
      />
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: LARGURA_UTIL }}>
        Projetos faturados pelo banco e pelas agências. Na internet, a entrega traz os números da medição dos portais e dos relatórios de entrega. Bonificações aparecem nos cartões de cada projeto.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}

// ----------------------------------------------------------- por meio

export function InvestimentoMeios() {
  const { L, R } = useAno()
  const { total, porMeio } = R
  const max = Math.max(...porMeio.map((m) => m.valor), 1)
  const maior = porMeio[0]
  const temExecucao = porMeio.some((m) => m.emExecucao > 0)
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
                {m.projetos} {m.projetos === 1 ? 'projeto' : 'projetos'}
                {m.emExecucao > 0 ? ` · ${brl(m.emExecucao)} em execução` : ''}
              </div>
            </div>
            <div style={{ width: `${(m.valor / max) * 100}%`, minWidth: 3 }}>
              <BarraEntrega entrega={{ entregue: m.valor - m.emExecucao, emExecucao: m.emExecucao }} altura={14} />
            </div>
            <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--lima)' }}>{brl(m.valor)}</span>
              <span style={{ fontSize: 13, color: TEXTO_FRACO, marginLeft: 8 }}>{pct(m.valor / total, 0)}</span>
            </div>
          </div>
        ))}
      </div>
      {temExecucao && <LegendaEntrega style={{ position: 'absolute', left: MARGEM, top: 176 + porMeio.length * 74 + 18 }} />}
      <Nota style={{ position: 'absolute', left: MARGEM, top: 176 + porMeio.length * 74 + (temExecucao ? 54 : 28), width: LARGURA_UTIL, maxWidth: 980 }}>
        Cada barra soma o que os projetos pagaram naquele meio, item por item dos planos aprovados; bonificações não entram. Um projeto que comprou mais de um meio (TV e jornal, por exemplo) aparece em cada barra só com a parte que pagou nela.{L.notaMeios ? ` ${L.notaMeios}` : ''}
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO} />
    </Palco>
  )
}
