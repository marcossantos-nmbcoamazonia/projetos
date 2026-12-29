// Exporta os projetos do deck (src/data/2025.ts e 2026.ts) em JSON, com a
// situação e o custo × mediana calculados pelas mesmas funções do deck. Usado
// por scripts/relatorio_projetos.py para montar a planilha do relatório.
//
//   node scripts/exportar-projetos.mjs > projetos.json
import { build } from 'esbuild'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')

const entrada = `
import { levantamento2025 } from './src/data/2025'
import { levantamento2026 } from './src/data/2026'
import { entregaProjeto, situacaoItem, situacaoProjeto, MEIOS } from './src/data/projetos'
import { indiceCusto, leiturasCusto, textoSemComparacao, REGUA, AEROPORTOS } from './src/data/custo'

const anos = [levantamento2025, levantamento2026].map((l) => ({
  ano: l.ano,
  dadosAte: l.dadosAte,
  projetos: l.ordem.flat().map((id) => l.projetos.find((p) => p.id === id)).filter(Boolean).map((p) => ({
    id: p.id, nome: p.nome, nomeControle: p.nomeControle, agencia: p.agencia, grupo: p.grupo,
    campanha: p.campanha, praca: p.praca, periodo: p.periodo, valor: p.valor,
    visibilidade: p.visibilidade, insight: p.insight, recomendacao: p.recomendacao,
    saldo: p.saldo ?? null, execucao: p.execucao ?? null, semComparacao: textoSemComparacao(p),
    situacao: situacaoProjeto(p), entrega: entregaProjeto(p), indice: indiceCusto(p),
    leituras: leiturasCusto(p).map((x) => ({ rotulo: x.medida.rotulo, valor: x.medida.valor, custo: x.custo, mediana: x.mediana, razao: x.razao, unidade: x.unidade, referencia: x.referencia, origem: x.medida.origem })),
    itens: p.itens.map((i) => ({ ...i, situacao: situacaoItem(i), meioRotulo: MEIOS[i.meio] })),
  })),
}))
export default { anos, regua: REGUA, aeroportos: AEROPORTOS }
`

const r = await build({
  stdin: { contents: entrada, resolveDir: raiz, loader: 'ts' },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
  logLevel: 'silent',
})
const pasta = mkdtempSync(join(tmpdir(), 'exportar-projetos-'))
const arquivo = join(pasta, 'dados.mjs')
writeFileSync(arquivo, r.outputFiles[0].text)
try {
  const { default: dados } = await import(pathToFileURL(arquivo).href)
  process.stdout.write(JSON.stringify(dados))
} finally {
  rmSync(pasta, { recursive: true, force: true })
}
