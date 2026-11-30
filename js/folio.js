{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = window.PROJECTS, S = window.SKILLS, A = window.AREAS;
const areaName = id => (A.find(a => a.id === id) || {}).name || id;
const state = {area:"todos", skill:null};

/* evidencia por habilidad */
const ev = {};
S.forEach(s => ev[s.id] = {core:[], aux:[]});
P.forEach(p => Object.entries(p.skills).forEach(([k, l]) => { if (ev[k]) (l === 2 ? ev[k].core : ev[k].aux).push(p); }));
const count = id => ev[id].core.length + ev[id].aux.length;

/* KPIs */
$("#kpis").innerHTML = window.KPIS.map(k =>
  `<div><dd>${esc(k.k === "proyectos" ? P.length : k.v)}</dd><dt>${esc(k.label)}</dt></div>`).join("");

/* tooltip */
const tip = $("#tip");
const showTip = (e, html) => {
  tip.innerHTML = html; tip.hidden = false;
  const r = tip.getBoundingClientRect();
  const x = Math.min(e.clientX + 14, innerWidth - r.width - 8);
  const y = e.clientY + 16 + r.height > innerHeight ? e.clientY - r.height - 12 : e.clientY + 16;
  tip.style.left = Math.max(8, x) + "px"; tip.style.top = y + "px";
};
const hideTip = () => { tip.hidden = true; };

/* barras por habilidad, agrupadas por área */
const maxC = Math.max(...S.map(s => count(s.id)));
$("#skillBars").innerHTML = A.map(a => {
  const rows = S.filter(s => s.area === a.id).sort((x, y) => count(y.id) - count(x.id));
  return `<div class="bar-set"><div class="bar-group">${esc(a.name)}</div>` + rows.map(s => {
    const c = count(s.id);
    return `<button class="bar" role="listitem" data-skill="${s.id}" aria-label="${esc(s.name)}: ${c} proyectos">
      <span class="nm">${esc(s.name)}</span>
      <span class="tr"><span class="fl" style="width:${(c / maxC * 100).toFixed(1)}%"></span></span>
      <span class="v">${c}</span></button>`;
  }).join("") + `</div>`;
}).join("");

const skillTip = id => {
  const s = S.find(x => x.id === id), e = ev[id];
  const li = arr => arr.map(p => esc(p.short)).join(", ") || "—";
  return `<b>${esc(s.name)}</b><br>Central: ${li(e.core)}<br>Apoyo: ${li(e.aux)}`;
};
document.querySelectorAll(".bar").forEach(b => {
  b.addEventListener("mousemove", e => { showTip(e, skillTip(b.dataset.skill)); highlight(b.dataset.skill); });
  b.addEventListener("mouseleave", () => { hideTip(); highlight(state.skill); });
  b.addEventListener("click", () => { setSkill(state.skill === b.dataset.skill ? null : b.dataset.skill); });
});

/* radar por área */
const areaScore = A.map(a => {
  const ids = S.filter(s => s.area === a.id).map(s => s.id);
  let sum = 0; P.forEach(p => ids.forEach(i => sum += p.skills[i] || 0));
  return {a, sum, n: new Set(P.filter(p => ids.some(i => p.skills[i])).map(p => p.id)).size};
});
const maxSum = Math.max(...areaScore.map(x => x.sum));
$("#areaList").innerHTML = areaScore.map(x => `<li><span>${esc(x.a.name)}</span><b>${x.n} proyectos</b></li>`).join("");

const fig = $("#radar");
const drawRadar = () => {
  const W = fig.clientWidth, H = fig.clientHeight;
  const cx = W / 2, cy = H / 2, R = Math.max(40, Math.min(W / 2 - 98, H / 2 - 40));
  const n = A.length, ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
  const pt = (i, r) => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
  let g = "";
  [0.25, 0.5, 0.75, 1].forEach(f => {
    g += `<polygon points="${A.map((_, i) => pt(i, R * f).join(",")).join(" ")}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
  });
  A.forEach((a, i) => {
    const [x, y] = pt(i, R);
    g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const [lx, ly] = pt(i, R + 14);
    const anchor = Math.abs(lx - cx) < 4 ? "middle" : lx > cx ? "start" : "end";
    const dy = ly < cy - R * 0.5 ? -4 : ly > cy + R * 0.5 ? 14 : 4;
    const words = a.name.split(" ");
    const l1 = words.length > 2 ? words.slice(0, 2).join(" ") : a.name;
    const l2 = words.length > 2 ? words.slice(2).join(" ") : "";
    g += `<text x="${lx}" y="${ly + dy}" text-anchor="${anchor}">${esc(l1)}${l2 ? `<tspan x="${lx}" dy="15">${esc(l2)}</tspan>` : ""}</text>`;
  });
  const pts = areaScore.map((x, i) => pt(i, R * x.sum / maxSum));
  g += `<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="var(--accent)" fill-opacity=".16" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`;
  pts.forEach((p, i) => {
    g += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/>
      <circle cx="${p[0]}" cy="${p[1]}" r="16" fill="transparent" data-i="${i}" class="hit"/>`;
  });
  fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`;
  fig.querySelectorAll(".hit").forEach(c => {
    const x = areaScore[+c.dataset.i];
    c.addEventListener("mousemove", e => showTip(e, `<b>${esc(x.a.name)}</b><br>${x.n} proyectos · intensidad ${Math.round(x.sum / maxSum * 100)} %`));
    c.addEventListener("mouseleave", hideTip);
  });
};
const radarObs = new ResizeObserver(drawRadar); radarObs.observe(fig);

/* matriz proyecto × habilidad */
const cols = A.flatMap(a => S.filter(s => s.area === a.id));
const head = `<thead><tr><th></th>${cols.map(s => `<th data-col="${s.id}" title="${esc(s.name)}"><span>${esc(s.name)}</span></th>`).join("")}</tr></thead>`;
const body = `<tbody>${P.map(p => `<tr data-p="${p.id}"><th>${esc(p.short)}</th>${cols.map(s => {
  const l = p.skills[s.id] || 0;
  return `<td class="${l ? "l" + l : ""}" data-col="${s.id}" data-l="${l}" aria-label="${esc(p.short)} · ${esc(s.name)}: ${l === 2 ? "central" : l === 1 ? "apoyo" : "no aplica"}"></td>`;
}).join("")}</tr>`).join("")}</tbody>`;
$("#matrix").innerHTML = head + body;
$("#matrix").addEventListener("mousemove", e => {
  const td = e.target.closest("td");
  if (!td) return hideTip();
  const p = P.find(x => x.id === td.parentElement.dataset.p), s = S.find(x => x.id === td.dataset.col);
  const l = +td.dataset.l;
  showTip(e, `<b>${esc(p.short)}</b><br>${esc(s.name)}: ${l === 2 ? "central" : l === 1 ? "de apoyo" : "no aplica"}`);
});
$("#matrix").addEventListener("mouseleave", hideTip);

function highlight(id) {
  document.querySelectorAll(".matrix th.hl").forEach(t => t.classList.remove("hl"));
  document.querySelectorAll(".matrix tbody tr").forEach(tr => {
    tr.classList.toggle("dim", !!id && !P.find(p => p.id === tr.dataset.p).skills[id]);
  });
  if (id) { const th = document.querySelector(`.matrix th[data-col="${id}"]`); if (th) th.classList.add("hl"); }
  document.querySelectorAll(".bar").forEach(b => b.classList.toggle("on", b.dataset.skill === state.skill));
}

/* filtros y tarjetas */
$("#filters").innerHTML = [{id:"todos", name:"Todos"}, ...A].map(a =>
  `<button type="button" data-area="${a.id}" aria-pressed="${a.id === "todos"}">${esc(a.name)}</button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  state.area = b.dataset.area; state.skill = null;
  document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  render(); highlight(null);
});

