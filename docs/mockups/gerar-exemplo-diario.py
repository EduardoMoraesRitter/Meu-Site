import json, re, sys, collections, html, datetime
S = sys.argv[1]; OUT = sys.argv[2]
cal = json.load(open(S + "/gh-contrib.json", encoding="utf8"))["data"]["user"]["contributionsCollection"]["contributionCalendar"]
pub = json.load(open(S + "/gh-pub.json", encoding="utf8"))["items"]
import os
_BL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bloqueio.local.txt")
_WORDS = [w.strip() for w in open(_BL, encoding="utf8") if w.strip() and not w.startswith("#")] if os.path.exists(_BL) else []
BLOCK = re.compile("(?i)" + "|".join(_WORDS + [r"^docs\(cv\)"]))
SCOPES = {"farol4": "Farol 4 (arquivo por QR colorido)", "gecx": "Demo GECX", "readme": "Site", "site": "Site"}
NAMES = {"eduardomoraesritter.github.io": "Site / POCs", "tpyo-mcp": "Tpyo MCP (transcrição de reuniões)", "ragas-lab": "Lab RAG"}
def kind(m):
    if re.match(r"(?i)feat", m): return ("novo", "#3fb950")
    if re.match(r"(?i)fix", m): return ("conserto", "#d29922")
    if re.match(r"(?i)\d+\.\d+", m): return ("versão", "#a371f7")
    if re.match(r"(?i)(docs|readme|plano|pesquisa)", m): return ("nota", "#8b949e")
    return ("trabalho", "#58a6ff")
def clean(m):
    m = re.sub(r"^(feat|fix|docs|chore|refactor)(\([^)]*\))?:\s*", "", m, flags=re.I)
    return m[:1].upper() + m[1:]
kept, cut = [], 0
for it in pub:
    m = it["commit"]["message"].split("\n")[0]
    if BLOCK.search(m): cut += 1; continue
    if m.startswith("Merge "): continue
    repo = it["repository"]["name"]
    sc = re.match(r"^\w+\(([^)]+)\)", m)
    if repo == "eduardomoraesritter.github.io":
        scope = (sc.group(1) if sc else "").lower()
        repo = SCOPES.get(scope, "Site") if not m.lower().startswith("lab rag") else "Lab RAG"
    kept.append((it["commit"]["committer"]["date"][:10], repo, m))
by = collections.defaultdict(list)
for d, r, m in kept: by[d].append((r, m))
dec = [k for k in kept if k[0].startswith("2026-12")]
nov = [k for k in kept if k[0].startswith("2026-11")]
weeks = cal["weeks"]
def lvl(c):
    return 0 if c == 0 else 1 if c < 10 else 2 if c < 30 else 3 if c < 80 else 4
COL = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"]
cells = ""
for wi, w in enumerate(weeks):
    for d in w["contributionDays"]:
        wd = datetime.date.fromisoformat(d["date"]).weekday(); y = (wd + 1) % 7
        cells += f'<rect x="{wi*13}" y="{y*13}" width="10" height="10" rx="2" fill="{COL[lvl(d["contributionCount"])]}"><title>{d["date"]}: {d["contributionCount"]}</title></rect>'
svg = f'<svg viewBox="0 0 {len(weeks)*13} 91" width="100%" role="img" aria-label="Contribuições no GitHub">{cells}</svg>'
days_html = ""
for day in sorted(by, reverse=True)[:12]:
    dt = datetime.date.fromisoformat(day)
    items = "".join(
        f'<li><span class="tag" style="border-color:{kind(m)[1]};color:{kind(m)[1]}">{kind(m)[0]}</span> '
        f'<span class="repo">{html.escape(NAMES.get(r, r))}</span> {html.escape(clean(m))}</li>'
        for r, m in by[day][:8])
    more = f'<li class="more">+ {len(by[day])-8} commits</li>' if len(by[day]) > 8 else ""
    days_html += f'<h3>{dt.strftime("%d/%m/%Y")} <small>{len(by[day])} commits</small></h3><ul>{items}{more}</ul>'
page = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Exemplo — Diário de commits</title><style>
body{{background:#0d1117;color:#c9d1d9;font:15px/1.55 system-ui,Segoe UI,Roboto,sans-serif;max-width:860px;margin:0 auto;padding:24px}}
h1{{font-size:26px;margin:0 0 4px}} h2{{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#8b949e;margin:32px 0 10px;border-bottom:1px solid #30363d;padding-bottom:6px}}
h3{{font-size:16px;margin:22px 0 6px;color:#e6edf3}} h3 small{{color:#8b949e;font-weight:400;font-size:13px}}
ul{{list-style:none;padding:0;margin:0}} li{{padding:4px 0;border-bottom:1px dashed #21262d}} .more{{color:#8b949e}}
.tag{{display:inline-block;font-size:11px;border:1px solid;border-radius:10px;padding:0 7px;margin-right:6px}}
.repo{{color:#58a6ff;font-weight:600;margin-right:4px}} .stats{{display:flex;gap:18px;flex-wrap:wrap;color:#8b949e}} .stats b{{color:#e6edf3;font-size:20px;display:block}}
.note{{background:#161b22;border:1px solid #30363d;border-radius:8px;padding:12px 14px;color:#8b949e;font-size:13px;margin-top:28px}}
</style></head><body>
<p style="color:#d29922;font-size:13px">EXEMPLO com dados reais do GitHub (consulta de 17/12/2026). Ainda não está no site.</p>
<h1>Diário</h1><p style="color:#8b949e;margin-top:0">O que eu construí, dia a dia, nos repositórios públicos.</p>
<h2>Atividade no último ano</h2>{svg}
<p style="color:#8b949e;font-size:13px">{cal["totalContributions"]:,} contribuições no último ano (inclui repositórios privados, só como número)</p>
<div class="stats"><div><b>{len(dec)}</b>commits públicos em dezembro</div><div><b>{len(nov)}</b>em novembro</div><div><b>{len(set(r for _, r, _ in kept))}</b>projetos públicos</div></div>
<h2>Últimos dias</h2>{days_html}
<div class="note">Filtro aplicado: só repositórios públicos; tirados {cut} commits do emprego atual e do currículo. Repositórios privados (Obsidian, bots, etc.) não aparecem.</div>
</body></html>'''
open(OUT, "w", encoding="utf8").write(page)
print("kept", len(kept), "cut", cut, "dec", len(dec), "nov", len(nov))
