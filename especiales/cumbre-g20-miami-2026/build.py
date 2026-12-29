# -*- coding: utf-8 -*-
"""Genera el especial "Cumbre del G20 en Miami: lo que deja la Declaración de Doral a supply chain en México y Latinoamérica" (16 dic 2026).
Uso: python especiales/cumbre-g20-miami-2026/build.py  → escribe index.html y og.png en esta carpeta.
Para actualizar: agrega una entrada a ACTUALIZACIONES (contenido.py), ajusta ESTADO si cambió el panorama y vuelve a correr."""
import os, sys, json, html, re
from urllib.parse import quote
from datetime import datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from contenido import (L, ACTUALIZACIONES, ESTADO, RECUENTO, KPIS, HIGHLIGHTS, HIGHLIGHTS_F, SIMBOLOS, REGION, IMPACTOS, LECCIONES, ACCIONES, ACCIONES_H, FUENTES)

AQUI = os.path.dirname(os.path.abspath(__file__))
SLUG = 'cumbre-g20-miami-2026'
SITE = 'https://mrsupplychain.ai/noticias/'
URL = SITE + f'especiales/{SLUG}/'
MARCA = 'Mr. Supply Chain® México'
E = html.escape
F = FUENTES
LANGS = ('es', 'en', 'pt')
PUBLICADO = '2026-12-16T07:30:00-06:00'
ACTUALIZADO = '2026-12-29T09:10:00-06:00'

