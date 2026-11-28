// Main: routing, search and filters. The list page keeps its filter state in
// memory while you browse; a detail page is a hash route #/deal/<id>.
import { deals, categories, stores } from "./deals.js";
import { discountPercent, compareDeals } from "./verdict.js";
import { renderDealList, renderDealDetail, dealById } from "./views.js";

const app = document.getElementById("app");

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "best",
};

function filterDeals() {
  const q = state.query.trim().toLowerCase();
  return deals
    .filter((d) => (state.category === "All" ? true : d.category === state.category))
    .filter((d) => (state.store === "All" ? true : d.store === state.store))
    .filter((d) => discountPercent(d) >= state.minOff)
    .filter((d) =>
      q === "" ? true : `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q),
    )
    .sort((a, b) => compareDeals(a, b, state.sort));
}

function option(value, current, label) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
}

function renderStats() {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const avgOff = Math.round(
    deals.reduce((sum, d) => sum + discountPercent(d), 0) / deals.length,
  );
  const biggestSave = Math.max(...deals.map((d) => d.was - d.price));
  return `<ul class="stats">
    <li><b>${deals.length}</b> deals checked</li>
    <li><b>${stores.length}</b> stores</li>
    <li><b>${newLows}</b> new lows</li>
    <li><b>${avgOff}%</b> average discount</li>
    <li><b>$${biggestSave.toLocaleString("en-US")}</b> biggest single saving</li>
  </ul>`;
}

function renderList() {
  const visible = filterDeals();
  app.innerHTML = `${renderStats()}
  <section class="controls" aria-label="Search and filter deals">
    <input id="q" type="search" placeholder="Search deals, e.g. AirPods, TV, Dyson&hellip;" value="${state.query}" aria-label="Search deals">
    <select id="store" aria-label="Filter by store">
      ${option("All", state.store, "All stores")}
      ${stores.map((s) => option(s, state.store, s)).join("")}
    </select>
    <select id="minoff" aria-label="Minimum discount">
      ${option("0", String(state.minOff), "Any discount")}
      ${option("25", String(state.minOff), "25% off or more")}
      ${option("40", String(state.minOff), "40% off or more")}
      ${option("50", String(state.minOff), "50% off or more")}
    </select>
    <select id="sort" aria-label="Sort deals">
      ${option("best", state.sort, "Best verdict first")}
      ${option("discount", state.sort, "Biggest % off")}
      ${option("saving", state.sort, "Biggest $ saving")}
      ${option("price", state.sort, "Lowest price")}
      ${option("az", state.sort, "Name A–Z")}
    </select>
    <div class="chips" role="group" aria-label="Filter by category">
      ${["All", ...categories]
        .map(
          (c) =>
            `<button type="button" class="chip" data-category="${c}" aria-pressed="${c === state.category}">${c}</button>`,
        )
        .join("")}
    </div>
  </section>
  <div id="results">${renderDealList(visible, deals.length)}</div>`;

  document.getElementById("q").addEventListener("input", (event) => {
    state.query = event.target.value;
    refreshResults();
  });
  document.getElementById("store").addEventListener("change", (event) => {
    state.store = event.target.value;
    renderList();
  });
  document.getElementById("minoff").addEventListener("change", (event) => {
    state.minOff = Number(event.target.value);
    renderList();
  });
  document.getElementById("sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderList();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      renderList();
    });
  });
}

function refreshResults() {
  const results = document.getElementById("results");
  if (results) results.innerHTML = renderDealList(filterDeals(), deals.length);
}

function route() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = dealById(match[1]);
    app.innerHTML = deal
      ? renderDealDetail(deal)
      : `<div class="empty"><p>That deal is not on the board.</p></div><p class="back"><a href="#/">&larr; All deals</a></p>`;
    window.scrollTo(0, 0);
    return;
  }
  renderList();
}

window.addEventListener("hashchange", route);
route();
