/**
 * Os dois levantamentos e o ano em tela. A capa escolhe o ano; o resto do deck
 * lê daqui o levantamento e as contas daquele ano.
 */
import { createContext, useContext } from 'react'
import { levantamento2025 } from './2025'
import { levantamento2026 } from './2026'
import { resumir, type Ano, type Levantamento, type Resumo } from './projetos'

export const ANOS: Ano[] = [2025, 2026]
export const ANO_PADRAO: Ano = 2026

const LEVANTAMENTOS: Record<Ano, Levantamento> = { 2025: levantamento2025, 2026: levantamento2026 }

export interface DadosAno {
  L: Levantamento
  R: Resumo
}

/** Dados estáticos: as contas de cada ano são feitas uma vez só. */
export const DADOS: Record<Ano, DadosAno> = {
  2025: { L: LEVANTAMENTOS[2025], R: resumir(LEVANTAMENTOS[2025].projetos) },
  2026: { L: LEVANTAMENTOS[2026], R: resumir(LEVANTAMENTOS[2026].projetos) },
}

export const ehAno = (v: unknown): v is Ano => ANOS.includes(Number(v) as Ano)

interface ContextoAnoValor extends DadosAno {
  /** troca o ano do deck inteiro (só a capa usa) */
  escolher: (ano: Ano) => void
}

export const ContextoAno = createContext<ContextoAnoValor>({ ...DADOS[ANO_PADRAO], escolher: () => {} })

export const useAno = () => useContext(ContextoAno)
