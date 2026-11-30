"""Fabrique docs/REPORT.pdf (anglais) et docs/REPORT.fr.pdf (français) à partir des .md (besoin : pip install markdown ; Node + Playwright).
Usage : python3 docs/make_pdf.py
"""
import json, os, re, subprocess
import markdown

ICI = os.path.dirname(os.path.abspath(__file__))
CSS = """
@page { size: A4; margin: 16mm 15mm; }
body { font-family: 'DejaVu Sans', Arial, sans-serif; font-size: 10pt; color: #1f1f1f; line-height: 1.45; }
h1 { font-size: 20pt; margin: 0 0 4px; color: #1f1f1f; }
h1 + p { color: #6b6b6b; margin-top: 0; }
h2 { font-size: 13.5pt; margin: 20px 0 8px; padding-bottom: 3px; border-bottom: 2px solid #008a17; break-after: avoid; }
h3 { font-size: 11pt; margin: 14px 0 6px; break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 8px 0 12px; font-size: 8.6pt; break-inside: avoid; }
th { background: #f2f5f2; text-align: left; font-weight: 600; }
td { white-space: nowrap; } td:nth-child(2), td:first-child { white-space: normal; }
th, td { border: 1px solid #dcdcdc; padding: 4px 6px; vertical-align: top; }
img { width: 88%; display: block; margin: 8px auto; break-inside: avoid; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 8.6pt; background: #f3f3f3; padding: 0 3px; border-radius: 3px; }
pre { background: #f3f3f3; padding: 8px 10px; border-radius: 4px; break-inside: avoid; white-space: pre-wrap; }
pre code { background: none; padding: 0; }
td.mieux { color: #0b6b2b; font-weight: 700; } td.pire { color: #b3261e; font-weight: 700; }
ul { padding-left: 18px; } li { margin: 3px 0; }
"""


# === [couleurs des tableaux] ===
# Dans chaque ligne (ou chaque colonne pour le tableau des versions), le meilleur chiffre en vert foncé, le pire en
# rouge, le reste en noir. Seules les cellules qui ne contiennent qu'un chiffre sont comparées.
NOMBRE = r"[+-]?\d+(?:[.,]\d+)?"
FORMES = [  # (motif de cellule entière, sens : -1 = plus petit = mieux, +1 = plus grand = mieux)
    (re.compile(rf"^(\d+)/(\d+)$"), +1),                                  # 14/14
    (re.compile(rf"^\$?({NOMBRE})\s*\$?(?:\s*\(\s*{NOMBRE}\s*%\s*\))?$"), -1),  # $0.171, 0,171 $, $4.08 (-44 %)
    (re.compile(rf"^({NOMBRE})\s*%$"), -1),                               # +8 %
]
MOINS_EST_MIEUX = re.compile(r"read in full|lu en entier", re.I)
SANS_COULEUR = re.compile(r"^(conv\.?|version)$", re.I)


def valeur(texte):
    t = re.sub(r"<[^>]+>", "", texte).replace("&nbsp;", " ").strip()
    for motif, sens in FORMES:
        m = motif.match(t)
        if m:
            if sens == +1 and m.lastindex == 2:
                return int(m.group(1)) / max(int(m.group(2)), 1), sens
            return float(m.group(1).replace(",", ".")), sens
    return None


def colorer_groupe(cellules, inverser=False):
    """cellules : liste de (index, html). Retourne {index: classe}."""
    vals = [(i, valeur(h)) for i, h in cellules]
    vals = [(i, v[0], -v[1] if inverser else v[1]) for i, v in vals if v]
    if len(vals) < 2 or len({s for _, _, s in vals}) != 1:
        return {}
    sens = vals[0][2]
    nums = [v for _, v, _ in vals]
    if max(nums) == min(nums):
        return {}
    meilleur, pire = (max(nums), min(nums)) if sens > 0 else (min(nums), max(nums))
    return {i: ("mieux" if v == meilleur else "pire" if v == pire else "") for i, v, _ in vals}


def colorer(html):
    def table(m):
        t = m.group(0)
        entetes = [re.sub(r"<[^>]+>", "", h).strip() for h in re.findall(r"<th[^>]*>(.*?)</th>", t, re.S)]
        lignes = re.findall(r"<tr>(.*?)</tr>", t, re.S)[1:]
        cases = [re.findall(r"<td[^>]*>(.*?)</td>", l, re.S) for l in lignes]
        classes = {}
        if entetes and entetes[0].lower() == "version":  # une version par ligne : comparer par colonne
            for c in range(1, len(entetes)):
                if SANS_COULEUR.match(entetes[c]):
                    continue
                for r, k in colorer_groupe([(r, l[c]) for r, l in enumerate(cases) if c < len(l)]).items():
                    classes[(r, c)] = k
        else:  # une mesure par ligne : comparer dans la ligne
            for r, l in enumerate(cases):
                inv = bool(MOINS_EST_MIEUX.search(re.sub(r"<[^>]+>", "", l[0]))) if l else False
                for c, k in colorer_groupe(list(enumerate(l))[1:], inverser=inv).items():
                    classes[(r, c)] = k
        n = iter(range(10 ** 6))
        def ligne(ml):
            r = next(n)
            c = iter(range(1000))
            return re.sub(r"<td([^>]*)>", lambda mc: (lambda k: f'<td{mc.group(1)} class="{k}">' if k else mc.group(0))(
                classes.get((r, next(c)), "")), ml.group(0))
        tete, corps = t.split("<tbody>", 1) if "<tbody>" in t else ("", t)
        corps = re.sub(r"<tr>.*?</tr>", ligne, corps, flags=re.S)
        return tete + "<tbody>" + corps if tete else corps
    return re.sub(r"<table>.*?</table>", table, html, flags=re.S)


def faire(nom, langue):
    texte = open(os.path.join(ICI, nom + ".md"), encoding="utf-8").read()
    corps = colorer(markdown.markdown(texte, extensions=["tables", "fenced_code"]))
    html = f"<!doctype html><html lang='{langue}'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{corps}</body></html>"
    chemin_html = os.path.join(ICI, "_rapport.html")
    open(chemin_html, "w", encoding="utf-8").write(html)
    pied = ("<div style='font-size:7pt;color:#888;width:100%;text-align:center'>Seshat - "
            "<span class='pageNumber'></span>/<span class='totalPages'></span></div>")
    js = f"""const {{ chromium }} = require('playwright');
(async () => {{
  const nav = await chromium.launch();
  const page = await nav.newPage();
  await page.goto({json.dumps("file://" + chemin_html)}, {{ waitUntil: 'networkidle' }});
  await page.pdf({{ path: {json.dumps(os.path.join(ICI, nom + ".pdf"))}, format: 'A4', printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: {json.dumps(pied)},
    margin: {{ top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' }} }});
  await nav.close();
}})();"""
    subprocess.run(["node", "-e", js], check=True)
    os.remove(chemin_html)


def main():
    faire("REPORT", "en")
    faire("REPORT.fr", "fr")


if __name__ == "__main__":
    main()