function setSkill(id) {
  state.skill = id; state.area = "todos";
  document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x.dataset.area === "todos"));
  render(); highlight(id);
  if (id) $("#proyectos").scrollIntoView({block:"start"});
}

const card = p => {
  const links = (p.links || []).filter(l => window.MOSTRAR_ENLACES_CLIENTE || !l.client);
  const tags = Object.entries(p.skills).sort((a, b) => b[1] - a[1]).map(([k]) => S.find(s => s.id === k)).filter(Boolean);
  return `<article class="card" id="p-${p.id}">
    <p class="ctx">${esc(p.areas.map(areaName).join(" · "))}</p>
    <h3>${esc(p.title)}</h3>
    <p class="ctx">${esc(p.ctx)}</p>
    <dl><dt>Reto</dt><dd>${esc(p.problem)}</dd><dt>Solución</dt><dd>${esc(p.solution)}</dd><dt>Stack</dt><dd>${esc(p.stack)}</dd></dl>
    <p class="res">${esc(p.result)}</p>
    ${links.length ? `<div class="links">${links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
    <div class="tags">${tags.map(s => `<span>${esc(s.name)}</span>`).join("")}</div>
  </article>`;
};

function render() {
  const list = P.filter(p => (state.area === "todos" || p.areas.includes(state.area)) && (!state.skill || p.skills[state.skill]));
  $("#cards").innerHTML = list.map(card).join("") || `<p>No hay proyectos con este filtro.</p>`;
  const as = $("#activeSkill");
  if (state.skill) {
    as.hidden = false;
    as.innerHTML = `${list.length} proyectos con <b>${esc(S.find(s => s.id === state.skill).name)}</b>. <button type="button" id="clearSkill">Quitar filtro</button>`;
    $("#clearSkill").addEventListener("click", () => { setSkill(null); });
  } else as.hidden = true;
}
render();

/* trayectoria */
$("#timeline").innerHTML = window.TIMELINE.map(t =>
  `<li><span class="when">${esc(t.when)}</span><b>${esc(t.what)}</b><span>${esc(t.where)}</span><p>${esc(t.note)}</p></li>`).join("");
$("#education").innerHTML = window.EDUCATION.map(e => `<li><b>${esc(e.t)}</b><span>${esc(e.s)}</span></li>`).join("");
$("#certs").innerHTML = window.CERTS.map(c => `<li>${esc(c)}</li>`).join("");
$("#pubs").innerHTML = window.PUBS.map(c => `<li>${esc(c)}</li>`).join("");
}
