"use strict";
/* Quest engine: renders window.TRACK (levels, practice scenarios, badges, certificate).
   Progress is stored only in this browser (localStorage). Nothing is sent anywhere. */
(function(){
  const T = window.TRACK; if(!T) return;
  const KEY = "soq_" + T.id + "_v2";
  let got = [];
  try{ got = JSON.parse(localStorage.getItem(KEY) || "[]"); }catch(e){ got = []; }
  const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(got)); }catch(e){} };

  const $ = s => document.querySelector(s);
  const mapEl = $("#map"), levelEl = $("#level"), barEl = $("#bar"), badgesEl = $("#badges"), certEl = $("#cert"), countEl = $("#count");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

  function renderMap(){
    const done = T.levels.filter(l => got.includes(l.id)).length;
    barEl.style.width = (100*done/T.levels.length) + "%";
    countEl.textContent = done + " / " + T.levels.length;
    badgesEl.innerHTML = T.levels.map(l => `<div class="badge ${got.includes(l.id)?"got":""}" title="${esc(l.title)}" aria-label="${esc(l.title)}${got.includes(l.id)?" "+t("earned"):""}">${l.icon}</div>`).join("");
    mapEl.innerHTML = T.levels.map((l,i) => `<button class="lvl" data-i="${i}"><span class="n">${T.word||t("level")} ${i+1}</span>${got.includes(l.id)?`<span class="done" aria-label="${t("done")}">✅</span>`:''}<h3>${l.icon} ${esc(l.title)}</h3><p>${esc(l.blurb)}</p></button>`).join("");
    mapEl.querySelectorAll(".lvl").forEach(b => b.addEventListener("click", () => openLevel(+b.dataset.i)));
    certEl.classList.toggle("hidden", done < T.levels.length);
  }

  function openLevel(i){
    const l = T.levels[i];
    mapEl.parentElement.classList.add("hidden");
    levelEl.classList.remove("hidden");
    const art = l.art ? `<div class="art">${window.ART[l.art]||""}</div>` : "";
    levelEl.innerHTML = `
      <div class="level" id="lv">
        <div class="lhero">${art}<div class="txt"><span class="tag">${T.word||t("level")} ${i+1}</span><h2 style="margin-top:0">${l.icon} ${esc(l.title)}</h2>${l.intro}</div></div>
        <div class="toolsrow noprint"><button class="btn alt small" id="read">${t("read")}</button><button class="btn alt small" id="back1">${t("back")}</button></div>
        ${l.points ? `<h3>${esc(l.pointsTitle||t("watch"))}</h3><ul class="${l.pointsStyle||"flags"}">${l.points.map(p=>`<li>${p}</li>`).join("")}</ul>` : ""}
        ${l.extra || ""}
        ${l.rule ? `<div class="rule">\u{1F6E1}️ ${l.rule}</div>` : ""}
        ${l.power ? `<h3>${t("power")}</h3><div class="power">${l.power.map(p=>`<div><strong>${p[0]}</strong>${p[1]}</div>`).join("")}</div>` : ""}
        ${l.say ? `<h3>${t("say")}</h3><div class="say">${l.say.map(s=>`<span>“${esc(s)}”</span>`).join("")}</div>` : ""}
        <h3>${t("practice")}</h3>
        <div id="sc"></div>
        <button class="btn alt" id="back2">${t("back")}</button>
      </div>`;
    $("#read").onclick = () => window.readAloud($("#lv"));
    $("#back1").onclick = $("#back2").onclick = closeLevel;
    runScenarios(l, $("#sc"));
    levelEl.scrollIntoView({behavior:"smooth", block:"start"});
    if(l.onOpen) l.onOpen();
  }

  function runScenarios(l, host){
    let n = 0;
    const list = l.scenarios || [];
    function step(){
      if(n >= list.length){
        if(!got.includes(l.id)){ got.push(l.id); save(); }
        host.innerHTML = `<div class="rule ok">\u{1F3C5} ${t("badge")} ${l.icon} <strong>${esc(l.title)}</strong>! ${got.length===T.levels.length ? t("alldone") : ""}</div>`;
        renderMap();
        return;
      }
      const s = list[n];
      const chat = s.chat ? `<div class="chat" aria-label="${t("chat")}">${s.chat.map(m => `${m.who?`<div class="who">${esc(m.who)}</div>`:""}<div class="bubble ${m.you?"you":"them"}">${esc(m.t)}</div>`).join("")}</div>` : "";
      const opts = shuffle(s.choices.map((c,k)=>({...c,k})));
      host.innerHTML = `<div class="box"><strong>${t("situation")} ${n+1} ${t("of")} ${list.length}</strong><p>${s.q}</p>${chat}<p class="muted" style="margin:0">${t("smart")}</p>
        ${opts.map(c=>`<button class="choice" data-k="${c.k}">${esc(c.t)}</button>`).join("")}<div id="fb" aria-live="polite"></div></div>`;
      host.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
        const c = s.choices[+b.dataset.k];
        const fb = host.querySelector("#fb");
        if(c.best){
          host.querySelectorAll(".choice").forEach(x => x.disabled = true);
          b.classList.add("best");
          fb.innerHTML = `<div class="fb good">✅ ${c.fb}</div>`;
          const nx = document.createElement("button"); nx.className = "btn"; nx.textContent = (n+1<list.length) ? t("next") : t("collect");
          nx.onclick = () => { n++; step(); }; fb.appendChild(nx); nx.focus();
        } else {
          b.classList.add("nope"); b.disabled = true;
          fb.innerHTML = `<div class="fb bad">\u{1F914} ${c.fb} <br><span class="muted">${t("tryagain")}</span></div>`;
        }
      }));
    }
    step();
  }

  function closeLevel(){
    if("speechSynthesis" in window) speechSynthesis.cancel();
    levelEl.classList.add("hidden");
    mapEl.parentElement.classList.remove("hidden");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  const reset = $("#reset");
  if(reset) reset.onclick = () => { if(confirm(t("reset"))){ got=[]; save(); renderMap(); } };
  const pr = $("#printcert"); if(pr) pr.onclick = () => { document.body.classList.add("pc"); window.print(); setTimeout(()=>document.body.classList.remove("pc"), 500); };
  renderMap();
})();
