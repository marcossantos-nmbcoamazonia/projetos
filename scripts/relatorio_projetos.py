"""Relatório dos projetos contratados em 2025 e 2026, em planilha.

Para cada projeto: veículo/grupo, campanhas, período, valor, saldo,
bonificações, contratado e entregue, visibilidade para o banco, custo médio
contra a mediana do grupo e recomendação. Itens do plano, valores, situação,
visibilidade, custo e leitura vêm do deck (src/data/2025.ts e 2026.ts, via
scripts/exportar-projetos.mjs); os campos abaixo (grupo por extenso,
campanhas, período com datas, bonificações e fontes) foram levantados nos
arquivos da pasta "Projetos 2025-2026".

Regras de 29/12/2026, as mesmas do deck: projeto faturado pelo banco e pelas
agências tem todas as entregas contratadas realizadas (Entregue); na
internet, os números vêm da medição dos portais e dos relatórios de entrega;
projeto ainda no período de veiculação fica Em execução. Todos os veículos
saíram recomendados para recontratação.

Três projetos de 2026 entram só no relatório, não no deck (decisão do usuário
em 28/12/2026): JCDecaux · Círio 2026, Proposta Legacy e Aeroportos Kallas ·
2º semestre. O Kallas 2S usa o plano de mídia de 19/08/2026 (7 aeroportos,
19/08/2026 a 31/01/2027) e é comparado só com aeroportos.

    python -X utf8 scripts/relatorio_projetos.py ["saída.xlsx"]
"""
import json
import math
import subprocess
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / 'Relatório dos projetos 2025-2026.xlsx'

