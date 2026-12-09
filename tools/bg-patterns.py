"""Generate page background patterns (light + dark) and the picker CSS."""
import math, random
from urllib.parse import quote

THEMES = {
    'light': dict(S='#7fb4de', F='#b9dbf3', A='#5b9bd0'),
    'dark': dict(S='#3a6f9f', F='#1a4470', A='#7aa8d8'),
}

def enc(svg):
    return 'url("data:image/svg+xml,' + quote(svg, safe=" =:/',.-()") + '")'

# ---------- real contour map: marching squares on a periodic field ----------
def topo_paths(W=260, N=52):
    terms = [(1, 0, 0.3, 1.0), (0, 1, 1.1, 1.0), (1, 1, 2.0, 0.7), (1, -1, 0.5, 0.6), (2, 1, 1.7, 0.35), (1, 2, 4.0, 0.3)]
    def f(i, j):
        x, y = i / N, j / N
        return sum(a * math.sin(2 * math.pi * (kx * x + ky * y) + p) for kx, ky, p, a in terms)
    val = [[f(i, j) for j in range(N + 1)] for i in range(N + 1)]
    c = W / N
    paths = []
    for L in [-2.1, -1.5, -0.9, -0.3, 0.3, 0.9, 1.5, 2.1]:
        segs = []
        for i in range(N):
            for j in range(N):
                pts = []
                corners = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                for k in range(4):
                    (x0, y0), (x1, y1) = corners[k], corners[(k + 1) % 4]
                    v0, v1 = val[x0][y0], val[x1][y1]
                    if (v0 < L) != (v1 < L):
                        t = (L - v0) / (v1 - v0)
                        pts.append(((x0 + t * (x1 - x0)) * c, (y0 + t * (y1 - y0)) * c))
                if len(pts) == 2:
                    segs.append(tuple(pts))
                elif len(pts) == 4:
                    segs.append((pts[0], pts[1])); segs.append((pts[2], pts[3]))
        # join segments into polylines
        key = lambda p: (round(p[0], 2), round(p[1], 2))
        adj = {}
        for s in segs:
            for a, b in ((s[0], s[1]), (s[1], s[0])):
                adj.setdefault(key(a), []).append(b)
        used = set()
        def sid(a, b): return tuple(sorted((key(a), key(b))))
        for s in segs:
            if sid(*s) in used: continue
            used.add(sid(*s))
            line = [s[0], s[1]]
            for end in (1, 0):
                while True:
                    tip = line[-1] if end else line[0]
                    nxt = None
                    for b in adj.get(key(tip), []):
                        if sid(tip, b) not in used: nxt = b; break
                    if nxt is None: break
                    used.add(sid(tip, nxt))
                    if end: line.append(nxt)
                    else: line.insert(0, nxt)
            line = line[::2] + ([line[-1]] if len(line) % 2 == 0 else [])  # thin points
            if len(line) < 2: continue
            d = 'M' + ' '.join(f'{p[0]:.0f} {p[1]:.0f}' for p in line)
            paths.append((d, abs(L) > 1.8))
    return paths

TOPO = topo_paths()

