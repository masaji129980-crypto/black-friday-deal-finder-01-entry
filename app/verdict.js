// Verdict maths and labels: one place owns every number the site shows,
// so the discount on a card can never disagree with the two prices.

export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function money(amount) {
  // Whole dollars print without cents ($700); cents print as needed ($1,397.99).
  const text = Number.isInteger(amount)
    ? amount.toLocaleString("en-US")
    : amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return "$" + text;
}

export const VERDICT_LABELS = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export function verdictLabel(deal) {
  return VERDICT_LABELS[deal.verdict] ?? "Checked";
}

// Best verdict first, then biggest percentage off, then biggest saving.
const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

export function compareDeals(a, b, sort) {
  if (sort === "discount") return discountPercent(b) - discountPercent(a);
  if (sort === "saving") return dollarsSaved(b) - dollarsSaved(a);
  if (sort === "price") return a.price - b.price;
  if (sort === "az") return a.title.localeCompare(b.title);
  const byVerdict = VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict];
  if (byVerdict !== 0) return byVerdict;
  return discountPercent(b) - discountPercent(a);
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC",
  });
}
