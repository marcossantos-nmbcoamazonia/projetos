import { useCallback, useMemo, useState } from 'react'
import { Deck } from './deck/Deck'
import type { FonteSlide, SlideDef } from './deck/types'
import { ANO_PADRAO, ContextoAno, DADOS, ehAno } from './data/anos'
import type { Ano } from './data/projetos'
import { Capa, Entregas, InvestimentoMeios, Numeros } from './slides/Abertura'
import { CampanhaVeiculos, CampanhaVisao, DivisorCampanha, slidesDeCampanhas } from './slides/Campanha'
import { CustoMediana } from './slides/Custo'
import { ParProjetos, slidesDeProjetos } from './slides/Projetos'
import { DivisorProjetos, Obrigado, Resumo } from './slides/Fechamento'
import { dataCurta } from './slides/ui'
import { ContextoPrefixoTexto, ContextoSlide, ProvedorTextos } from './textos/Textos'

const CHAVE_ANO = 'deck-projetos-2026:ano'

/** Ano inicial: o da URL (?ano=2025), senão o último escolhido, senão 2026. */
function anoInicial(): Ano {
  const daUrl = new URLSearchParams(window.location.search).get('ano')
  if (ehAno(daUrl)) return Number(daUrl) as Ano
  const salvo = localStorage.getItem(CHAVE_ANO)
  return ehAno(salvo) ? (Number(salvo) as Ano) : ANO_PADRAO
}

/**
 * O ano em números, as entregas (entregue ou em execução, com a
 * recomendação), o custo de cada veículo contra a mediana do grupo, o
 * investimento por meio, um divisor, dois projetos por slide, a seção das
 * campanhas (em 2026, o Fim de Ano · Manifesto, fora dos totais) e um resumo. A
 * capa escolhe o ano (2025 ou 2026) e o deck inteiro passa a desenhar aquele
 * levantamento; o PDF sai só com o ano escolhido. Os textos são editáveis com
 * o botão direito, separados por ano.
 */
export default function App() {
  const [ano, setAno] = useState<Ano>(anoInicial)
  const dados = DADOS[ano]
  const { L } = dados

  const escolher = useCallback((novo: Ano) => {
    setAno(novo)
    localStorage.setItem(CHAVE_ANO, String(novo))
    // o hash (#/N) é da navegação; o ano vai na query, para o link abrir no mesmo ano
    const url = new URL(window.location.href)
    url.searchParams.set('ano', String(novo))
    window.history.replaceState(null, '', url)
  }, [])

  const fonte = useMemo<FonteSlide>(
    () => ({
      estado: 'ok',
      mes: dataCurta(L.dadosAte),
      buscadoEm: Date.parse(L.levantadoEm),
      aba: 'arquivos da pasta Projetos 2025-2026',
    }),
    [L],
  )

  const slides = useMemo<SlideDef[]>(() => {
    const def = (id: string, titulo: string, Componente: () => React.ReactNode): SlideDef => ({
      id,
      titulo,
      fonte,
      render: () => (
        <ContextoSlide.Provider value={titulo}>
          <Componente />
        </ContextoSlide.Provider>
      ),
    })
    const porProjeto = slidesDeProjetos(L).map((s, i) => def(`projetos-${i + 1}`, s.titulo, () => <ParProjetos ids={s.ids} />))
    const campanhas = slidesDeCampanhas(L.campanhas).map((s) =>
      def(`campanha-${s.id}-${s.tipo}`, s.titulo, () => (s.tipo === 'visao' ? <CampanhaVisao id={s.id} /> : <CampanhaVeiculos id={s.id} />)),
    )
    return [
      def('capa', 'Capa', Capa),
      def('numeros', `${L.ano} em números`, Numeros),
      def('entregas', 'Entregas', Entregas),
      def('custo-mediana', 'Custo × mediana', CustoMediana),
      def('investimentos', 'Investimento por meio', InvestimentoMeios),
      def('divisor-projetos', 'Por projeto', DivisorProjetos),
      ...porProjeto,
      ...(campanhas.length ? [def('divisor-campanha', 'Campanha', DivisorCampanha), ...campanhas] : []),
      def('resumo', 'Em resumo', Resumo),
      def('obrigado', 'Obrigado', Obrigado),
    ]
  }, [L, fonte])

  const contexto = useMemo(() => ({ ...dados, escolher }), [dados, escolher])

  return (
    <ProvedorTextos>
      <ContextoAno.Provider value={contexto}>
        <ContextoPrefixoTexto.Provider value={String(ano)}>
          <Deck slides={slides} tituloDocumento={`Projetos regionais ${ano} - Banco da Amazonia`} status={fonte} aoRecarregar={() => location.reload()} />
        </ContextoPrefixoTexto.Provider>
      </ContextoAno.Provider>
    </ProvedorTextos>
  )
}