def pat(name, t):
    S, F, A = t['S'], t['F'], t['A']
    if name == 'routes':
        return 360, 360, f"<g fill='none' stroke='{S}' stroke-width='1.4'><path d='M0 64h96v72h84v-52h180M44 360V244h116v-62h92v84h108M214 0v40h-74v62H48v-38H0M270 360v-46h90'/><path d='M250 128l38-38h52v64l-36 32z' fill='{F}' fill-opacity='.45'/><path d='M20 196l26-26h40v46l-24 22z'/></g><g fill='{A}'><circle cx='96' cy='64' r='3'/><circle cx='180' cy='136' r='3'/><circle cx='160' cy='244' r='3'/><circle cx='252' cy='266' r='3'/></g>"
    if name == 'topo':
        body = ''.join(f"<path d='{d}' stroke-width='{1.5 if hi else 1}'/>" for d, hi in TOPO)
        return 260, 260, f"<g fill='none' stroke='{S}' stroke-linejoin='round'>{body}</g>"
    if name == 'highway':
        return 320, 320, (f"<g fill='none' stroke-linecap='round'>"
            f"<path d='M-10 96 C80 96 120 60 200 60 S330 100 330 100' stroke='{F}' stroke-width='14'/>"
            f"<path d='M-10 96 C80 96 120 60 200 60 S330 100 330 100' stroke='{S}' stroke-width='1.2' stroke-dasharray='8 8'/>"
            f"<path d='M120 -10 C120 90 150 160 150 220 S130 330 130 330' stroke='{F}' stroke-width='14'/>"
            f"<path d='M120 -10 C120 90 150 160 150 220 S130 330 130 330' stroke='{S}' stroke-width='1.2' stroke-dasharray='8 8'/>"
            f"<path d='M-10 250 H330' stroke='{F}' stroke-width='9'/><path d='M-10 250 H330' stroke='{S}' stroke-width='1' stroke-dasharray='5 7'/>"
            f"<circle cx='250' cy='190' r='26' stroke='{S}' stroke-width='1.2'/><path d='M250 164 V100 M276 190 H330' stroke='{S}' stroke-width='1.2'/></g>"
            f"<g fill='{A}'><circle cx='134' cy='79' r='3.5'/><circle cx='150' cy='250' r='3.5'/></g>")
    if name == 'blueprint':
        minor = ''.join(f"M{x} 0V96M0 {x}H96" for x in (16, 32, 64, 80))
        return 96, 96, (f"<path d='{minor}' stroke='{S}' stroke-width='.5' stroke-opacity='.55' fill='none'/>"
                        f"<path d='M48 0V96M0 48H96M0 0H96M0 0V96' stroke='{S}' stroke-width='1.1' fill='none'/>"
                        f"<path d='M44 48h8M48 44v8' stroke='{A}' stroke-width='1.4'/>")
    if name == 'hex':
        return 56, 98, (f"<path d='M28 66 0 50V18L28 2l28 16v32zM28 66v32M0 98v-16M56 98v-16M0 0' fill='none' stroke='{S}' stroke-width='1.1'/>"
                        f"<path d='M28 18 14 26v16l14 8 14-8V26z' fill='{F}' fill-opacity='.35'/>")
    if name == 'iso':
        # isometric cubes, like stacked containers
        return 60, 104, (f"<g stroke='{S}' stroke-width='1' stroke-linejoin='round'>"
                         f"<path d='M30 0 60 17 30 35 0 17z' fill='{F}' fill-opacity='.5'/><path d='M0 17v35l30 17V35z' fill='{F}' fill-opacity='.18'/><path d='M60 17v35L30 69V35z' fill='none'/>"
                         f"<path d='M0 52 30 69v35M60 52 30 69M0 87l30 17 30-17M0 52v35M60 52v35' fill='none'/></g>")
    if name == 'waves':
        lines = ''.join(f"<path d='M0 {y} C30 {y-10} 50 {y-10} 80 {y} S130 {y+10} 160 {y}' />" for y in (14, 34, 54, 74))
        return 160, 80, f"<g fill='none' stroke='{S}' stroke-width='1.2' stroke-linecap='round'>{lines}</g>"
    if name == 'tread':
        return 64, 48, (f"<g fill='{F}' fill-opacity='.55' stroke='{S}' stroke-width='1'>"
                        f"<path d='M4 4 L28 20 L4 36 L4 28 L16 20 L4 12z'/><path d='M60 4 L36 20 L60 36 L60 28 L48 20 L60 12z'/></g>"
                        f"<path d='M32 0V48' stroke='{S}' stroke-width='1' stroke-dasharray='3 5'/>")
    if name == 'network':
        nodes = [(20, 30), (90, 20), (150, 60), (60, 90), (120, 120), (30, 150), (100, 170), (170, 160)]
        edges = [(0, 1), (1, 2), (0, 3), (3, 4), (2, 4), (3, 5), (5, 6), (4, 6), (4, 7), (6, 7)]
        e = ''.join(f"M{nodes[a][0]} {nodes[a][1]}L{nodes[b][0]} {nodes[b][1]}" for a, b in edges)
        n = ''.join(f"<circle cx='{x}' cy='{y}' r='{4 if k % 3 == 0 else 2.6}'/>" for k, (x, y) in enumerate(nodes))
        return 190, 190, f"<path d='{e}' stroke='{S}' stroke-width='1' fill='none'/><g fill='{A}'>{n}</g><g fill='none' stroke='{S}'><circle cx='20' cy='30' r='9'/><circle cx='120' cy='120' r='9'/></g>"
    if name == 'stars':
        rnd = random.Random(7); out = ''
        for _ in range(85):
            x, y, r = rnd.uniform(4, 216), rnd.uniform(4, 216), rnd.choice([0.9, 1.0, 1.3, 1.3, 1.8, 2.2])
            out += f"<circle cx='{x:.0f}' cy='{y:.0f}' r='{r}'/>"
        sp = ''.join(f"<path d='M{x} {y-6}V{y+6}M{x-6} {y}H{x+6}' />" for x, y in ((60, 50), (170, 140), (110, 200), (190, 30), (24, 160)))
        return 220, 220, f"<g fill='{A}'>{out}</g><g stroke='{A}' stroke-width='1.2' stroke-linecap='round'>{sp}</g>"
    if name == 'pins':
        pin = lambda x, y: f"<path d='M{x} {y}c-6-8-10-12-10-17a10 10 0 0 1 20 0c0 5-4 9-10 17z' fill='{F}' fill-opacity='.6' stroke='{S}' stroke-width='1.1'/><circle cx='{x}' cy='{y-17}' r='3.2' fill='{A}'/>"
        return 200, 200, (f"<path d='M40 70 C90 120 120 40 170 90 S190 170 120 180 S40 170 40 150' fill='none' stroke='{S}' stroke-width='1.3' stroke-dasharray='2 7' stroke-linecap='round'/>"
                          + pin(40, 70) + pin(170, 90) + pin(120, 180))
    if name == 'dots':
        rows = ''.join(f"<circle cx='{x}' cy='{y}' r='{r}'/>" for x, y, r in ((6, 6, 1.9), (18, 18, 1.2), (30, 6, 1.9), (6, 30, 1.9), (30, 30, 1.9)))
        return 24, 24, f"<g fill='{S}'><circle cx='6' cy='6' r='1.8'/><circle cx='18' cy='18' r='1.8'/></g>"
    raise KeyError(name)

