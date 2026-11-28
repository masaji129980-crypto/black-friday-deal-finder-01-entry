// Views: the deal list and the deal detail page. Both are plain string
// templates rendered into #app; no framework, no network fetch.
import { deals } from "./deals.js";
import { discountPercent, dollarsSaved, money, verdictLabel, checkedLabel } from "./verdict.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function dealCard(deal) {
  const off = discountPercent(deal);
  return `<article class="card">
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <p class="meta"><span class="store">${escapeHtml(deal.store)}</span> &middot; ${escapeHtml(deal.category)}</p>
    <p class="price-row"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${off}%</span>
      <span class="save">Save ${money(dollarsSaved(deal))}</span></p>
    <span class="verdict ${deal.verdict}">${verdictLabel(deal)}</span>
    <p class="note">${escapeHtml(deal.note)}</p>
    <p class="checked">Checked ${checkedLabel(deal.checked)} &middot; Source: ${escapeHtml(deal.source)}</p>
    <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &nearr;</a>
  </article>`;
}

export function renderDealList(visible, total) {
  const cards = visible.map(dealCard).join("\n");
  const body = visible.length
    ? `<div class="grid">${cards}</div>`
    : `<div class="empty"><p>No deals match those filters. Try clearing the search or picking another category.</p></div>`;
  return `<p class="countline">Showing ${visible.length} of ${total} deals &mdash; sorted best verdict first.</p>${body}`;
}

export function renderDealDetail(deal) {
  const off = discountPercent(deal);
  const rows = (deal.alsoAt ?? [])
    .map((row) => `<tr><td>${escapeHtml(row.store)}</td><td>${money(row.price)}</td><td>${row.price < deal.price ? "Cheaper" : row.price === deal.price ? "Same price" : "More"}</td></tr>`)
    .join("\n");
  const compare = rows
    ? `<h3>Same product at other stores</h3>
       <table><thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead>
       <tbody><tr><td>${escapeHtml(deal.store)}</td><td>${money(deal.price)}</td><td>This deal</td></tr>${rows}</tbody></table>`
    : "";
  return `<article class="detail">
    <p class="meta"><a href="#/">&larr; All deals</a> &middot; <span class="store">${escapeHtml(deal.store)}</span> &middot; ${escapeHtml(deal.category)}</p>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="price-row"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${off}%</span>
      <span class="save">Save ${money(dollarsSaved(deal))}</span></p>
    <span class="verdict ${deal.verdict}">${verdictLabel(deal)}</span>
    <h3>Is it really a deal?</h3>
    <p class="note">${escapeHtml(deal.note)}</p>
    <p class="checked">Price checked ${checkedLabel(deal.checked)}. Source: ${escapeHtml(deal.source)}.
    The &ldquo;was&rdquo; price is the store&rsquo;s own comparison price; where it looked inflated we said so above.</p>
    ${compare}
    <p><a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &nearr;</a></p>
  </article>`;
}

export function dealById(id) {
  return deals.find((d) => d.id === id);
}
