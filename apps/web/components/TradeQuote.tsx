import styles from "./TradeQuote.module.css";

const offers = new Map([
  ["/manufacturers/private-label-underwear-manufacturer", {
    route: "private-label", title: "What would your label cost?",
    hint: "See separate minimums for the garment, branded elastic and retail pack.",
    action: "Get a branded sample quote",
  }],
  ["/manufacturers/custom-underwear-manufacturer", {
    route: "full-oem", title: "Have a sketch or a reference sample?",
    hint: "Ask about pattern fees, fit revisions and fabric minimums for your design.",
    action: "Request an OEM estimate",
  }],
  ["/products/womens-panties", {
    route: "ready-stock", title: "Plan your first wholesale order",
    hint: "Try 120 pieces of one style. We’ll check sizes and colours against current stock.",
    action: "Get wholesale pricing",
  }],
  ["/products/seamless-underwear", {
    route: "ready-stock", title: "Which finish fits your range?",
    hint: "Compare a bonded gusset (DYS323) with a stitched gusset (DYS314). Ask for sample costs by size.",
    action: "Compare sample prices",
  }],
]);

export default function TradeQuote({ path }: { path: string }) {
  const offer = offers.get(path);
  if (!offer) return null;
  return (
    <aside aria-label="Wholesale and OEM quotation" className={styles.offer}>
      <div className={styles.copy}>
        <strong>{offer.title}</strong>
        <span>{offer.hint}</span>
      </div>
      <form action="/contact#quote-form" method="get" className={styles.row} data-trade-route={offer.route}>
        <input type="hidden" name="from" value={path} />
        <input type="hidden" name="plan" value="trade" />
        <label className={styles.units}>
          <span>Pieces per style</span>
          <input name="units" inputMode="numeric" type="number" min="1" max="9999999" step="1" placeholder="Optional" />
        </label>
        <button type="submit" className={styles.go}>{offer.action}<span aria-hidden="true">↗</span></button>
      </form>
      <small>Review your request before sending. No payment required.</small>
    </aside>
  );
}
