# Remplace l'ancien logo Nysa (la fleur à six pétales) par le nouveau
# (pupille de télescope, moitié lisse, moitié en pixels) dans tous les
# fichiers .html et .js du dossier courant et de ses sous-dossiers.
# Les couleurs de chaque page sont conservées.
# Usage, à la racine du dépôt :  python3 remplacer_logo.py
import os, re, urllib.parse

INNER = '<path d="M24 4A20 20 0 0 0 24 44V32.5A8.5 8.5 0 0 1 24 15.5Z"/><rect x="24.4" y="4.4" width="3.2" height="3.2"/><rect x="24.4" y="8.4" width="3.2" height="3.2"/><rect x="24.4" y="12.4" width="3.2" height="3.2"/><rect x="24.4" y="32.4" width="3.2" height="3.2"/><rect x="24.4" y="36.4" width="3.2" height="3.2"/><rect x="24.4" y="40.4" width="3.2" height="3.2"/><rect x="28.4" y="4.4" width="3.2" height="3.2"/><rect x="28.4" y="8.4" width="3.2" height="3.2"/><rect x="28.4" y="12.4" width="3.2" height="3.2"/><rect x="28.4" y="32.4" width="3.2" height="3.2"/><rect x="28.4" y="36.4" width="3.2" height="3.2"/><rect x="28.4" y="40.4" width="3.2" height="3.2"/><rect x="32.4" y="8.4" width="3.2" height="3.2"/><rect x="32.4" y="12.4" width="3.2" height="3.2"/><rect x="32.4" y="16.4" width="3.2" height="3.2"/><rect x="32.4" y="20.4" width="3.2" height="3.2"/><rect x="32.4" y="24.4" width="3.2" height="3.2"/><rect x="32.4" y="28.4" width="3.2" height="3.2"/><rect x="32.4" y="32.4" width="3.2" height="3.2"/><rect x="32.4" y="36.4" width="3.2" height="3.2"/><rect x="36.4" y="8.4" width="3.2" height="3.2"/><rect x="36.4" y="12.4" width="3.2" height="3.2"/><rect x="36.4" y="16.4" width="3.2" height="3.2"/><rect x="36.4" y="20.4" width="3.2" height="3.2"/><rect x="36.4" y="24.4" width="3.2" height="3.2"/><rect x="36.4" y="28.4" width="3.2" height="3.2"/><rect x="36.4" y="32.4" width="3.2" height="3.2"/><rect x="36.4" y="36.4" width="3.2" height="3.2"/><rect x="40.4" y="16.4" width="3.2" height="3.2"/><rect x="40.4" y="20.4" width="3.2" height="3.2"/><rect x="40.4" y="24.4" width="3.2" height="3.2"/><rect x="40.4" y="28.4" width="3.2" height="3.2"/>'

# logo dessiné dans la page : <svg viewBox="0 0 48 48" ...> + 7 cercles
RE_SVG = re.compile(r'<svg viewBox="0 0 48 48"([^>]*)>((?:<circle[^>]*/>){7})</svg>')
# icône d'onglet encodée dans une URL data:
RE_FAV = re.compile(r'data:image/svg\+xml,%3Csvg[^"\']*?cx%3D%2232\.92[^"\']*?%3C/svg%3E')

def couleur_svg(cercles):
    m = re.search(r'stroke="([^"]+)"', cercles)
    return m.group(1) if m else "currentColor"

def nouveau_svg(m):
    return '<svg viewBox="0 0 48 48"%s><g fill="%s">%s</g></svg>' % (m.group(1), couleur_svg(m.group(2)), INNER)

def nouveau_fav(m):
    brut = urllib.parse.unquote(m.group(0)[len("data:image/svg+xml,"):])
    c = re.search(r'stroke="([^"]+)"', brut)
    col = c.group(1) if c else "#14213D"
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="%s">%s</svg>' % (col, INNER)
    return "data:image/svg+xml," + urllib.parse.quote(svg, safe="/ ").replace(" ", "%20")

total = 0
for racine, dossiers, fichiers in os.walk("."):
    dossiers[:] = [d for d in dossiers if d not in (".git", "node_modules", "vendor")]
    for f in fichiers:
        if not f.endswith((".html", ".js")):
            continue
        chemin = os.path.join(racine, f)
        try:
            texte = open(chemin, encoding="utf-8").read()
        except UnicodeDecodeError:
            continue
        neuf, n1 = RE_SVG.subn(nouveau_svg, texte)
        neuf, n2 = RE_FAV.subn(nouveau_fav, neuf)
        neuf = neuf.replace("logo Nysa : la fleur à six pétales", "logo Nysa : pupille de télescope, moitié en pixels")
        if neuf != texte:
            open(chemin, "w", encoding="utf-8").write(neuf)
            total += 1
            print("%-34s logo : %d   icône d'onglet : %d" % (chemin, n1, n2))
print("Fichiers modifiés :", total)
