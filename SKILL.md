---
name: pulsedata-labs-apis
description: Query real-time financial, prediction market, sports odds, US federal grants/contracts, SEC EDGAR Form D/Form 4 XML filings, and Brazilian ANVISA/CMED medicine prices via PulseData Labs Apify Actors or RapidAPI.
---

# PulseData Labs — Agent Data Skill

Use this skill whenever the user needs structured, zero-proxy live data from any of the 5 PulseData Labs APIs without maintaining custom scrapers.

## Authentication
- **Apify Sync API (Recommended):** Requires `APIFY_TOKEN` (`Authorization: Bearer $APIFY_TOKEN`). Endpoint pattern:
  `POST https://api.apify.com/v2/acts/eduardofcp~<actor-name>/run-sync-get-dataset-items`
- **Apify MCP Server:** Connect directly via:
  `https://mcp.apify.com/?actors=eduardofcp/sec-form-d-insider-leads-api,eduardofcp/prediction-markets-intel,eduardofcp/sports-scores-odds-api,eduardofcp/us-gov-grants-contracts-api,eduardofcp/anvisa-brazil-medicines-api`

## Available Actors & Exact Input Schemas

### 1. SEC EDGAR Form D Startup Funding & Form 4 Insider Trading (`sec-form-d-insider-leads-api`)
- **Use when:** Finding freshly funded US startups/VCs (USD raised, executives, phone, city/state) or real-time C-suite open-market insider buys/sells (`Code P` / `Code S`).
- **Actor:** `eduardofcp/sec-form-d-insider-leads-api`
- **1-Click Preset:** https://apify.com/eduardofcp/sec-form-d-insider-leads-api/examples/latest-sec-form-d-funding-leads-insider-trades
- **Example JSON Body:**
  ```json
  {
    "formTypes": ["D", "4"],
    "query": "",
    "daysBack": 7,
    "parseFullXml": true,
    "onlyOpenMarketBuys": false,
    "minUsdValue": 0,
    "maxFilingsPerForm": 20
  }
  ```

### 2. Prediction Markets Intelligence & Arbitrage (`prediction-markets-intel`)
- **Use when:** Comparing live probabilities, bid/ask spreads, 24h volume, liquidity, and cross-platform arbitrage divergences across Polymarket, Kalshi, and Manifold Markets.
- **Actor:** `eduardofcp/prediction-markets-intel`
- **1-Click Preset:** https://apify.com/eduardofcp/prediction-markets-intel/examples/polymarket-vs-kalshi-arbitrage-scanner
- **Example JSON Body:**
  ```json
  {
    "platforms": ["polymarket", "kalshi", "manifold"],
    "query": "",
    "maxMarketsPerPlatform": 30,
    "onlyLiquid": true,
    "detectArbitrage": true,
    "minDivergencePct": 5.0
  }
  ```

### 3. Live Sports Scores & DraftKings Odds (`sports-scores-odds-api`)
- **Use when:** Fetching live scores, schedules, DraftKings moneylines/spreads/totals, implied probabilities, bookmaker vig %, and opening-to-current line movement across 13 leagues (`nba`, `nfl`, `nhl`, `mlb`, `epl`, `ucl`, `laliga`, `seriea`, `bundesliga`, `ligue1`, `mls`, `brasileirao`, `ufc`).
- **Actor:** `eduardofcp/sports-scores-odds-api`
- **1-Click Preset:** https://apify.com/eduardofcp/sports-scores-odds-api/examples/today-s-nba-nfl-soccer-draftkings-odds
- **Example JSON Body:**
  ```json
  {
    "leagues": ["nba", "nfl", "epl", "ucl"],
    "daysAhead": 1,
    "onlyWithOdds": true
  }
  ```

### 4. US Federal Grants & Government Contracts (`us-gov-grants-contracts-api`)
- **Use when:** Monitoring open/forecasted US federal grants (`Grants.gov`) and awarded federal contracts in USD (`USAspending.gov`).
- **Actor:** `eduardofcp/us-gov-grants-contracts-api`
- **1-Click Preset:** https://apify.com/eduardofcp/us-gov-grants-contracts-api/examples/us-federal-ai-grants-contracts-monitor
- **Example JSON Body:**
  ```json
  {
    "sources": ["grants_gov", "usaspending_contracts"],
    "keyword": "artificial intelligence",
    "grantStatuses": ["posted", "forecasted"],
    "contractStartDate": "2026-01-01",
    "contractEndDate": "2027-12-31",
    "maxResultsPerSource": 25
  }
  ```

### 5. ANVISA Brazil Medicines + CMED Maximum Prices (`anvisa-brazil-medicines-api`)
- **Use when:** Looking up official Brazilian ANVISA drug registrations enriched with CMED regulated maximum prices (`PF`, `PMC 0%/18%/20%`), EAN/GTIN barcodes, GGREM codes, Tarja, CAP, CONFAZ 87, and manufacturer CNPJs.
- **Actor:** `eduardofcp/anvisa-brazil-medicines-api`
- **1-Click Preset:** https://apify.com/eduardofcp/anvisa-brazil-medicines-api/examples/anvisa-cmed-prices-lookup-dipirona-generics
- **Example JSON Body:**
  ```json
  {
    "query": "semaglutida",
    "statusFilter": "active",
    "includeCmedPrices": true,
    "maxPresentationsPerDrug": 5,
    "maxResults": 20
  }
  ```
