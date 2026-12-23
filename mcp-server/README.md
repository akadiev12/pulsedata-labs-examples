# PulseData Labs MCP Server (`pulsedata-mcp-server`)

Official **Model Context Protocol (MCP)** server connecting **Claude Code, Cursor, Codex, Windsurf, and custom AI agents** to 5 zero-proxy, API-native financial, government, and regulatory data tools powered by **PulseData Labs** on Apify.

## Included Tools (5 Read-Only Data Feeds)

| Tool Name | What It Returns | Apify Actor |
| :--- | :--- | :--- |
| `sec_edgar_filings_search` | Official SEC Form D startup funding XMLs (USD raised, executives, phones) & Form 4 insider stock buys/sells (tickers, C-suite roles, USD totals) + 10-K/8-K/13F | [`sec-form-d-insider-leads-api`](https://apify.com/eduardofcp/sec-form-d-insider-leads-api) |
| `prediction_markets_arbitrage_scan` | Unified Polymarket + Kalshi + Manifold YES/NO odds, bid/ask spreads, liquidity & cross-platform divergence signals | [`prediction-markets-intel`](https://apify.com/eduardofcp/prediction-markets-intel) |
| `sports_scores_draftkings_odds` | Live scores, DraftKings moneyline/spread/over-under odds, line movement, implied probabilities & vig across 13 global leagues | [`sports-scores-odds-api`](https://apify.com/eduardofcp/sports-scores-odds-api) |
| `us_federal_grants_contracts_search` | Open US federal funding opportunities (`Grants.gov`) + awarded federal contracts in USD (`USAspending.gov`) | [`us-gov-grants-contracts-api`](https://apify.com/eduardofcp/us-gov-grants-contracts-api) |
| `anvisa_brazil_medicines_cmed_lookup` | Official Brazilian ANVISA drug registrations joined with official CMED maximum prices (PF, PMC 0%/18%/20%), EAN/GTIN, GGREM, Tarja & CAP | [`anvisa-brazil-medicines-api`](https://apify.com/eduardofcp/anvisa-brazil-medicines-api) |

---

## Quick Setup (Claude Code / Cursor / Codex)

Get your free Apify API token at [console.apify.com/account/integrations](https://console.apify.com/account/integrations) (Apify includes free monthly credits for testing).

### Option 1 — Local STDIO via `npx`
```json
{
  "mcpServers": {
    "pulsedata": {
      "command": "npx",
      "args": ["-y", "pulsedata-mcp-server"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Option 2 — Hosted Remote MCP via Apify MCP Server (Zero Install)
```json
{
  "mcpServers": {
    "pulsedata-apify": {
      "url": "https://mcp.apify.com/?actors=eduardofcp/sec-form-d-insider-leads-api,eduardofcp/prediction-markets-intel,eduardofcp/sports-scores-odds-api,eduardofcp/us-gov-grants-contracts-api,eduardofcp/anvisa-brazil-medicines-api"
    }
  }
}
```

---

## Prefer Direct REST APIs?

4 of the 5 verticals are also live on **RapidAPI Hub** with monthly plans (`$0` free tier included):
- [SEC Form D Startup Funding & Insider Trading API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/sec-form-d-startup-funding-insider-trading-api)
- [Prediction Markets Intelligence API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/prediction-markets-intelligence-api)
- [Live Sports Scores & DraftKings Odds API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/live-sports-scores-draftkings-odds-api)
- [US Federal Grants & Contracts API](https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/us-federal-grants-contracts-api)

---

## License

MIT