# ------------------------------------------------------------------ campos do relatório
# grupo: veículo ou grupo por extenso; campanhas: o que veiculou; periodo: com
# datas; bonif: o que veio sem custo; tabela: valor de tabela das bonificações,
# quando o plano soma (R$); fontes: de onde vêm os números.
CAMPOS = {
    # ---------------------------------------------------------------- 2026
    'ultra': dict(
        grupo='Ultra Out of Home (UltraOOH)',
        campanhas='Capital de Giro (abril). A Cartão Verdinho estava prevista e foi cancelada.',
        periodo='Abril a agosto de 2026, uma semana por mês',
        bonif='Nenhuma no plano.',
        fontes='Plano dos projetos do 1º semestre (26/05/2026); fotos de abril no relatório da Capital de Giro; books de julho e agosto.',
    ),
    'jcdecaux': dict(
        grupo='JCDecaux',
        campanhas='Capital de Giro (abril e maio).',
        periodo='08/04 a junho de 2026',
        bonif='Nenhuma no plano.',
        fontes='Plano e controle dos projetos do 1º semestre; fotos de abril no relatório da Capital de Giro.',
    ),
    'eletromidia': dict(
        grupo='Eletromídia',
        campanhas='Capital de Giro (abril, em Belém e São Paulo). A Cartão Verdinho estava prevista e foi cancelada.',
        periodo='08/04 a julho de 2026',
        bonif='Nenhuma no plano.',
        fontes='Plano e controle dos projetos do 1º semestre; fotos de abril no relatório da Capital de Giro.',
    ),
    'gol': dict(
        grupo='Gol Mídia',
        campanhas='Capital de Giro (Cuiabá) e Agronegócio · Custeio Agrícola (Carajás e Marabá).',
        periodo='07/04 a 19/05/2026 (6 semanas)',
        bonif='Nenhuma no plano.',
        fontes='Plano e controle dos projetos do 1º semestre; foto de Cuiabá no relatório da Capital de Giro. Altamira estava na proposta inicial e saiu antes da compra: o valor pago já é só das três praças.',
    ),
    'projeto-diario': dict(
        grupo='Grupo RBA: Jornal Diário do Pará (pago); rádios 99 FM, Diário FM e Clube, RBATV, edição eletrônica, site e portal DOL (bonificação)',
        campanhas='Projeto editorial Pará que Orgulha, do Diário do Pará.',
        periodo='20/05 a 31/08/2026',
        bonif='Jornal: rodapé com logo e mídia do projeto. Edição eletrônica: rodapé, mídia do projeto, logo na capa e 1 anúncio. Rádios 99 FM, Diário FM e Clube: 5 spots por dia cada (660 no período). RBATV: 5 VTs por dia (220). Site e portal DOL: banners, sky ads, publi modal, rodapé no hotsite e DOLcast. Redes do DOL, do Diário, da RBATV e do Grupo RBA: posts no feed e stories e disparos de WhatsApp.',
        tabela=885938.92,
        fontes='Plano aprovado em 13/05/2026: R$ 1,86 milhão de tabela por R$ 200 mil negociados. Comprovantes de publicação do jornal; rádio e TV na planilha de resultados da Cálix.',
    ),
    'proposta-diario': dict(
        grupo='Grupo RBA: portal DOL',
        campanhas='Agronegócio (peças de Custeio) e Capital de Giro.',
        periodo='Maio a julho de 2026 (relatório de 08/05 a 30/09)',
        bonif='Nenhuma no plano.',
        fontes='Plano de AdServer dos projetos especiais (07/05/2026) e relatório de entregas da Escala. O relatório do DOL é deste projeto, e não do Projeto Diário do Pará.',
    ),
    'norte-bumbas': dict(
        grupo='SBT Norte Amazonas e portal NC News (Grupo Norte); Rádio Liga FM',
        campanhas='Patrocínio do festival Norte Bumbás (projeto especial).',
        periodo='15/05 a 30/06/2026',
        bonif='SBT: 8 selos da marca na transmissão, conteúdo proprietário e ação especial no O Povo na TV. Portal NC News: 77 posts no feed, 108 stories, 30 reels, 49 mil impressões na home, conteúdos especiais e destaque da marca na página do projeto.',
        tabela=481883.80,
        fontes='Plano aprovado (12/05/2026) e planilha de veiculação da Cálix (20/07/2026).',
    ),
    'rede-amazonica': dict(
        grupo='Grupo Rede Amazônica: TV Amazon Sat e Portal Amazônia',
        campanhas='Festival de Parintins na Amazon Sat (projeto especial).',
        periodo='28/05 a 31/07/2026',
        bonif='Portal Amazônia: 2 carrosséis e 2 reels no Instagram, 1 série especial com 4 conteúdos e 1 conteúdo de marca.',
        tabela=11200.00,
        fontes='Plano aprovado (20/05/2026) e planilha de resultados de TV da Cálix. A produção, de R$ 8,3 mil, foi paga à parte.',
    ),
    'roma': dict(
        grupo='Grupo Roma: Roma FM e portal Roma News',
        campanhas='Projeto especial Andando pelo Pará.',
        periodo='10/08 a 31/12/2026',
        bonif='Roma News: 5 publieditoriais, 10 posts no feed e 10 stories no Instagram e 5 videocasts.',
        tabela=144500.00,
        fontes='Plano ajustado (11/08/2026) e planilha de resultado de rádio da Cálix.',
    ),
    'regionais-cirio': dict(
        grupo='Grupo RBA (Jornal Diário do Pará), Grupo Liberal (jornais O Liberal e Amazônia) e Grupo Norte (SBT Pará)',
        campanhas='Círio 2026.',
        periodo='12/09 a 11/10/2026',
        bonif='Grupo RBA: 94 diárias no DOL, 94 spots de rádio e 38 inserções na TV RBA. Grupo Liberal: 122 assinaturas de marca no O Liberal, 252 assinaturas na Rádio Liberal FM e 300 mil impressões no portal. SBT: 80 ações de merchandising e a transmissão do videomapping.',
        fontes='Plano (21/08/2026), comparativos e análises da Escala, comprovantes de publicação do jornal e relatório de entregas da Escala. Os pacotes custaram de 26% a 70% menos que a mídia avulsa (comparativo da Escala).',
    ),
    'proposta-liberal': dict(
        grupo='Grupo Liberal: portal OLiberal',
        campanhas='Agronegócio e Capital de Giro.',
        periodo='14/05 a 30/09/2026',
        bonif='Nenhuma no plano.',
        fontes='Plano de AdServer dos projetos especiais e medição dos portais (7,9 milhões de impressões).',
    ),
    'nazare-26': dict(
        grupo='Rede Nazaré (Fundação Nazaré): TV Nazaré, Rádio Nazaré FM e Portal Nazaré',
        campanhas='Círio 2026.',
        periodo='18/09 a 20/10/2026',
        bonif='Nenhuma no plano.',
        fontes='Plano de mídia (05/08/2026) e relatório de entregas da Escala.',
    ),
    'carnaval-26': dict(
        grupo='Rede Amazônica (TVs Amazonas, Acre, Amapá, Rondônia e Roraima e Rádio CBN Manaus) e Globo (Globo.com)',
        campanhas='Maquininha.',
        periodo='14 a 28/02/2026',
        bonif='Nenhuma registrada.',
        fontes='Relatório de entregas da Escala e controle de investimentos.',
    ),
    # ---------------------------------------------------------------- 2025
    'jcdecaux-25': dict(
        grupo='JCDecaux',
        campanhas='Projeto anual de mídia exterior, com peças estáticas e digitais.',
        periodo='20/05/2025 a 26/01/2026',
        bonif='Nenhuma no plano.',
        fontes='Plano (08/10/2025) e painel de controle da Cálix (35,5 milhões de impactos estimados).',
    ),
    'kallas-25': dict(
        grupo='Kallas',
        campanhas='Projeto anual de aeroportos. O saldo, em abril de 2026, levou a Capital de Giro.',
        periodo='23/06/2025 a 26/06/2026 (o saldo de R$ 681 mil rodou em 2026)',
        bonif='Nenhuma no plano.',
        fontes='Plano ajustado (23/10/2025), painel de controle da Cálix e planilha de saldos (19/01/2026); fotos de abril de 2026 no relatório da Capital de Giro.',
    ),
    'diario-25': dict(
        grupo='Grupo RBA: Jornal Diário do Pará (pago); rádios, RBATV, portal DOL, site e redes (bonificação)',
        campanhas='Projetos editoriais do jornal: Sustentabilidade, Tecnologias Sustentáveis, Varejo Sustentável, Círio, Pará que Orgulha, Personalizado, Agropará, Anuário do Pará, Belém 410 anos, DOL Notícias e páginas avulsas.',
        periodo='13/05/2025 a 31/01/2026',
        bonif='Rádios do grupo e RBATV: 5.595 spots e 2.285 VTs. DOL, site e redes: banners, logos e posts (3,6 milhões de impressões em banners).',
        fontes='Plano (03/06/2025), relatórios do veículo e painel de controle da Cálix.',
    ),
    'roma-25': dict(
        grupo='Grupo Roma: Roma FM e portal Roma News',
        campanhas='Projeto anual de rádio e portal, com temas indicados pelo banco.',
        periodo='Junho de 2025 a 30/03/2026 (o saldo foi usado até março de 2026)',
        bonif='Roma News: 12 publicações em destaque e 12 matérias com tema do banco, 48 stories e 12 posts no Instagram. Roma FM: 12 entrevistas ao vivo de 5 minutos, 48 stories e 12 posts.',
        tabela=204000.00,
        fontes='Plano aprovado (28/04/2025), painel de controle da Cálix e medição do portal de 14 a 31 de outubro.',
    ),
    'liberal-25': dict(
        grupo='Grupo Liberal: jornais O Liberal e Amazônia, rádios Liberal FM e Liberal Mais e portal OLiberal',
        campanhas='Riqueza (COP30 e Círio). O saldo virou anúncios institucionais no jornal em janeiro e março de 2026.',
        periodo='29/03 a 30/11/2025 (saldo no jornal em janeiro e março de 2026)',
        bonif='6 anúncios no O Liberal, 5 páginas duplas no Amazônia e 72 diárias de vídeos e posts no portal.',
        fontes='Plano (28/03/2025), painel de projetos da Escala e relatório de entregas da Escala.',
    ),
    'libtalks-25': dict(
        grupo='Grupo Liberal: jornal O Liberal e portal OLiberal',
        campanhas='Riqueza.',
        periodo='16/11/2025 a 18/01/2026',
        bonif='Evento, lives, cortes, convites e posts nas redes.',
        fontes='Plano (26/09/2025), defesa de mídia e relatório de entregas da Escala.',
    ),
    'horizonte-25': dict(
        grupo='Grupo Liberal: TV Liberal (7 cidades) e G1 Pará',
        campanhas='Riqueza.',
        periodo='15/10 a 30/11/2025',
        bonif='Nenhuma no plano.',
        fontes='Análise do projeto (09/10/2025) e relatório de entregas da Escala.',
    ),
    'sbt-25': dict(
        grupo='Grupo Norte: TV SBT, Rádio Norte FM e Portal Norte',
        campanhas='Riqueza (COP30).',
        periodo='10/10 a 30/11/2025',
        bonif='Merchandising e entrevistas durante a cobertura.',
        fontes='Plano e defesa de mídia (01/10/2025) e relatório de entregas da Escala.',
    ),
    'record-25': dict(
        grupo='Record TV Belém (com R7 Pará, YouTube e redes)',
        campanhas='Riqueza (COP30).',
        periodo='10 a 30/11/2025',
        bonif='R7 Pará e YouTube: 150 mil impressões. Redes e lives: 1,8 milhão de impactos estimados.',
        fontes='Plano comercial, comparativo (04/11/2025) e relatório de entregas da Escala.',
    ),
    'banzeiro-25': dict(
        grupo='Grupo Rede Amazônica: TV Amazon Sat, Portal Amazônia e Rádio CBN Belém',
        campanhas='Riqueza (COP30).',
        periodo='20/10 a 30/11/2025 (programa em novembro)',
        bonif='Redes sociais e ativação digital da Rede Amazônica, com 800 mil impactos estimados.',
        tabela=80000.00,
        fontes='Comparativo e defesa de mídia (08/11/2025) e relatório de entregas da Escala.',
    ),
    'nazare-25': dict(
        grupo='Rede Nazaré (Fundação Nazaré): TV Nazaré, Rádio Nazaré FM e Portal Nazaré',
        campanhas='Círio 2025.',
        periodo='15/09 a 31/10/2025',
        bonif='5 inserções de 30" na TV.',
        fontes='Plano e defesa de mídia (03/09/2025), checking de outubro e relatório de entregas da Escala.',
    ),
}

