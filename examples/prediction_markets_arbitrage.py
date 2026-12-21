"""
Example: Fetch unified Polymarket, Kalshi & Manifold markets + cross-platform divergence signals.
Actor: https://apify.com/eduardofcp/prediction-markets-intel
RapidAPI: https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/prediction-markets-intelligence-api
"""
import json
import os
from urllib.request import Request, urlopen

APIFY_TOKEN = os.getenv("APIFY_TOKEN", "")
RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY", "")


def fetch_via_apify(query: str = "Fed", max_per_platform: int = 25) -> list[dict]:
    url = f"https://api.apify.com/v2/acts/eduardofcp~prediction-markets-intel/run-sync-get-dataset-items?token={APIFY_TOKEN}"
    payload = json.dumps({
        "platforms": ["polymarket", "kalshi", "manifold"],
        "query": query,
        "maxMarketsPerPlatform": max_per_platform,
        "onlyLiquid": True,
        "detectArbitrage": True,
        "minDivergencePct": 5.0,
    }).encode("utf-8")
    req = Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_via_rapidapi(query: str = "Fed", limit: int = 25) -> dict:
    url = f"https://prediction-markets-intelligence-api.p.rapidapi.com/v1/prediction-markets?platforms=polymarket,kalshi,manifold&q={query}&limit={limit}"
    req = Request(url, headers={
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": "prediction-markets-intelligence-api.p.rapidapi.com",
    })
    with urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    if APIFY_TOKEN:
        items = fetch_via_apify("Fed", 20)
        print(f"Fetched {len(items)} records via Apify.")
        print(json.dumps(items[:3], indent=2))
    elif RAPIDAPI_KEY:
        data = fetch_via_rapidapi("Fed", 20)
        print(f"Fetched {data.get('markets_count')} markets via RapidAPI.")
        print(json.dumps(data.get("markets", [])[:3], indent=2))
    else:
        print("Set APIFY_TOKEN or RAPIDAPI_KEY to run this example.")
