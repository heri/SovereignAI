/* Animated bar charts for blog posts. No dependencies.
   Markup: <figure class="chart" data-chart="ID"> with a <script type="application/json" id="ID"> holding:
   { "max": 24, "unit": "count"|"pct", "of": {"en":"of 24","fr":"sur 24"},
     optional "prefix"/"suffix": {"en":"$","fr":""} around counts, "head": {"en":"Reason","fr":"Raison"} for the table,
     "series": [{"key":"a","en":"Companies","fr":"Entreprises"}, ...],
     "rows": [{"en":"…","fr":"…","v":[13], "who":{"en":"…","fr":"…"}}] }
   Text is written in both languages with data-l spans, so the language toggle needs no re-render. */
(function(){
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bi = (o, cls) => `<span data-l="en"${cls?` class="${cls}"`:""}>${o.en}</span><span data-l="fr"${cls?` class="${cls}"`:""}>${o.fr}</span>`;
  /* Numbers get each language's separators (1,200 / 1 200) and optional currency or unit text */
  const num = (v, l) => v.toLocaleString(l === "fr" ? "fr-CA" : "en-CA");
  const fmt = (v, d) => {
    if (d.unit === "pct") return bi({en: `${num(v, "en")} %`, fr: `${num(v, "fr")} %`});
    const p = d.prefix || {en:"",fr:""}, s = d.suffix || {en:"",fr:""};
    return bi({en: p.en + num(v, "en") + s.en, fr: p.fr + num(v, "fr") + s.fr});
  };

  document.querySelectorAll("figure.chart[data-chart]").forEach(fig => {
    const data = JSON.parse(document.getElementById(fig.dataset.chart).textContent);
    const multi = data.series.length > 1;
    const plot = fig.querySelector(".plot");

    if (multi) {
      const lg = document.createElement("div");
      lg.className = "legend";
      lg.innerHTML = data.series.map((s, i) => `<span><i class="sw s${i}"></i>${bi(s)}</span>`).join("");
      plot.before(lg);
    }

    /* Pie: "type":"pie", one value per row, optional "centre"/"centreSub" text for the middle */
    const pie = data.type === "pie";
    if (pie) {
      const cols = ["#4d8bff", "#e76624", "#00a888", "#6b7a96"];
      const total = data.rows.reduce((t, r) => t + r.v[0], 0);
      let at = 0;
      const stops = [];
      data.rows.forEach((r, i) => {
        if (!r.v[0]) return;
        const end = at + (r.v[0] / total) * 360;
        stops.push(`${cols[i % cols.length]} ${at}deg ${end - 1}deg`, `var(--panel) ${end - 1}deg ${end}deg`);
        at = end;
      });
      const pct = v => { const n = Math.round((v / total) * 100); return bi({en: `${n}%`, fr: `${n} %`}); };
      const mid = data.centre ? `<div class="hole"><b>${bi(data.centre)}</b>${data.centreSub ? `<span>${bi(data.centreSub)}</span>` : ""}</div>` : `<div class="hole"></div>`;
      plot.classList.add("pie-wrap");
      plot.innerHTML = `<div class="pie" style="background:conic-gradient(${stops.join(",")})">${mid}</div><ul class="pl">` +
        data.rows.map((r, i) => `<li><i class="sw${r.v[0] ? "" : " none"}" style="--c:${cols[i % cols.length]}"></i><span class="pn">${bi(r)}</span><span class="pv">${data.unit === "pct" ? fmt(r.v[0], data) : `${fmt(r.v[0], data)} · ${pct(r.v[0])}`}</span></li>`).join("") + `</ul>`;
    } else plot.innerHTML = data.rows.map((r, ri) => {
      const bars = r.v.map((v, si) => {
        const w = (v / data.max) * 100;
        const label = data.unit === "pct" ? fmt(v, data) : `${fmt(v, data)}${data.of ? ` <span class="of">${bi(data.of)}</span>` : ""}`;
        return `<div class="bar-line"><div class="bar s${si}" style="--w:${w}%;--d:${(ri * 70 + si * 40)}ms"></div><span class="val">${label}</span></div>`;
      }).join("");
      return `<div class="row${multi ? " multi" : ""}" tabindex="0" data-i="${ri}"><div class="lbl">${bi(r)}</div><div class="track">${bars}</div></div>`;
    }).join("");

    /* Table view: same data, for screen readers and anyone who prefers numbers */
    const tbl = fig.querySelector("details .tbl");
    if (tbl) {
      const head = `<tr><th>${bi(data.head || {en:"Reason",fr:"Raison"})}</th>${data.series.map(s => `<th>${bi(s)}</th>`).join("")}${data.rows[0].who ? `<th>${bi(data.whoHead || {en:"Who says it",fr:"Qui le dit"})}</th>` : ""}</tr>`;
      const body = data.rows.map(r => `<tr><td>${bi(r)}</td>${r.v.map(v => `<td class="num">${fmt(v, data)}</td>`).join("")}${r.who ? `<td>${bi(r.who)}</td>` : ""}</tr>`).join("");
      tbl.innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
    }

    /* Hover / focus tooltip */
    const tip = document.createElement("div");
    tip.className = "tip"; tip.setAttribute("role", "status");
    fig.appendChild(tip);
    const show = row => {
      const r = data.rows[+row.dataset.i];
      const vals = r.v.map((v, si) => `<div class="tv"><i class="sw s${si}"></i>${multi ? bi(data.series[si]) + " " : ""}<b>${fmt(v, data)}</b>${!multi && data.of ? " " + bi(data.of) : ""}</div>`).join("");
      tip.innerHTML = `<div class="tt">${bi(r)}</div>${vals}${r.who ? `<div class="tw">${bi(r.who)}</div>` : ""}`;
      const fb = fig.getBoundingClientRect(), rb = row.getBoundingClientRect();
      tip.style.top = `${rb.bottom - fb.top + 6}px`;
      tip.classList.add("on");
    };
    const hide = () => tip.classList.remove("on");
    plot.querySelectorAll(".row").forEach(row => {
      row.addEventListener("pointerenter", () => show(row));
      row.addEventListener("pointerleave", hide);
      row.addEventListener("focus", () => show(row));
      row.addEventListener("blur", hide);
    });

    /* Grow the bars when the chart scrolls into view */
    if (reduce || !("IntersectionObserver" in window)) { fig.classList.add("in"); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { fig.classList.add("in"); io.disconnect(); }
    }), { threshold: 0.25 });
    io.observe(fig);
  });

  /* Stat tiles count up once visible */
  document.querySelectorAll(".stats [data-count]").forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce || !("IntersectionObserver" in window)) { el.textContent = end + suf; return; }
    el.textContent = "0" + suf;
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 900;
      const step = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
  });
})();