RECOMENDADO = 'Recomendamos a recontratação'
SITUACAO = {'entregue': 'Entregue', 'em-execucao': 'Em execução'}

# Projetos de 2026 que entram só no relatório (não estão no deck).
# impactos: quantidade para o custo × mediana, quando o plano dá.
EXTRAS_2026 = [
    dict(
        id='jcdecaux-cirio-26', nome='JCDecaux · Círio 2026', agencia='Cálix', praca='Belém', valor=92461.22, situacao='entregue',
        itens=[
            dict(rotulo='MUPI digital · 2 roteiros', meioRotulo='Mídia exterior', valor=63450.00, plano='30 telas por roteiro, setembro e outubro'),
            dict(rotulo='MUPI estático · 2 roteiros', meioRotulo='Mídia exterior', valor=29011.22, plano='25 faces por roteiro, setembro e outubro'),
            dict(rotulo='Novembro · 4 roteiros', meioRotulo='Mídia exterior', valor=0, plano='os mesmos roteiros (bônus)'),
        ],
        visibilidade='2 roteiros de MUPI digital (30 telas cada) e 2 de MUPI estático (25 faces cada) em Belém, de 21/09 a 30/11, com novembro de bônus.',
        insight='Mobiliário urbano em Belém durante o Círio, com um mês inteiro de bônus (novembro), que vale R$ 227 mil em tabela, mais que o dobro do valor pago.',
        semComparacao='O plano não traz impactos estimados; fica fora da comparação.',
        campos=dict(
            grupo='JCDecaux',
            campanhas='Projeto especial Círio 2026.',
            periodo='21/09 a 30/11/2026 (novembro bonificado)',
            bonif='Em novembro, os mesmos 4 roteiros do período pago: 2 de MUPI digital (30 telas cada) e 2 de MUPI estático (25 faces cada).',
            tabela=227157.50,
            fontes='Plano aprovado (16/09/2026). Não está no deck.',
        ),
    ),
    dict(
        id='legacy-26', nome='Proposta Legacy', agencia='Escala', praca='Manaus, Porto Velho, Palmas, Rio Branco, Macapá e Boa Vista', valor=267761.19, situacao='entregue',
        itens=[
            dict(rotulo='10 painéis de LED', meioRotulo='Mídia exterior', valor=267761.19, plano='45 dias por painel, 88,3 milhões de impactos', entregue='88,3 milhões de impactos'),
        ],
        impactos=88300000,
        visibilidade='10 painéis de LED em seis capitais da região, 45 dias cada, com 88,3 milhões de impactos.',
        insight='Painéis de LED em seis capitais da Amazônia Legal, com custo por mil impactos bem abaixo da mediana da mídia exterior de rua: muito alcance por um preço baixo.',
        campos=dict(
            grupo='Legacy Mídia Inteligente',
            campanhas='Agronegócio · Custeio Agrícola.',
            periodo='27/03 a 30/06/2026 (45 dias por painel)',
            bonif='Nenhuma no plano.',
            fontes='Plano geral de campanhas, controle dos projetos do 1º semestre e relatório do veículo. Não está no deck.',
        ),
    ),
    # Plano de mídia do projeto, versão 2 (19/08/2026): 9 peças em 7 aeroportos,
    # as mesmas nos seis meses, R$ 49.473,68 por mês (desembolso). Passageiros:
    # fluxo mensal do plano somando as peças (1.735.699; 1.071.147 contando cada
    # aeroporto uma vez), × 6 meses: a mesma conta do Kallas 2025 na régua.
    dict(
        id='kallas-2s-26', nome='Aeroportos Kallas · 2º semestre', agencia='Escala',
        praca='Belém, Manaus, São Luís, Cuiabá, Porto Velho, Palmas e Macapá', valor=296842.05, situacao='em-execucao',
        itens=[
            dict(rotulo='Belém · 3 peças', meioRotulo='Mídia exterior', valor=103390.05, plano='porta adesivada (2 faces) e painel digital no desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='Manaus · painel premium', meioRotulo='Mídia exterior', valor=36660.00, plano='sala de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='Cuiabá · vídeo wall', meioRotulo='Mídia exterior', valor=42300.00, plano='sala de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='São Luís · backlight', meioRotulo='Mídia exterior', valor=28200.00, plano='saguão de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='Macapá · porta adesivada', meioRotulo='Mídia exterior', valor=39480.00, plano='saguão de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='Porto Velho · porta adesivada', meioRotulo='Mídia exterior', valor=24252.00, plano='saguão de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
            dict(rotulo='Palmas · painel premium', meioRotulo='Mídia exterior', valor=22560.00, plano='saguão de desembarque, 6 meses', entregue='em execução até 31/01/2027'),
        ],
        rotuloCusto='Aeroportos',
        passageiros=1735699 * 6,
        execucao='Em execução até 31/01/2027 (seis meses de veiculação, desde 19/08/2026).',
        visibilidade='9 peças nos desembarques de 7 aeroportos da Amazônia Legal, com fluxo de 1,07 milhão de passageiros por mês nesses aeroportos, de agosto de 2026 a janeiro de 2027.',
        insight='Sete aeroportos da região por seis meses, com custo por passageiro abaixo do projeto de 2025 (R$ 28,50 contra R$ 52,84 por mil) e 70% abaixo do preço das mesmas peças compradas avulsas.',
        campos=dict(
            grupo='Kallas',
            campanhas='Planejamento de aeroportos do 2º semestre de 2026: peças estáticas e digitais nos desembarques.',
            periodo='19/08/2026 a 31/01/2027 (R$ 49.473,68 por mês)',
            bonif='Nenhuma no plano.',
            fontes='Plano de mídia do projeto, versão 2 (19/08/2026): peças, praças, fluxo de passageiros e valores. '
                   'O plano compara o pacote com as mesmas peças avulsas: R$ 994.322,95 em seis meses, contra R$ 296.842,05 do projeto. '
                   'Passageiros para o custo: fluxo mensal somando as peças (1,74 milhão por mês), como no projeto de 2025. Não está no deck.',
        ),
    ),
]


# ------------------------------------------------------------------ custo × mediana (mesmas contas de src/data/custo.ts)
def num_br(v, casas):
    s = f'{v:,.{casas}f}'
    return s.replace(',', '§').replace('.', ',').replace('§', '.')


def brl_unidade(v):
    return f'R$ {num_br(v, 2 if v < 100 else 0)}'


def vezes(r):
    s = num_br(round(r, 1), 1)
    return (s[:-2] if s.endswith(',0') else s) + '×'


def relacao_curta(r):
    if r < 0.95:
        return f'{round((1 - r) * 100)}% abaixo'
    if r <= 1.05:
        return 'na mediana'
    return f'{vezes(r)} a mediana'


def leitura_extra(p, regua):
    """Custo de um projeto fora do deck contra a mediana do grupo, como no deck:
    aeroporto por mil passageiros, só contra aeroportos; mídia exterior de rua
    por mil impactos."""
    if p.get('passageiros'):
        custo = p['valor'] / p['passageiros'] * 1000
        mediana, unidade, referencia, origem = regua['aeroporto'], 'mil passageiros', 'mediana dos aeroportos', 'plano de mídia'
    elif p.get('impactos'):
        custo = p['valor'] / p['impactos'] * 1000
        mediana, unidade, referencia, origem = regua['oohImpactos'], 'mil impactos', 'mediana da mídia exterior', 'relatório do veículo'
    else:
        return [], None
    l = dict(rotulo=p.get('rotuloCusto') or p['itens'][0]['rotulo'], valor=p['valor'], custo=custo, mediana=mediana,
             razao=custo / mediana, unidade=unidade, referencia=referencia, origem=origem)
    return [l], dict(razao=l['razao'], cobertura=1)


def carregar():
    saida = subprocess.run(['node', 'scripts/exportar-projetos.mjs'], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', check=True, shell=False)
    dados = json.loads(saida.stdout)
    anos = {a['ano']: a for a in dados['anos']}
    regua = dados['regua']
    for a in anos.values():
        for p in a['projetos']:
            p['extra'] = False
            p['campos'] = CAMPOS[p['id']]
    for e in EXTRAS_2026:
        leituras, indice = leitura_extra(e, regua)
        itens = [dict(i, situacao=i.get('situacao', e['situacao'])) for i in e['itens']]
        anos[2026]['projetos'].append(dict(
            e, itens=itens, leituras=leituras, indice=indice, recomendacao='recomendado', saldo=None,
            execucao=e.get('execucao'), semComparacao=e.get('semComparacao'), extra=True,
        ))
    return anos, regua


def entregas(p):
    linhas = []
    for i in p['itens']:
        bonus = ' (bônus)' if not i['valor'] and not i.get('valorRotulo') else ''
        entregue = i.get('entregue') or ('Entregue' if i['situacao'] == 'entregue' else 'Em execução')
        if i['situacao'] == 'em-execucao' and 'execução' not in entregue:
            entregue += ' (em execução)'
        linhas.append(f"{i['rotulo']}{bonus}: {i['plano']} → {entregue}")
    return '\n'.join(linhas)


def observacao(p):
    partes = []
    if p.get('execucao'):
        partes.append(p['execucao'])
    if p.get('saldo'):
        partes.append(f"Saldo de {brl_unidade(p['saldo']['valor'])}: {p['saldo']['texto']}.")
    return ' '.join(partes)


INDICE_MINIMO = 0.1  # mesma cobertura mínima do slide Custo × mediana


def indice(p):
    i = p.get('indice')
    return round(i['razao'], 4) if i and i['cobertura'] >= INDICE_MINIMO else None


def detalhe_custo(p):
    linhas = [f"{l['rotulo']}: {brl_unidade(l['custo'])} por {l['unidade']}; {l['referencia']} {brl_unidade(l['mediana'])} ({relacao_curta(l['razao'])})"
              for l in p.get('leituras') or []]
    i = p.get('indice')
    if i and i['cobertura'] < 0.5 and not p.get('semComparacao'):
        linhas.append(f"Comparado em {round(i['cobertura'] * 100)}% do valor, a parte com quantidade.")
    if p.get('semComparacao'):
        linhas.append(p['semComparacao'])
    return '\n'.join(linhas)


# ------------------------------------------------------------------ estilo
FONTE = 'Arial'
VERDE = '1F4D36'
F_TITULO = Font(name=FONTE, size=14, bold=True, color=VERDE)
F_SUB = Font(name=FONTE, size=10, color='555555')
F_CAB = Font(name=FONTE, size=10, bold=True, color='FFFFFF')
F_TXT = Font(name=FONTE, size=10)
F_NEG = Font(name=FONTE, size=10, bold=True)
P_CAB = PatternFill('solid', fgColor=VERDE)
P_TOTAL = PatternFill('solid', fgColor='E8EFEA')
P_EXTRA = PatternFill('solid', fgColor='F6F4EC')
COR_SIT = {'Entregue': 'D9EAD3', 'Em execução': 'DDEBF7'}
P_REC = PatternFill('solid', fgColor='EAF7C8')
FINA = Side(style='thin', color='D0D0D0')
BORDA = Border(left=FINA, right=FINA, top=FINA, bottom=FINA)
TOPO = Alignment(vertical='top', wrap_text=True)
MOEDA = '"R$" #,##0.00;-"R$" #,##0.00;"–"'
INDICE = '0.00"×";-0.00"×";"–"'


def linhas_texto(v, largura):
    if v is None or v == '':
        return 1
    return sum(max(1, math.ceil(len(par) / max(1.0, largura * 1.15))) for par in str(v).split('\n'))


def ajustar_altura(ws, linha, larguras):
    n = max(linhas_texto(ws.cell(linha, c).value, w) for c, w in enumerate(larguras, start=1))
    ws.row_dimensions[linha].height = max(15, 13 * n + 4)


def cabecalho(ws, linha, titulos, larguras):
    for c, (t, w) in enumerate(zip(titulos, larguras), start=1):
        cel = ws.cell(linha, c, t)
        cel.font, cel.fill, cel.border = F_CAB, P_CAB, BORDA
        cel.alignment = Alignment(vertical='center', wrap_text=True)
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.row_dimensions[linha].height = 30


# ------------------------------------------------------------------ abas
# colunas das abas de ano (a letra entra nas fórmulas do resumo)
COLS = [
    ('Nº', 5), ('Projeto', 24), ('Agência', 9), ('Veículo / grupo', 30), ('Campanhas', 30), ('Período', 22), ('Praça', 16),
    ('Valor do projeto (R$)', 16), ('Saldo (R$)', 16), ('Bonificações', 42), ('Bonificações a preço de tabela (R$)', 15),
    ('Contratado → entregue', 52), ('Visibilidade para o banco', 40), ('Situação', 13), ('Observação', 32),
    ('Custo ÷ mediana do grupo', 12), ('Custo médio × mediana (detalhe)', 48), ('Recomendação', 18), ('Leitura', 46), ('Fontes', 40),
]
LARG = [w for _, w in COLS]
COL = {t: get_column_letter(k) for k, (t, _) in enumerate(COLS, start=1)}
PRIMEIRA = 5  # primeira linha de dados nas abas de ano


def aba_ano(wb, ano, dados):
    ws = wb.create_sheet(f'Projetos {ano}')
    ws['A1'] = f'Projetos contratados em {ano}'
    ws['A1'].font = F_TITULO
    ws['A2'] = ('Valor = desembolso (94%) do controle de investimentos. Entregue = projeto faturado pelo banco e pelas agências, com todas as entregas contratadas; '
                'na internet, os números vêm da medição dos portais e dos relatórios de entrega. Custo ÷ mediana: 1,00× = na mediana do grupo.')
    ws['A2'].font = F_SUB
    if ano == 2026:
        ws['A3'] = 'Linhas em bege: projetos que estão só neste relatório, fora do deck.'
        ws['A3'].font = F_SUB
    cabecalho(ws, 4, [t for t, _ in COLS], LARG)
    projetos = dados['projetos']
    for n, p in enumerate(projetos, start=1):
        r = PRIMEIRA + n - 1
        c = p['campos']
        sit = SITUACAO[p['situacao']]
        valores = [
            n, p['nome'], p['agencia'], c['grupo'], c['campanhas'], c['periodo'], p['praca'],
            p['valor'], p['saldo']['valor'] if p.get('saldo') else None, c['bonif'], c.get('tabela'),
            entregas(p), p['visibilidade'], sit, observacao(p),
            indice(p), detalhe_custo(p), RECOMENDADO if p['recomendacao'] == 'recomendado' else p['recomendacao'], p['insight'], c['fontes'],
        ]
        for col, v in enumerate(valores, start=1):
            cel = ws.cell(r, col, v)
            cel.font, cel.alignment, cel.border = F_TXT, TOPO, BORDA
            if p.get('extra'):
                cel.fill = P_EXTRA
        ws.cell(r, 2).font = F_NEG
        for t in ('Valor do projeto (R$)', 'Saldo (R$)', 'Bonificações a preço de tabela (R$)'):
            ws[f'{COL[t]}{r}'].number_format = MOEDA
        ws[f'{COL["Custo ÷ mediana do grupo"]}{r}'].number_format = INDICE
        ws[f'{COL["Situação"]}{r}'].fill = PatternFill('solid', fgColor=COR_SIT[sit])
        ws[f'{COL["Recomendação"]}{r}'].fill = P_REC
        ajustar_altura(ws, r, LARG)
    fim = PRIMEIRA + len(projetos) - 1
    t = fim + 1
    ws.cell(t, 2, 'Total')
    for titulo in ('Valor do projeto (R$)', 'Saldo (R$)', 'Bonificações a preço de tabela (R$)'):
        letra = COL[titulo]
        ws[f'{letra}{t}'] = f'=SUM({letra}{PRIMEIRA}:{letra}{fim})'
        ws[f'{letra}{t}'].number_format = MOEDA
    for col in range(1, len(COLS) + 1):
        cel = ws.cell(t, col)
        cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA
    ws.cell(t + 1, 2, 'O total das bonificações a preço de tabela soma só os projetos em que o plano dá esse valor; não é dinheiro pago.').font = F_SUB
    ws.freeze_panes = ws.cell(PRIMEIRA, 3)
    ws.auto_filter.ref = f'A4:{get_column_letter(len(COLS))}{fim}'
    return fim


def aba_resumo(wb, anos, fins, regua):
    ws = wb.active
    ws.title = 'Resumo'
    ws['A1'] = 'Projetos contratados em 2025 e 2026 · Banco da Amazônia'
    ws['A1'].font = F_TITULO
    ws['A2'] = ('Para cada projeto regional: veículo ou grupo, campanhas, período, valor, saldo, bonificações, contratado e entregue, '
                'visibilidade para o banco, custo contra a mediana do grupo e recomendação. Levantamento de 29/12/2026.')
    ws['A2'].font = F_SUB
    titulos = ['Ano', 'Projetos', 'Valor (R$)', 'Saldo (R$)', 'Bonificações a preço de tabela (R$)', 'Entregue (R$)', 'Em execução (R$)', 'Recomendados']
    larg = [17, 11, 18, 18, 20, 18, 18, 15]
    ws['A4'] = 'Valor e quantidade de projetos por situação'
    ws['A4'].font = F_NEG
    cabecalho(ws, 5, titulos, larg)
    r = 6
    for ano in (2025, 2026):
        aba = f"'Projetos {ano}'"
        rng = lambda titulo: f'{aba}!${COL[titulo]}${PRIMEIRA}:${COL[titulo]}${fins[ano]}'
        valor, sit = rng('Valor do projeto (R$)'), rng('Situação')
        ws.cell(r, 1, str(ano))
        ws.cell(r, 2, f'=COUNTA({rng("Projeto")})')
        ws.cell(r, 3, f'=SUM({valor})')
        ws.cell(r, 4, f'=SUM({rng("Saldo (R$)")})')
        ws.cell(r, 5, f'=SUM({rng("Bonificações a preço de tabela (R$)")})')
        ws.cell(r, 6, f'=SUMIF({sit},"Entregue",{valor})')
        ws.cell(r, 7, f'=SUMIF({sit},"Em execução",{valor})')
        ws.cell(r, 8, f'=COUNTIF({rng("Recomendação")},"{RECOMENDADO}")')
        ws.cell(r + 1, 1, 'nº de projetos')
        ws.cell(r + 1, 6, f'=COUNTIF({sit},"Entregue")')
        ws.cell(r + 1, 7, f'=COUNTIF({sit},"Em execução")')
        for rr in (r, r + 1):
            for col in range(1, 9):
                cel = ws.cell(rr, col)
                cel.font, cel.border = F_TXT, BORDA
                if 3 <= col <= 7 and rr == r:
                    cel.number_format = MOEDA
        ws.cell(r, 1).font = F_NEG
        r += 2
    ws.cell(r, 1, 'Total')
    ws.cell(r + 1, 1, 'nº de projetos')
    for col in range(2, 9):
        letra = get_column_letter(col)
        ws.cell(r, col, f'={letra}6+{letra}8')
        if 3 <= col <= 7:
            ws.cell(r, col).number_format = MOEDA
    for col in (6, 7):
        letra = get_column_letter(col)
        ws.cell(r + 1, col, f'={letra}7+{letra}9')
    for rr in (r, r + 1):
        for col in range(1, 9):
            cel = ws.cell(rr, col)
            cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA

    aeroporto = brl_unidade(regua['aeroporto'])
    notas = [
        'Como ler',
        'Valor do projeto: desembolso (94%) do controle de investimentos da agência. Saldo: parte do projeto de 2025 que rodou em 2026, nas campanhas seguintes.',
        'Situação: Entregue = projeto faturado pelo banco e pelas agências, com todas as entregas contratadas realizadas; Em execução = ainda no período de veiculação (no quadro acima, o valor do projeto em execução entra inteiro nessa coluna). Na internet, os números de entrega vêm da medição dos portais e dos relatórios de entrega.',
        ('Custo ÷ mediana do grupo: o que o projeto custou dividido pelo que custaria pagando a mediana do grupo nas mesmas quantidades (1,00× = na mediana; 0,50× = metade). '
         f'Medianas do deck Mídias contratadas 2026: mídia exterior de rua R$ 17,93 por mil impactos, TV R$ 426 e rádio R$ 226 por inserção, portais R$ 28,68 (nacionais) e R$ 19,53 (regionais) por mil impressões. '
         f'Aeroportos só contra aeroportos: {aeroporto} por mil passageiros, mediana das compras da Kallas, da JCDecaux em Brasília e da Gol Mídia. Jornal não entra: não há régua de preço por tiragem.'),
        'Recomendação: todos os veículos cumpriram o que foi contratado e estão recomendados para recontratação; os ajustes sugeridos, quando há, estão na coluna Leitura.',
        'Bonificações: itens do plano com valor zero ou marcados como bonificação. O valor de tabela aparece quando o plano soma; não é dinheiro pago.',
        '2026 inclui JCDecaux · Círio 2026, Proposta Legacy e Aeroportos Kallas · 2º semestre, que não estão no deck Projetos regionais. Fora do escopo, como no deck: campanhas e projetos nacionais e o Climate Protection Fórum.',
        'Abas: Projetos 2025 e Projetos 2026 (uma linha por projeto) e Detalhe por veículo (uma linha por item do plano).',
    ]
    rr = r + 3
    for k, n in enumerate(notas):
        cel = ws.cell(rr + k, 1, n)
        cel.font = F_NEG if k == 0 else F_TXT
        cel.alignment = Alignment(wrap_text=True, vertical='top')
        ws.merge_cells(start_row=rr + k, start_column=1, end_row=rr + k, end_column=8)
        ws.row_dimensions[rr + k].height = 15 if k == 0 else 13 * linhas_texto(n, sum(larg)) + 4


def aba_detalhe(wb, anos):
    ws = wb.create_sheet('Detalhe por veículo')
    ws['A1'] = 'Itens do plano de cada projeto'
    ws['A1'].font = F_TITULO
    ws['A2'] = 'Uma linha por veículo ou parte do plano. Valor zero = bonificação.'
    ws['A2'].font = F_SUB
    titulos = ['Ano', 'Projeto', 'Agência', 'Veículo / parte do plano', 'Meio', 'Contratado', 'Valor (R$)', 'Tipo', 'Entregue', 'Situação']
    larg = [7, 26, 9, 32, 15, 40, 18, 13, 40, 14]
    cabecalho(ws, 4, titulos, larg)
    r = 5
    for ano in (2025, 2026):
        for p in anos[ano]['projetos']:
            for i in p['itens']:
                tipo = 'Pago' if i['valor'] else ('Incluído em outro item' if i.get('valorRotulo') else 'Bonificação')
                sit = SITUACAO[i['situacao']]
                vals = [str(ano), p['nome'], p['agencia'], i['rotulo'], i.get('meioRotulo', ''), i['plano'], i['valor'],
                        tipo, i.get('entregue') or sit, sit]
                for col, v in enumerate(vals, start=1):
                    cel = ws.cell(r, col, v)
                    cel.font, cel.alignment, cel.border = F_TXT, TOPO, BORDA
                    if p.get('extra'):
                        cel.fill = P_EXTRA
                ws.cell(r, 7).number_format = MOEDA
                ws.cell(r, 10).fill = PatternFill('solid', fgColor=COR_SIT[sit])
                ajustar_altura(ws, r, larg)
                r += 1
    ws.cell(r, 2, 'Total pago')
    ws.cell(r, 7, f'=SUM(G5:G{r - 1})')
    for col in range(1, len(titulos) + 1):
        cel = ws.cell(r, col)
        cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA
    ws.cell(r, 7).number_format = MOEDA
    ws.cell(r + 1, 2, ('Os itens seguem o plano de mídia; o valor do projeto, nas abas de ano, vem do controle de investimentos. '
                       'Em quatro projetos de 2025 os dois diferem: Kallas (plano R$ 33,7 mil abaixo), Diário do Pará (R$ 16 mil acima), '
                       'Grupo Roma (R$ 1,9 mil acima) e Horizonte Amazônia (R$ 349 abaixo).')).font = F_SUB
    ws.freeze_panes = 'C5'
    ws.auto_filter.ref = f'A4:{get_column_letter(len(titulos))}{r - 1}'


def main():
    anos, regua = carregar()
    wb = Workbook()
    fins = {}
    # as abas de ano são montadas antes do resumo, que aponta para elas
    for ano in (2025, 2026):
        fins[ano] = aba_ano(wb, ano, anos[ano])
    aba_resumo(wb, anos, fins, regua)
    aba_detalhe(wb, anos)
    wb.active = 0
    for ws in wb.worksheets:
        ws.sheet_view.showGridLines = False
        ws.page_setup.orientation = 'landscape'
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
    wb.save(SAIDA)
    print(SAIDA)


if __name__ == '__main__':
    main()
