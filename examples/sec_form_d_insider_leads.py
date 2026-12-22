"""
Example: Fetch live SEC EDGAR Form D startup funding leads (USD raised, executives, phone, location)
and Form 4 insider stock buys/sells (tickers, C-suite roles, USD trade values).
Actor: https://apify.com/eduardofcp/sec-form-d-insider-leads-api
RapidAPI: https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/sec-form-d-startup-funding-insider-trading-api
"""
import json
import os
from urllib.request import Request, urlopen

APIFY_TOKEN = os.getenv("APIFY_TOKEN", "")
RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY", "")


def fetch_via_rapidapi(form: str = "D", days: int = 7, limit: int = 10) -> dict:
    url = f"https://sec-form-d-startup-funding-insider-trading-api.p.rapidapi.com/v1/sec-filings?form={form}&days={days}&parse_xml=true&limit={limit}"
    req = Request(url, headers={
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": "sec-form-d-startup-funding-insider-trading-api.p.rapidapi.com",
    })
    with urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_sec_leads(form_types: list[str] | None = None, days_back: int = 7, max_per_form: int = 15) -> list[dict]:
    url = "https://api.apify.com/v2/acts/eduardofcp~sec-form-d-insider-leads-api/run-sync-get-dataset-items"
    payload = json.dumps({
        "formTypes": form_types or ["D", "4"],
        "query": "",
        "daysBack": days_back,
        "parseFullXml": True,
        "onlyOpenMarketBuys": False,
        "minUsdValue": 0,
        "maxFilingsPerForm": max_per_form,
    }).encode("utf-8")
    req = Request(
        url,
        data=payload,
        headers={
            "Authorization": f"Bearer {APIFY_TOKEN}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urlopen(req, timeout=90) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    if APIFY_TOKEN:
        filings = fetch_sec_leads(["D", "4"], days_back=7, max_per_form=10)
        for f in filings:
            if f.get("record_type") == "sec_form_d_funding":
                print(
                    f"[FORM D] {f['company_name']} ({f['city']}, {f['state']}) | "
                    f"Sold: ${f['total_amount_sold_usd']} | Phone: {f['issuer_phone']} | "
                    f"Execs: {len(f.get('executives') or [])}"
                )
            elif f.get("record_type") == "sec_form_4_insider":
                print(
                    f"[FORM 4] {f['ticker']} ({f['company_name']}) | {f['insider_name']} ({f['insider_title']}) | "
                    f"Buy: ${f['open_market_buy_usd']} | Sell: ${f['open_market_sell_usd']}"
                )
    else:
        print("Set APIFY_TOKEN to run this example (see https://apify.com/eduardofcp/sec-form-d-insider-leads-api).")
