#!/usr/bin/env python3
"""Desenha a corrida dos commits: os últimos 12 meses, com o mês atual no fim.

Roda no GitHub Actions (veja .github/workflows/corrida.yml) e gera dois arquivos,
um para o tema escuro e outro para o claro. Só usa o que já vem no Python.
"""
import datetime as dt
import json
import os
import pathlib
import sys
import urllib.request

USUARIO = os.environ.get('USUARIO', 'tonyhento')
# as letras já vêm desenhadas, para o SVG não depender de fonte instalada
LETRAS = json.loads((pathlib.Path(__file__).parent / 'letras.json').read_text(encoding='utf-8'))
NIVEL = {'NONE': 0, 'FIRST_QUARTILE': 1, 'SECOND_QUARTILE': 2, 'THIRD_QUARTILE': 3, 'FOURTH_QUARTILE': 4}
TEMAS = {
    'escuro': dict(texto='#f0f6fc', apagado='#9198a1', vazio='#21262d', futuro='#161b22', aceso='#3fb950', sol='#1b212b'),
    'claro': dict(texto='#1f2328', apagado='#59636e', vazio='#e6eaef', futuro='#f3f5f7', aceso='#2da44e', sol='#eef1f4'),
}
# cores do boneco: cabelo, pele, óculos, jaqueta, calça e tênis
BONECO = {
    'escuro': dict(k='#5b4133', c='#8a6449', s='#d99a66', d='#b5713f', g='#101010', w='#f7ead9', o='#7c3f22', j='#7d8590', a='#d8d2c6', z='#c9d1d9', p='#a58d6f', t='#f0f6fc'),
    'claro': dict(k='#14110f', c='#3a2a20', s='#d99a66', d='#b5713f', g='#101010', w='#f7ead9', o='#7c3f22', j='#171a20', a='#a9a299', z='#2f3540', p='#39445a', t='#1f2328'),
}
CABECA = ["....kkckkk....","..kkkckkkckk..",".kkckkkkkkkkk.",".kkkkckkckkkk.",".kckkkssskksk.",".kkksssssssss.","..ksgggggsggg.","..kssgwwgggwg.","..dssgggssggg.","...dsssssssss.","....dssssoos..",".....dssss...."]
PASSOS = [CABECA+["...ajjjjjja...","..aajjzjjjaa..",".ssajjzjjj.as.","...jjjzjjj....","...ppppppp....","...pppppppp...","..ppp...ppp...",".ppp.....ppp..",".ttt.....tttt."],
        CABECA+["...ajjjjjja...","...aajzjjja...","...jsajzjja...","...jjjzjjj....","....ppppp.....","....ppppp.....","....pppppp....","....ppp.pp....","....tttttt...."]]
SOL = [(152, 96), (104, 192), (88, 224), (72, 256), (56, 288), (40, 320), (24, 352), (24, 352), (24, 352)] + [(8, 384)] * 6 + [
    (24, 352), (24, 352), (24, 352), (40, 320), (56, 288), (72, 256), (88, 224), (104, 192), (152, 96)]
SOL_ALTURA = [16.5] * 13 + [16, 15.1, 14.1, 13.2, 12.2, 11.2, 10.3, 9.4, 8.4, 7.5, 6.5]


