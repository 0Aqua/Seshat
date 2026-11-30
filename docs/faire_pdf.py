"""Fabrique docs/RAPPORT.pdf (anglais) et docs/RAPPORT_FR.pdf (français) à partir des .md (besoin : pip install markdown ; Node + Playwright).
Usage : python3 docs/faire_pdf.py
"""
import json, os, subprocess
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
ul { padding-left: 18px; } li { margin: 3px 0; }
"""


def faire(nom, langue):
    texte = open(os.path.join(ICI, nom + ".md"), encoding="utf-8").read()
    corps = markdown.markdown(texte, extensions=["tables", "fenced_code"])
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
    faire("RAPPORT", "en")
    faire("RAPPORT_FR", "fr")


if __name__ == "__main__":
    main()
