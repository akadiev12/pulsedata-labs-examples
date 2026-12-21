"""
Example: Track open US federal grants (Grants.gov) and awarded federal contracts (USAspending.gov).
Actor: https://apify.com/eduardofcp/us-gov-grants-contracts-api
RapidAPI: https://rapidapi.com/EduardoFelipe-g0CRh3lFm/api/us-federal-grants-contracts-api
"""
import json
import os
from urllib.request import Request, urlopen

APIFY_TOKEN = os.getenv("APIFY_TOKEN", "")


def fetch_us_gov(keyword: str = "cybersecurity", max_per_source: int = 15) -> list[dict]:
    url = f"https://api.apify.com/v2/acts/eduardofcp~us-gov-grants-contracts-api/run-sync-get-dataset-items?token={APIFY_TOKEN}"
    payload = json.dumps({
        "sources": ["grants_gov", "usaspending_contracts"],
        "keyword": keyword,
        "grantStatuses": ["posted", "forecasted"],
        "maxResultsPerSource": max_per_source,
    }).encode("utf-8")
    req = Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    if APIFY_TOKEN:
        rows = fetch_us_gov("cybersecurity", 10)
        print(f"Fetched {len(rows)} federal grant & contract records.")
        print(json.dumps(rows[:3], indent=2))
    else:
        print("Set APIFY_TOKEN to run this example (see https://apify.com/eduardofcp/us-gov-grants-contracts-api).")
