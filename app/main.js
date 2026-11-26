// NusaData — client logic. No network requests: every figure comes from data.js.
// Views are hash routes (#/overview, #/economy, #/people, #/provinces,
// #/trade, #/sources) so every page is reached by a link and is bookmarkable.

import { META, HEADLINE, SERIES, PEOPLE, PROVINCES, ISLANDS, TRADE, RELEASES, SOURCES, NOTES } from "./data.js";

const view = document.getElementById("view");
const fmt = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

// ---------- SVG charts (drawn from data, no libraries) ----------

function svgOpen(w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Chart" preserveAspectRatio="xMidYMid meet">`;
}

function barChart(series, { highlightLast = true } = {}) {
  const W = 720, H = 300, padL = 56, padB = 34, padT = 18;
  const vals = series.values.map(([, v]) => v);
  const lo = Math.min(0, ...vals), hi = Math.max(...vals);
  const iw = W - padL - 16, ih = H - padT - padB;
  const n = vals.length, bw = Math.min(34, (iw / n) * 0.62);
  const y = (v) => padT + ih - ((v - lo) / (hi - lo || 1)) * ih;
  const x = (i) => padL + (i + 0.5) * (iw / n) - bw / 2;
  let s = svgOpen(W, H);
  // gridlines + y labels
  const steps = 4;
  for (let g = 0; g <= steps; g++) {
    const v = lo + ((hi - lo) * g) / steps;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${W - 16}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b6558">${fmt(v, Math.abs(v) < 10 ? 1 : 0)}</text>`;
  }
  // zero line
  if (lo < 0) s += `<line x1="${padL}" y1="${y(0)}" x2="${W - 16}" y2="${y(0)}" stroke="#12261f" stroke-width="1.5"/>`;
  series.values.forEach(([yr, v], i) => {
    const last = i === series.values.length - 1;
    const color = v < 0 ? "#b3402e" : last && highlightLast ? "#d9930d" : "#0e6b5c";
    const top = y(Math.max(v, 0)), bot = y(Math.min(v, 0));
    s += `<rect x="${x(i)}" y="${top}" width="${bw}" height="${Math.max(1, bot - top)}" rx="3" fill="${color}"><title>${yr}: ${fmt(v, 2)}</title></rect>`;
    if (i % 2 === 0 || last) s += `<text x="${x(i) + bw / 2}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#6b6558">${yr}</text>`;
    if (last) s += `<text x="${x(i) + bw / 2}" y="${top - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#12261f">${fmt(v, 2)}</text>`;
  });
  return s + "</svg>";
}

