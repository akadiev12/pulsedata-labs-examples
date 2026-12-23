#!/usr/bin/env node
/**
 * PulseData Labs — Official Model Context Protocol (MCP) Server
 * Exposes 5 zero-proxy, API-native financial, government & regulatory data tools
 * backed by PulseData Labs Apify Actors (requires APIFY_TOKEN).
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const APIFY_BASE = "https://api.apify.com/v2/acts";
const DEFAULT_TIMEOUT_MS = 90_000;

async function callApifyActor(actorSlug, input) {
  const token = process.env.APIFY_TOKEN || "";
  if (!token) {
    throw new Error(
      "Missing APIFY_TOKEN environment variable. Get a free token at https://console.apify.com/account/integrations"
    );
  }
  const url = `${APIFY_BASE}/${actorSlug}/run-sync-get-dataset-items?memory=256`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!res.ok) {
    const errTxt = (await res.text()).slice(0, 300);
    throw new Error(`Apify API error (${res.status}): ${errTxt}`);
  }
  return await res.json();
}

function formatResult(data, meta = {}) {
  const payload = {
    provider: "PulseData Labs",
    count: Array.isArray(data) ? data.length : 1,
    ...meta,
    items: data,
  };
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

const server = new McpServer({
  name: "pulsedata-mcp-server",
  version: "1.0.0",
});

// 1. SEC EDGAR Form D Startup Funding & Form 4 Insider Trading
server.tool(
  "sec_edgar_filings_search",
  "Extract freshly funded US startups (Form D XML: USD raised, executives, phones, location) and C-suite open-market insider stock buys/sells (Form 4 XML: ticker, role, USD totals), plus 10-K/8-K/13F filings.",
  {
    preset: z
      .enum([
        "daily_all_filings",
        "funded_startups_1m",
        "insider_buys_100k",
        "ai_tech_raises",
        "custom",
      ])
      .optional()
      .default("daily_all_filings")
      .describe("1-click B2B lead-gen or insider-trading playbook preset"),
    formTypes: z
      .array(z.enum(["D", "D/A", "4", "8-K", "10-K", "10-Q", "13F-HR", "S-1"]))
      .optional()
      .default(["D", "4"])
      .describe("SEC filing types to fetch"),
    query: z.string().optional().default("").describe("Optional keyword, company, or sector filter"),
    daysBack: z.number().int().min(1).max(365).optional().default(7).describe("Lookback days"),
    onlyOpenMarketBuys: z
      .boolean()
      .optional()
      .default(false)
      .describe("Form 4 only: restrict to open-market insider buys (Code P)"),
    minUsdValue: z
      .number()
      .min(0)
      .optional()
      .default(0)
      .describe("Minimum USD sold (Form D) or trade value (Form 4)"),
    maxFilingsPerForm: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .default(12)
      .describe("Max filings per form type"),
  },
  { readOnlyHint: true, openWorldHint: true },
  async (args) => {
    const items = await callApifyActor("eduardofcp~sec-form-d-insider-leads-api", {
      ...args,
      parseFullXml: true,
    });
    return formatResult(items, { actor: "eduardofcp/sec-form-d-insider-leads-api" });
  }
);

// 2. Prediction Markets Intelligence & Arbitrage Scanner
server.tool(
  "prediction_markets_arbitrage_scan",
  "Fetch unified live odds, bid/ask spreads, 24h volume, liquidity, and cross-platform arbitrage divergences across Polymarket, Kalshi, and Manifold Markets.",
  {
    platforms: z
      .array(z.enum(["polymarket", "kalshi", "manifold"]))
      .optional()
      .default(["polymarket", "kalshi", "manifold"])
      .describe("Prediction market venues to query"),
    query: z.string().optional().default("").describe("Optional topic filter (e.g. Fed, Bitcoin, AI)"),
    maxMarketsPerPlatform: z
      .number()
      .int()
      .min(1)
      .max(200)
      .optional()
      .default(25)
      .describe("Max markets per venue"),
    detectArbitrage: z
      .boolean()
      .optional()
      .default(true)
      .describe("Detect cross-platform probability divergences"),
    minDivergencePct: z
      .number()
      .min(1)
      .max(90)
      .optional()
      .default(5.0)
      .describe("Minimum spread in percentage points"),
  },
  { readOnlyHint: true, openWorldHint: true },
  async (args) => {
    const items = await callApifyActor("eduardofcp~prediction-markets-intel", {
      ...args,
      onlyLiquid: true,
    });
    return formatResult(items, { actor: "eduardofcp/prediction-markets-intel" });
  }
);

// 3. Live Sports Scores & DraftKings Betting Odds
server.tool(
  "sports_scores_draftkings_odds",
  "Get live scores, schedules, DraftKings moneyline/spread/over-under odds, opening line movement, implied probabilities, and bookmaker vig across 13 global leagues.",
  {
    leagues: z
      .array(
        z.enum([
          "nba",
          "nfl",
          "nhl",
          "mlb",
          "epl",
          "ucl",
          "laliga",
          "seriea",
          "bundesliga",
          "ligue1",
          "mls",
          "brasileirao",
          "ufc",
        ])
      )
      .optional()
      .default(["nba", "nfl", "epl", "ucl"])
      .describe("Sports leagues to query"),
    daysAhead: z.number().int().min(0).max(7).optional().default(1).describe("Upcoming days ahead"),
    teamFilter: z.string().optional().default("").describe("Optional team or fighter name filter"),
    statusFilter: z
      .enum(["all", "pre", "in", "post"])
      .optional()
      .default("all")
      .describe("Filter by match state"),
    onlyWithOdds: z
      .boolean()
      .optional()
      .default(false)
      .describe("Only return games with betting lines"),
  },
  { readOnlyHint: true, openWorldHint: true },
  async (args) => {
    const items = await callApifyActor("eduardofcp~sports-scores-odds-api", args);
    return formatResult(items, { actor: "eduardofcp/sports-scores-odds-api" });
  }
);

// 4. US Federal Grants & Government Contracts
server.tool(
  "us_federal_grants_contracts_search",
  "Unify open US federal funding opportunities (Grants.gov) and awarded federal government contracts in USD (USAspending.gov) in one query.",
  {
    keyword: z
      .string()
      .optional()
      .default("artificial intelligence")
      .describe("Topic or sector keyword"),
    sources: z
      .array(z.enum(["grants_gov", "usaspending_contracts"]))
      .optional()
      .default(["grants_gov", "usaspending_contracts"])
      .describe("Official federal data sources"),
    agencyCode: z.string().optional().default("").describe("Optional agency filter (NSF, DOD, HHS, DOE, NASA)"),
    minAwardAmountUsd: z.number().min(0).optional().default(0).describe("Minimum contract award USD"),
    maxResultsPerSource: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .default(20)
      .describe("Max records per source"),
  },
  { readOnlyHint: true, openWorldHint: true },
  async (args) => {
    const items = await callApifyActor("eduardofcp~us-gov-grants-contracts-api", {
      ...args,
      grantStatuses: ["posted", "forecasted"],
      contractStartDate: "2026-01-01",
      contractEndDate: "2027-12-31",
    });
    return formatResult(items, { actor: "eduardofcp/us-gov-grants-contracts-api" });
  }
);

// 5. ANVISA Brazil Medicines + Official CMED Maximum Prices
server.tool(
  "anvisa_brazil_medicines_cmed_lookup",
  "Search Brazil's official ANVISA drug registry joined with official CMED maximum regulated prices (PF, PMC 0%/18%/20%), EAN/GTIN barcodes, GGREM, Tarja, CAP, CONFAZ 87, and manufacturer CNPJs.",
  {
    query: z
      .string()
      .optional()
      .default("dipirona")
      .describe("Drug brand, active ingredient, therapeutic class, or CNPJ (accent-insensitive)"),
    activeIngredient: z.string().optional().default("").describe("Optional active ingredient filter"),
    companyOrCnpj: z.string().optional().default("").describe("Optional manufacturer name or CNPJ"),
    includeCmedPrices: z.boolean().optional().default(true).describe("Attach official CMED prices & EANs"),
    maxResults: z.number().int().min(1).max(200).optional().default(20).describe("Max medicines to return"),
  },
  { readOnlyHint: true, openWorldHint: true },
  async (args) => {
    const items = await callApifyActor("eduardofcp~anvisa-brazil-medicines-api", {
      ...args,
      statusFilter: "active",
      maxPresentationsPerDrug: 5,
    });
    return formatResult(items, { actor: "eduardofcp/anvisa-brazil-medicines-api" });
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
