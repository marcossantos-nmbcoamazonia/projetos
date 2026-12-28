# Projetos regionais 2025 e 2026 · Banco da Amazônia

Deck do Núcleo de Mídia com os projetos regionais do banco: o que foi
contratado (plano aprovado) e o que foi entregue, com a prova que existe.
Usa a mesma base e o mesmo visual do deck "Mídias contratadas 2026".

Na capa você escolhe o ano (2025 ou 2026) e o deck inteiro passa a mostrar
aquele ano: 11 projetos em 2025, 13 em 2026. O PDF (tecla P) sai só com o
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
arquivos da pasta `Projetos 2025-2026`: planos aprovados, books e PDFs de
comprovação, planilhas de veiculação, relatórios dos veículos e o relatório de
entregas da Escala, recebidos até 28/12/2026. Não há extração automática
porque as fontes são PDFs de fotos e planilhas em formatos diferentes. Para
atualizar, edite o arquivo do ano. Totais, barras, selos e a observação final
são recalculados ([src/data/projetos.ts](src/data/projetos.ts) tem os tipos e
as contas).

Regras (decididas em 28/12/2026):

- **Valor**: desembolso (94%) do controle de investimentos.
- **Cada ano sozinho**: o deck não compara 2025 com 2026.
- **Escopo**: só projetos com veículos da região; campanhas e projetos
  nacionais ficam de fora. Em 2025 saem Metrópoles, Exame, Veja, portais
  nacionais, Summit Estadão, Brasil 61, Anuário da Agricultura Familiar e
  Amazônia para Sempre (Globo). Em 2026, o Climate Protection Fórum (pedido
  de 28/12/2026).
- **2026, além da primeira lista**: entram a Proposta O Liberal (1º
  semestre), a Fundação Nazaré 2026 e o Carnaval Amazônico, que estão no
  relatório de entregas da Escala de 28/12/2026. O Carnaval não tem plano na
  pasta: os veículos e valores vêm do controle de investimentos consolidado,
  e as quantidades entregues, do relatório da Escala.
- **DOL**: o relatório de 442.363 impressões e 378 cliques é da Proposta
  Diário do Pará (Escala), não do Projeto Diário do Pará (Cálix).
- **Medição dos portais em 2026**:
  - O Liberal: a medição de 7,9 milhões de impressões (14/05 a 30/09) cobre
    exatamente a proposta da Escala e vale como entrega comprovada. O relatório
    da Escala soma 5,46 milhões.
  - Roma News: a única medição, de abril, é de outra compra, anterior ao
    projeto. O portal do Roma fica sem registro.
- **2025, como cada prova conta**: o controle de execução da agência e o
  relatório de entregas da Escala, que repetem o plano, contam como
  informado. O relatório do veículo com as páginas publicadas conta como
  comprovado. As fotos de abril de 2026 do Kallas (saldo do projeto de 2025)
  valem como um mês de Belém e de Cuiabá.
- **Situação de cada item do plano**:

  | Situação | Quando se aplica |
  |---|---|
  | comprovado | Foto, book, comprovante de publicação, relatório do veículo com as páginas ou medição dos portais. |
  | informado | A agência ou o veículo diz que foi ao ar, mas não há comprovante anexado. |
  | parcial | Só parte foi entregue, contada na mesma unidade do plano. |
  | no-ar | O período ainda não terminou. |
  | sem | Não há nenhum registro. |

- **Bonificação**: entra com valor 0. Aparece no cartão, mas não pesa na conta.
- **Selo do projeto**:

  | Selo | Regra |
  |---|---|
  | Entrega comprovada | 95% ou mais do valor comprovado. |
  | Entrega informada | 95% ou mais com entrega, contando comprovado e informado. |
  | Em veiculação | 95% ou mais com entrega, mas uma parte ainda está no ar. |
  | Comprovação parcial | Só parte do valor tem registro. |
  | Sem comprovação | Nenhuma parte do valor tem registro. |

## Custo-benefício (2026)

Decisão de 28/12/2026: cada projeto de 2026 ganha o selo de custo-benefício do
deck "Mídias contratadas 2026", com a mesma régua e os mesmos nomes. O selo é
uma leitura de eficiência, não uma indicação de compra: alguns projetos entram
pela presença regional. Os projetos de 2025 ficam só com a comprovação, porque
não há uma régua de custo de 2025.

A conta está em [src/data/eficiencia.ts](src/data/eficiencia.ts). As
quantidades de cada projeto ficam em `medidas`, em
[src/data/2026.ts](src/data/2026.ts).

- **Régua**: medianas e referências do snapshot do outro deck (dados até
  14/12/2026). Mídia exterior: R$ 20,81 por mil impactos e R$ 2,85 por
  inserção. TV: R$ 426 por inserção. Rádio: R$ 225,60. Portais nacionais:
  R$ 28,68 por mil impressões, viewability de 80% e cliques em 0,16%.
  Portais regionais: R$ 19,53, 21% e 0,14%. O número de um projeto não move
  a régua.