function lineChart(series) {
  const W = 720, H = 300, padL = 56, padB = 34, padT = 24;
  const vals = series.values.map(([, v]) => v);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = hi - lo || 1;
  const iw = W - padL - 16, ih = H - padT - padB;
  const px = (i) => padL + (i / (vals.length - 1)) * iw;
  const py = (v) => padT + ih - ((v - lo) / span) * ih;
  let s = svgOpen(W, H);
  const steps = 4;
  for (let g = 0; g <= steps; g++) {
    const v = lo + (span * g) / steps, yy = py(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${W - 16}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b6558">${fmt(v, 0)}</text>`;
  }
  const pts = series.values.map(([yr, v], i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="#0e6b5c" stroke-width="2.5" stroke-linejoin="round"/>`;
  series.values.forEach(([yr, v], i) => {
    const last = i === series.values.length - 1;
    s += `<circle cx="${px(i)}" cy="${py(v)}" r="${last ? 5 : 3}" fill="${last ? "#d9930d" : "#0e6b5c"}" stroke="#fff" stroke-width="1.5"><title>${yr}: ${fmt(v, 1)}</title></circle>`;
    if (i % 2 === 0 || last) s += `<text x="${px(i)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#6b6558">${yr}</text>`;
  });
  const [lyr, lv] = series.values[series.values.length - 1];
  s += `<text x="${px(vals.length - 1)}" y="${py(lv) - 12}" text-anchor="end" font-size="13" font-weight="700" fill="#12261f">${lyr}: ${fmt(lv, 1)}</text>`;
  return s + "</svg>";
}

function hbar(label, pct, color = "#0e6b5c") {
  return `<div class="hbar-row"><span class="hbar-label">${label}</span><div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:${color}"></div></div><span class="hbar-val">${fmt(pct, 1)}%</span></div>`;
}

// ---------- shared bits ----------

function statCards() {
  return `<section class="cards" aria-label="Key figures">` + HEADLINE.map((h) => `
    <article class="card"><p class="card-label">${h.label}</p>
    <p class="card-value">${h.value}</p>
    <p class="card-sub">${h.sub}</p><p class="card-note">${h.note}</p></article>`).join("") + `</section>`;
}

function dataTable(rows, head) {
  return `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")
  }</tbody></table></div>`;
}

function sourceLine(source) {
  return `<p class="source-line">Source: ${source}</p>`;
}

// ---------- views ----------

function overview() {
  const g = SERIES.gdpGrowth;
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · ${META.country}</p>
    <h1>Indonesia<br>in numbers.</h1>
    <p class="lede">${META.tagline} Population, economy, people, prices and trade — every figure traced to the publisher that released it.</p>
    <p class="vintage">${META.vintage} · Updated ${META.updated}</p>
    <div class="hero-links">
      <a class="btn" href="#/economy">Explore the economy →</a>
      <a class="btn ghost" href="#/provinces">See the provinces →</a>
    </div>
  </section>
  ${statCards()}
  <section class="panel">
    <div class="panel-head"><h2>Growth, year by year</h2>
      <div class="switcher" role="group" aria-label="Choose a series">
        <button data-series="gdpGrowth" class="on" type="button">GDP growth</button>
        <button data-series="gdpNominal" type="button">GDP level</button>
        <button data-series="population" type="button">Population</button>
      </div>
    </div>
    <div id="chart-slot">${barChart(g)}</div>
    <p class="chart-caption" id="chart-caption">${g.title} (${g.unit}) — ${g.source}. The 2020 bar is the pandemic contraction; growth has held near 5% every year since.</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>At a glance</h2>
      ${dataTable([
        ["Capital", "Jakarta"],
        ["Land area", "1,892,555 km²"],
        ["Population density", "149 people per km² (2023)"],
        ["Currency", "Rupiah (IDR)"],
        ["GDP (PPP)", "$5.05 trillion (2025)"],
        ["GDP per person (PPP)", "$17,660 (2025)"],
        ["Human Development Index", "0.728 — high (2023)"],
      ], ["Indicator", "Value"])}
      ${sourceLine("BPS; World Bank; IMF WEO; UNDP")}
    </section>
    <section class="panel">
      <h2>Latest releases</h2>
      <ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`).join("")}</ul>
      <p class="more"><a href="#/sources">How every figure is sourced →</a></p>
    </section>
  </div>`;
}

function economy() {
  return `
  <section class="page-head"><p class="eyebrow">Economy</p><h1>The economy: big, steady, still growing.</h1>
  <p class="lede">Indonesia is the world's 16th largest economy and the largest in Southeast Asia. Growth has run at about 5% a year for a decade, interrupted only by the pandemic year of 2020.</p></section>
  ${statCards()}
  <section class="panel"><h2>GDP, 2015–2025</h2>
    ${lineChart(SERIES.gdpNominal)}
    <p class="chart-caption">${SERIES.gdpNominal.title} (${SERIES.gdpNominal.unit}) — ${SERIES.gdpNominal.source}. Nominal GDP rose from $861bn in 2015 to $1.45tn in 2025.</p>
  </section>
  <section class="panel"><h2>Growth and prices, 2015–2025</h2>
    ${dataTable(SERIES.gdpGrowth.values.map(([y, v]) => [
      y, fmt(v, 2) + "%",
      fmt(SERIES.cpi.values.find(([yy]) => yy === y)[1], 1) + "%",
      "$" + fmt(SERIES.gdpNominal.values.find(([yy]) => yy === y)[1], 0) + "bn",
    ]), ["Year", "Real GDP growth", "CPI inflation", "GDP (nominal)"])}
    ${sourceLine("BPS (growth); World Bank (inflation, GDP); IMF (2025 GDP)")}
  </section>
  <section class="panel"><h2>Trade and the public purse</h2>
    ${dataTable(TRADE.facts.map((f) => [f.indicator, f.value, f.year, f.source]), ["Indicator", "Value", "Year", "Source"])}
    <p class="chart-caption">Goods trade ran a US$ 31.0 billion surplus in 2024 (exports $264.7bn, imports $233.7bn) — down from $36.9bn in 2023. Source: BPS.</p>
  </section>`;
}

function people() {
  return `
  <section class="page-head"><p class="eyebrow">People</p><h1>283 million people, still young.</h1>
  <p class="lede">More than two in three Indonesians are of working age. Life expectancy is 71 years, cities hold 59% of the population, and almost three quarters are online.</p></section>
  <section class="panel"><h2>Who lives here — age structure, 2024</h2>
    ${PEOPLE.ageStructure.map((a) => hbar(a.band, a.share, a.band.startsWith("15") ? "#0e6b5c" : "#d9930d")).join("")}
    <p class="chart-caption">Share of population by age band. Source: World Bank WDI. The wide working-age band is the demographic dividend: a large workforce relative to dependants.</p>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Health and learning</h2>
      ${dataTable(PEOPLE.rows.map((r) => [r.indicator, r.value, r.year, r.source]), ["Indicator", "Value", "Year", "Source"])}
    </section>
    <section class="panel"><h2>Work and incomes</h2>
      ${dataTable(PEOPLE.labour.map((r) => [r.indicator, r.value, r.year, r.source]), ["Indicator", "Value", "Year", "Source"])}
      <p class="chart-caption">Two unemployment measures exist side by side: the World Bank's modelled estimate (3.3%) and BPS's survey-based open rate (4.76%). See the Sources page for why they differ.</p>
      <p class="more"><a href="#/provinces">Where people live →</a></p>
    </section>
  </div>`;
}

let provSort = "pop", provQuery = "";
function provinces() {
  const rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(provQuery) || p.capital.toLowerCase().includes(provQuery) || p.island.toLowerCase().includes(provQuery));
  const sorted = [...rows].sort((a, b) => provSort === "name" ? a.name.localeCompare(b.name) : provSort === "share" ? (b.pop / 283.5) - (a.pop / 283.5) : b.pop - a.pop);
  const total = 283.5;
  return `
  <section class="page-head"><p class="eyebrow">Provinces</p><h1>Where 283 million people live.</h1>
  <p class="lede">Java holds 158 million people — more than half the country — on an island smaller than the UK. West Java alone has more people than Spain.</p></section>
  <section class="panel">
    <div class="panel-head"><h2>Provinces by population, 2024</h2>
      <div class="toolbar">
        <label class="search-label">Search <input id="prov-search" type="search" placeholder="Province, capital or island…" value="${provQuery.replace(/"/g, "&quot;")}" aria-label="Search provinces"></label>
        <div class="switcher" role="group" aria-label="Sort provinces">
          <button data-sort="pop" class="${provSort === "pop" ? "on" : ""}" type="button">Most people</button>
          <button data-sort="name" class="${provSort === "name" ? "on" : ""}" type="button">A–Z</button>
          <button data-sort="share" class="${provSort === "share" ? "on" : ""}" type="button">Share</button>
        </div>
        <button id="csv-btn" class="btn small" type="button">Download CSV</button>
      </div>
    </div>
    <div id="prov-table">${dataTable(sorted.map((p) => [
      p.name, p.capital, p.island, fmt(p.pop, 1) + "m", fmt((p.pop / total) * 100, 1) + "%",
    ]), ["Province", "Capital", "Island", "Population", "Share of Indonesia"])}</div>
    <p class="chart-caption" id="prov-count">${sorted.length} of ${PROVINCES.length} provinces shown. Source: BPS 2024 estimates, compiled. Shares are of the World Bank 2024 population of 283.5 million.</p>
  </section>
  <section class="panel"><h2>Island groups, mid-2025</h2>
    ${ISLANDS.map((g) => hbar(`${g.group} — ${fmt(g.pop, 1)}m`, (g.pop / 284.4) * 100)).join("")}
    ${sourceLine("BPS, mid-2025. Island totals add to 284.4 million.")}
  </section>`;
}