MES = {'es': ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
       'en': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
       'pt': ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']}


def sp(d, cls=''):
    c = f' class="{cls}"' if cls else ''
    return ''.join(f'<span data-lang="{l}"{c}>{E(d[l])}</span>' for l in LANGS)


_SENT = re.compile(r'([.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡"“])')


def _oraciones(txt):
    out, last = [], 0
    for m in _SENT.finditer(txt):
        prev = txt[last:m.start() + 1]
        w = prev.split()[-1] if prev.split() else ''
        _l = re.sub(r'[^A-Za-zÁÉÍÓÚÑáéíóúñ]', '', w)
        if (0 < len(_l) <= 3 and not re.search(r'\d', w)) or re.search(r'[A-Za-z]\.[A-Za-z]', w):
            continue
        out.append(prev.strip()); last = m.end()
    out.append(txt[last:].strip())
    return [o for o in out if o]


def blk_cortos(d, n=2):
    def ps(t):
        o = _oraciones(t)
        return ''.join('<p>' + E(' '.join(o[i:i + n])) + '</p>' for i in range(0, len(o), n))
    return ''.join(f'<div data-lang="{l}">{ps(d[l])}</div>' for l in LANGS)


def blk(d, tag='p', cls=''):
    c = f' class="{cls}"' if cls else ''
    return ''.join(f'<div data-lang="{l}"><{tag}{c}>{E(d[l])}</{tag}></div>' for l in LANGS)


LEADS = ('Qué pasó.', 'Por qué importa.', 'Qué sigue.', 'What happened.', 'Why it matters.', 'What comes next.',
         'O que aconteceu.', 'Por que importa.', 'O que vem.')


def blk_lead(d):
    out = []
    for l in LANGS:
        t = d[l]
        lead = next((x for x in LEADS if t.startswith(x)), None)
        if lead:
            out.append(f'<div data-lang="{l}"><p><strong class="ex-lead">{E(lead)}</strong> {E(t[len(lead):].strip())}</p></div>')
        else:
            out.append(f'<div data-lang="{l}"><p>{E(t)}</p></div>')
    return ''.join(out)


def fuentes_html(keys):
    vis = [k for i, k in enumerate(keys) if k in F and k not in keys[:i]]
    return ' · '.join(f'<a href="{E(F[k][1])}" target="_blank" rel="noopener nofollow">{E(F[k][0])}</a>' for k in vis)


def fecha_hora(iso):
    d = datetime.fromisoformat(iso)
    m = d.month - 1
    h = d.strftime('%H:%M')
    return L(f'{d.day} {MES["es"][m]}, {h} h (CDMX)', f'{MES["en"][m]} {d.day}, {h} (Mexico City)', f'{d.day} {MES["pt"][m]}, {h} (Cidade do México)')


def fecha_corta(f):
    p = f.split('-')
    y, m = p[0], int(p[1])
    if len(p) == 2:
        return L(f'{MES["es"][m - 1]} {y}', f'{MES["en"][m - 1]} {y}', f'{MES["pt"][m - 1]} {y}')
    d = int(p[2])
    return L(f'{d} {MES["es"][m - 1]}', f'{MES["en"][m - 1]} {d}', f'{d} {MES["pt"][m - 1]}')


def bloque_vivo():
    items = []
    for a in sorted(ACTUALIZACIONES, key=lambda a: a['t'], reverse=True):
        items.append(f'<li><time datetime="{a["t"]}">{sp(fecha_hora(a["t"]))}</time><h3>{sp(a["titulo"])}</h3>{blk_cortos(a["x"])}<p class="ex-src">{fuentes_html(a.get("f", []))}</p></li>')
    return (f'<section class="ex-vivo" id="al-momento"><p class="ex-vk"><span class="dot"></span>{sp(L("Al momento", "Live updates", "Ao vivo"))}</p>'
            f'<ol>{"".join(items)}</ol></section>')


def bloque_estado():
    ess = (f'<aside class="nx-ess"><p class="nx-essh"><span class="ic">⏱</span>{sp(L("Lo esencial en 30 segundos", "The essentials in 30 seconds", "O essencial em 30 segundos"))}</p>'
           f'<ul>{"".join(f"<li>{sp(x)}</li>" for x in ESTADO["esencial"])}</ul></aside>')
    ps = ESTADO['parrafos']
    pars = blk_lead(ps[0]) + (f'<details class="nx-moreblk"><summary>{sp(L("Leer el análisis completo", "Read the full analysis", "Ler a análise completa"))}</summary>'
                         f'{"".join(blk_lead(p) for p in ps[1:])}</details>')
    return f'<section class="ex-res" id="estado"><h2 class="nx-h2">{sp(ESTADO["titulo"])}</h2>{ess}<div class="nx-body ex-prose">{pars}</div><p class="ex-src">{fuentes_html(ESTADO["f"])}</p></section>'


def cifras_html(items, cls='ex-kpis'):
    out = []
    for lab, val, sub in items:
        out.append(f'<div class="ex-kpi"><span class="l">{sp(lab)}</span><b>{E(val)}</b><span class="s">{sp(sub)}</span></div>')
    return f'<div class="{cls}">' + ''.join(out) + '</div>'


PARO = '../caidas-digitales-nsa-2026/'


def blk_hl(d, hls):
    """Como blk(), pero resalta en azul y negritas las ideas principales (hls: lista de L())."""
    out = []
    for l in LANGS:
        t = E(d[l])
        for h in hls:
            f = E(h[l]); assert f in t, (l, h[l][:40])
            t = t.replace(f, f'<strong class="hl">{f}</strong>', 1)
        out.append(f'<div data-lang="{l}"><p>{t}</p></div>')
    return ''.join(out)


def tarjetas_html(lista):
    out = []
    for x in lista:
        link = (f'<p class="ex-more"><a href="{PARO}">{sp(L("Ver el especial de las caídas de noviembre →", "See the November outages special →", "Ver o especial das quedas de novembro →"))}</a></p>' if x.get('link') else '')
        src = f'<p class="ex-src">{fuentes_html(x["f"])}</p>' if x['f'] else ''
        out.append(f'<article class="ex-card"><h3>{sp(x["t"])}<span class="ex-rate">{sp(x["tag"])}</span></h3>{blk_hl(x["x"], x.get("hl", []))}{link}{src}</article>')
    return '<div class="ex-cards">' + ''.join(out) + '</div>'


def recuento_html():
    hoy = ACTUALIZADO[:10]
    out = []
    for n, x in enumerate(RECUENTO):
        fut = x.get('futuro')
        cls = 'tl-item' + (' fut' if fut else '') + (' hoy' if x['d'] == hoy else '') + (' der' if n % 2 else ' izq')
        lab = (f'<span class="tl-fut">{sp(L("Próximo", "Upcoming", "Próximo"))}</span>' if fut else '')
        out.append(f'<li class="{cls}"><span class="tl-dot" aria-hidden="true"></span><div class="tl-card">'
                   f'<p class="tl-date"><time datetime="{x["d"]}">{sp(fecha_corta(x["d"]))}</time>{lab}<span class="ex-rate">{sp(x["tag"])}</span></p>'
                   f'<h3>{sp(x["t"])}</h3>{blk(x["x"])}<p class="ex-src">{fuentes_html(x["f"])}</p></div></li>')
    # hoy marker between pasado y futuro
    k = next((i for i, x in enumerate(RECUENTO) if x.get('futuro')), len(RECUENTO))
    out.insert(k, f'<li class="tl-now" aria-hidden="true"><span>{sp(L("Hoy", "Today", "Hoje"))}</span></li>')
    return '<ol class="tl">' + ''.join(out) + '</ol>'


def _split(t):
    o = _oraciones(t)  # respeta abreviaturas como "EE. UU."
    return (o[0], ' '.join(o[1:])) if o else (t, '')


def highlights_html():
    out = []
    for h in HIGHLIGHTS:
        b = ''.join(f'<span data-lang="{l}"><b>{E(_split(h[l])[0])}</b><span class="ex-car">{E(_split(h[l])[1])}</span></span>' for l in LANGS)
        out.append(f'<li>{b}</li>')
    return '<ul class="ex-keys hl">' + ''.join(out) + '</ul>'


def lecciones_html():
    out = []
    for i, x in enumerate(LECCIONES, 1):
        out.append(f'<li><span class="ex-n">{i}</span><b>{sp(x["t"])}</b>{blk(x["x"])}</li>')
    return '<ol class="ex-keys lc">' + ''.join(out) + '</ol>'


def todas_fuentes():
    usadas = []
    def add(keys):
        for k in keys:
            if k in F and k not in usadas:
                usadas.append(k)
    for a in ACTUALIZACIONES:
        add(a.get('f', []))
    add(ESTADO['f'])
    for c in RECUENTO + SIMBOLOS + REGION + IMPACTOS:
        add(c['f'])
    add(HIGHLIGHTS_F); add(list(F))
    return '<ol class="ex-fuentes">' + ''.join(f'<li><a href="{E(F[k][1])}" target="_blank" rel="noopener nofollow">{E(F[k][0])}</a></li>' for k in usadas) + '</ol>'


TITULO = L('Cumbre del G20 en Miami: lo que deja la Declaración de Doral a supply chain en México y Latinoamérica',
           'G20 summit in Miami: what the Doral Declaration means for supply chains in Mexico and Latin America',
           'Cúpula do G20 em Miami: o que a Declaração de Doral deixa para supply chain no México e na América Latina')
DEK = L('La simbología de la cumbre, lo que se firmó y lo que quedó fuera: minerales críticos, energía y rutas marítimas entraron al texto; los aranceles se siguen negociando país por país. Lo que significa para México, Brasil, Argentina y el resto de la región, y qué hacer en tu operación.',
        'The summit’s symbolism, what was signed and what was left out: critical minerals, energy and sea routes made it into the text; tariffs are still negotiated country by country. What it means for Mexico, Brazil, Argentina and the rest of the region, and what to do in your operation.',
        'O simbolismo da cúpula, o que se assinou e o que ficou de fora: minerais críticos, energia e rotas marítimas entraram no texto; as tarifas seguem negociadas país a país. O que significa para México, Brasil, Argentina e o resto da região, e o que fazer na sua operação.')
DESC = 'Especial: la cumbre del G20 en Miami (14 y 15 dic 2026) y la Declaración de Doral vistas desde supply chain: asistentes, simbología, acuerdos, México, Brasil, Argentina y Latinoamérica, tregua EE. UU.–China, sección 301, minerales críticos, rutas marítimas y recomendaciones. Mr. Supply Chain México.'

CSS = r'''
.ex-card .hl{color:#163e86;font-weight:800}

.acc-h{display:block;font-family:var(--sans);font-weight:800;color:var(--ink,#111);margin-bottom:4px;line-height:1.35}

.tl{list-style:none;margin:22px 0 0;padding:0;position:relative}
.tl::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:3px;margin-left:-1.5px;background:linear-gradient(#163e86,#163e86 82%,rgba(22,62,134,.25));border-radius:2px}
.tl-item{position:relative;width:50%;padding:0 34px 26px 0;box-sizing:border-box}
.tl-item.der{margin-left:50%;padding:0 0 26px 34px}
.tl-dot{position:absolute;top:18px;width:16px;height:16px;border-radius:50%;background:#fff;border:4px solid #163e86;box-sizing:border-box;z-index:1}
.tl-item.izq .tl-dot{right:-8px}.tl-item.der .tl-dot{left:-8px}
.tl-card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px 18px;position:relative;box-shadow:0 8px 20px -16px rgba(11,31,71,.45)}
.tl-card::after{content:"";position:absolute;top:20px;width:12px;height:12px;background:var(--panel);border:1px solid var(--line);transform:rotate(45deg)}
.tl-item.izq .tl-card::after{right:-7px;border-left:0;border-bottom:0}.tl-item.der .tl-card::after{left:-7px;border-right:0;border-top:0}
.tl-card h3{margin:4px 0 6px;font-family:var(--serif);font-size:1.15rem;line-height:1.3}
.tl-card p{margin:0;font-size:15px;line-height:1.55}
.tl-date{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.tl-date time{font:800 12.5px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:#163e86}
.tl-card .ex-src{margin-top:8px}
.tl-fut{font:800 10.5px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:#a83246;border:1px solid #a83246;border-radius:999px;padding:3px 7px}
.tl-item.fut .tl-dot{border-color:#a83246;background:#fbf8f8}
.tl-item+.tl-item{margin-top:-90px}
.tl-item.fut .tl-card{border-style:dashed;background:#fbf8f8}
.tl-item.fut .tl-card::after{background:#fbf8f8;border-style:dashed}
.tl-item.fut .tl-date time{color:#a83246}
.tl-now{position:relative;height:34px;margin:0 0 22px}
.tl-now span{position:absolute;left:50%;top:0;transform:translateX(-50%);background:#a83246;color:#fff;font:800 11px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;padding:9px 14px;border-radius:999px;z-index:1;box-shadow:0 0 0 5px var(--bg, #f7f6f2)}
@media (max-width:760px){
.tl-item+.tl-item{margin-top:0}
.tl::before{left:9px}
.tl-item,.tl-item.der{width:auto;margin-left:0;padding:0 0 20px 34px}
.tl-item.izq .tl-dot,.tl-item.der .tl-dot{left:1px;right:auto}
.tl-item.izq .tl-card::after,.tl-item.der .tl-card::after{left:-7px;right:auto;border-left:1px solid var(--line);border-bottom:1px solid var(--line);border-right:0;border-top:0}
.tl-now span{left:0;transform:none}
}

.ex-page .nx-article{max-width:1120px}
.ex-hero{padding:8px 0 4px}
.ex-hero.has-img{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);column-gap:36px;align-items:start}
.ex-hero.has-img>*{grid-column:1}
.ex-himg{grid-column:2!important;grid-row:1/span 6;margin:0;align-self:center}
.ex-himg img{display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 12px 40px rgba(11,31,71,.25)}
@media (max-width:900px){.ex-hero.has-img{display:block}.ex-himg{margin:0 0 18px}}
.ex-hero .nx-hl{max-width:24ch}
.ex-tagline{display:inline-block;background:#a83246;color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:4px 9px;border-radius:3px;margin:0 0 12px}
.ex-sec{margin:44px 0 0}
.ex-sec>.nx-h2{margin-bottom:18px}
.ex-intro{font-family:var(--serif);font-size:1.12rem;line-height:1.6;max-width:68ch;margin:0 0 18px;color:#23262c}
.ex-60{margin:0;padding:0;list-style:none;counter-reset:n;max-width:72ch}
.ex-60 li{counter-increment:n;display:grid;grid-template-columns:34px 1fr;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)}
.ex-60 li::before{content:counter(n);font-family:var(--serif);font-size:1.6rem;line-height:1;color:var(--accent);font-weight:600}
.ex-60 p{margin:0;font-family:var(--sans);font-size:1.04rem;line-height:1.6}
.ex-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:18px 0 0}
.ex-kpi{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:4px;min-width:0}
.ex-kpi .l{font-size:12px;color:var(--muted);font-weight:600;line-height:1.3}
.ex-kpi b{font-family:var(--serif);font-size:1.45rem;line-height:1.15;font-weight:600;font-variant-numeric:tabular-nums}
.ex-kpi .s{font-size:12px;color:var(--muted)}
.ex-escs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.ex-esc{background:var(--panel);border:1px solid var(--line);border-top:4px solid var(--accent);border-radius:8px;padding:18px 18px 16px;min-width:0}
.ex-esc:nth-child(2){border-top-color:#5b3fb8}.ex-esc:nth-child(3){border-top-color:#a83246}
.ex-k{margin:0;font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.ex-esc h3{font-family:var(--serif);font-size:1.3rem;line-height:1.2;margin:4px 0 6px}
.ex-p{margin:0 0 10px;font-size:13px;color:var(--muted)}
.ex-esc h4,.ex-card h4{margin:12px 0 4px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.ex-esc p,.ex-card p{margin:0;font-size:15px;line-height:1.55}
.ex-scm{margin-top:14px;background:var(--soft);border-radius:6px;padding:10px 12px}
.ex-scm h4{margin-top:0;color:var(--accent)}
.ex-map{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:22px;align-items:start}
.ex-tiles{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:repeat(8,auto);gap:4px}
.tile{aspect-ratio:1;border:0;border-radius:5px;color:#fff;font:700 clamp(9px,1.25vw,13px)/1 var(--sans);cursor:pointer;padding:0;position:relative;opacity:.9;min-width:0}
.tile:hover,.tile[aria-pressed="true"]{opacity:1;outline:3px solid var(--ink);outline-offset:1px;z-index:1}
.tile.k::after{content:"";position:absolute;inset:3px;border:2px solid #fff;border-radius:3px}
.tile.w::before{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:#fff}
.p-frontera{background:#1e4f9c}.p-manufactura{background:#5b3fb8}.p-agro{background:#1f8a5b}.p-puertos{background:#0e7490}.p-energia{background:#b87514}.p-otros{background:#a3a8b0}
.ex-panel{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:18px;min-height:240px}
.ex-panel h3{font-family:var(--serif);font-size:1.5rem;margin:0 0 4px}
.ex-panel .pf{display:inline-block;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff;padding:3px 8px;border-radius:3px;margin:0 0 12px}
.ex-panel ul{list-style:none;margin:0 0 12px;padding:0}
.ex-panel li{padding:8px 0;border-bottom:1px solid var(--line);font-size:14px;line-height:1.45}
.ex-panel li b{display:block;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.ex-panel p{margin:0 0 10px;font-family:var(--serif);font-size:1.05rem;line-height:1.55}
.ex-panel .ex-src{font-family:var(--sans);font-size:12.5px;line-height:1.5}
.ex-panel .none{color:var(--muted);font-size:14px}
.ex-leg{list-style:none;padding:0;margin:14px 0 0;display:flex;flex-wrap:wrap;gap:8px 16px;font-size:12.5px}
.ex-leg li{display:flex;align-items:center;gap:6px}
.ex-leg i{width:14px;height:14px;border-radius:3px;display:inline-block}
.ex-leg i.lk{background:#5f6670;box-shadow:inset 0 0 0 2px #5f6670,inset 0 0 0 4px #fff}
.ex-leg i.lw{background:#5f6670;position:relative}.ex-leg i.lw::after{content:"";position:absolute;top:2px;right:2px;width:4px;height:4px;border-radius:50%;background:#fff}
.ex-note,.ex-src{font-size:12.5px;color:var(--muted);margin:8px 0 0}
.ex-src a{color:var(--accent);text-decoration:none}.ex-src a:hover{text-decoration:underline}
.ex-keys{list-style:none;padding:0;margin:22px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.ex-keys li{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px 16px;min-width:0}
.ex-keys li>b{font-family:var(--serif);font-size:1.15rem}
.ex-car{display:block;font-size:13px;color:var(--muted);margin:4px 0 8px}
.ex-keys p{margin:0;font-size:14.5px;line-height:1.5}
.ex-bars2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin:26px 0 0}
.ex-bars2 figure{margin:0;min-width:0}
.ex-bars2 figcaption{font-size:13px;font-weight:700;margin:0 0 10px}
.ex-bars{list-style:none;padding:0;margin:0}
.ex-bars li{display:grid;grid-template-columns:minmax(0,9em) minmax(0,1fr) auto;gap:10px;align-items:center;font-size:13px;padding:4px 0}
.ex-bars .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ex-bars .b{height:12px;background:var(--soft);border-radius:3px;overflow:hidden}
.ex-bars .b i{display:block;height:100%;background:var(--accent);border-radius:3px}
.ex-bars.c2 .b i{background:#0e7490}
.ex-bars .v{font-variant-numeric:tabular-nums;color:var(--muted);white-space:nowrap}
.ex-prose{max-width:68ch}
.ex-prose p{font-family:var(--sans);font-size:1.05rem;line-height:1.75;margin:0 0 16px;color:#2a2e35}
.ex-vig{background:var(--soft);border-left:4px solid var(--accent);padding:14px 18px;border-radius:0 6px 6px 0;max-width:68ch}
.ex-vig p{margin:0;font-size:15.5px;line-height:1.55}
.ex-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.ex-card{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:16px 18px;display:flex;flex-direction:column;gap:6px;min-width:0}
.ex-card h3{margin:0;font-family:var(--serif);font-size:1.2rem;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.ex-rate{font-family:var(--sans);font-size:12px;font-weight:800;color:#a83246;background:#fbecef;padding:3px 8px;border-radius:999px;white-space:nowrap}
.ex-card .ex-src{margin-top:auto;padding-top:6px}
.ex-cal{list-style:none;padding:0;margin:0;border-left:2px solid var(--line);max-width:68ch}
.ex-cal li{position:relative;padding:0 0 14px 20px}
.ex-cal li::before{content:"";position:absolute;left:-6px;top:5px;width:10px;height:10px;border-radius:50%;background:var(--accent)}
.ex-cal time{font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--accent)}
.ex-cal p{margin:2px 0 0;font-size:15px;line-height:1.5}
.ex-acc{margin:0;padding-left:20px;max-width:70ch}
.ex-acc li{margin:0 0 10px;font-size:15.5px;line-height:1.55}
.ex-acc li p{margin:0}
.ex-pend{margin:18px 0 0;background:#fbf4ea;border-left:4px solid var(--com);padding:12px 16px;border-radius:0 6px 6px 0;font-size:14.5px;max-width:72ch}
.ex-res{margin:30px 0 0;border:2px solid var(--accent);border-radius:10px;padding:20px 22px;background:var(--panel)}
.ex-fuentes{font-size:12.5px;color:var(--muted);columns:2;column-gap:28px;padding-left:20px;margin:0}
.ex-fuentes li{break-inside:avoid;margin:0 0 4px}
.ex-fuentes a{color:var(--accent);text-decoration:none}
.ex-toc{display:flex;gap:18px;overflow-x:auto;scrollbar-width:none;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:10px 0;margin:6px 0 0;background:var(--paper)}
.ex-toc::-webkit-scrollbar{display:none}
.ex-toc a{font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap;color:var(--ink)}
.ex-toc a:hover{color:var(--accent)}
.ex-method{font-size:13px;color:var(--muted);max-width:72ch;line-height:1.55}

.ex-intro{max-width:none}
.ex-two{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:28px;align-items:start}
.ex-two.mx{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);margin-top:22px}
.ex-two.fl{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);margin-top:22px}
.ex-60{max-width:none}
.ex-panelc{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:18px 20px}
.ex-ct{margin:0 0 12px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.ex-seat{margin:0 0 16px}
.ex-seat .h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px;margin:0 0 6px}
.ex-seat .h span{color:var(--muted);font-size:12px}
.ex-seat .bar{position:relative;height:26px;border-radius:6px;overflow:hidden;background:#eee}
.ex-seat .bar i{position:absolute;top:0;bottom:0}
.ex-seat .bar em{position:absolute;top:-3px;bottom:-3px;width:2px;background:#15171b;box-shadow:0 0 0 2px #fff}
.ex-seat .leg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;margin-top:6px;color:#3d4148}
.ex-seat .leg b{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}
.ex-gs{display:grid;grid-template-columns:1fr 1fr;gap:12px;border-top:1px solid var(--line);padding-top:14px}
.ex-g{display:flex;gap:12px;align-items:center}
.ex-g .ring{--p:50;flex:none;width:76px;height:76px;border-radius:50%;background:conic-gradient(#1e4f9c calc(var(--p)*1%),#e9e7e1 0);display:grid;place-items:center}
.ex-g .ring span{width:58px;height:58px;border-radius:50%;background:var(--panel);display:grid;place-items:center;font:700 13px/1 var(--sans);font-variant-numeric:tabular-nums}
.ex-g p{margin:0;font-size:12.5px;line-height:1.4;color:#3d4148}
.ex-kpis.six{grid-template-columns:repeat(6,minmax(0,1fr))}.ex-kpis.six .ex-kpi b{font-size:1.2rem}
.ex-kpis.stack{grid-template-columns:minmax(0,1fr);margin:0}
.ex-kpis.stack .ex-kpi b{font-size:1.8rem}
.ex-side{display:flex;flex-direction:column;gap:18px}
.ex-side .ex-vig{max-width:none}
.ex-fig{margin:0;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px 18px;min-width:0}
.ex-fig.wide{margin:0 0 20px}
.ex-fig figcaption{font-size:13px;font-weight:800;margin:0 0 12px;line-height:1.35}
.ex-hb{list-style:none;padding:0;margin:0}
.ex-hb li{display:grid;grid-template-columns:minmax(0,13em) minmax(0,1fr) 11em;gap:10px;align-items:center;font-size:13.5px;padding:5px 0}
.ex-hb .n{line-height:1.25}
.ex-hb .b{height:16px;background:var(--soft);border-radius:4px;overflow:hidden}
.ex-hb .b i{display:block;height:100%;border-radius:4px}
.ex-hb .v{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.ex-hb .v .x{font-weight:500;color:var(--muted);font-size:12px;margin-left:4px}
.ex-hb.cols2{columns:2;column-gap:32px}
.ex-hb.cols2 li{break-inside:avoid;grid-template-columns:minmax(0,10em) minmax(0,1fr) 9.5em}
.ex-cal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;border:0;max-width:none}
.ex-cal li{padding:14px 16px;background:var(--panel);border:1px solid var(--line);border-top:4px solid var(--accent);border-radius:10px}
.ex-cal li::before{display:none}
.ex-cal li.hoy{border-top-color:#a83246;background:#fbf4f5}
.ex-cal li.hoy time{color:#a83246}
.ex-cal time{font-family:var(--serif);font-size:1.3rem;letter-spacing:0;text-transform:none;display:block;margin-bottom:4px}
.ex-acc{list-style:none;padding:0;max-width:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;counter-reset:a}
.ex-acc li{counter-increment:a;margin:0;background:var(--soft);border-radius:10px;padding:16px 18px 16px 58px;position:relative;font-size:15px}
.ex-acc li::before{content:counter(a);position:absolute;left:16px;top:12px;font-family:var(--serif);font-size:2rem;font-weight:600;color:var(--accent);line-height:1}
.ex-keys{grid-template-columns:repeat(3,minmax(0,1fr))}
.ex-esc{display:flex;flex-direction:column}.ex-esc .ex-scm{margin-top:auto}
@media (max-width:1100px){.ex-kpis.six{grid-template-columns:repeat(3,minmax(0,1fr))}.ex-keys{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-acc{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){.ex-two,.ex-two.mx,.ex-two.fl{grid-template-columns:minmax(0,1fr)}.ex-cal{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-hb.cols2{columns:1}.ex-kpis.stack{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (min-width:600px) and (max-width:900px){.ex-escs{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-escs .ex-esc:last-child{grid-column:1/-1}.ex-tiles{max-width:620px}}
@media (max-width:600px){.ex-kpis.six,.ex-kpis.stack{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-keys,.ex-acc{grid-template-columns:minmax(0,1fr)}.ex-cal{grid-template-columns:minmax(0,1fr)}.ex-gs{grid-template-columns:minmax(0,1fr)}.ex-hb li,.ex-hb.cols2 li{grid-template-columns:minmax(0,1fr) auto;row-gap:3px}.ex-hb .b{grid-column:1/-1;grid-row:2}.ex-kpi b{font-size:1.2rem}.ex-panelc,.ex-fig{padding:14px}.ex-esc{padding:16px}}
@media (max-width:760px){.ex-map{grid-template-columns:minmax(0,1fr)}}
@media (max-width:900px){.ex-escs{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-escs .ex-esc:last-child{grid-column:1/-1}.ex-bars2{grid-template-columns:minmax(0,1fr)}.ex-fuentes{columns:1}}
@media (max-width:520px){.ex-tiles{gap:2px}.tile{border-radius:3px}.tile.k::after{inset:2px;border-width:1.5px}.tile.w::before{width:4px;height:4px;top:2px;right:2px}.ex-bars li{grid-template-columns:minmax(0,7em) minmax(0,1fr) auto;font-size:12px}}
@media (max-width:599px){.ex-60 p{font-size:1rem}.ex-60 li{grid-template-columns:26px 1fr;padding:10px 0}.ex-prose p{font-size:1.02rem}.ex-escs{grid-template-columns:minmax(0,1fr)}.ex-escs .ex-esc:last-child{grid-column:auto}}

.ex-vivo{margin:22px 0 0;border:2px solid #a83246;border-radius:12px;background:var(--panel);padding:16px 20px;max-width:none}
.ex-vk{margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#a83246;display:flex;align-items:center;gap:8px}
.ex-vk .dot{width:9px;height:9px;border-radius:50%;background:#a83246;animation:exp 1.6s infinite}
@keyframes exp{0%{box-shadow:0 0 0 0 rgba(168,50,70,.6)}70%{box-shadow:0 0 0 9px rgba(168,50,70,0)}100%{box-shadow:0 0 0 0 rgba(168,50,70,0)}}
.ex-vivo ol{list-style:none;margin:0;padding:0;max-height:560px;overflow:auto}
.ex-vivo li{padding:12px 0;border-top:1px solid var(--line)}
.ex-vivo li:first-child{border-top:0}
.ex-vivo time{font-size:12px;font-weight:700;color:var(--muted)}
.ex-vivo h3{margin:2px 0 4px;font-family:var(--serif);font-size:1.2rem;line-height:1.25}
.ex-vivo p{margin:0;font-size:15px;line-height:1.55}
.ex-hero.has-img .ex-vivo,.ex-hero.has-img .ex-res{grid-column:1/-1}

.ex-hero .nx-hl{max-width:26ch}
.ex-kpis.six .ex-kpi .s{font-size:11.5px}
.ex-tl{list-style:none;margin:0;padding:0;border-left:2px solid var(--line)}
.ex-tl li{position:relative;padding:0 0 12px 18px}
.ex-tl li::before{content:"";position:absolute;left:-6px;top:6px;width:10px;height:10px;border-radius:50%;background:#a83246}
.ex-tl b{font-family:var(--serif);font-size:1.05rem;color:var(--accent);font-variant-numeric:tabular-nums}
.ex-tl p{margin:2px 0 0;font-size:14px;line-height:1.5}
.ex-dv{list-style:none;padding:0;margin:0}
.ex-dv li{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr) 5em;gap:10px;align-items:center;font-size:13.5px;padding:5px 0}
.ex-dv .b{position:relative;height:16px;background:var(--soft);border-radius:4px}
.ex-dv .b i{position:absolute;top:0;bottom:0;border-radius:3px}
.ex-dv .b em{position:absolute;left:50%;top:-3px;bottom:-3px;width:1px;background:#15171b}
.ex-dv .v{font-weight:700;font-variant-numeric:tabular-nums;text-align:right}
.ex-ca{margin-top:22px}
.ex-lead{font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.04em;font-size:.82em;margin-right:4px}
.ex-date{margin:0;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.ex-more{margin:4px 0 0;font-size:14px;font-weight:700}.ex-more a{color:var(--accent);text-decoration:none}
.ex-keys.hl li>span>b{display:block;font-family:var(--serif);font-size:1.15rem;line-height:1.3;margin:0 0 6px}
.ex-keys.hl .ex-car{display:block;font-size:14.5px;line-height:1.55;color:#2a2e35;margin:0}
.ex-keys.lc{list-style:none}
.ex-keys.lc li{position:relative;padding-top:14px}
.ex-keys.lc .ex-n{font-family:var(--serif);font-size:2rem;font-weight:600;color:#a83246;line-height:1;display:block;margin:0 0 6px}
.ex-keys.lc li>b{display:block;margin:0 0 6px;line-height:1.3}
@media (max-width:599px){.ex-dv li{grid-template-columns:minmax(0,8.5em) minmax(0,1fr) 4.4em;font-size:12.5px}}
'''


def pagina():
    share = f'{URL}?utm_source=%s&utm_medium=social&utm_campaign=g20miami2026'
    t_es = TITULO['es']
    ld = {'@context': 'https://schema.org', '@type': 'NewsArticle', 'headline': t_es[:110], 'alternativeHeadline': TITULO['en'][:110],
          'description': DESC, 'inLanguage': ['es-MX', 'en-US', 'pt-BR'], 'datePublished': PUBLICADO, 'dateModified': ACTUALIZADO,
          'url': URL, 'mainEntityOfPage': URL, 'image': [URL + 'og.png?v=3'], 'articleSection': 'Especial',
          'author': {'@type': 'Organization', 'name': f'Mesa de mercados {MARCA}', 'url': SITE},
          'publisher': {'@type': 'Organization', 'name': MARCA, 'url': 'https://mrsupplychain.ai/'}}
    toc = [('al-momento', L('Al momento', 'Live', 'Ao vivo')), ('quien', L('Simbología', 'Symbolism', 'Simbolismo')), ('recuento', L('Línea de tiempo', 'Timeline', 'Linha do tempo')),
           ('highlights', L('Qué se sabe', 'What is known', 'O que se sabe')), ('latam', L('Latinoamérica', 'Latin America', 'América Latina')), ('impactos', L('Impactos', 'Impacts', 'Impactos')),
           ('lecciones', L('Lecciones', 'Lessons', 'Lições')), ('acciones', L('Recomendaciones', 'Recommendations', 'Recomendações')),
           ('fuentes', L('Fuentes', 'Sources', 'Fontes'))]
    toc_html = ''.join(f'<a href="#{i}">{sp(t)}</a>' for i, t in toc)
    acciones = ''.join('<li>' + ''.join(f'<div data-lang="{l}"><p><b class="acc-h">{E(h[l])}</b> {E(a[l])}</p></div>' for l in LANGS) + '</li>' for h, a in zip(ACCIONES_H, ACCIONES))
    has_img = os.path.exists(os.path.join(AQUI, 'hero.jpg'))
    fecha_lbl = (lambda f: L('Actualizado: ' + f['es'], 'Updated: ' + f['en'], 'Atualizado: ' + f['pt']))(fecha_hora(ACTUALIZADO))
    return f'''<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{E(t_es)} | Noticias {E(MARCA)}</title>
  <meta name="description" content="{E(DESC)}">
  <link rel="canonical" href="{URL}">
  <link rel="alternate" type="application/rss+xml" title="Noticias {E(MARCA)}" href="{SITE}feed.xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="{E(MARCA)}">
  <meta property="og:title" content="{E(t_es)}">
  <meta property="og:description" content="{E(DESC)}">
  <meta property="og:url" content="{URL}">
  <meta property="og:image" content="{URL}og.png?v=3">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="es_MX">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:locale:alternate" content="pt_BR">
  <meta property="article:published_time" content="{PUBLICADO}">
  <meta property="article:modified_time" content="{ACTUALIZADO}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@MrSupplyChainX">
  <meta name="twitter:title" content="{E(t_es)}">
  <meta name="twitter:description" content="{E(DESC)}">
  <meta name="twitter:image" content="{URL}og.png?v=3">
  <link rel="manifest" href="/manifest.webmanifest">
  <meta name="theme-color" content="#163e86">
  <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/app/sello-180.png">
  <meta name="apple-mobile-web-app-title" content="Mr. Supply Chain México">
  <link rel="stylesheet" href="../../news.css?v=33">
  <script src="../../fiestas.js?v=4"></script>
  <script src="/assets/app-nav.js?v=1" defer></script>
  <style>{CSS}</style>
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
  <script src="../../static.js?v=4" defer></script>
  <script src="../../ui.js?v=4" defer></script>
</head>
<body class="nx-static ex-page">
  <div class="nx-util"><div class="nx-wrap nx-utilin"><a class="nx-back" href="../../"><span data-lang="es">← Portada de Noticias</span><span data-lang="en">← News front page</span><span data-lang="pt">← Capa de Notícias</span></a><span></span>
    <nav class="nx-lang" aria-label="Idioma / Language / Idioma"><button type="button" data-setlang="es">ES</button><button type="button" data-setlang="en">EN</button><button type="button" data-setlang="pt">PT</button></nav></div></div>
  <header class="nx-mast"><div class="nx-wrap"><div class="nx-plate"><a class="nx-brand" href="/">Mr. Supply Chain<sup>®</sup> <span class="nx-mx">México</span></a><a class="nx-name" href="../../"><span data-lang="es">Noticias</span><span data-lang="en">News</span><span data-lang="pt">Notícias</span></a></div></div></header>
  <main class="nx-wrap nx-article">
    <article>
      <div class="ex-hero{' has-img' if has_img else ''}">
        {'<figure class="ex-himg"><img src="hero.jpg?v=2" width="1152" height="864" alt="" fetchpriority="high"></figure>' if has_img else ''}
        <p class="ex-tagline">{sp(L("Especial · Geopolítica y comercio", "Special · Geopolitics and trade", "Especial · Geopolítica e comércio"))}</p>
        <h1 class="nx-hl">{sp(TITULO)}</h1>
        <p class="nx-dek">{sp(DEK)}</p>
        <div class="nx-byline"><b><span data-lang="es">Mesa de mercados {E(MARCA)}</span><span data-lang="en">{E(MARCA)} markets desk</span><span data-lang="pt">Mesa de mercados {E(MARCA)}</span></b> · <time datetime="{ACTUALIZADO}">{sp(fecha_lbl)}</time></div>
        <div class="nx-share" aria-label="Compartir / Share / Compartilhar">
          <span class="nx-share-label"><span data-lang="es">Compartir este especial:</span><span data-lang="en">Share this special report:</span><span data-lang="pt">Compartilhar este especial:</span></span>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url={quote(share % 'linkedin', safe='')}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://x.com/intent/post?text={quote(t_es, safe='')}&url={quote(share % 'x', safe='')}&hashtags=MrSupplyChainMexico" target="_blank" rel="noopener">X</a>
          <a href="https://wa.me/?text={quote(t_es + ' ' + share % 'whatsapp', safe='')}" target="_blank" rel="noopener">WhatsApp</a>
          <a href="https://t.me/share/url?url={quote(share % 'telegram', safe='')}&text={quote(t_es, safe='')}" target="_blank" rel="noopener">Telegram</a>
        </div>
        {bloque_estado()}
        {bloque_vivo()}
      </div>
      <nav class="ex-toc" aria-label="Contenido">{toc_html}</nav>

      <section class="ex-sec" id="quien">
        <h2 class="nx-h2">{sp(L("La cumbre por dentro: asistencia, simbología y acuerdos", "Inside the summit: attendance, symbolism and agreements", "A cúpula por dentro: presença, simbolismo e acordos"))}</h2>
        {blk(L("En una cumbre sin consenso, la escenografía también comunica: quién está junto al anfitrión, quién falta, cuánto dura cada sesión y qué se firma en los pasillos. Separamos los hechos de nuestra lectura.", "At a summit without consensus, the staging also communicates: who stands next to the host, who is missing, how long each session lasts and what gets signed in the hallways. We separate facts from our reading.", "Numa cúpula sem consenso, a encenação também comunica: quem está ao lado do anfitrião, quem falta, quanto dura cada sessão e o que se assina nos corredores. Separamos os fatos da nossa leitura."), cls='ex-intro')}
        {tarjetas_html(SIMBOLOS)}
      </section>

      <section class="ex-sec" id="recuento">
        <h2 class="nx-h2">{sp(L("Línea de tiempo: de marzo a Doral y lo que sigue", "Timeline: from March to Doral and what comes next", "Linha do tempo: de março a Doral e o que vem a seguir"))}</h2>
        {blk(L("El año de la presidencia estadounidense, de las investigaciones arancelarias de marzo a la negociación en Washington, y las tres fechas que siguen.", "The year of the US presidency, from the March tariff investigations to the talks in Washington, and the three dates that come next.", "O ano da presidência americana, das investigações tarifárias de março à negociação em Washington, e as três datas que vêm a seguir."), cls='ex-intro')}
        {cifras_html(KPIS, cls='ex-kpis six')}
        {recuento_html()}
      </section>

      <section class="ex-sec" id="highlights">
        <h2 class="nx-h2">{sp(L("Qué se sabe y qué no", "What is known and what is not", "O que se sabe e o que não"))}</h2>
        {highlights_html()}
        <p class="ex-src">{fuentes_html(HIGHLIGHTS_F)}</p>
      </section>

      <section class="ex-sec" id="latam">
        <h2 class="nx-h2">{sp(L("Latinoamérica, país por país", "Latin America, country by country", "América Latina, país por país"))}</h2>
        {blk(L("Tres miembros del G20 y nueve invitados de la región llegaron a Miami con agendas distintas frente a Washington. Lo que se llevó cada uno y lo que significa para quien opera en la región.", "Three G20 members and nine guests from the region arrived in Miami with different agendas toward Washington. What each took home and what it means for anyone operating in the region.", "Três membros do G20 e nove convidados da região chegaram a Miami com agendas distintas diante de Washington. O que cada um levou e o que significa para quem opera na região."), cls='ex-intro')}
        {tarjetas_html(REGION)}
      </section>

      <section class="ex-sec" id="impactos">
        <h2 class="nx-h2">{sp(L("Impactos para supply chain", "Impacts on supply chain", "Impactos para supply chain"))}</h2>
        {blk(L("La declaración no cambia aranceles, pero sí marca hacia dónde van las reglas: origen de los insumos, minerales críticos, energía y rutas. Esto es lo que toca a tu operación.", "The declaration does not change tariffs, but it does signal where the rules are heading: input origin, critical minerals, energy and routes. This is what touches your operation.", "A declaração não muda tarifas, mas sinaliza para onde vão as regras: origem dos insumos, minerais críticos, energia e rotas. Isto é o que toca a sua operação."), cls='ex-intro')}
        {tarjetas_html(IMPACTOS)}
      </section>

      <section class="ex-sec" id="lecciones">
        <h2 class="nx-h2">{sp(L("Las lecciones", "The lessons", "As lições"))}</h2>
        {lecciones_html()}
      </section>

      <section class="ex-sec" id="acciones">
        <h2 class="nx-h2">{sp(L("Recomendaciones: qué hacer en las próximas semanas", "Recommendations: what to do in the coming weeks", "Recomendações: o que fazer nas próximas semanas"))}</h2>
        {blk(L("Sugerencias generales para revisar con tus equipos de operaciones, compras, TI y finanzas.", "General suggestions to review with your operations, procurement, IT and finance teams.", "Sugestões gerais para revisar com suas equipes de operações, compras, TI e finanças."), cls='ex-intro')}
        <ol class="ex-acc">{acciones}</ol>
      </section>

      <aside class="nx-nl" aria-label="Cadena de Noticias SCM">
        <img class="nx-nl-logo" src="../../newsletter/cadena-logo-192.jpg" width="96" height="96" alt="" loading="lazy">
        <div class="nx-nl-txt">
          <p class="nx-nl-k"><span data-lang="es">Newsletter semanal en LinkedIn</span><span data-lang="en">Weekly newsletter on LinkedIn</span><span data-lang="pt">Newsletter semanal no LinkedIn</span></p>
          <p class="nx-nl-h">Cadena de Noticias SCM</p>
          <p class="nx-nl-p"><span data-lang="es">Recibe la lectura de cada viernes, eslabón por eslabón.</span><span data-lang="en">Get every Friday’s read, link by link.</span><span data-lang="pt">Receba a leitura de toda sexta-feira, elo por elo.</span></p>
        </div>
        <a class="nx-nl-btn" href="https://www.linkedin.com/newsletters/cadena-de-noticias-scm-7522126738555072512/" target="_blank" rel="noopener"><span data-lang="es">Recibirlo en LinkedIn →</span><span data-lang="en">Get it on LinkedIn →</span><span data-lang="pt">Receber no LinkedIn →</span></a>
      </aside>

      <section class="ex-sec" id="fuentes">
        <h2 class="nx-h2">{sp(L("Fuentes", "Sources", "Fontes"))}</h2>
        {blk(L("Especial en actualización. Las horas están en tiempo de la Ciudad de México (la hora del Este es una hora más). Separamos lo que reportan los medios y los documentos oficiales de nuestra lectura, que marcamos como tal. El contenido de la Declaración de Doral está cotejado con el texto oficial que publicó la Casa Blanca. Las cotizaciones son de Yahoo Finance a la hora indicada y cambian durante la sesión. Mr. Supply Chain México no tiene relación con los gobiernos ni con las empresas mencionadas.", "Special being updated. Times are Mexico City time (Eastern time is one hour ahead). We separate what media and official documents report from our own reading, which we label as such. The content of the Doral Declaration has been checked against the official text published by the White House. Quotes are from Yahoo Finance at the time shown and change during the session. Mr. Supply Chain México has no relationship with the governments or companies mentioned.", "Especial em atualização. Os horários são da Cidade do México (o horário do Leste é uma hora a mais). Separamos o que relatam os meios e os documentos oficiais da nossa leitura, que marcamos como tal. O conteúdo da Declaração de Doral foi conferido com o texto oficial publicado pela Casa Branca. As cotações são do Yahoo Finance no horário indicado e mudam durante a sessão. Mr. Supply Chain México não tem relação com os governos nem com as empresas mencionadas."), cls='ex-intro')}
        {todas_fuentes()}
      </section>
    </article>
  </main>
  <footer class="nx-foot"><div class="nx-wrap"><p><a href="/">{E(MARCA)}</a> · <a href="../../archivo/"><span data-lang="es">Archivo</span><span data-lang="en">Archive</span><span data-lang="pt">Arquivo</span></a> · <a href="../../feed.xml">RSS</a></p>
    <p class="nx-disc"><span data-lang="es">Contenido informativo y de carácter general, elaborado con apoyo de IA a partir de las fuentes públicas citadas. Las recomendaciones para supply chain son sugerencias generales: no constituyen asesoría profesional, financiera, legal, fiscal ni de inversión, y cada lector debe evaluarlas según su propia situación y bajo su responsabilidad. Mr. Supply Chain México no se hace responsable de las decisiones que se tomen con base en este contenido.</span><span data-lang="en">General informational content prepared with AI assistance from the public sources cited. Supply chain recommendations are general suggestions: they are not professional, financial, legal, tax or investment advice, and each reader should assess them against their own situation and at their own risk. Mr. Supply Chain México is not responsible for decisions made based on this content.</span><span data-lang="pt">Conteúdo informativo e de caráter geral, elaborado com apoio de IA a partir das fontes públicas citadas. As recomendações para supply chain são sugestões gerais: não constituem assessoria profissional, financeira, jurídica, fiscal nem de investimento, e cada leitor deve avaliá-las conforme sua própria situação e sob sua responsabilidade. Mr. Supply Chain México não se responsabiliza pelas decisões tomadas com base neste conteúdo.</span></p><p class="nx-sp"><span data-lang="es">¿Quieres apoyar o patrocinar este sitio? Ayuda a que los briefs y el portal sigan siendo gratis. <a href="/contact/">Platiquemos →</a> Todo patrocinio está sujeto a revisión previa de mi empleador para evitar conflictos de interés.</span><span data-lang="en">Want to support or sponsor this site? It helps keep the briefs and the portal free. <a href="/contact/">Let’s talk →</a> Any sponsorship is subject to prior review by my employer to avoid conflicts of interest.</span><span data-lang="pt">Quer apoiar ou patrocinar este site? Isso ajuda a manter os briefs e o portal gratuitos. <a href="/contact/">Vamos conversar →</a> Todo patrocínio está sujeito à revisão prévia do meu empregador para evitar conflitos de interesse.</span></p><p class="nx-tm"><span data-lang="es">Mr. Supply Chain® es una marca registrada ante el Instituto Mexicano de la Propiedad Industrial (IMPI) y se usa exclusivamente en los Estados Unidos Mexicanos. No está afiliada ni tiene relación con marcas, personas o empresas que usen nombres similares en otros países.</span><span data-lang="en">Mr. Supply Chain® is a trademark registered with the Mexican Institute of Industrial Property (IMPI) and is used exclusively in Mexico. It is not affiliated with brands, people or companies using similar names in other countries.</span><span data-lang="pt">Mr. Supply Chain® é uma marca registrada no Instituto Mexicano da Propriedade Industrial (IMPI) e é usada exclusivamente nos Estados Unidos Mexicanos. Não é afiliada nem tem relação com marcas, pessoas ou empresas que usem nomes semelhantes em outros países.</span></p><p class="nx-pv"><span data-lang="es">Este sitio usa el LinkedIn Insight Tag (cookies y un identificador seudónimo) para medir visitas y mostrar anuncios relevantes en LinkedIn. Puedes bloquear cookies de terceros en tu navegador o ajustar tus preferencias de anuncios en LinkedIn. Más información en el <a href="/privacy.html">aviso de privacidad</a>. <a href="/es/legal-notice/">Aviso legal</a>.</span><span data-lang="en">This site uses the LinkedIn Insight Tag (cookies and a pseudonymous identifier) to measure visits and show relevant ads on LinkedIn. You can block third-party cookies in your browser or adjust your ad preferences on LinkedIn. More in the <a href="/privacy.html">privacy notice</a>. <a href="/legal-notice/">Legal notice</a>.</span><span data-lang="pt">Este site usa o LinkedIn Insight Tag (cookies e um identificador pseudônimo) para medir visitas e mostrar anúncios relevantes no LinkedIn. Você pode bloquear cookies de terceiros no navegador ou ajustar suas preferências de anúncios no LinkedIn. Mais informações no <a href="/privacy.html">aviso de privacidade</a>. <a href="/legal-notice/">Aviso legal</a>.</span></p></div></footer>
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "83d3c28484e44c21b9d87b1a9228f95c"}}'></script>
</body>
</html>
'''


def og():
    from PIL import Image, ImageDraw, ImageFont
    W, H = 1200, 630
    def font(name, size):
        for p in (f'/usr/share/fonts/truetype/dejavu/{name}.ttf', f'/usr/share/fonts/dejavu/{name}.ttf'):
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
        return ImageFont.load_default()
    im = Image.new('RGB', (W, H), '#0b1f47')
    src = os.path.join(AQUI, 'hero-full.jpg')
    if os.path.exists(src):
        h = Image.open(src).convert('RGB')
        h = h.resize((int(h.size[0] * H / h.size[1]), H))
        im.paste(h, (W - h.size[0] + 160, 0))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(ov).rectangle([0, 0, 640, H], fill=(11, 31, 71, 225))
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    d = ImageDraw.Draw(im)
    d.rectangle([60, 60, 400, 96], fill='#a83246')
    d.text((74, 66), 'ESPECIAL · 16 DIC 2026', font=font('DejaVuSans-Bold', 22), fill='#ffffff')
    f1 = font('DejaVuSerif-Bold', 46)
    y = 128
    for line in ['Cumbre del G20', 'en Miami: lo que deja', 'a supply chain', 'en Latinoamérica']:
        d.text((60, y), line, font=f1, fill='#ffffff'); y += 58
    d.text((60, y + 16), 'Simbología · Acuerdos · México y LATAM', font=font('DejaVuSans', 22), fill='#9fc0ff')
    d.text((60, y + 46), 'Impactos · Recomendaciones para SCM', font=font('DejaVuSans', 22), fill='#9fc0ff')
    d.text((60, 566), 'Mr. Supply Chain® México · Noticias', font=font('DejaVuSans-Bold', 20), fill='#ffffff')
    im.quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(os.path.join(AQUI, 'og.png'), optimize=True)


if __name__ == '__main__':
    if ACTUALIZACIONES:
        ACTUALIZADO = max([ACTUALIZADO] + [a['t'] for a in ACTUALIZACIONES])
    with open(os.path.join(AQUI, 'index.html'), 'w', encoding='utf-8') as fh:
        fh.write(pagina())
    og()
    print('ok', URL)
