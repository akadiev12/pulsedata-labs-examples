# PulseData Labs — Production Data APIs, Python Examples & n8n Automation Templates

[![Apify Store](https://img.shields.io/badge/Apify%20Store-5%20Live%20Actors-00B388?logo=apify)](https://apify.com/eduardofcp)
[![RapidAPI Hub](https://img.shields.io/badge/RapidAPI-4%20Public%20APIs-0055DA)](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/sec-form-d-startup-funding-insider-trading-api)
[![CI](https://github.com/akadiev12/pulsedata-labs-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/akadiev12/pulsedata-labs-examples/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Ready-to-run **Python scripts**, **1-click Apify Public Tasks**, and **production n8n workflow templates** powered by zero-proxy, API-native data actors from **PulseData Labs**.

All actors run on official/public JSON & CSV endpoints (no brittle headless browsers, no residential proxies, < 5s cloud latency) and output normalized schemas ready for **AI agents, MCP servers, trading bots, and ETL pipelines**.

---

## Live APIs & 1-Click Cloud Presets

| Vertical | Apify Actor (Pay-Per-Event) | 1-Click Public Task (Try Now) | RapidAPI Hub (Monthly Plans) | What It Delivers |
| :--- | :--- | :--- | :--- | :--- |
| **Prediction Markets & Arbitrage** | [`prediction-markets-intel`](https://apify.com/eduardofcp/prediction-markets-intel) | [Polymarket vs Kalshi Scanner](https://apify.com/eduardofcp/prediction-markets-intel/examples/polymarket-vs-kalshi-arbitrage-scanner) | [Prediction Markets API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/prediction-markets-intelligence-api) | Unified Polymarket + Kalshi + Manifold odds, bid/ask spreads, 24h volume, liquidity & cross-platform divergence signals |
| **Live Sports Scores & Odds** | [`sports-scores-odds-api`](https://apify.com/eduardofcp/sports-scores-odds-api) | [Today's NBA/NFL/Soccer Odds](https://apify.com/eduardofcp/sports-scores-odds-api/examples/today-s-nba-nfl-soccer-draftkings-odds) | [Live Sports & DraftKings API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/live-sports-scores-draftkings-odds-api) | 13 global leagues (NBA, NFL, NHL, MLB, EPL, UCL, Brasileirão, UFC) + DraftKings moneyline/spread/totals, implied probability & bookmaker vig |
| **US Federal Grants & Contracts** | [`us-gov-grants-contracts-api`](https://apify.com/eduardofcp/us-gov-grants-contracts-api) | [US Federal AI Grants Monitor](https://apify.com/eduardofcp/us-gov-grants-contracts-api/examples/us-federal-ai-grants-contracts-monitor) | [US Federal Grants & Contracts API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/us-federal-grants-contracts-api) | Unified Grants.gov open opportunities (RFPs, deadlines, CFDA) + USAspending.gov federal contract awards in USD |
| **ANVISA Brazil Medicines + CMED Prices** | [`anvisa-brazil-medicines-api`](https://apify.com/eduardofcp/anvisa-brazil-medicines-api) | [ANVISA + CMED Lookup (Dipirona)](https://apify.com/eduardofcp/anvisa-brazil-medicines-api/examples/anvisa-cmed-prices-lookup-dipirona-generics) | *(Apify Store exclusive)* | Official ANVISA drug registry joined with official CMED maximum prices (PF / PMC 0%/18%/20%), EAN/GTIN barcodes, GGREM, Tarja, CAP & CNPJ |
| **SEC Form D Funding & Insider Trading** | [`sec-form-d-insider-leads-api`](https://apify.com/eduardofcp/sec-form-d-insider-leads-api) | [SEC Form D & Insider Monitor](https://apify.com/eduardofcp/sec-form-d-insider-leads-api/examples/latest-sec-form-d-funding-leads-insider-trades) | [SEC Form D & Insider API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/sec-form-d-startup-funding-insider-trading-api) | Official SEC EDGAR XML parser for Form D startup/VC raises (USD raised, executives, phones) & Form 4 insider buys/sells (tickers, C-suite USD volume) |

---

## 1-Line cURL Quickstart (Apify Sync API)

```bash
curl -X POST \
  "https://api.apify.com/v2/acts/eduardofcp~prediction-markets-intel/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"platforms":["polymarket","kalshi","manifold"],"maxMarketsPerPlatform":30,"detectArbitrage":true,"minDivergencePct":5.0}'
```

---

## Quick Start — Python Examples (`examples/`)

Set either `APIFY_TOKEN` (free tier at [Apify Console](https://console.apify.com/account/integrations)) or `RAPIDAPI_KEY` (free Basic tier on [RapidAPI Hub](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/prediction-markets-intelligence-api)):

```bash
export APIFY_TOKEN="your_apify_token"
python examples/prediction_markets_arbitrage.py
python examples/sports_odds_value_scanner.py
python examples/anvisa_cmed_price_lookup.py
python examples/us_gov_grants_tracker.py
python examples/sec_form_d_insider_leads.py
```

---

## Production n8n Workflow Templates (`n8n-templates/`)

Import any JSON file directly into **n8n** (*Workflows -> Import from File*) and connect your credentials:

1. **`n8n-templates/polymarket-kalshi-arbitrage-alerts.json`** *(v2 — 12 nodes)* — Production scanner running every 4h: pulls Polymarket + Kalshi + Manifold via Apify (Header Auth + retries), filters spreads/liquidity, logs quiet heartbeats & deduplicates against Google Sheets (`Alerts_History`), scores resolution-criteria mismatch risk via **OpenAI** (JSON output: `HIGH`/`MEDIUM`/`LOW`), and dispatches instant **Telegram + Slack** alerts.
2. **`n8n-templates/us-federal-grants-ai-tracker.json`** — Daily monitor for new US federal AI/cybersecurity funding opportunities (Grants.gov) and high-value contract awards (USAspending.gov).
3. **`n8n-templates/anvisa-cmed-brazil-drug-price-monitor.json`** — Automated Brazilian pharmaceutical compliance & CMED maximum price (PMC 20%) tracker by active ingredient or manufacturer CNPJ.

---

## Using With AI Agents & MCP (Claude Code, Cursor, Codex, Antigravity)

All 5 actors expose strict `input_schema.json`, `dataset_schema.json`, `key_value_store_schema.json` (`SUMMARY` record), and `output_schema.json`. This repository includes both a portable **[`SKILL.md`](SKILL.md)** and a standalone Node.js STDIO **[`mcp-server/`](mcp-server/README.md)** (`pulsedata-mcp-server`, tested in CI with all 5 read-only tools).

Connect directly via the official [Apify MCP Server](https://mcp.apify.com):

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com/?actors=eduardofcp/prediction-markets-intel,eduardofcp/sports-scores-odds-api,eduardofcp/anvisa-brazil-medicines-api,eduardofcp/us-gov-grants-contracts-api,eduardofcp/sec-form-d-insider-leads-api"
    }
  }
}
```

---

## License

MIT — free to use, fork, and integrate into AI agents, MCP servers, n8n workflows, and commercial data pipelines.
