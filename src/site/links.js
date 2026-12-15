/* Pasabayan's other live sites, and the early-access notice shown beside links to them. */
export const WEB_APP_URL = "https://app.pasabayan.com/";
export const MARKET_URL = "https://market.pasabayan.com/";
export const MARKET_SELL_URL = "https://market.pasabayan.com/sell";
export const BUG_REPORT_URL = "https://docs.google.com/forms/d/e/1FAIpQLScGl2CGUsWh3PpqyZzBVV85siMK8S2IUQpo4UBmlckHmlLOHA/viewform";

/* True while the API runs Stripe in sandbox (GET https://api.pasabayan.com/api/settings → stripe_mode)
   and the market still lists demo shops. Set to null once payments are live. */
export const EARLY_ACCESS_NOTICE = "Early access: payments are in test mode, so no real money is charged or paid out yet. Some Market shops are samples.";