function trade() {
  return `
  <section class="page-head"><p class="eyebrow">Prices &amp; trade</p><h1>Prices cooled. Trade still earns a surplus.</h1>
  <p class="lede">Inflation fell from 4.2% in 2022 to 1.9% in 2025. Goods exports reached $264.7 billion in 2024, and China takes nearly a third of imports.</p></section>
  <section class="panel"><h2>Consumer price inflation, 2015–2025</h2>
    ${barChart(SERIES.cpi)}
    <p class="chart-caption">${SERIES.cpi.title} (${SERIES.cpi.unit}) — ${SERIES.cpi.source}. The 2022 spike followed the global energy shock; inflation has been inside Bank Indonesia's 1.5–3.5% target band since 2023.</p>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Goods trade, US$ billion</h2>
      ${dataTable(TRADE.years.map((t) => [t.year, "$" + fmt(t.exports, 1) + "bn", "$" + fmt(t.imports, 1) + "bn", "$" + fmt(t.surplus, 1) + "bn"]), ["Year", "Exports", "Imports", "Surplus"])}
      ${sourceLine("BPS — exports and imports of goods.")}
    </section>
    <section class="panel"><h2>Trade in context</h2>
      ${dataTable(TRADE.facts.map((f) => [f.indicator, f.value, f.year, f.source]), ["Indicator", "Value", "Year", "Source"])}
    </section>
  </div>`;
}

