/* "Use it now": the web app and Pasabayan Market, both open while the native app is being built. */
import { Icon } from "./Icon.jsx";
import { WEB_APP_URL, MARKET_URL, MARKET_SELL_URL, BUG_REPORT_URL, EARLY_ACCESS_NOTICE } from "./links.js";

const DESTINATIONS = [
  {
    id: "web-app",
    icon: "smartphone",
    name: "Pasabayan web app",
    title: "Send, carry and run errands from your browser.",
    points: [
      "Post a package or an errand, or browse trips",
      "Post your own trip and offer to carry",
      "Switch between sender and carrier with one account",
      "Sign in with Google or Facebook — nothing to download",
    ],
    primary: ["Open the web app", WEB_APP_URL],
  },
  {
    id: "market",
    icon: "shopping-basket",
    name: "Pasabayan Market",
    title: "Order from local restaurants, stores and sellers.",
    points: [
      "Home cooks, small shops and individual sellers in one place",
      "Watch live sales and claim items as they're shown",
      "Orders are delivered by Pasabayan carriers",
      "Sell your own food or goods — we review every application",
    ],
    primary: ["Visit the Market", MARKET_URL],
    secondary: ["Start selling", MARKET_SELL_URL],
  },
];

export function EarlyAccessNotice({ style }) {
  if (!EARLY_ACCESS_NOTICE) return null;
  return (
    <p style={{ display: "flex", gap: 8, alignItems: "flex-start", margin: 0, font: "var(--weight-regular) 13.5px/1.5 var(--font-system)", color: "var(--text-secondary)", ...style }}>
      <Icon name="info" size={16} style={{ marginTop: 2 }} />{EARLY_ACCESS_NOTICE}
    </p>
  );
}

function DestinationCard({ id, icon, name, title, points, primary, secondary }) {
  return (
    <article id={id} className="card" style={{ display: "flex", flexDirection: "column", padding: "clamp(22px,3vw,34px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, font: "var(--weight-semibold) 15px var(--font-system)" }}>
        <Icon name={icon} size={20} color="var(--info)" />{name}
      </div>
      <h3 className="h3" style={{ marginTop: 16 }}>{title}</h3>
      <ul style={{ listStyle: "none", margin: "20px 0 28px", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {points.map((point) => (
          <li key={point} style={{ display: "flex", gap: 10, alignItems: "flex-start", font: "var(--weight-regular) 15.5px/1.45 var(--font-system)" }}>
            <Icon name="check" size={17} color="var(--success)" style={{ marginTop: 2 }} />{point}
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
        <a href={primary[1]} className="btnk plain">{primary[0]}<Icon name="arrow-right" size={17} /></a>
        {secondary && <a href={secondary[1]} className="btng plain">{secondary[0]}</a>}
      </div>
    </article>
  );
}

export function StartNow() {
  return (
    <section id="start" style={{ background: "var(--gray-6)", borderTop: "1px solid var(--border)" }}>
      <div className="wrap sec">
        <div className="eyebrow">Open now</div>
        <h2 className="h2" style={{ marginTop: 14, maxWidth: "24ch" }}>Start today. No download needed.</h2>
        <p className="lede" style={{ marginTop: 18, maxWidth: "56ch" }}>Our native app is still being built. Until it's ready, Pasabayan runs in your browser. Try it early, and if something breaks, <a href={BUG_REPORT_URL} target="_blank" rel="noopener noreferrer">report a bug</a>.</p>
        <div className="grid2" style={{ marginTop: 40, gap: 20 }}>
          {DESTINATIONS.map((d) => <DestinationCard key={d.id} {...d} />)}
        </div>
        <EarlyAccessNotice style={{ marginTop: 20 }} />
      </div>
    </section>
  );
}
