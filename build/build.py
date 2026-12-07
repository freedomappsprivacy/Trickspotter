import re,os,shutil,datetime
BASE="https://trickspotter.org"
BRAND="Trickspotter"
REPO="https://github.com/freedomappsprivacy/trickspotter"
CREDIT={"en":"An initiative by the team of Farel Jasin Abba","nl":"Een initiatief van het team van Farel Jasin Abba","de":"Eine Initiative des Teams von Farel Jasin Abba","fr":"Une initiative de l'équipe de Farel Jasin Abba","es":"Una iniciativa del equipo de Farel Jasin Abba"}
OSRC={"en":"Open source on","nl":"Open source op","de":"Open Source auf","fr":"Open source sur","es":"Código abierto en"}
GH=f'<a href="{REPO}/issues" rel="noopener">GitHub</a>'
LANGS=["en","nl","de","fr","es"]
PAGES=["index","kids","teens","parents","teachers","tools","help","about"]
C={
"en":dict(name="English",skip="Skip to content",beta="This site is still being tested and reviewed. Spotted a mistake? Please let us know.",
  nav=["Kids 9-12","Teens 13+","Parents","Teachers","Tools","Get help"],exit="Quick exit",main="Main",lang="Language"),
"nl":dict(name="Nederlands",skip="Naar de inhoud",beta="Deze site wordt nog getest en nagekeken. Zie je een fout? Laat het ons weten.",
  nav=["Kids 9-12","Tieners 13+","Ouders","Leraren","Tools","Hulp"],exit="Snel weg",main="Hoofdmenu",lang="Taal"),
"de":dict(name="Deutsch",skip="Zum Inhalt",beta="Diese Seite wird noch getestet und geprüft. Fehler entdeckt? Sag uns bitte Bescheid.",
  nav=["Kinder 9-12","Teens 13+","Eltern","Lehrkräfte","Tools","Hilfe"],exit="Schnell weg",main="Hauptmenü",lang="Sprache"),
"fr":dict(name="Français",skip="Aller au contenu",beta="Ce site est encore en test et en relecture. Une erreur ? Dis-le-nous.",
  nav=["Enfants 9-12","Ados 13+","Parents","Enseignants","Outils","Aide"],exit="Sortie rapide",main="Menu principal",lang="Langue"),
"es":dict(name="Español",skip="Ir al contenido",beta="Este sitio aún se está probando y revisando. ¿Ves un error? Avísanos.",
  nav=["Niños 9-12","Adolescentes 13+","Familias","Docentes","Herramientas","Ayuda"],exit="Salida rápida",main="Menú principal",lang="Idioma"),
}
NAVP=["kids","teens","parents","teachers","tools","help"]
def url(l,p):
    pre="" if l=="en" else l+"/"
    return f"{BASE}/{pre}{'' if p=='index' else p+'.html'}"
def parse(path):
    t=open(path,encoding="utf-8").read()
    head,main,tail=t.split("\n---\n",2)
    meta={}
    for line in head.splitlines():
        k,v=line.split(": ",1) if ": " in line else (line.rstrip(":"),"")
        meta[k]=v
    return meta,main,tail.strip()
HERE=os.path.dirname(os.path.abspath(__file__))
out=os.path.join(HERE,"..","site")
os.chdir(HERE)
for l in LANGS:
    c=C[l]; d=out if l=="en" else f"{out}/{l}"; os.makedirs(d,exist_ok=True)
    a="assets/" if l=="en" else "../assets/"
    for p in PAGES:
        sp=f"src/{l}/{p}.html"
        if not os.path.exists(sp): continue
        meta,main,tail=parse(sp)
        alts="\n".join(f'<link rel="alternate" hreflang="{x}" href="{url(x,p)}">' for x in LANGS if os.path.exists(f"src/{x}/{p}.html"))
        alts+=f'\n<link rel="alternate" hreflang="x-default" href="{url("en",p)}">'
        langs=" ".join(f'<a href="{("" if l=="en" else "../")+("" if x=="en" else x+"/")+p}.html" hreflang="{x}" lang="{x}"'+(' aria-current="true"' if x==l else "")+f'>{x.upper()}</a>' for x in LANGS)
        nav="".join(f'<a href="{q}.html"'+(' aria-current="page"' if q==p else "")+f'>{n}</a>' for q,n in zip(NAVP,c["nav"]))
        title=meta["TITLE"].replace("{{BRAND}}",BRAND); desc=meta.get("DESC","")
        body=f' class="{meta["BODY"]}"' if meta.get("BODY") else ""
        quest=f'<script src="{a}quest.js"></script>'
        tail=tail.replace("<!--QUEST-->",quest)
        html=f'''<!DOCTYPE html>
<html lang="{l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="{url(l,p)}">
{alts}
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url(l,p)}">
<link rel="stylesheet" href="{a}style.css">
</head>
<body{body}>
<a class="skip" href="#main">{c["skip"]}</a>
<div class="beta" role="note"><span><strong>BETA</strong> {c["beta"]}</span><nav class="langs" aria-label="{c["lang"]}">{langs}</nav></div>
<header class="top"><div class="in">
  <a class="brand" href="index.html">{BRAND}</a>
  <nav class="nav" aria-label="{c["main"]}">
    {nav}
  </nav>
  <a class="exit" href="#" data-exit>{c["exit"]}</a>
</div></header>

{main.replace("{{BRAND}}",BRAND).replace("GitHub",GH.replace("/issues",""))}
<footer>{(meta.get("FOOTER","").replace("GitHub",GH)+"<br>") if meta.get("FOOTER") else ""}<span class="credit">{CREDIT[l]} · {OSRC[l]} <a href="{REPO}" rel="noopener">GitHub</a></span></footer>
<script src="{a}common.js"></script>
{tail}
</body>
</html>
'''
        open(f"{d}/{p}.html","w",encoding="utf-8").write(html)
# sitemap
today=datetime.date.today().isoformat()
sm=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for l in LANGS:
    for p in PAGES:
        if not os.path.exists(f"src/{l}/{p}.html"): continue
        sm.append(f"<url><loc>{url(l,p)}</loc><lastmod>{today}</lastmod>"+"".join(f'<xhtml:link rel="alternate" hreflang="{x}" href="{url(x,p)}"/>' for x in LANGS if os.path.exists(f"src/{x}/{p}.html"))+"</url>")
sm.append("</urlset>")
open(f"{out}/sitemap.xml","w").write("\n".join(sm))
open(f"{out}/robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n")
print("built")
