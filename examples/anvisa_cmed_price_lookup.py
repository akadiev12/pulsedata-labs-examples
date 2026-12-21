"""
Example: Lookup Brazilian ANVISA registered medicines joined with official CMED maximum prices (PF/PMC), EAN barcodes & Tarja.
Actor: https://apify.com/eduardofcp/anvisa-brazil-medicines-api
"""
import json
import os
from urllib.request import Request, urlopen

APIFY_TOKEN = os.getenv("APIFY_TOKEN", "")


def lookup_anvisa_cmed(active_ingredient: str = "semaglutida", max_results: int = 20) -> list[dict]:
    url = f"https://api.apify.com/v2/acts/eduardofcp~anvisa-brazil-medicines-api/run-sync-get-dataset-items?token={APIFY_TOKEN}"
    payload = json.dumps({
        "activeIngredient": active_ingredient,
        "statusFilter": "active",
        "includeCmedPrices": True,
        "maxPresentationsPerDrug": 5,
        "maxResults": max_results,
    }).encode("utf-8")
    req = Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urlopen(req, timeout=90) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    if APIFY_TOKEN:
        drugs = lookup_anvisa_cmed("semaglutida", 10)
        for d in drugs:
            print(f"{d['product_name']} ({d['company_cnpj']}) | Min PF: R${d['cmed_min_pf_brl']} | PMC 20%: R${d['cmed_min_pmc_20_brl']} - R${d['cmed_max_pmc_20_brl']} | SKUs: {d['cmed_presentations_count']}")
    else:
        print("Set APIFY_TOKEN to run this example (see https://apify.com/eduardofcp/anvisa-brazil-medicines-api).")
