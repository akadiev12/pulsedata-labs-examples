"""
Example: Fetch live NBA/NFL/Soccer scores, DraftKings odds, implied probabilities & bookmaker vig.
Actor: https://apify.com/eduardofcp/sports-scores-odds-api
RapidAPI: https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/live-sports-scores-draftkings-odds-api
"""
import json
import os
from urllib.request import Request, urlopen

APIFY_TOKEN = os.getenv("APIFY_TOKEN", "")
RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY", "")


def fetch_via_apify(leagues: list[str] | None = None) -> list[dict]:
    url = f"https://api.apify.com/v2/acts/eduardofcp~sports-scores-odds-api/run-sync-get-dataset-items?token={APIFY_TOKEN}"
    payload = json.dumps({
        "leagues": leagues or ["nba", "nfl", "epl"],
        "daysAhead": 1,
        "onlyWithOdds": True,
    }).encode("utf-8")
    req = Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    if APIFY_TOKEN:
        games = fetch_via_apify(["nba", "nfl", "epl"])
        print(f"Fetched {len(games)} games with DraftKings odds.")
        for g in games[:5]:
            print(f"[{g['league_key'].upper()}] {g['matchup']} | Spread: {g['spread_details']} | O/U: {g['over_under']} | Home Prob: {g['home_implied_prob']} | Vig: {g['bookmaker_vig_pct']}%")
    else:
        print("Set APIFY_TOKEN to run this example (see https://apify.com/eduardofcp/sports-scores-odds-api).")
