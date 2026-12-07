"use strict";
/* Shared helpers: original cartoon art (SVG), quick exit, read-aloud. No network calls. */

window.ART = {
  pip: `<svg viewBox="0 0 120 120" role="img" aria-label="Pip the shield owl">
<path d="M60 8 L104 24 V58 C104 86 84 104 60 114 C36 104 16 86 16 58 V24 Z" fill="#2ee6c5"/>
<path d="M60 18 L94 30 V58 C94 80 78 95 60 104 C42 95 26 80 26 58 V30 Z" fill="#1a2250"/>
<circle cx="46" cy="52" r="13" fill="#fff"/><circle cx="74" cy="52" r="13" fill="#fff"/>
<circle cx="48" cy="53" r="6" fill="#0f1530"/><circle cx="72" cy="53" r="6" fill="#0f1530"/>
<circle cx="50" cy="51" r="2" fill="#fff"/><circle cx="74" cy="51" r="2" fill="#fff"/>
<path d="M55 66 L60 76 L65 66 Z" fill="#ffd23f"/>
<path d="M36 34 L46 42 M84 34 L74 42" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/></svg>`,

  trickster: `<svg viewBox="0 0 130 130" role="img" aria-label="Cartoon trickster in a mask, a bit silly, not scary">
<rect x="30" y="66" width="70" height="56" rx="16" fill="#444b7a"/>
<rect x="30" y="76" width="70" height="10" fill="#ff6b85"/><rect x="30" y="98" width="70" height="10" fill="#ff6b85"/>
<circle cx="65" cy="40" r="30" fill="#2b2f55"/>
<circle cx="65" cy="12" r="7" fill="#ff6b85"/>
<rect x="38" y="30" width="54" height="17" rx="8.5" fill="#f3d9b8"/>
<circle cx="53" cy="39" r="4.5" fill="#111"/><circle cx="77" cy="39" r="4.5" fill="#111"/>
<circle cx="54.5" cy="37.5" r="1.4" fill="#fff"/><circle cx="78.5" cy="37.5" r="1.4" fill="#fff"/>
<path d="M45 28 L59 33 M85 28 L71 33" stroke="#111" stroke-width="3" stroke-linecap="round"/>
<path d="M52 56 Q65 63 78 56" stroke="#ffd23f" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M98 80 q14 -6 18 -20" stroke="#444b7a" stroke-width="9" fill="none" stroke-linecap="round"/>
<rect x="108" y="40" width="16" height="24" rx="3" fill="#ffd23f" transform="rotate(14 116 52)"/>
<text x="111" y="58" font-size="12" font-family="sans-serif" fill="#1a1a2e" transform="rotate(14 116 52)">?</text></svg>`,

  fishhook: `<svg viewBox="0 0 120 120" role="img" aria-label="A fishing hook with a shiny gift as bait">
<path d="M60 6 V70" stroke="#b4bcec" stroke-width="3"/>
<path d="M60 70 v14 a16 16 0 1 0 -26 -12" stroke="#d7dbf5" stroke-width="6" fill="none" stroke-linecap="round"/>
<rect x="44" y="76" width="34" height="28" rx="4" fill="#ff6b85"/>
<rect x="58" y="76" width="6" height="28" fill="#ffd23f"/><rect x="44" y="86" width="34" height="6" fill="#ffd23f"/>
<path d="M61 76 q-12 -12 -16 -2 M61 76 q12 -12 16 -2" stroke="#ffd23f" stroke-width="4" fill="none"/>
<path d="M20 30 l4 4 M100 24 l-4 4 M96 60 l6 0" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></svg>`,

  photo: `<svg viewBox="0 0 120 120" role="img" aria-label="A photo with a lock on it">
<rect x="14" y="26" width="80" height="64" rx="10" fill="#232d66" stroke="#2ee6c5" stroke-width="4"/>
<circle cx="40" cy="48" r="8" fill="#ffd23f"/>
<path d="M18 86 L46 60 L62 74 L74 64 L92 84" fill="#2ee6c5"/>
<rect x="70" y="66" width="40" height="34" rx="7" fill="#ffd23f"/>
<path d="M78 66 v-8 a12 12 0 0 1 24 0 v8" stroke="#ffd23f" stroke-width="6" fill="none"/>
<circle cx="90" cy="82" r="5" fill="#1a1a2e"/></svg>`,

  team: `<svg viewBox="0 0 130 120" role="img" aria-label="An open hand with a star on each finger">
<path d="M40 112 C20 100 18 78 22 64 L30 40 C32 34 40 36 39 42 L36 60 L44 18 C46 10 56 12 55 20 L50 56 L58 12 C60 4 70 6 69 14 L64 56 L74 20 C76 12 86 14 84 22 L76 60 L90 40 C95 34 104 40 99 47 L80 84 C74 100 62 112 40 112 Z" fill="#f3d9b8" stroke="#1a2250" stroke-width="3"/>
<g fill="#ffd23f"><circle cx="33" cy="42" r="5"/><circle cx="48" cy="16" r="5"/><circle cx="62" cy="10" r="5"/><circle cx="78" cy="18" r="5"/><circle cx="96" cy="42" r="5"/></g></svg>`,

  shield: `<svg viewBox="0 0 120 120" role="img" aria-label="A shield with a key">
<path d="M60 8 L104 24 V58 C104 86 84 104 60 114 C36 104 16 86 16 58 V24 Z" fill="#232d66" stroke="#2ee6c5" stroke-width="5"/>
<circle cx="60" cy="50" r="13" fill="none" stroke="#ffd23f" stroke-width="7"/>
<path d="M60 63 V92 M60 80 h10 M60 88 h8" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/></svg>`,

  megaphone: `<svg viewBox="0 0 120 120" role="img" aria-label="A friendly megaphone">
<path d="M22 50 h18 l44 -26 v72 l-44 -26 h-18 z" fill="#2ee6c5"/>
<rect x="30" y="70" width="14" height="26" rx="5" fill="#232d66"/>
<path d="M94 44 q10 16 0 32 M102 36 q16 24 0 48" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
};


// Interface text per language. Page content itself is translated in the HTML files.
window.I18N = {
 en:{read:"\u{1F50A} Read to me",back:"← Back to the map",watch:"Watch out for",power:"Power moves you can use today",say:"Things you can say",practice:"Practice",
  badge:"Badge earned:",alldone:"You finished every level. Go back to the map for your certificate!",situation:"Situation",of:"of",smart:"What is the smartest move?",
  next:"Next situation",collect:"Collect badge",tryagain:"Try another answer.",reset:"Start over? This clears your badges on this device.",earned:"(earned)",done:"done",
  level:"LEVEL",topic:"TOPIC",noread:"Sorry, your browser cannot read aloud.",chat:"Example chat",tip:"This site is also available in English.",close:"Close"},
 nl:{read:"\u{1F50A} Lees voor",back:"← Terug naar de kaart",watch:"Let op",power:"Slimme zetten voor vandaag",say:"Dit kun je zeggen",practice:"Oefenen",
  badge:"Badge verdiend:",alldone:"Je hebt alle levels gehaald. Ga terug naar de kaart voor je certificaat!",situation:"Situatie",of:"van",smart:"Wat is de slimste keuze?",
  next:"Volgende situatie",collect:"Pak je badge",tryagain:"Probeer een ander antwoord.",reset:"Opnieuw beginnen? Je badges op dit apparaat worden gewist.",earned:"(verdiend)",done:"klaar",
  level:"LEVEL",topic:"ONDERWERP",noread:"Sorry, je browser kan niet voorlezen.",chat:"Voorbeeldchat",tip:"Deze site is ook in het Nederlands.",close:"Sluiten"},
 de:{read:"\u{1F50A} Vorlesen",back:"← Zurück zur Karte",watch:"Achtung bei",power:"Starke Tricks für heute",say:"Das kannst du sagen",practice:"Üben",
  badge:"Abzeichen verdient:",alldone:"Du hast alle Level geschafft. Zurück zur Karte für deine Urkunde!",situation:"Situation",of:"von",smart:"Was ist der klügste Schritt?",
  next:"Nächste Situation",collect:"Abzeichen holen",tryagain:"Probier eine andere Antwort.",reset:"Neu anfangen? Deine Abzeichen auf diesem Gerät werden gelöscht.",earned:"(verdient)",done:"geschafft",
  level:"LEVEL",topic:"THEMA",noread:"Dein Browser kann leider nicht vorlesen.",chat:"Beispiel-Chat",tip:"Diese Seite gibt es auch auf Deutsch.",close:"Schließen"},
 fr:{read:"\u{1F50A} Lire à voix haute",back:"← Retour à la carte",watch:"Attention à",power:"Super astuces à utiliser dès aujourd'hui",say:"Ce que tu peux dire",practice:"Entraînement",
  badge:"Badge gagné :",alldone:"Tu as fini tous les niveaux. Retourne à la carte pour ton diplôme !",situation:"Situation",of:"sur",smart:"Quel est le choix le plus malin ?",
  next:"Situation suivante",collect:"Prendre mon badge",tryagain:"Essaie une autre réponse.",reset:"Recommencer ? Tes badges sur cet appareil seront effacés.",earned:"(gagné)",done:"fini",
  level:"NIVEAU",topic:"SUJET",noread:"Désolé, ton navigateur ne peut pas lire à voix haute.",chat:"Exemple de discussion",tip:"Ce site existe aussi en français.",close:"Fermer"},
 es:{read:"\u{1F50A} Léemelo",back:"← Volver al mapa",watch:"Ojo con",power:"Trucos que puedes usar hoy",say:"Cosas que puedes decir",practice:"Practica",
  badge:"Insignia conseguida:",alldone:"Has terminado todos los niveles. ¡Vuelve al mapa para tu diploma!",situation:"Situación",of:"de",smart:"¿Qué es lo más inteligente?",
  next:"Siguiente situación",collect:"Conseguir insignia",tryagain:"Prueba otra respuesta.",reset:"¿Empezar de nuevo? Se borrarán tus insignias en este dispositivo.",earned:"(conseguida)",done:"hecho",
  level:"NIVEL",topic:"TEMA",noread:"Lo siento, tu navegador no puede leer en voz alta.",chat:"Chat de ejemplo",tip:"Este sitio también está en español.",close:"Cerrar"}
};
window.LANG = (document.documentElement.lang||"en").slice(0,2);
window.t = k => ((window.I18N[window.LANG]||window.I18N.en)[k] ?? window.I18N.en[k]);

// Quick exit: replaces this page in history so "back" does not return here.
function quickExit(){ try{ document.body.innerHTML=""; }catch(e){} window.location.replace("https://www.wikipedia.org/wiki/Special:Random"); }
document.addEventListener("click",e=>{ const t=e.target.closest("[data-exit]"); if(t){ e.preventDefault(); quickExit(); } });
// Pressing Escape three times quickly also exits.
(()=>{ let n=0,t=0; document.addEventListener("keydown",e=>{ if(e.key!=="Escape")return; const now=Date.now(); n=(now-t<900)?n+1:1; t=now; if(n>=3) quickExit(); }); })();

// Read aloud using the browser's built-in voice. Nothing is sent anywhere.
window.readAloud = function(el){
  if(!("speechSynthesis" in window)) { alert(t("noread")); return; }
  if(speechSynthesis.speaking){ speechSynthesis.cancel(); return; }
  const text = (el.innerText||"").replace(/\s+/g," ").slice(0,4000);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = document.documentElement.lang || "en"; u.rate = 0.95;
  speechSynthesis.speak(u);
};

// Put Pip in the brand logo.
document.querySelectorAll(".brand").forEach(b=>{ b.insertAdjacentHTML("afterbegin", window.ART.pip); });

// Gentle language tip: on an English page, if the browser prefers one of our other languages, offer it once. Nothing is sent anywhere.
(()=>{ try{
  if(window.LANG!=="en" || localStorage.getItem("tsn_langtip")) return;
  const want=(navigator.languages||[navigator.language||""]).map(x=>x.slice(0,2)).find(x=>["nl","de","fr","es"].includes(x));
  if(!want) return;
  const page=(location.pathname.split("/").pop()||"index.html");
  const bar=document.createElement("div"); bar.className="langtip"; bar.lang=want;
  bar.innerHTML=`<a href="${want}/${page}" hreflang="${want}">${window.I18N[want].tip}</a><button type="button">${window.I18N[want].close} ✕</button>`;
  bar.querySelector("button").onclick=()=>{ bar.remove(); try{localStorage.setItem("tsn_langtip","1");}catch(e){} };
  bar.querySelector("a").onclick=()=>{ try{localStorage.setItem("tsn_langtip","1");}catch(e){} };
  document.body.insertBefore(bar, document.body.firstChild.nextSibling);
}catch(e){} })();
