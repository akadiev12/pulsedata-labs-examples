# PulseData Labs — Production Data APIs, Python Examples & n8n Automation Templates

Ready-to-run **Python examples** and **n8n workflow templates** powered by zero-proxy, API-native data actors from **PulseData Labs** (available on both **Apify Store** and **RapidAPI Hub**).

## Available Data APIs & Actors

| Vertical | Apify Store (Pay-Per-Event) | RapidAPI Hub (Monthly Plans) | What It Delivers |
| :--- | :--- | :--- | :--- |
| **Prediction Markets & Arbitrage** | [prediction-markets-intel](https://apify.com/eduardofcp/prediction-markets-intel) | [Prediction Markets Intelligence API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/prediction-markets-intelligence-api) | Unified Polymarket + Kalshi + Manifold odds, bid/ask spreads, 24h volume, liquidity & cross-platform divergence signals |
| **Live Sports Scores & Odds** | [sports-scores-odds-api](https://apify.com/eduardofcp/sports-scores-odds-api) | [Live Sports Scores & DraftKings Odds API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/live-sports-scores-draftkings-odds-api) | 13 global leagues (NBA, NFL, NHL, MLB, EPL, UCL, Brasileirao, UFC) + DraftKings odds, implied probability & vig |
| **US Federal Grants & Contracts** | [us-gov-grants-contracts-api](https://apify.com/eduardofcp/us-gov-grants-contracts-api) | [US Federal Grants & Contracts API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/us-federal-grants-contracts-api) | Unified Grants.gov open opportunities + USAspending.gov federal contract awards in USD |
| **ANVISA Brazil Medicines + CMED Prices** | [anvisa-brazil-medicines-api](https://apify.com/eduardofcp/anvisa-brazil-medicines-api) | *(Apify Store exclusive)* | Official ANVISA drug registry joined with CMED maximum prices (PF / PMC 0%/18%/20%), EAN/GTIN barcodes, Tarja, CAP & CNPJ |

---

## Quick Start — Python Examples (`examples/`)

Set either `APIFY_TOKEN` (from [Apify Console](https://console.apify.com/account/integrations)) or `RAPIDAPI_KEY` (from [RapidAPI Hub](https://rapidapi.com)):

```bash
export APIFY_TOKEN="your_apify_token"
python examples/prediction_markets_arbitrage.py
python examples/sports_odds_value_scanner.py
python examples/anvisa_cmed_price_lookup.py
python examples/us_gov_grants_tracker.py
```

---

## Ready-to-Import n8n Workflow Templates (`n8n-templates/`)

Import any JSON file directly into **n8n** (*Workflows -> Import from File*) and plug in your Apify API token:

1. **`n8n-templates/polymarket-kalshi-arbitrage-alerts.json`** — Scheduled scanner that fetches Polymarket, Kalshi, and Manifold markets, filters cross-platform probability divergences (`>= 5%`), and formats alert payloads for Slack/Telegram/Email.
2. **`n8n-templates/us-federal-grants-ai-tracker.json`** — Daily monitor for new US federal AI/cybersecurity funding opportunities (Grants.gov) and high-value contract awards (USAspending.gov).
3. **`n8n-templates/anvisa-cmed-brazil-drug-price-monitor.json`** — Automated Brazilian pharmaceutical compliance & CMED maximum price (PMC 20%) tracker by active ingredient or manufacturer CNPJ.

---

## License
MIT — free to use, fork, and integrate into AI agents, MCP servers, n8n workflows, and data pipelines.
