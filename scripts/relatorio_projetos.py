"""Relatório dos projetos contratados em 2025 e 2026, em planilha.

Para cada projeto: veículo/grupo, campanhas que veicularam, período, valor,
bonificações e entregas. Os itens do plano, os valores e a situação da entrega
vêm do deck (src/data/2025.ts e 2026.ts, via scripts/exportar-projetos.mjs);
os campos abaixo (grupo, campanhas, período com datas, bonificações e fontes)
foram levantados à mão nos arquivos da pasta "Projetos 2025-2026" em
28/12/2026. Três projetos de 2026 entram só no relatório, não no deck
(decisão do usuário em 28/12/2026): JCDecaux · Círio 2026, Proposta Legacy e
Aeroportos Kallas · 2º semestre.

    python scripts/relatorio_projetos.py ["saída.xlsx"]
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
# grupo: veículo ou grupo; campanhas: o que os documentos dizem que veiculou;
# periodo: com datas, quando o documento dá; bonif: o que veio sem custo;
# tabela: valor de tabela das bonificações, quando o plano soma (R$); obs: fontes.
CAMPOS = {
    # ---------------------------------------------------------------- 2026
    'ultra': dict(
        grupo='Ultra Out of Home (UltraOOH)',
        campanhas='Capital de Giro (abril). Julho e agosto: o book não diz a campanha. Cartão Verdinho estava prevista e foi cancelada.',
        periodo='Abril a agosto de 2026, uma semana por mês',
        bonif='Nenhuma no plano.',
        obs='Plano dos projetos do 1º semestre (26/05/2026); fotos de abril no relatório da Capital de Giro; books de julho e agosto. Nos books, três dos cinco endereços não são os do plano.',
    ),
    'jcdecaux': dict(
        grupo='JCDecaux',
        campanhas='Capital de Giro (abril e maio).',
        periodo='08/04 a junho de 2026',
        bonif='Nenhuma no plano.',
        obs='Plano e controle dos projetos do 1º semestre; fotos de abril no relatório da Capital de Giro. O nome da proposta cita São Paulo, mas o plano só tem Belém.',
    ),
    'eletromidia': dict(
        grupo='Eletromídia',
        campanhas='Capital de Giro (abril, em Belém e São Paulo). Cartão Verdinho estava prevista e foi cancelada.',
        periodo='08/04 a julho de 2026',
        bonif='Nenhuma no plano.',
        obs='Plano e controle dos projetos do 1º semestre; fotos de abril no relatório da Capital de Giro.',
    ),
    'gol': dict(
        grupo='Gol Mídia',
        campanhas='Capital de Giro (Cuiabá) e Agronegócio · Custeio Agrícola (Carajás e Marabá).',
        periodo='07/04 a 19/05/2026 (6 semanas)',
        bonif='Nenhuma no plano. Altamira estava na proposta e saiu do plano (0 semanas).',
        obs='Plano e controle dos projetos do 1º semestre; foto de Cuiabá no relatório da Capital de Giro.',
    ),
    'projeto-diario': dict(
        grupo='Grupo RBA: Jornal Diário do Pará (pago); rádios 99 FM, Diário FM e Clube, RBATV, edição eletrônica, site e portal DOL (bonificação)',
        campanhas='Projeto editorial Pará que Orgulha, do Diário do Pará. O plano não cita campanha do banco.',
        periodo='20/05 a 31/08/2026',
        bonif='Jornal: rodapé com logo e mídia do projeto. Edição eletrônica: rodapé, mídia do projeto, logo na capa e 1 anúncio. Rádios 99 FM, Diário FM e Clube: 5 spots por dia cada (660 no período). RBATV: 5 VTs por dia (220). Site e portal DOL: banners, sky ads, publi modal, rodapé no hotsite e DOLcast. Redes do DOL, do Diário, da RBATV e do Grupo RBA: posts no feed e stories e disparos de WhatsApp.',
        tabela=885938.92,
        obs='Plano aprovado em 13/05/2026: R$ 1,86 milhão de tabela por R$ 200 mil negociados. Comprovantes de publicação do jornal; rádio e TV na planilha de resultados da Cálix.',
    ),
    'proposta-diario': dict(
        grupo='Grupo RBA: portal DOL',
        campanhas='Agronegócio (peças de Custeio) e Capital de Giro, segundo a Escala.',
        periodo='Maio a julho de 2026 (relatório da Escala de 08/05 a 30/09)',
        bonif='Nenhuma nos documentos da pasta.',
        obs='Plano de AdServer dos projetos especiais (07/05/2026) e relatório de entregas da Escala. O relatório do DOL é deste projeto, e não do Projeto Diário do Pará.',
    ),
    'norte-bumbas': dict(
        grupo='SBT Norte Amazonas e portal NC News (Grupo Norte); Rádio Liga FM',
        campanhas='Patrocínio do festival Norte Bumbás (projeto especial). O plano não cita campanha do banco.',
        periodo='15/05 a 30/06/2026',
        bonif='SBT: 8 selos da marca na transmissão, conteúdo proprietário e ação especial no O Povo na TV. Portal NC News: 77 posts no feed, 108 stories, 30 reels, 49 mil impressões na home, conteúdos especiais e destaque da marca na página do projeto.',
        tabela=481883.80,
        obs='Plano aprovado (12/05/2026) e planilha de veiculação da Cálix (20/07/2026), que repete o plano.',
    ),
    'rede-amazonica': dict(
        grupo='Grupo Rede Amazônica: TV Amazon Sat e Portal Amazônia',
        campanhas='Festival de Parintins na Amazon Sat (projeto especial). O plano não cita campanha do banco.',
        periodo='28/05 a 31/07/2026',
        bonif='Portal Amazônia: 2 carrosséis e 2 reels no Instagram, 1 série especial com 4 conteúdos e 1 conteúdo de marca.',
        tabela=11200.00,
        obs='Plano aprovado (20/05/2026) e planilha de resultados de TV da Cálix. A produção, de R$ 8,3 mil, foi paga à parte.',
    ),
    'roma': dict(
        grupo='Grupo Roma: Roma FM e portal Roma News',
        campanhas='Projeto especial Andando pelo Pará. O plano não cita campanha do banco.',
        periodo='10/08 a 31/12/2026',
        bonif='Roma News: 5 publieditoriais, 10 posts no feed e 10 stories no Instagram e 5 videocasts.',
        tabela=144500.00,
        obs='Plano ajustado (11/08/2026) e planilha de resultado de rádio da Cálix. A única medição do portal é de abril, de outra compra.',
    ),
    'regionais-cirio': dict(
        grupo='Grupo RBA (Jornal Diário do Pará), Grupo Liberal (jornais O Liberal e Amazônia) e Grupo Norte (SBT Pará)',
        campanhas='Círio 2026.',
        periodo='12/09 a 11/10/2026',
        bonif='Grupo RBA: 94 diárias no DOL, 94 spots de rádio e 38 inserções na TV RBA. Grupo Liberal: 122 assinaturas de marca no O Liberal, 252 assinaturas na Rádio Liberal FM e 300 mil impressões no portal. SBT: 80 ações de merchandising e a transmissão do videomapping.',
        obs='Plano (21/08/2026), comparativos e análises da Escala, comprovantes de publicação do jornal e relatório de entregas da Escala. Segundo a Escala, os pacotes custaram de 26% a 70% menos que a mídia avulsa. A bonificação não tem número de entrega.',
    ),
    'proposta-liberal': dict(
        grupo='Grupo Liberal: portal OLiberal',
        campanhas='Agronegócio e Capital de Giro.',
        periodo='14/05 a 30/09/2026',
        bonif='Nenhuma nos documentos da pasta.',
        obs='Plano de AdServer dos projetos especiais e medição dos portais (7,9 milhões de impressões). O relatório da Escala soma 5,46 milhões.',
    ),
    'nazare-26': dict(
        grupo='Rede Nazaré (Fundação Nazaré): TV Nazaré, Rádio Nazaré FM e Portal Nazaré',
        campanhas='Círio 2026.',
        periodo='18/09 a 20/10/2026',
        bonif='Nenhuma no plano.',
        obs='Plano de mídia (05/08/2026) e relatório de entregas da Escala, que repete as quantidades do plano.',
    ),
    'carnaval-26': dict(
        grupo='Rede Amazônica (TVs Amazonas, Acre, Amapá, Rondônia e Roraima e Rádio CBN Manaus) e Globo (Globo.com)',
        campanhas='Maquininha.',
        periodo='14 a 28/02/2026',
        bonif='Sem plano na pasta para conferir.',
        obs='Só o relatório de entregas da Escala; valores do controle de investimentos.',
    ),
    # ---------------------------------------------------------------- 2025
    'jcdecaux-25': dict(
        grupo='JCDecaux',
        campanhas='Não informada: o plano e o controle da Cálix citam só as peças (estática e digital).',
        periodo='20/05/2025 a 26/01/2026',
        bonif='Nenhuma no plano.',
        obs='Plano (08/10/2025) e controle de execução da Cálix, que marca tudo como executado (35,5 milhões de impactos estimados). Sem foto nem relatório do veículo. 44% do valor ficou fora da região (Brasília).',
    ),
    'kallas-25': dict(
        grupo='Kallas',
        campanhas='2025: não informada. O saldo que rodou em abril de 2026 levou a Capital de Giro.',
        periodo='23/06/2025 a 26/06/2026 (o saldo de R$ 681 mil rodou em 2026)',
        bonif='Nenhuma no plano.',
        obs='Plano ajustado (23/10/2025) e planilha de saldos (19/01/2026); fotos de abril de 2026 no relatório da Capital de Giro.',
    ),
    'diario-25': dict(
        grupo='Grupo RBA: Jornal Diário do Pará (pago); rádios, RBATV, portal DOL, site e redes (bonificação)',
        campanhas='Projetos editoriais do jornal: Sustentabilidade, Tecnologias Sustentáveis, Varejo Sustentável, Círio, Pará que Orgulha, Personalizado, Agropará, Anuário do Pará, Belém 410 anos, DOL Notícias e páginas avulsas. O plano não cita campanha do banco.',
        periodo='13/05/2025 a 31/01/2026',
        bonif='Rádios do grupo e RBATV: 5.595 spots e 2.285 VTs. DOL, site e redes: banners, logos e posts (3,6 milhões de impressões em banners, segundo o veículo).',
        obs='Plano (03/06/2025), relatórios do veículo de 5 projetos e painel de controle da agência. Cinco rodapés ainda pendentes.',
    ),
    'roma-25': dict(
        grupo='Grupo Roma: Roma FM e portal Roma News',
        campanhas='Não informada: o plano fala em temas indicados pelo banco.',
        periodo='Junho de 2025 a março de 2026',
        bonif='Roma News: 12 publicações em destaque e 12 matérias com tema do banco, 48 stories e 12 posts no Instagram. Roma FM: 12 entrevistas ao vivo de 5 minutos, 48 stories e 12 posts.',
        tabela=204000.00,
        obs='Plano aprovado (28/04/2025); medição do portal de 14 a 31 de outubro. A rádio não tem checking.',
    ),
    'liberal-25': dict(
        grupo='Grupo Liberal: jornais O Liberal e Amazônia, rádios Liberal FM e Liberal Mais e portal OLiberal',
        campanhas='Riqueza (COP30 e Círio), segundo a Escala. O saldo do jornal saiu em janeiro e março de 2026, como institucional.',
        periodo='29/03 a 30/11/2025 (saldo do jornal em janeiro e março de 2026)',
        bonif='6 anúncios no O Liberal, 5 páginas duplas no Amazônia e 72 diárias de vídeos e posts no portal.',
        obs='Plano (28/03/2025) e relatório de entregas da Escala. O painel de janeiro de 2026 ainda tinha R$ 441 mil pendentes.',
    ),
    'libtalks-25': dict(
        grupo='Grupo Liberal: jornal O Liberal e portal OLiberal',
        campanhas='Riqueza, segundo a Escala.',
        periodo='16/11/2025 a 18/01/2026',
        bonif='Evento, lives, cortes, convites e posts nas redes, sem quantidade de entrega.',
        obs='Plano (26/09/2025), defesa de mídia e relatório de entregas da Escala.',
    ),
    'horizonte-25': dict(
        grupo='Grupo Liberal: TV Liberal (7 cidades) e G1 Pará',
        campanhas='Riqueza, segundo a Escala.',
        periodo='15/10 a 30/11/2025',
        bonif='Nenhuma no plano.',
        obs='Análise do projeto (09/10/2025) e relatório de entregas da Escala.',
    ),
    'sbt-25': dict(
        grupo='Grupo Norte: TV SBT, Rádio Norte FM e Portal Norte',
        campanhas='Riqueza, segundo a Escala.',
        periodo='10/10 a 30/11/2025',
        bonif='Merchandising e entrevistas, sem quantidade na defesa de mídia.',
        obs='Plano e defesa de mídia (01/10/2025) e relatório de entregas da Escala.',
    ),
    'record-25': dict(
        grupo='Record TV Belém (com R7 Pará, YouTube e redes)',
        campanhas='Riqueza, segundo a Escala.',
        periodo='10 a 30/11/2025',
        bonif='R7 Pará e YouTube: 150 mil impressões. Redes e lives: 1,8 milhão de impactos estimados.',
        obs='Plano comercial, comparativo (04/11/2025) e relatório de entregas da Escala.',
    ),
    'banzeiro-25': dict(
        grupo='Grupo Rede Amazônica: TV Amazon Sat, Portal Amazônia e Rádio CBN Belém',
        campanhas='Riqueza, segundo a Escala.',
        periodo='20/10 a 30/11/2025 (programa em novembro)',
        bonif='Redes sociais e ativação digital da Rede Amazônica, com 800 mil impactos estimados.',
        tabela=80000.00,
        obs='Comparativo e defesa de mídia (08/11/2025) e relatório de entregas da Escala.',
    ),
    'nazare-25': dict(
        grupo='Rede Nazaré (Fundação Nazaré): TV Nazaré, Rádio Nazaré FM e Portal Nazaré',
        campanhas='Círio 2025.',
        periodo='15/09 a 31/10/2025',
        bonif='5 inserções de 30" na TV, segundo o painel de projetos de 2025.',
        obs='Plano e defesa de mídia (03/09/2025), checking de outubro e relatório de entregas da Escala.',
    ),
}

# Projetos de 2026 que entram só no relatório (não estão no deck).
EXTRAS_2026 = [
    dict(
        id='jcdecaux-cirio-26', nome='JCDecaux · Círio 2026', agencia='Cálix', praca='Belém', valor=92461.22,
        itens=[
            dict(rotulo='MUPI digital · 2 roteiros', meioRotulo='Mídia exterior', valor=63450.00, plano='30 telas por roteiro, setembro e outubro', entregue='sem foto nem relatório na pasta', situacao='sem'),
            dict(rotulo='MUPI estático · 2 roteiros', meioRotulo='Mídia exterior', valor=29011.22, plano='25 faces por roteiro, setembro e outubro', entregue='sem foto nem relatório na pasta', situacao='sem'),
            dict(rotulo='Novembro · 4 roteiros', meioRotulo='Mídia exterior', valor=0, plano='os mesmos roteiros (bônus)', entregue='sem foto nem relatório na pasta', situacao='sem'),
        ],
        campos=dict(
            grupo='JCDecaux',
            campanhas='Projeto especial Círio 2026.',
            periodo='21/09 a 30/11/2026 (novembro bonificado)',
            bonif='Em novembro, os mesmos 4 roteiros do período pago: 2 de MUPI digital (30 telas cada) e 2 de MUPI estático (25 faces cada).',
            tabela=227157.50,
            obs='Plano aprovado (16/09/2026). Não há foto nem relatório do veículo na pasta. Não está no deck.',
        ),
    ),
    dict(
        id='legacy-26', nome='Proposta Legacy', agencia='Escala', praca='Manaus, Porto Velho, Palmas, Rio Branco, Macapá e Boa Vista', valor=267761.19,
        itens=[
            dict(rotulo='10 painéis de LED', meioRotulo='Mídia exterior', valor=267761.19, plano='45 dias por painel, 88,3 milhões de impactos', entregue='88,3 milhões de impactos (todo o contratado)', situacao='informado', fonteRotulo='relatórios do próprio veículo'),
        ],
        campos=dict(
            grupo='Legacy Mídia Inteligente',
            campanhas='Agronegócio · Custeio Agrícola.',
            periodo='27/03 a 30/06/2026 (45 dias por painel)',
            bonif='Nenhuma nos documentos da pasta.',
            obs='Plano geral de campanhas, controle dos projetos do 1º semestre e relatório do veículo, que dá todo o volume contratado como entregue. Não está no deck.',
        ),
    ),
    dict(
        id='kallas-2s-26', nome='Aeroportos Kallas · 2º semestre', agencia='Escala', praca='aeroportos (sem plano na pasta)', valor=296842.05,
        itens=[
            dict(rotulo='Aeroportos', meioRotulo='Mídia exterior', valor=296842.05, plano='sem plano na pasta', entregue='sem registro', situacao='sem'),
        ],
        campos=dict(
            grupo='Kallas',
            campanhas='Não informada.',
            periodo='2º semestre de 2026',
            bonif='Sem plano na pasta para conferir.',
            obs='Só o valor no consolidado de investimentos da Escala (18/12/2026). Não há plano, pedido de inserção nem comprovação na pasta. Não está no deck.',
        ),
    ),
]

# O que falta para fechar cada projeto, e a quem pedir.
PENDENCIAS = [
    (2026, 'Aeroportos Kallas · 2º semestre', 'Plano, pedidos de inserção, campanha veiculada e comprovação.', 'Escala'),
    (2026, 'JCDecaux · Círio 2026', 'Fotos ou relatório do veículo de setembro a novembro, incluindo o mês bonificado.', 'Cálix'),
    (2026, 'Ultra OOH', 'Campanha veiculada em julho e agosto e fotos de maio e junho.', 'Cálix'),
    (2026, 'JC Decaux', 'Fotos de maio e junho.', 'Cálix'),
    (2026, 'Eletromídia', 'Fotos de maio a julho em Belém e das telas de São Paulo.', 'Cálix'),
    (2026, 'Gol Mídia', 'Fotos de Carajás e Marabá.', 'Cálix'),
    (2026, 'Projeto Diário do Pará', 'Números do portal DOL, da edição digital e das redes (bonificação).', 'Cálix'),
    (2026, 'Rede Amazônica', 'Entrega do Portal Amazônia e das 5 vinhetas que faltaram na TV.', 'Cálix'),
    (2026, 'Roma · Andando pelo Pará', 'Entrega do portal Roma News e da bonificação.', 'Cálix'),
    (2026, 'Projetos Regionais · Círio', 'Números da bonificação dos três grupos e comprovante da TV.', 'Escala'),
    (2026, 'Carnaval Amazônico', 'Plano e pedidos de inserção, para conferir o relatório de entregas.', 'Escala'),
    (2025, 'JCDecaux', 'Fotos ou relatório do veículo e campanha veiculada.', 'Cálix'),
    (2025, 'Aeroportos · Kallas', 'Fotos de 2025 e campanha veiculada.', 'Cálix'),
    (2025, 'Projeto anual Diário do Pará', 'Comprovante dos 39 anúncios sem relatório do veículo e dos 5 rodapés pendentes.', 'Cálix'),
    (2025, 'Grupo Roma', 'Checking da rádio e campanha veiculada.', 'Cálix'),
    (2025, 'Projetos Grupo Liberal', 'Páginas publicadas e posição do saldo de R$ 441 mil.', 'Escala'),
    (2025, 'LibTalks, Horizonte, SBT, Record, Banzeiro e Nazaré', 'Comprovante do veículo: a entrega hoje é só o relatório da Escala.', 'Escala'),
]

SITUACAO = {
    'comprovada': 'Comprovada',
    'informada': 'Informada, sem comprovante',
    'em-veiculacao': 'Em veiculação',
    'parcial': 'Parcial',
    'sem': 'Sem registro',
}
SITUACAO_ITEM = {
    'comprovado': 'Comprovado',
    'informado': 'Informado',
    'parcial': 'Parcial',
    'no-ar': 'No ar',
    'sem': 'Sem registro',
}


def situacao_extra(p):
    """Mesma regra do deck (situacaoProjeto), para os projetos fora dele."""
    c = sum(i['valor'] for i in p['itens'] if i['situacao'] == 'comprovado')
    inf = sum(i['valor'] for i in p['itens'] if i['situacao'] == 'informado')
    total = sum(i['valor'] for i in p['itens']) or p['valor']
    if c / total >= 0.95:
        return 'comprovada'
    if (c + inf) / total >= 0.95:
        return 'informada'
    return 'parcial' if c + inf > 0 else 'sem'


def carregar():
    saida = subprocess.run(['node', 'scripts/exportar-projetos.mjs'], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', check=True, shell=False)
    anos = {a['ano']: a for a in json.loads(saida.stdout)}
    for p in anos[2026]['projetos']:
        p['extra'] = False
    for e in EXTRAS_2026:
        anos[2026]['projetos'].append(dict(e, situacao=situacao_extra(e), extra=True))
    for a in anos.values():
        for p in a['projetos']:
            p['campos'] = p.get('campos') or CAMPOS[p['id']]
    return anos


def entregas(p):
    linhas = []
    for i in p['itens']:
        bonus = ' (bônus)' if not i['valor'] and not i.get('valorRotulo') else ''
        linhas.append(f"{i['rotulo']}{bonus}: {i['plano']} → {i['entregue']}")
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
COR_SIT = {
    'Comprovada': 'D9EAD3',
    'Informada, sem comprovante': 'FFF2CC',
    'Em veiculação': 'DDEBF7',
    'Parcial': 'FCE4D6',
    'Sem registro': 'F4CCCC',
}
FINA = Side(style='thin', color='D0D0D0')
BORDA = Border(left=FINA, right=FINA, top=FINA, bottom=FINA)
TOPO = Alignment(vertical='top', wrap_text=True)
MOEDA = '"R$" #,##0.00;-"R$" #,##0.00;"–"'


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
COLS = ['Nº', 'Projeto', 'Agência', 'Veículo / grupo', 'Campanhas que veicularam', 'Período', 'Praça',
        'Valor do projeto (R$)', 'Bonificações', 'Bonificações a preço de tabela (R$)', 'Entregas (contratado → entregue)',
        'Situação da entrega', 'Fontes e observações']
LARG = [5, 24, 9, 30, 32, 22, 16, 15, 46, 15, 56, 15, 44]
PRIMEIRA = 5  # primeira linha de dados nas abas de ano


def aba_ano(wb, ano, dados):
    ws = wb.create_sheet(f'Projetos {ano}')
    ws['A1'] = f'Projetos contratados em {ano}'
    ws['A1'].font = F_TITULO
    ws['A2'] = ('Valor = desembolso (94%) do controle de investimentos. Bonificação = o que o veículo deu sem custo; '
                'o valor de tabela aparece quando o plano soma. Entregas e situação seguem as regras do deck Projetos regionais.')
    ws['A2'].font = F_SUB
    if ano == 2026:
        ws['A3'] = 'Linhas em bege: projetos que estão só neste relatório, fora do deck.'
        ws['A3'].font = F_SUB
    cabecalho(ws, 4, COLS, LARG)
    projetos = dados['projetos']
    for n, p in enumerate(projetos, start=1):
        r = PRIMEIRA + n - 1
        c = p['campos']
        sit = SITUACAO[p['situacao']]
        valores = [n, p['nome'], p['agencia'], c['grupo'], c['campanhas'], c['periodo'], p['praca'], p['valor'],
                   c['bonif'], c.get('tabela'), entregas(p), sit, c['obs']]
        for col, v in enumerate(valores, start=1):
            cel = ws.cell(r, col, v)
            cel.font, cel.alignment, cel.border = F_TXT, TOPO, BORDA
            if p.get('extra'):
                cel.fill = P_EXTRA
        ws.cell(r, 2).font = F_NEG
        for col in (8, 10):
            ws.cell(r, col).number_format = MOEDA
        ws.cell(r, 12).fill = PatternFill('solid', fgColor=COR_SIT[sit])
        ajustar_altura(ws, r, LARG)
    fim = PRIMEIRA + len(projetos) - 1
    t = fim + 1
    ws.cell(t, 2, 'Total')
    ws.cell(t, 8, f'=SUM(H{PRIMEIRA}:H{fim})')
    ws.cell(t, 10, f'=SUM(J{PRIMEIRA}:J{fim})')
    for col in range(1, len(COLS) + 1):
        cel = ws.cell(t, col)
        cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA
    ws.cell(t, 8).number_format = ws.cell(t, 10).number_format = MOEDA
    ws.cell(t + 1, 2, 'O total das bonificações a preço de tabela soma só os projetos em que o plano dá esse valor.').font = F_SUB
    ws.freeze_panes = ws.cell(PRIMEIRA, 3)
    ws.auto_filter.ref = f'A4:{get_column_letter(len(COLS))}{fim}'
    return fim


def aba_resumo(wb, anos, fins):
    ws = wb.active
    ws.title = 'Resumo'
    ws['A1'] = 'Projetos contratados em 2025 e 2026 · Banco da Amazônia'
    ws['A1'].font = F_TITULO
    ws['A2'] = ('Para cada projeto regional: veículo ou grupo, campanhas que veicularam, período, valor, bonificações e entregas. '
                'Levantamento de 28/12/2026, com os documentos da pasta "Projetos 2025-2026".')
    ws['A2'].font = F_SUB
    titulos = ['Ano', 'Projetos', 'Valor (R$)', 'Bonificações a preço de tabela (R$)',
               'Comprovada', 'Informada, sem comprovante', 'Parcial', 'Sem registro']
    larg = [17, 11, 18, 20, 18, 20, 18, 18]
    ws['A4'] = 'Quantidade de projetos e valor por situação da entrega'
    ws['A4'].font = F_NEG
    cabecalho(ws, 5, titulos, larg)
    r = 6
    for ano in (2025, 2026):
        aba = f"'Projetos {ano}'"
        fim = fins[ano]
        rng = lambda col: f'{aba}!${col}${PRIMEIRA}:${col}${fim}'
        ws.cell(r, 1, str(ano))
        ws.cell(r, 2, f'=COUNTA({rng("B")})')
        ws.cell(r, 3, f'=SUM({rng("H")})')
        ws.cell(r, 4, f'=SUM({rng("J")})')
        for k, sit in enumerate(titulos[4:], start=5):
            ws.cell(r, k, f'=SUMIF({rng("L")},"{sit}",{rng("H")})')
        ws.cell(r + 1, 1, 'nº de projetos')
        for k, sit in enumerate(titulos[4:], start=5):
            ws.cell(r + 1, k, f'=COUNTIF({rng("L")},"{sit}")')
        for rr in (r, r + 1):
            for col in range(1, 9):
                cel = ws.cell(rr, col)
                cel.font, cel.border = F_TXT, BORDA
                if col >= 3 and rr == r:
                    cel.number_format = MOEDA
        ws.cell(r, 1).font = F_NEG
        r += 2
    ws.cell(r, 1, 'Total')
    ws.cell(r, 2, '=B6+B8')
    for col in range(3, 9):
        letra = get_column_letter(col)
        ws.cell(r, col, f'={letra}6+{letra}8')
        ws.cell(r, col).number_format = MOEDA
    for col in range(1, 9):
        cel = ws.cell(r, col)
        cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA

    notas = [
        'Como ler',
        'Valor do projeto: desembolso (94%) do controle de investimentos da agência.',
        'Campanhas que veicularam: o que os documentos dizem (relatório de entregas da Escala, controle dos projetos do 1º semestre, planos e comprovações). Projeto especial é patrocínio em que entra a marca do banco, sem campanha de produto.',
        'Bonificações: itens do plano com valor zero ou marcados como bonificação. O valor de tabela aparece quando o plano soma; não é dinheiro pago.',
        'Situação da entrega: Comprovada = foto, comprovante de publicação, relatório do veículo com prints ou medição em 95% do valor ou mais; Informada = a agência ou o veículo diz que foi ao ar, sem comprovante; Parcial = só parte do valor tem registro; Sem registro = nenhum.',
        '2026 inclui JCDecaux · Círio 2026, Proposta Legacy e Aeroportos Kallas · 2º semestre, que não estão no deck Projetos regionais. Fora do escopo, como no deck: campanhas e projetos nacionais e o Climate Protection Fórum.',
        'Abas: Projetos 2025 e Projetos 2026 (uma linha por projeto), Detalhe por veículo (uma linha por item do plano) e Pendências (o que pedir a cada agência).',
    ]
    rr = r + 2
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
    titulos = ['Ano', 'Projeto', 'Agência', 'Veículo / parte do plano', 'Meio', 'Contratado', 'Valor (R$)', 'Tipo', 'Entregue', 'Situação', 'Fonte da entrega']
    larg = [7, 26, 9, 32, 15, 40, 18, 13, 40, 14, 30]
    cabecalho(ws, 4, titulos, larg)
    r = 5
    for ano in (2025, 2026):
        for p in anos[ano]['projetos']:
            for i in p['itens']:
                tipo = 'Pago' if i['valor'] else ('Incluído em outro item' if i.get('valorRotulo') else 'Bonificação')
                vals = [str(ano), p['nome'], p['agencia'], i['rotulo'], i.get('meioRotulo', ''), i['plano'], i['valor'],
                        tipo, i['entregue'], SITUACAO_ITEM[i['situacao']], i.get('fonteRotulo', '')]
                for col, v in enumerate(vals, start=1):
                    cel = ws.cell(r, col, v)
                    cel.font, cel.alignment, cel.border = F_TXT, TOPO, BORDA
                    if p.get('extra'):
                        cel.fill = P_EXTRA
                ws.cell(r, 7).number_format = MOEDA
                ajustar_altura(ws, r, larg)
                r += 1
    ws.cell(r, 2, 'Total pago')
    ws.cell(r, 7, f'=SUM(G5:G{r - 1})')
    for col in range(1, len(titulos) + 1):
        cel = ws.cell(r, col)
        cel.font, cel.fill, cel.border = F_NEG, P_TOTAL, BORDA
    ws.cell(r, 7).number_format = MOEDA
    ws.cell(r + 1, 2, ('Os itens seguem o plano de mídia; o valor do projeto, nas abas de ano, vem do controle de investimentos. '
                       'Em quatro projetos de 2025 os dois não batem: Kallas (plano R$ 33,7 mil abaixo), Diário do Pará (R$ 16 mil acima), '
                       'Grupo Roma (R$ 1,9 mil acima) e Horizonte Amazônia (R$ 349 abaixo).')).font = F_SUB
    ws.freeze_panes = 'C5'
    ws.auto_filter.ref = f'A4:{get_column_letter(len(titulos))}{r - 1}'


def aba_pendencias(wb):
    ws = wb.create_sheet('Pendências')
    ws['A1'] = 'O que falta para fechar o levantamento'
    ws['A1'].font = F_TITULO
    ws['A2'] = 'Documentos a pedir a cada agência.'
    ws['A2'].font = F_SUB
    titulos = ['Ano', 'Projeto', 'O que falta', 'Pedir a']
    larg = [7, 34, 70, 10]
    cabecalho(ws, 4, titulos, larg)
    for k, (ano, proj, falta, quem) in enumerate(PENDENCIAS, start=5):
        for col, v in enumerate([str(ano), proj, falta, quem], start=1):
            cel = ws.cell(k, col, v)
            cel.font, cel.alignment, cel.border = F_TXT, TOPO, BORDA
        ajustar_altura(ws, k, larg)
    ws.freeze_panes = 'A5'


def main():
    anos = carregar()
    wb = Workbook()
    fins = {}
    # as abas de ano são montadas antes do resumo, que aponta para elas
    for ano in (2025, 2026):
        fins[ano] = aba_ano(wb, ano, anos[ano])
    aba_resumo(wb, anos, fins)
    aba_detalhe(wb, anos)
    aba_pendencias(wb)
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