def inicio(hoje):
    """Primeiro dia do mês, 11 meses atrás. Em janeiro de 2027: 1º de fevereiro de 2026."""
    m = hoje.year * 12 + hoje.month - 1 - 11
    return dt.date(m // 12, m % 12 + 1, 1)


def fim_do_mes(d):
    return (d.replace(day=28) + dt.timedelta(days=4)).replace(day=1) - dt.timedelta(days=1)


def buscar(de, ate):
    consulta = '''query($u:String!,$de:DateTime!,$ate:DateTime!){user(login:$u){contributionsCollection(from:$de,to:$ate){
      contributionCalendar{weeks{contributionDays{date contributionLevel}}}}}}'''
    corpo = json.dumps({'query': consulta, 'variables': {'u': USUARIO, 'de': f'{de}T00:00:00Z', 'ate': f'{ate}T23:59:59Z'}}).encode()
    pedido = urllib.request.Request('https://api.github.com/graphql', corpo, {'Authorization': 'Bearer ' + os.environ['GITHUB_TOKEN'], 'Content-Type': 'application/json'})
    with urllib.request.urlopen(pedido, timeout=30) as r:
        resposta = json.load(r)
    return ler(resposta)


def ler(resposta):
    if resposta.get('errors') or not (resposta.get('data') or {}).get('user'):
        sys.exit(f"O GitHub não devolveu os commits: {resposta.get('errors')}")
    semanas = resposta['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
    return {d['date']: NIVEL[d['contributionLevel']] for s in semanas for d in s['contributionDays']}


def boneco(quadro, cores, k=5):
    s = ''
    for y, linha in enumerate(quadro):
        x = 0
        while x < len(linha):
            n = x
            while n < len(linha) and linha[n] == linha[x]:
                n += 1
            if linha[x] != '.':
                s += f'<rect x="{x * k}" y="{y * k}" width="{(n - x) * k}" height="{k}" fill="{cores[linha[x]]}"/>'
            x = n
    return s


def desenhar(niveis, hoje, tema):
    C = TEMAS[tema]
    L, A, CHAO, PASSO, BLOCO = 1280, 404, 346, 22, 17
    de, ate = inicio(hoje), fim_do_mes(hoje)
    domingo = de - dt.timedelta(days=(de.weekday() + 1) % 7)
    semana = lambda d: (d - domingo).days // 7
    total, atual = semana(ate) + 1, semana(hoje)
    X0 = (L - total * PASSO) / 2
    altura = [0] * total
    for data, n in niveis.items():
        d = dt.date.fromisoformat(data)
        if de <= d <= hoje:
            altura[semana(d)] += n
    altura = [min(a, 12) for a in altura]
    meio = lambda i: X0 + i * PASSO + PASSO / 2

    # o boneco pula em arco sobre cada pilha de blocos
    def salto(x):
        return max([0] + [a * BLOCO - .055 * max(0, abs(x - meio(i)) - 13) ** 2 for i, a in enumerate(altura) if a])

    DURA, CHEGA, PONTOS = 15, 86, 260
    xa, xb = X0 - 40, meio(atual)
    lugar = lambda x, sobe=0: f'{{transform:translate({x - 35:.1f}px,{CHAO - 105 - salto(x) - sobe:.1f}px)}}'
    quadros = ''.join(f'{j / PONTOS * CHEGA:.2f}%' + lugar(xa + (xb - xa) * j / PONTOS) for j in range(PONTOS + 1))
    quadros += '90%' + lugar(xb, 26) + '93%,100%' + lugar(xb)
    css = f'.r{lugar(xb)}.r{{animation:r {DURA}s linear infinite}}@keyframes r{{{quadros}}}'
    css += '.f1{animation:f .34s steps(1) infinite}.f2{opacity:0;animation:f .34s steps(1) -.17s infinite}@keyframes f{0%{opacity:1}50%,100%{opacity:0}}'
    css += f'.s{{animation:s {DURA}s linear infinite}}@keyframes s{{0%{{transform:translateX(-860px)}}{CHEGA}%,100%{{transform:translateX(0)}}}}'

    blocos = ''
    for i, a in enumerate(altura):
        x = X0 + i * PASSO + 1
        if not a:
            blocos += f'<rect x="{x:.0f}" y="{CHAO - 5}" width="{PASSO - 3}" height="5" fill="{C["futuro"] if i > atual else C["vazio"]}"/>'
            continue
        t = max(0, (meio(i) - xa) / (xb - xa) * CHEGA - .4)
        css += f'.c{i}{{fill:{C["aceso"]};animation:c{i} {DURA}s linear infinite}}@keyframes c{i}{{0%,{t:.2f}%{{fill:{C["vazio"]}}}{t + .6:.2f}%,98%{{fill:{C["aceso"]}}}100%{{fill:{C["vazio"]}}}}}'
        blocos += f'<g class="c{i}">' + ''.join(f'<rect x="{x:.0f}" y="{CHAO - (n + 1) * BLOCO + 1}" width="{PASSO - 3}" height="{BLOCO - 2}"/>' for n in range(a)) + '</g>'
    css += '@media(prefers-reduced-motion:reduce){*{animation:none!important}}'

    meses, m = '', de
    while m <= hoje:
        cor = C['texto'] if (m.year, m.month) == (hoje.year, hoje.month) else C['apagado']
        meses += f'<path transform="translate({X0 + semana(m) * PASSO + 1:.1f} {CHAO + 42})" fill="{cor}" d="{LETRAS["meses"][m.month - 1]}"/>'
        m = fim_do_mes(m) + dt.timedelta(days=1)

    sol = ''.join(f'<rect x="{x}" y="{i * 16}" width="{w}" height="{h}"/>' for i, ((x, w), h) in enumerate(zip(SOL, SOL_ALTURA)))
    rotulo = 'Animação: um Hentony em pixel corre pelos commits dos últimos 12 meses, semana por semana.'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {L} {A}" width="{L}" height="{A}" role="img" aria-label="{rotulo}"><title>{rotulo}</title><style>{css}</style>'
            f'<g class="s"><g transform="translate(868 40) scale(.82)" fill="{C["sol"]}">{sol}</g></g>'
            f'<path transform="translate({X0:.1f} 62)" fill="{C["texto"]}" d="{LETRAS["titulo"]}"/>{blocos}'
            f'<rect y="{CHAO}" width="{L}" height="3" fill="{C["apagado"]}"/>{meses}'
            f'<g class="r" shape-rendering="crispEdges"><g class="f1">{boneco(PASSOS[0], BONECO[tema])}</g><g class="f2">{boneco(PASSOS[1], BONECO[tema])}</g></g></svg>')


if __name__ == '__main__':
    saida = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'saida')
    saida.mkdir(parents=True, exist_ok=True)
    hoje = dt.datetime.now(dt.timezone(dt.timedelta(hours=-4))).date()  # horário de Mato Grosso
    niveis = buscar(inicio(hoje), hoje)
    for tema in TEMAS:
        (saida / f'corrida-{tema}.svg').write_text(desenhar(niveis, hoje, tema), encoding='utf-8')
    print(f'{inicio(hoje)} a {hoje}: {sum(1 for n in niveis.values() if n)} dias com commits')