PATTERNS = ['routes', 'highway', 'topo', 'blueprint', 'hex', 'iso', 'waves', 'tread', 'network', 'stars', 'pins', 'dots']
LABELS = {'routes': 'Routes', 'highway': 'Highways', 'topo': 'Contours', 'blueprint': 'Blueprint', 'hex': 'Hexagons', 'iso': 'Containers',
          'waves': 'Waves', 'tread': 'Tire tread', 'network': 'Network', 'stars': 'Night sky', 'pins': 'Map pins', 'dots': 'Dots',
          'aurora': 'Aurora', 'plain': 'Plain'}
PREVIEW = {'routes': 150, 'highway': 140, 'topo': 150, 'blueprint': 60, 'hex': 28, 'iso': 30, 'waves': 90, 'tread': 32, 'network': 110, 'stars': 110, 'pins': 90, 'dots': 14}

def vars_for(t):
    out = []
    for p in PATTERNS:
        w, h, body = pat(p, THEMES[t])
        svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'>{body}</svg>"
        out.append(f"  --pat-{p}: {enc(svg)};")
    return '\n'.join(out)

aurora = ("radial-gradient(60% 55% at 0% 12%, color-mix(in srgb, var(--primary) 34%, transparent), transparent 70%), "
          "radial-gradient(50% 60% at 100% 30%, color-mix(in srgb, #2bb3a3 30%, transparent), transparent 70%), "
          "radial-gradient(55% 50% at 6% 92%, color-mix(in srgb, #7a5cd6 24%, transparent), transparent 70%), "
          "radial-gradient(45% 50% at 96% 96%, color-mix(in srgb, var(--primary) 26%, transparent), transparent 70%)")

mask = "linear-gradient(90deg, #000 0%, rgba(0,0,0,.6) 16%, rgba(0,0,0,.14) 36%, rgba(0,0,0,.14) 64%, rgba(0,0,0,.6) 84%, #000 100%)"