- **Mídia exterior**: custo até a metade da mediana = destaque; o dobro ou
  mais = atenção.
- **TV e rádio**: mostram o custo por inserção, mas ficam sempre no esperado,
  porque não há dado de audiência.
- **Portais**: atenção com entrega abaixo de 90%, custo acima de 3× a mediana
  ou dois sinais ruins (custo acima de 2× a mediana, viewability abaixo de 60%
  da referência, cliques abaixo da metade). Destaque com dois sinais bons e
  nenhum ruim.
- **Jornal**: fica fora, sem tiragem para comparar. Projeto só de jornal
  comprovado ganha "Entrega comprovada".
- **Valor medido**: as quantidades dos planos contam como medidas em mídia
  exterior, TV e rádio, como no outro deck. Nos portais contam a medição ou o
  relatório de entrega. Com menos de 1/4 do valor medido, o selo é
  "Necessário solicitar métricas". Com menos da metade, não pode ser "Bom".

| Status | Selo |
|---|---|
| Destaque | Bom custo-benefício |
| No esperado | Custo-benefício médio |
| Atenção | Baixo custo-benefício |
| Sem medição | Necessário solicitar métricas |
| Só jornal comprovado | Entrega comprovada |

De onde vêm as quantidades:
- **Plano do projeto**: JC Decaux, Eletromídia e Gol.
- **Ultra OOH**: os dois planos não batem. Fica a linha da Capital de Giro, a
  mesma do outro deck, que cobre 11% do valor.
- **Planilhas de veiculação**: Norte Bumbás e Roma.
- **Medição dos portais**: O Liberal.
- **Relatórios**: DOL, Nazaré e Carnaval.

No cartão, o selo de baixo é o de custo-benefício, com a linha "Custo" acima
da tabela. A situação da entrega fica numa pílula pequena ao lado da barra. Há
também um slide de custo-benefício depois do slide de situação.

O deck não traz recomendação de compra. Usar os dados e decidir o que fazer
fica a cargo do banco.

## Textos

Para editar um texto de leitura (título, leitura do projeto, insight, selo),
clique nele com o botão direito. A edição fica neste navegador, na chave
`deck-projetos-2026:textos`, separada do deck de mídias contratadas, e vale
só para o ano em tela (o id ganha o ano na frente: `2025.capa.titulo`). Textos
editados antes do seletor de ano passaram para 2026. Também
pode ir para a aba "Textos" de uma planilha, se `VITE_TEXTOS_PLANILHA` estiver
definida em `.env.local`. Trechos entre `*asteriscos*` saem em destaque.

## Relatório em planilha

`Relatório dos projetos 2025-2026.xlsx` traz, para cada projeto, veículo ou
grupo, campanhas que veicularam, período, valor, bonificações e entregas, com
abas de resumo, detalhe por veículo e pendências. Itens, valores e situação vêm
dos mesmos dados do deck. Grupo, campanhas, datas, bonificações e fontes estão
em `scripts/relatorio_projetos.py`, que também tem três projetos de 2026 que
ficam fora do deck (JCDecaux · Círio 2026, Proposta Legacy e Aeroportos Kallas ·
2º semestre). Para gerar de novo:

```
python scripts/relatorio_projetos.py
```

A planilha sai com fórmulas sem valor calculado; abrir no Excel e salvar
calcula os totais.

## Estrutura

| Pasta ou arquivo | O que tem |
|---|---|
| `scripts/relatorio_projetos.py`, `scripts/exportar-projetos.mjs` | Relatório em planilha (ver acima) e exportação dos dados do deck em JSON. |
| `src/data/2025.ts`, `src/data/2026.ts` | Levantamento de cada ano: projetos, itens, textos, ordem dos pares. |
| `src/data/projetos.ts` | Tipos e contas (partes do valor, selo, por meio). |
| `src/data/eficiencia.ts` | Custo-benefício: régua do deck Mídias contratadas, regras e textos. |
| `src/data/anos.ts` | Junta os dois anos; o ano em tela chega aos slides por contexto. |
| `src/slides/Abertura.tsx` | Capa com a escolha do ano, números do ano, situação da entrega, investimento por meio. |
| `src/slides/CustoBeneficio.tsx` | Selo de custo-benefício de cada projeto (só no ano que tem essa leitura). |
| `src/slides/Projetos.tsx` | Cartões, dois por slide. Um projeto sozinho no slide ganha um cartão largo. |
| `src/slides/Fechamento.tsx` | Divisor com a legenda, observação e agradecimento. |
| `src/slides/editorial.tsx`, `src/deck/` | Gramática visual e motor do deck, iguais aos do deck de mídias contratadas. |

Planos e comprovações (xlsx, pdf) ficam fora do repositório: alguns têm
contatos dos veículos. O `.gitignore` barra esses arquivos.
