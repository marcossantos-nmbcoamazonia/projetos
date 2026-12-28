// Exporta os projetos do deck (src/data/2025.ts e 2026.ts) em JSON, com a
// situação calculada pelas mesmas funções do deck. Usado por
// scripts/relatorio_projetos.py para montar a planilha do relatório.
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
import { partesProjeto, situacaoProjeto, FONTES, MEIOS } from './src/data/projetos'

const anos = [levantamento2025, levantamento2026].map((l) => ({
  ano: l.ano,
  dadosAte: l.dadosAte,
  projetos: l.ordem.flat().map((id) => l.projetos.find((p) => p.id === id)).filter(Boolean).map((p) => ({
    id: p.id, nome: p.nome, nomeControle: p.nomeControle, agencia: p.agencia, praca: p.praca,
    periodo: p.periodo, valor: p.valor, texto: p.texto,
    situacao: situacaoProjeto(p), partes: partesProjeto(p),
    itens: p.itens.map((i) => ({ ...i, meioRotulo: MEIOS[i.meio], fonteRotulo: i.fonte ? FONTES[i.fonte] : '' })),
  })),
}))
export default anos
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
  const { default: anos } = await import(pathToFileURL(arquivo).href)
  process.stdout.write(JSON.stringify(anos))
} finally {
  rmSync(pasta, { recursive: true, force: true })
}
