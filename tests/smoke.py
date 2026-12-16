#!/usr/bin/env python3
"""Smoke-Test: baut die App, öffnet sie headless und klickt die Hauptwege durch."""
import json, re, subprocess, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

def fail(msg):
    print("FEHLGESCHLAGEN:", msg); sys.exit(1)

subprocess.run(["node", "build.js"], cwd=ROOT, check=True)
html = (ROOT / "index.html").read_text(encoding="utf8")

# --- Datenintegrität ohne Browser ---
def arr(name, src):
    s = (ROOT / "src/data" / src).read_text(encoding="utf8")
    i = s.index("["); j = s.rindex("]") + 1
    return s[i:j]

words = json.loads(arr("WORDS", "words.js"))
if len(words) != 1032: fail(f"Erwartet 1032 Cursus-Wörter, gefunden {len(words)}")

node = subprocess.run(
    ["node", "-e", r"""
const fs=require('fs');
const f=fs.readFileSync('src/data/fables.js','utf8');
const F=eval(f.slice(f.indexOf('const FABLES=[')+13, f.indexOf('\n];', f.indexOf('const FABLES=['))+2));
const g=fs.readFileSync('src/data/gram.js','utf8');
const G=eval(g.slice(g.indexOf('const GRAM=[')+11, g.indexOf('\n];', g.indexOf('const GRAM=['))+2));
const w=fs.readFileSync('src/data/wissen.js','utf8');
const W=eval(w.slice(w.indexOf('const GWISSEN=[')+14, w.lastIndexOf(']')+1));
new Function('FABLES','GRAM','GWISSEN',fs.readFileSync('src/data/morphology.js','utf8'))(F,G,W);
const ids=new Set(F.map(x=>x.id));
const bad=[];
const P=new Function(fs.readFileSync('src/data/parts.js','utf8')+';return PARTS')();
for(const [fid,parts] of Object.entries(P))for(const [word,verse] of parts){
 if(!F.find(x=>x.id===fid)?.v[verse-1]?.[0].includes(word))bad.push('Partizipstelle fehlt: '+fid+' '+word);
}
if(P.f19?.length!==5)bad.push('Partizipien der neuen Fabel fehlen');
const T=eval(g.match(/const GTOPICS=(\[[^\]]*\])/)[1]);
for(const q of G){
  if(q.w&&!W.some(p=>p.id===q.w))bad.push('Wissensseite fehlt: '+q.w);
  if(!T.includes(q.t))bad.push('unbekanntes Thema '+q.t);
  if(q.a<0||q.a>=q.o.length)bad.push((q.f||'allgemein')+': Antwortindex ungueltig');
  if(!q.f)continue; // allgemeine Aufgabe ohne Fabelvers
  const fab=F.find(x=>x.id===q.f);
  if(!fab){bad.push('unbekannte Fabel '+q.f);continue}
  if(q.v>=fab.v.length){bad.push(q.f+' Vers '+q.v+' existiert nicht');continue}
  // Mehrteilige Markierungen werden zur Laufzeit an ' … ' getrennt (siehe ctxHtml)
  for(const part of q.h.split(' … ')){
    if(!fab.v[q.v][0].includes(part))bad.push(q.f+' V'+q.v+': Markierung "'+part+'" nicht im Vers');
  }
  if(q.a<0||q.a>=q.o.length)bad.push(q.f+': Antwortindex ungueltig');
}
for(const x of F){
  if(x.v.some(p=>!p[0]||!p[1]))bad.push(x.id+': Vers ohne Uebersetzung');
  if(!x.voc.length)bad.push(x.id+': keine Vokabeln');
}
if(new Set(F.map(x=>x.id)).size!==F.length)bad.push('doppelte Fabel-ID');
if(new Set(W.map(x=>x.id)).size!==W.length)bad.push('doppelte Wissensseiten-ID');
if(F.find(x=>x.id==='f19')?.v.length!==9)bad.push('neue Fabel fehlt');
for(const [id,section,row,col,expected] of [
 ['verb-capio','Indikativ Präsens',1,2,'caperis'],
 ['verb-amo','Indikativ Futur I',1,2,'amaberis'],
 ['verb-audio','Indikativ Futur II',5,1,'audiverint'],
 ['verb-lego','Konjunktiv Plusquamperfekt',3,1,'legissemus'],
 ['verb-moneo','Indikativ Perfekt',3,2,'moniti sumus'],
 ['deklinationen','3. Deklination, i-Stamm: mare (Meer, n.)',0,2,'maria']
 ]){if(W.find(x=>x.id===id)?.s.find(x=>x.h===section)?.table.rows[row][col]!==expected)bad.push('falsche Form '+id+' '+section)}
for(const id of ['amo','moneo','lego','capio','audio']){
 const pg=W.find(x=>x.id==='verb-'+id);
 if(!pg||pg.s.filter(s=>s.h.startsWith('Indikativ')||s.h.startsWith('Konjunktiv')).length!==10)bad.push('unvollstaendige Konjugation '+id);
 if(G.filter(q=>q.w===pg?.id).length<4)bad.push('Uebungen fehlen '+id);
}
// Caesar-Grundwortschatz: jede Zeile vollständig, jedes Wort (= Karten-ID) nur einmal
const K=new Function(fs.readFileSync('src/data/caesar-basis.js','utf8')+';return CBASIS')();
const seen=new Set();
for(const k of K)for(const l of k.w.trim().split('\n')){const c=l.split('|');
  if(c.length!==4||!c[0]||!c[2])bad.push('Grundwortschatz '+k.id+': Zeile "'+l+'"');
  if(seen.has(c[0]))bad.push('Grundwortschatz doppelt: '+c[0]);seen.add(c[0])}
// Notfallmodus: 3 x (20 + 20) Wörter, alle im Grundwortschatz, keines doppelt
const N=new Function(fs.readFileSync('src/data/caesar-basis.js','utf8')+';return CNOTFALL')(),nw=N.flatMap(n=>[n.basis,n.caesar].map(x=>x.split(', ')));
if(nw.length!==6||nw.some(x=>x.length!==20))bad.push('Notfallmodus: nicht 20 Wörter pro Gruppe: '+nw.map(x=>x.length));
for(const x of nw.flat())if(!seen.has(x))bad.push('Notfallwort fehlt im Grundwortschatz: '+x);
if(new Set(nw.flat()).size!==nw.flat().length)bad.push('Notfallwort doppelt');
if(new Set(K.map(k=>k.id)).size!==K.length)bad.push('doppelte Paket-ID');
let ex=0;
for(const pg of W){
  if(!T.includes(pg.quiz))bad.push('Wissensseite '+pg.id+': Thema '+pg.quiz+' fehlt');
  for(const sec of pg.s){
    if(sec.table)sec.table.rows.forEach((r,i)=>{if(r.length!==sec.table.head.length)bad.push(pg.id+': Tabelle '+sec.h+' Zeile '+i)});
    if(sec.ex)for(const [fid,v,h] of sec.ex){ex++;const fab=F.find(x=>x.id===fid);
      if(!fab||v>=fab.v.length){bad.push(pg.id+': Beispiel '+fid+' V'+v);continue}
      for(const part of h.split(' … '))if(!fab.v[v][0].includes(part))bad.push(pg.id+': "'+part+'" nicht in '+fid+' V'+v)}
  }
}
console.log(JSON.stringify({fables:F.length,gram:G.length,wissen:W.length,basis:seen.size,ex,bad}));
"""], cwd=ROOT, capture_output=True, text=True)
if node.returncode: fail(node.stderr.strip())
res = json.loads(node.stdout)
if res["bad"]: fail("; ".join(res["bad"][:5]))
print(f"Daten ok: {len(words)} Cursus-Wörter, {res['fables']} Fabeln, {res['gram']} Grammatikaufgaben, {res['basis']} Wörter Caesar-Grundwortschatz, {res['wissen']} Erklärseiten mit {res['ex']} Fabel-Beispielen")

