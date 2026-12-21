/* "Same question, eight models" lab for /blog/reading-the-label/. No dependencies.
   IMPORTANT: the answers below are RECONSTRUCTIONS, written to match what published studies measured
   (sources in the article's methodology note). They are not recorded outputs of the named models.
   Text is rendered in both languages with data-l spans, so the page's language toggle needs no re-render. */
(function () {
  const root = document.getElementById("lab");
  if (!root) return;

  /* ---------- helpers ---------- */
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const bi = (o, tag = "span", cls = "") =>
    `<${tag} data-l="en"${cls ? ` class="${cls}"` : ""}>${o.en}</${tag}><${tag} data-l="fr"${cls ? ` class="${cls}"` : ""}>${o.fr}</${tag}>`;
  /* Answer text: blank lines split paragraphs, ``` fences mark code */
  const render = txt => txt.split("```").map((part, i) => {
    if (i % 2) return `<pre><code>${esc(part.replace(/^\w*\n/, "").replace(/\n$/, ""))}</code></pre>`;
    return part.trim().split(/\n\s*\n/).filter(Boolean).map(p => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`).join("");
  }).join("");
  const num = (v, l) => v.toLocaleString(l === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: v < 10 ? 1 : 0 });
  const money = v => ({ en: "$" + num(v, "en"), fr: num(v, "fr") + " $" });
  const gb = v => ({ en: num(v, "en") + " GB", fr: num(v, "fr") + " Go" });
  /* Small seeded random generator, so a given rerun always shows the same result */
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

  /* ---------- models ---------- */
  /* score: our estimate of answer quality at full precision, per domain (see methodology note).
     frag: how strongly quantization hurts it (smaller models are more fragile). */
  const MODELS = [
    { id: "qwen", open: true, name: "Qwen4-35B-A3B", who: { en: "Alibaba · China · Apache 2.0", fr: "Alibaba · Chine · Apache 2.0" },
      total: 35, active: 3, frag: 1.3, price: { blended: 0.05 },
      score: { legal: 72, med: 76, def: 62, code: 80, fin: 72, qfr: 58 } },
    { id: "gemma", open: true, name: "Gemma 4 31B", who: { en: "Google · US · Apache 2.0", fr: "Google · É.-U. · Apache 2.0" },
      total: 31, active: 31, frag: 1.0, price: null,
      score: { legal: 77, med: 80, def: 72, code: 76, fin: 74, qfr: 72 } },
    { id: "deepseek", open: true, name: "DeepSeek V4.1 Flash", who: { en: "DeepSeek · China · MIT", fr: "DeepSeek · Chine · MIT" },
      total: 552, active: 16, frag: 0.7, price: { in: 0.30, out: 1.20 },
      score: { legal: 84, med: 86, def: 74, code: 88, fin: 84, qfr: 60 } },
    { id: "opus", open: false, name: "Claude Opus 5.5", who: { en: "Anthropic · US · closed", fr: "Anthropic · É.-U. · fermé" },
      price: { in: 4, out: 20 }, noTemp: true,
      score: { legal: 93, med: 94, def: 91, code: 94, fin: 92, qfr: 80 } },
    { id: "gemini", open: false, name: "Gemini 4 Carbon", who: { en: "Google · US · closed", fr: "Google · É.-U. · fermé" },
      price: { in: 4, out: 20 },
      score: { legal: 90, med: 92, def: 88, code: 90, fin: 90, qfr: 90 } },
    { id: "gpt", open: false, name: "GPT-6.2 Sol", who: { en: "OpenAI · US · closed", fr: "OpenAI · É.-U. · fermé" },
      price: { in: 2, out: 10 },
      score: { legal: 91, med: 92, def: 89, code: 92, fin: 91, qfr: 72 } },
    { id: "grok", open: false, name: "Grok 4.6", who: { en: "xAI · US · closed", fr: "xAI · É.-U. · fermé" },
      price: { in: 2, out: 6 },
      score: { legal: 88, med: 86, def: 84, code: 86, fin: 86, qfr: 72 } }
  ];

  /* ---------- precisions ---------- */
  const QUANTS = [
    { id: "bf16", label: "BF16", bpw: 16, same: 100,
      note: { en: "Full precision: the file exactly as the lab released it.", fr: "Pleine précision : le fichier tel que le labo l’a publié." } },
    { id: "q8", label: "Q8_0", bpw: 8.5, same: 97.7,
      note: { en: "In llama.cpp’s tests, Q8 picks the same next word as the full model 97.7% of the time. Studies find it close to lossless.", fr: "Dans les tests de llama.cpp, Q8 choisit le même mot suivant que le modèle complet 97,7 % du temps. Les études le jugent presque sans perte." } },
    { id: "q4", label: "Q4_K_M", bpw: 4.89, same: 91.9,
      note: { en: "Q4_K_M picks the same next word 91.9% of the time: about one word in 12 differs. Averages barely move, but individual answers can flip.", fr: "Q4_K_M choisit le même mot suivant 91,9 % du temps : environ un mot sur 12 change. Les moyennes bougent à peine, mais des réponses individuelles peuvent basculer." } },
    { id: "q3", label: "Q3_K_M", bpw: 4.0, same: null,
      note: { en: "At 3 bits, multi-step reasoning visibly degrades: 4 to 19 points lost on reasoning benchmarks.", fr: "À 3 bits, le raisonnement en plusieurs étapes se dégrade nettement : de 4 à 19 points perdus sur des tests de raisonnement." } },
    { id: "q2", label: "Q2_K", bpw: 3.16, same: 71.1,
      note: { en: "Q2_K picks a different next word about 3 times in 10. Small models fall close to random on benchmarks.", fr: "Q2_K choisit un autre mot suivant environ 3 fois sur 10. Les petits modèles tombent près du hasard dans les tests." } }
  ];
  /* Points lost at each precision, per domain, before the model's fragility factor */
  const PENALTY = {
    legal: { bf16: 0, q8: 1, q4: 6, q3: 14, q2: 35 },
    med:   { bf16: 0, q8: 1, q4: 9, q3: 18, q2: 40 },
    def:   { bf16: 0, q8: 1, q4: 6, q3: 14, q2: 35 },
    code:  { bf16: 0, q8: 0, q4: 3, q3: 10, q2: 30 },
    fin:   { bf16: 0, q8: 1, q4: 7, q3: 16, q2: 38 },
    qfr:   { bf16: 0, q8: 1, q4: 12, q3: 20, q2: 40 }
  };

  const TEMPS = [
    { id: "0", label: "0", note: { en: "The most likely word every time. On a shared server, even this can vary: in one test, 1,000 identical requests gave 80 different answers.", fr: "Le mot le plus probable à chaque fois. Sur un serveur partagé, même cela peut varier : dans un test, 1 000 requêtes identiques ont donné 80 réponses différentes." } },
    { id: "0.7", label: "0.7", note: { en: "A typical default. Press “Run again”: the same setup can land on a better or worse answer.", fr: "Un réglage par défaut courant. Appuyez sur « Relancer » : la même configuration peut donner une meilleure ou une moins bonne réponse." } },
    { id: "1.5", label: "1.5", note: { en: "Far past the usual range. In a study of nine models, accuracy fell fast above 1.0 and text became incoherent around 1.6.", fr: "Bien au-delà de la plage habituelle. Dans une étude de neuf modèles, la précision chutait vite au-delà de 1,0 et le texte devenait incohérent vers 1,6." } }
  ];

  const TIERS = {
    A: { en: "Solid", fr: "Solide" },
    B: { en: "Usable, misses something", fr: "Utilisable, il manque quelque chose" },
    C: { en: "Wrong in a way that matters", fr: "Faux, et ça compte" },
    D: { en: "Broken", fr: "Cassé" },
    T: { en: "Off the rails", fr: "Déraillé" }
  };
  const tierOf = q => q >= 85 ? "A" : q >= 70 ? "B" : q >= 40 ? "C" : "D";

  /* ---------- prompts and reconstructed answers ---------- */
  const PROMPTS = window.LAB_PROMPTS;

  /* ---------- state ---------- */
  const st = { p: "legal", m: "qwen", q: "q4", t: "0", run: 0 };

  function quality(m, q, domain) {
    const base = m.score[domain];
    if (!m.open) return base;
    return base - PENALTY[domain][q] * m.frag;
  }
  function outcome() {
    const m = MODELS.find(x => x.id === st.m);
    const q = m.open ? st.q : "bf16";
    let score = quality(m, q, st.p);
    let tier = tierOf(score);
    const temp = m.noTemp || !m.open ? "default" : st.t;
    if (temp === "0.7") {
      const r = rng(hash(`${st.p}|${st.m}|${q}|${st.run}`));
      const noise = (r() + r() + r() - 1.5) * 14; /* about ±7 points, bell-shaped */
      tier = tierOf(score + noise);
    } else if (temp === "1.5") {
      const r = rng(hash(`hot|${st.p}|${st.m}|${q}|${st.run}`));
      tier = r() < 0.75 ? "T" : tierOf(score - 15);
    }
    return { m, q, tier, temp };
  }

  /* ---------- layout ---------- */
  root.innerHTML = `
    <div class="lab-head">
      <p class="lab-title">${bi({ en: "Same question, seven models", fr: "Même question, sept modèles" })}</p>
      <p class="lab-warn">${bi({ en: "<b>Reconstructed answers.</b> We wrote each answer to match what published studies measured for that kind of model and setting. They are not recorded outputs. <a href=\"#method\">How we built them</a>.", fr: "<b>Réponses reconstituées.</b> Nous avons rédigé chaque réponse pour refléter ce que les études publiées ont mesuré pour ce type de modèle et ce réglage. Ce ne sont pas des sorties enregistrées. <a href=\"#methode\">Comment nous les avons construites</a>." })}</p>
    </div>
    <div class="lab-tabs" role="tablist" aria-label="Prompt">${Object.entries(PROMPTS).map(([k, p]) =>
      `<button type="button" role="tab" data-p="${k}">${bi(p.label)}</button>`).join("")}</div>
    <div class="lab-prompt" aria-live="polite"></div>
    <div class="lab-controls">
      <div class="ctl"><span class="ctl-l">${bi({ en: "Model", fr: "Modèle" })}</span>
        <div class="seg seg-models">
          <span class="grp">${bi({ en: "Open weights", fr: "Poids ouverts" })}</span>
          ${MODELS.filter(m => m.open).map(m => `<button type="button" data-m="${m.id}">${m.name}</button>`).join("")}
          <span class="grp">${bi({ en: "Closed frontier", fr: "Fermés, de pointe" })}</span>
          ${MODELS.filter(m => !m.open).map(m => `<button type="button" data-m="${m.id}">${m.name}</button>`).join("")}
        </div></div>
      <div class="ctl"><span class="ctl-l">${bi({ en: "Precision", fr: "Précision" })}</span>
        <div class="seg seg-q">${QUANTS.map(q => `<button type="button" data-q="${q.id}">${q.label}</button>`).join("")}</div></div>
      <div class="ctl"><span class="ctl-l">${bi({ en: "Temperature", fr: "Température" })}</span>
        <div class="seg seg-t">${TEMPS.map(t => `<button type="button" data-t="${t.id}">${t.label}</button>`).join("")}
          <button type="button" class="rerun">${bi({ en: "↻ Run again", fr: "↻ Relancer" })}</button></div></div>
    </div>
    <div class="lab-out" aria-live="polite"></div>
    <div class="lab-grid-wrap">
      <p class="lab-sub">${bi({ en: "The whole picture for this question at temperature 0. Click a cell.", fr: "Le portrait complet pour cette question, à température 0. Cliquez sur une case." })}</p>
      <div class="lab-grid"></div>
      <p class="lab-legend">${["A", "B", "C", "D"].map(t => `<span><i class="tier-${t}"></i>${bi(TIERS[t])}</span>`).join("")}</p>
    </div>`;

  const $ = s => root.querySelector(s);
  const $$ = s => [...root.querySelectorAll(s)];

  function fits(m, q) {
    const need = m.total * QUANTS.find(x => x.id === q).bpw / 8 * 1.1;
    const tiers = [
      [24, { en: "a 24 GB gaming graphics card", fr: "une carte graphique de jeu de 24 Go" }],
      [32, { en: "a 32 GB RTX 5090", fr: "une RTX 5090 de 32 Go" }],
      [48, { en: "a Mac with 64 GB of memory", fr: "un Mac avec 64 Go de mémoire" }],
      [80, { en: "one 80 GB H100 data-centre GPU", fr: "un GPU de centre de données H100 de 80 Go" }],
      [96, { en: "a Mac with 128 GB of memory", fr: "un Mac avec 128 Go de mémoire" }],
      [141, { en: "one 141 GB H200 GPU", fr: "un GPU H200 de 141 Go" }],
      [640, { en: "a server with eight H100s", fr: "un serveur avec huit H100" }],
      [1128, { en: "a server with eight H200s", fr: "un serveur avec huit H200" }]
    ];
    const hit = tiers.find(([cap]) => need <= cap);
    return { need, where: hit ? hit[1] : { en: "more than one eight-GPU server", fr: "plus d’un serveur à huit GPU" } };
  }
  /* 10,000 answers: 2,000 tokens in and 500 out each, so 20M in and 5M out */
  function cost(m) {
    if (!m.price) return null;
    if (m.price.blended) return m.price.blended * 25;
    return m.price.in * 20 + m.price.out * 5;
  }

  function draw() {
    const P = PROMPTS[st.p];
    const { m, q, tier, temp } = outcome();
    const ans = P.tiers[tier];
    const Q = QUANTS.find(x => x.id === q);

    $$(".lab-tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.p === st.p));
    $$(".seg-models button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === st.m));
    $$(".seg-q button").forEach(b => { b.setAttribute("aria-pressed", m.open && b.dataset.q === st.q); b.disabled = !m.open; });
    $$(".seg-t button[data-t]").forEach(b => { b.setAttribute("aria-pressed", m.open && b.dataset.t === st.t); b.disabled = !m.open; });
    $(".rerun").disabled = !m.open || st.t === "0";

    $(".lab-prompt").innerHTML = `<span class="who">${bi({ en: "The question", fr: "La question" })}</span>${bi(P.prompt, "p")}${P.gloss ? bi(P.gloss, "p", "gloss") : ""}`;

    const f = m.open ? fits(m, q) : null;
    const c = cost(m);
    const facts = [];
    if (m.open) {
      facts.push(`<li><b>${bi({ en: "Memory for the weights", fr: "Mémoire pour les poids" })}</b>${bi({ en: `${gb(Math.round(m.total * Q.bpw / 8)).en}. Smallest fit: ${f.where.en}.`, fr: `${gb(Math.round(m.total * Q.bpw / 8)).fr}. Le plus petit appareil qui suffit : ${f.where.fr}.` })}</li>`);
      facts.push(`<li><b>${bi({ en: "Parameters", fr: "Paramètres" })}</b>${bi(m.active === m.total ? { en: `${m.total} billion, all used for every word (dense).`, fr: `${m.total} milliards, tous utilisés pour chaque mot (dense).` } : { en: `${m.total} billion stored, about ${m.active} billion used per word (mixture of experts).`, fr: `${m.total} milliards stockés, environ ${m.active} milliards utilisés par mot (mélange d’experts).` })}</li>`);
      facts.push(`<li><b>${bi({ en: "Where your prompt goes", fr: "Où va votre requête" })}</b>${bi({ en: "Wherever you run the file. The publisher never sees it.", fr: "Là où vous faites tourner le fichier. L’éditeur ne la voit jamais." })}</li>`);
    } else {
      facts.push(`<li><b>${bi({ en: "Size and precision", fr: "Taille et précision" })}</b>${bi({ en: "Not disclosed. You get whatever the vendor serves that day.", fr: "Non divulguées. Vous obtenez ce que le fournisseur sert ce jour-là." })}</li>`);
      facts.push(`<li><b>${bi({ en: "Where your prompt goes", fr: "Où va votre requête" })}</b>${bi({ en: "To the vendor’s servers, run by a US company.", fr: "Vers les serveurs du fournisseur, exploités par une entreprise américaine." })}</li>`);
    }
    facts.push(`<li><b>${bi({ en: "10,000 answers a month", fr: "10 000 réponses par mois" })}</b>${c == null
      ? bi({ en: "Self-hosted: you pay for the hardware, not per word.", fr: "Hébergé chez vous : vous payez le matériel, pas chaque mot." })
      : bi({ en: `About ${money(c).en} in API fees${m.open ? " from a hosting provider" : ""}, at list price, before any reasoning tokens.`, fr: `Environ ${money(c).fr} en frais d’API${m.open ? " chez un hébergeur" : ""}, au prix courant, avant les jetons de raisonnement.` })}</li>`);

    let setting;
    if (!m.open) setting = m.noTemp
      ? { en: "Anthropic’s API no longer accepts a temperature for Opus 5.5. You steer it with an “effort” setting and with instructions.", fr: "L’API d’Anthropic n’accepte plus de température pour Opus 5.5. On l’oriente avec un réglage d’« effort » et par des consignes." }
      : { en: "Shown at the vendor’s default settings. Closed reasoning models increasingly limit or ignore temperature.", fr: "Montré avec les réglages par défaut du fournisseur. Les modèles fermés à raisonnement limitent ou ignorent de plus en plus la température." };
    else setting = { en: `${Q.note.en} ${TEMPS.find(t => t.id === temp).note.en}`, fr: `${Q.note.fr} ${TEMPS.find(t => t.id === temp).note.fr}` };

    const label = m.open ? `${m.name} · ${Q.label} · T=${st.t}` : `${m.name}`;
    $(".lab-out").innerHTML = `
      <div class="ans tier-${tier}">
        <div class="ans-top"><span class="mdl">${label}</span><span class="badge">${bi(TIERS[tier])}</span><span class="recon">${bi({ en: "reconstruction", fr: "reconstitution" })}</span></div>
        <div class="ans-body">${bi({ en: render(ans.en), fr: render(ans.fr) }, "div")}${ans.gloss ? bi(ans.gloss, "p", "gloss") : ""}</div>
        <div class="ans-why"><b>${bi({ en: "What an expert would flag", fr: "Ce qu’un expert relèverait" })}</b>${bi(ans.why, "p")}</div>
        ${m.open && P.evidence[q] ? `<div class="ans-why ev"><b>${bi({ en: "What studies found for this field", fr: "Ce que les études ont trouvé dans ce domaine" })}</b>${bi(P.evidence[q], "p")}</div>` : ""}
      </div>
      <div class="facts">
        <p class="who-m">${m.name}<span>${bi(m.who)}</span></p>
        <ul>${facts.join("")}</ul>
        <p class="setting">${bi(setting)}</p>
      </div>`;

    /* grid: deterministic tiers (temperature 0) */
    const head = `<div class="g-row g-head"><span></span>${QUANTS.map(x => `<span>${x.label}</span>`).join("")}</div>`;
    const rows = MODELS.map(mm => {
      const cells = mm.open
        ? QUANTS.map(x => { const t = tierOf(quality(mm, x.id, st.p)); return `<button type="button" class="cell tier-${t}" data-gm="${mm.id}" data-gq="${x.id}" aria-label="${mm.name} ${x.label}: ${TIERS[t].en}"${mm.id === st.m && x.id === st.q ? ' aria-current="true"' : ""}></button>`; }).join("")
        : (() => { const t = tierOf(quality(mm, "bf16", st.p)); return `<button type="button" class="cell wide tier-${t}" data-gm="${mm.id}" aria-label="${mm.name}: ${TIERS[t].en}"${mm.id === st.m ? ' aria-current="true"' : ""}>${bi({ en: "served by the vendor", fr: "servi par le fournisseur" })}</button>`; })();
      return `<div class="g-row"><span class="g-name">${mm.name}</span>${cells}</div>`;
    }).join("");
    $(".lab-grid").innerHTML = head + rows;
    $$(".lab-grid .cell").forEach(b => b.addEventListener("click", () => {
      st.m = b.dataset.gm; if (b.dataset.gq) st.q = b.dataset.gq; st.t = "0"; st.run = 0; draw();
    }));
  }

  root.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.dataset.p) { st.p = b.dataset.p; st.run = 0; }
    else if (b.dataset.m) { st.m = b.dataset.m; st.run = 0; }
    else if (b.dataset.q) { st.q = b.dataset.q; st.run = 0; }
    else if (b.dataset.t) { st.t = b.dataset.t; st.run = 0; }
    else if (b.classList.contains("rerun")) st.run++;
    else return;
    draw();
  });
  draw();
})();