css_bg = f"""/* Page background: soft gradient plus a pattern at both edges, quiet in the middle where content sits.
   Pattern is a per-device choice (Profile > Preferences > Background), set as data-bg on <html>.
   Generated line art only (no images). "grid" and "topo" values from earlier versions still work. */
:root {{
{vars_for('light')}
  --pat-aurora: {aurora};
  --pat: var(--pat-routes);
}}
:root[data-theme="dark"] {{
{vars_for('dark')}
}}
""" + ''.join(f':root[data-bg="{p}"] {{ --pat: var(--pat-{p}); }}\n' for p in PATTERNS if p != 'routes') + \
""":root[data-bg="grid"] { --pat: var(--pat-blueprint); }
:root[data-bg="aurora"] { --pat: var(--pat-aurora); }
:root[data-bg="plain"] { --pat: none; }
body { background: var(--bg-grad) var(--bg) fixed; }
body::before {
  content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  opacity: var(--bg-pattern-opacity);
  background-color: transparent;
  background-image: var(--pat);
""" + f"""  -webkit-mask-image: {mask};
  mask-image: {mask};
}}
:root[data-bg="aurora"] body::before {{ opacity: 1; -webkit-mask-image: none; mask-image: none; }}
:root[data-theme="dark"][data-bg="aurora"] body::before {{ opacity: .8; }}
"""

css_picker = """/* Background picker */
.bg-picker { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: var(--sp-3); width: 100%; max-width: 560px; }
.bg-opt { position: relative; display: grid; justify-items: center; gap: 6px; font-size: var(--fs-xs); color: var(--text-2); cursor: pointer; text-align: center; }
.bg-opt input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.bg-opt__sw { width: 100%; aspect-ratio: 16 / 10; border-radius: 10px; background: var(--bg-grad) var(--bg); position: relative; overflow: hidden; box-shadow: 0 0 0 1px var(--border-strong); transition: box-shadow .15s, transform .15s; }
.bg-opt__sw::after { content: ""; position: absolute; inset: 0; background-image: var(--p); background-size: var(--ps, auto); background-position: center; opacity: .9; }
.bg-opt:hover .bg-opt__sw { transform: translateY(-1px); box-shadow: 0 0 0 1px var(--primary), var(--shadow-sm, 0 1px 2px rgba(0,0,0,.08)); }
""" + ''.join(f'.bg-opt__sw[data-p="{p}"] {{ --p: var(--pat-{p}); --ps: {PREVIEW[p]}px; }}\n' for p in PATTERNS) + \
""".bg-opt__sw[data-p="aurora"] { --p: var(--pat-aurora); --ps: cover; }
.bg-opt__sw[data-p="aurora"]::after { opacity: 1; }
.bg-opt__sw[data-p="plain"] { --p: none; }
.bg-opt input:checked + .bg-opt__sw { box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--primary); }
.bg-opt input:focus-visible + .bg-opt__sw { outline: 2px solid var(--focus); outline-offset: 4px; }
.bg-opt input:checked ~ span:last-child { color: var(--text); font-weight: 600; }
@media (max-width: 760px) { .bg-picker { grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: none; } }

"""

import os; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); p = os.path.join(ROOT, 'styles.css'); s = open(p).read()
a = s.index('/* Page background: soft gradient'); b = s.index('@media (max-width: 760px) { body::before')
s = s[:a] + css_bg + s[b:]
a = s.index('/* Background picker */'); b = s.index('/* Daily drill card')
s = s[:a] + css_picker + s[b:]
open(p, 'w').write(s)

order = ['routes', 'highway', 'topo', 'blueprint', 'hex', 'iso', 'waves', 'tread', 'network', 'stars', 'pins', 'aurora', 'dots', 'plain']
js = 'const BACKGROUNDS = [' + ', '.join(f"['{k}', '{LABELS[k]}']" for k in order) + '];'
p = os.path.join(ROOT, 'src/05n-profile.js'); s = open(p).read()
i = s.index('const BACKGROUNDS = ['); j = s.index('\n', i)
s = s[:i] + js + s[j:]
# keep old 'grid' choice valid (mapped to Blueprint in CSS)
s = s.replace("if (state.bg && BACKGROUNDS.some(([v]) => v === state.bg))", "if (state.bg && (state.bg === 'grid' || BACKGROUNDS.some(([v]) => v === state.bg)))")
s = s.replace("(state.bg || 'routes') === v ? 'checked' : ''", "((state.bg === 'grid' ? 'blueprint' : state.bg) || 'routes') === v ? 'checked' : ''")
open(p, 'w').write(s)
print('ok', len(css_bg), 'bytes of background CSS; topo paths', len(TOPO))