# --- Browser-Durchlauf (optional, wenn playwright installiert ist) ---
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("playwright nicht installiert – Browsertest übersprungen"); sys.exit(0)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_timeout(800)
    if pg.is_visible("#obS"): pg.click("#obS")
    pg.wait_for_timeout(300)
    for tab, sel in [("fab", ".fab"), ("gra", "#gFabs .chip"), ("pro", "#kpis .panel")]:
        pg.click(f'.tabs button[data-tab={tab}]'); pg.wait_for_timeout(400)
        if pg.eval_on_selector_all(sel, "e=>e.length") == 0: fail(f"Tab {tab}: {sel} leer")
    # jede Erklärseite öffnen
    pg.click('.tabs button[data-tab=gra]'); pg.wait_for_timeout(300)
    for wid in pg.eval_on_selector_all("#wGrid .wcard", "es=>es.map(e=>e.dataset.w)"):
        pg.evaluate(f"openWiki('{wid}','gra')"); pg.wait_for_timeout(80)
        if pg.eval_on_selector_all("#wBody .wsec", "e=>e.length") == 0: fail(f"Erklärseite {wid} leer")
    # Caesar-Bereich und Lernmodus
    pg.click('.tabs button[data-tab=cae]')
    for sub, sel in [("texte", "#ctList .ctx"), ("vok", "#cvList .chip"), ("gram", "#cgList .chip"), ("plan", "#caePath .fold")]:
        pg.click(f'.cseg button[data-csub={sub}]'); pg.wait_for_timeout(150)
        if pg.eval_on_selector_all(sel, "e=>e.length") == 0: fail(f"Caesar {sub}: {sel} leer")
    pg.evaluate("startLern('heer')")
    if not pg.inner_text("#lmBody .front").strip(): fail("Lernmodus ohne Inhalt")
    if pg.locator("#lmBody .ans").count(): fail("Lernmodus zeigt die Lösung sofort")
    pg.click("#lmShow")
    if not pg.inner_text("#lmBody .ans").strip(): fail("Lösung fehlt nach dem Aufdecken")
    pg.click("#lmQuit"); pg.wait_for_timeout(150)
    pg.evaluate("openUnit('not1')")
    if pg.eval_on_selector_all("#uList li:not(.ulh)", "e=>e.length") != 40: fail("Notfall Stufe 1 unvollständig")
    # eine Lernrunde
    pg.click('.tabs button[data-tab=vok]'); pg.wait_for_timeout(300)
    pg.eval_on_selector("#heroStart", "e=>e.click()"); pg.wait_for_timeout(400)
    if not pg.inner_text("#cFront").strip(): fail("Lernkarte ohne Inhalt")
    pg.click("#showBtn"); pg.wait_for_timeout(200)
    pg.click(".g3"); pg.wait_for_timeout(200)
    if errs: fail("JS-Fehler: " + "; ".join(errs))
    b.close()
print("Browsertest ok")