function sources() {
  return `
  <section class="page-head"><p class="eyebrow">Sources &amp; method</p><h1>Where every number comes from.</h1>
  <p class="lede">A statistics site is only as good as its sources. Every figure on this site names its publisher below; nothing here is estimated by us.</p></section>
  <section class="panel"><h2>Publishers</h2>
    <ul class="sources-list">${SOURCES.map((s) => `<li><strong>${s.publisher}</strong><p>${s.items}</p></li>`).join("")}</ul>
  </section>
  <section class="panel"><h2>Read this before quoting a figure</h2>
    <ol class="notes-list">${NOTES.map((n) => `<li>${n}</li>`).join("")}</ol>
    <p class="chart-caption">${META.vintage} · Updated ${META.updated}. Figures are shown as published; later revisions by the publishers may change them.</p>
  </section>`;
}

// ---------- router ----------

const ROUTES = { overview, economy, people, provinces, trade, sources };
const TITLES = {
  overview: "Indonesia in Numbers — NusaData",
  economy: "Economy — Indonesia in Numbers",
  people: "People — Indonesia in Numbers",
  provinces: "Provinces — Indonesia in Numbers",
  trade: "Prices & Trade — Indonesia in Numbers",
  sources: "Sources & Method — Indonesia in Numbers",
};

function currentRoute() {
  const h = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[h] ? h : "overview";
}

function render() {
  const route = currentRoute();
  view.innerHTML = ROUTES[route]();
  document.title = TITLES[route];
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#/" + route);
    if (a.getAttribute("href") === "#/" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  bind(route);
  window.scrollTo(0, 0);
}

function bind(route) {
  // Overview: switch the chart series.
  view.querySelectorAll("[data-series]").forEach((btn) => {
    btn.addEventListener("click", () => {
      view.querySelectorAll("[data-series]").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      const s = SERIES[btn.dataset.series];
      document.getElementById("chart-slot").innerHTML = s === SERIES.gdpNominal ? lineChart(s) : barChart(s);
      document.getElementById("chart-caption").textContent =
        `${s.title} (${s.unit}) — ${s.source}. ` +
        (s === SERIES.gdpGrowth ? "The 2020 bar is the pandemic contraction; growth has held near 5% every year since." :
         s === SERIES.gdpNominal ? "Nominal GDP rose from $861bn in 2015 to $1.45tn in 2025." :
         "Population rose from 255.5 million in 2015 to 284.4 million in 2025 (BPS mid-year estimates).");
    });
  });
  if (route !== "provinces") return;
  // Provinces: live search, sort, CSV download.
  const search = document.getElementById("prov-search");
  const apply = () => { view.innerHTML = provinces(); bind("provinces"); const s2 = document.getElementById("prov-search"); s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); };
  search.addEventListener("input", () => { provQuery = search.value.trim().toLowerCase(); apply(); });
  view.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => { provSort = btn.dataset.sort; apply(); });
  });
  document.getElementById("csv-btn").addEventListener("click", () => {
    const lines = ["Province,Capital,Island,Population (millions),Share of Indonesia (%)"];
    [...PROVINCES].sort((a, b) => b.pop - a.pop).forEach((p) => {
      lines.push([p.name, p.capital, p.island, p.pop.toFixed(1), ((p.pop / 283.5) * 100).toFixed(1)].join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "indonesia-provinces-2024.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

window.addEventListener("hashchange", render);
render();
