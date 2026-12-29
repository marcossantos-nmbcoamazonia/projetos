# Projetos regionais 2025 e 2026 · Banco da Amazônia

Deck do Núcleo de Mídia com os projetos regionais do banco: o veículo, o que
foi contratado e entregue, a visibilidade trazida para o banco, o custo médio
contra a mediana do grupo e a recomendação de recontratação. Usa a mesma base
e o mesmo visual do deck "Mídias contratadas 2026".

Na capa você escolhe o ano (2025 ou 2026) e o deck inteiro passa a mostrar
aquele ano: 11 projetos em 2025, 16 em 2026 (e, em 2026, a seção da
campanha Fim de Ano · Manifesto). O PDF (tecla P) sai só com o
ano escolhido, com o nome "Projetos regionais 2025" ou "… 2026", e sem os
botões. O ano também vai no link (`?ano=2025`).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # checa os tipos e gera dist/
```

Teclas: setas navegam · O grade de slides · P exporta PDF · F tela cheia · R recarrega.

## De onde vêm os números

Cada ano tem o seu arquivo: [src/data/2025.ts](src/data/2025.ts) e
[src/data/2026.ts](src/data/2026.ts). Os dados foram conferidos à mão nos
arquivos da pasta `Projetos 2025-2026` (planos aprovados, planilhas de
veiculação, painéis de controle das agências, relatórios dos veículos, medição
dos portais e relatório de entregas da Escala). Não há extração automática
porque as fontes são PDFs e planilhas em formatos diferentes. Para atualizar,
edite o arquivo do ano. Totais, barras, gráficos e o resumo final são
recalculados ([src/data/projetos.ts](src/data/projetos.ts) tem os tipos e as
contas; [src/data/custo.ts](src/data/custo.ts), o custo × mediana).

Regras de 28/12/2026:

- **Valor**: desembolso (94%) do controle de investimentos.
- **Cada ano sozinho**: o deck não compara 2025 com 2026.
- **Escopo**: só projetos com veículos da região; campanhas e projetos
  nacionais ficam de fora. Em 2025 saem Metrópoles, Exame, Veja, portais
  nacionais, Summit Estadão, Brasil 61, Anuário da Agricultura Familiar e
  Amazônia para Sempre (Globo). Em 2026, o Climate Protection Fórum.
- **2026, além da primeira lista**: entram a Proposta O Liberal (1º
  semestre), a Fundação Nazaré 2026 e o Carnaval Amazônico. O Carnaval não
  tem plano na pasta: veículos e valores vêm do controle de investimentos, e
  as quantidades, do relatório de entregas da Escala.
- **DOL**: o relatório de 442.363 impressões e 378 cliques é da Proposta
  Diário do Pará (Escala), não do Projeto Diário do Pará (Cálix).

Regras de 29/12/2026 (pedido do usuário), que substituem a comprovação:

- **Entregue**: o banco e as agências já faturaram todos os projetos de 2025
  e 2026, menos os que estão em execução. Projeto faturado tem todas as
  entregas contratadas realizadas. Não há mais "comprovado", "informado" nem
  "comprovação parcial".
- **Internet**: os números de entrega vêm da medição dos portais e dos
  relatórios de entrega, e entram nas contas de custo.
- **Em execução**: projeto ainda no período de veiculação ganha a pílula
  "Em execução" e uma observação no cartão (em 2026, o Roma · Andando pelo
  Pará, até 31/12; o JCDecaux · Círio, até 11/01/2027, porque o Círio
  veiculou e o bônus de novembro passou para o Fim de Ano; e os Aeroportos ·
  Kallas do 2º semestre, até 31/01/2027, com o plano de 19/08/2026).
- **Saldo**: aparece no cartão do projeto de 2025 que tem saldo (Kallas
  R$ 680.707,60, Grupo Liberal R$ 440.607,06 e Grupo Roma R$ 59.566,32), com o
  que foi feito dele em 2026.
- **Tom**: os textos não apontam culpados nem falam de falta de documento.
  Cada cartão faz uma leitura do veículo para o banco e cita só pequenos
  pontos de ajuste.
- **Bonificação**: entra com valor 0. Aparece no cartão, mas não pesa nas contas.

## Campanha Fim de Ano · Manifesto (2026)

Decisão de 29/12/2026: a campanha entra como seção à parte, depois dos
projetos (divisor, visão geral e veículos), e fica fora dos totais deles. Os
dados estão em `campanhas` no [src/data/2026.ts](src/data/2026.ts):

- **Valores**: desembolso (94%) dos planos de rateio da Cálix (22/12/2026) e
  da Escala (26/11/2026), os mesmos do controle de investimentos
  (R$ 2.697.504,78, 44 veículos).
- **Projetos já aprovados** que os planos trazem junto (R$ 857 mil: JCDecaux
  em Belém, Kallas, Google, Mídia Minds, Metrópoles, Valor, Meta, LinkedIn e
  Times Brasil) ficam fora da conta e são citados no slide.
- **Quantidades**: as contratadas nos planos, sem os bônus. TV pela coluna de
  inserções das grades; a Band foi contada linha a linha (185), porque o total
  do plano está com erro.
- **Sem custo × mediana nem selo**: a campanha está no ar; entrega e custo
  entram no fechamento.

## Recomendação

Todos os veículos saíram com o selo "Recomendamos a recontratação", porque
cumpriram o que foi contratado (decisão de 29/12/2026). Quando há um ponto de
ajuste (preço acima da mediana, formato a rever), ele aparece no insight do
cartão. Exemplo: Proposta Diário do Pará, recomendada, com a sugestão de
comprar por impressão.

## Custo × mediana

Cada cartão tem um gráfico com o custo médio do veículo (barra) contra a
mediana do grupo (linha tracejada), uma linha por quantidade comparável. O
slide "Custo × mediana" junta os projetos numa escala só: o que cada um custou
dividido pelo que custaria pagando a mediana do grupo nas mesmas quantidades
(1× = na mediana). Vale para os dois anos.

- **Régua**: medianas do deck "Mídias contratadas 2026" (dados até
  14/12/2026). Mídia exterior de rua: R$ 17,93 por mil impactos e R$ 3,07 por
  inserção, recalculadas sem as linhas de aeroporto. TV: R$ 426 por inserção.
  Rádio: R$ 225,60. Portais: R$ 28,68 (nacionais) e R$ 19,53 (regionais) por
  mil impressões. O número de um projeto não move a régua.
- **Aeroportos só contra aeroportos**: são mais caros que a mídia de rua. A
  mediana é a das três compras de aeroporto: Kallas 2025, JCDecaux no
  aeroporto de Brasília e Gol Mídia, por mil passageiros (R$ 2.110). O fluxo
  da Gol é 103.524, sem os 12.000 de Altamira, que saiu do plano. O Kallas do
  2º semestre de 2026 é comparado com essa mediana, mas não entra nela.
- **Jornal**: fica fora, porque não há régua de preço por tiragem.
- **Fora do gráfico do resumo**: projeto em que a parte comparável é menor que
  10% do valor (Banzeiro, só a rádio) ou que não tem quantidade (só jornal).
- **De onde vêm as quantidades**: planos (mídia exterior, TV e rádio), painel
  de controle da Cálix (2025), planilhas de veiculação, medição dos portais e
  relatórios de entrega. A fonte é explicada uma vez, na nota do divisor (não vai em cada cartão).
- **Escolhas**: a TV do Círio 2026 conta as 392 inserções entregues; o portal
  do Roma 2025, a medição de outubro (30,8 mil impressões); o Ultra OOH, a
  linha da Capital de Giro (11% do valor).

## Textos

Para editar um texto (título, visibilidade, insight, observação, saldo, selo),
clique nele com o botão direito. A edição fica neste navegador, na chave
`deck-projetos-2026:textos`, separada do deck de mídias contratadas, e vale
só para o ano em tela (o id ganha o ano na frente: `2025.capa.titulo`). Os campos
reescritos em 29/12/2026 ganharam ids novos: textos editados antes, com a
linguagem de comprovação, não voltam. Também
pode ir para a aba "Textos" de uma planilha, se `VITE_TEXTOS_PLANILHA` estiver
definida em `.env.local`. Trechos entre `*asteriscos*` saem em destaque.

## Relatório em planilha

`Relatório dos projetos 2025-2026.xlsx` traz, para cada projeto: veículo ou
grupo, campanhas, período, praça, valor, saldo, bonificações, contratado →
entregue, visibilidade para o banco, situação (Entregue ou Em execução),
custo ÷ mediana do grupo, recomendação e leitura. Tem abas de resumo, uma por
ano e o detalhe por veículo. Itens, valores, situação, visibilidade, custo e
leitura vêm dos mesmos dados do deck. Grupo por extenso, campanhas, datas,
bonificações e fontes estão em `scripts/relatorio_projetos.py`, que também
traz os mesmos projetos do deck (a Proposta Legacy, o Kallas do 2º semestre e
o JCDecaux · Círio entraram no deck em 29/12/2026). A campanha Fim de Ano não
entra na planilha: não é projeto. Para gerar de novo:

```
python -X utf8 scripts/relatorio_projetos.py
```

A planilha sai com fórmulas sem valor calculado; abrir no Excel e salvar
calcula os totais.

## Estrutura

| Pasta ou arquivo | O que tem |
|---|---|
| `scripts/relatorio_projetos.py`, `scripts/exportar-projetos.mjs` | Relatório em planilha (ver acima) e exportação dos dados do deck em JSON. |
| `src/data/2025.ts`, `src/data/2026.ts` | Levantamento de cada ano: projetos, itens, medidas, textos, ordem dos pares. |
| `src/data/projetos.ts` | Tipos e contas (entrega, saldo, por meio, volume). |
| `src/data/custo.ts` | Custo × mediana: régua, aeroportos, leituras e índice por projeto. |
| `src/data/anos.ts` | Junta os dois anos; o ano em tela chega aos slides por contexto. |
| `src/slides/Abertura.tsx` | Capa com a escolha do ano, números do ano, entregas e recomendação, investimento por meio. |
| `src/slides/Custo.tsx` | Custo × mediana, um projeto por linha. |
| `src/slides/Projetos.tsx` | Cartões, dois por slide. Um projeto sozinho no slide ganha um cartão largo. |
| `src/slides/Campanha.tsx` | Seção da campanha (2026): divisor, visão geral por meio e veículos. |
| `src/slides/Fechamento.tsx` | Divisor com a legenda, resumo final e agradecimento. |
| `src/slides/editorial.tsx`, `src/deck/` | Gramática visual e motor do deck, iguais aos do deck de mídias contratadas. |

Planos e comprovações (xlsx, pdf) ficam fora do repositório: alguns têm
contatos dos veículos. O `.gitignore` barra esses arquivos.
