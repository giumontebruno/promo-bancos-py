"""Generate an auditable classification-only overlay from observed public cards."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
import unicodedata


def key(value):
    return " ".join(re.sub(r"[^a-z0-9]+", " ", "".join(
        char for char in unicodedata.normalize("NFKD", str(value).lower())
        if not unicodedata.combining(char)
    )).split())


def main():
    p = argparse.ArgumentParser()
    p.add_argument("observations", type=Path)
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--report", type=Path, required=True)
    p.add_argument("--catalog", type=Path, default=Path("public/promotions.json"))
    a = p.parse_args()
    taxonomy = json.loads((a.observations / "taxonomy.json").read_text(encoding="utf-8"))
    provenance = defaultdict(dict)
    totals = {}
    for row in taxonomy:
        c, path = row["name"], row["path"]
        f = a.observations / (path.rsplit("/", 1)[-1] + ".jsonl")
        pages = [json.loads(line) for line in f.read_text(encoding="utf-8").splitlines()]
        assert pages and pages[0]["path"] == path and pages[-1]["next"] is None, path
        assert all(before["next"] == after["path"] for before, after in zip(pages, pages[1:])), path
        ids = {}
        for page in pages:
            ids.update(page["stores"])
        totals[c] = dict(cards=len(ids), pages=len(pages), displayed_total=pages[0]["expected"])
        for slug, name in ids.items():
            k = key(name)
            if k:
                provenance[k].setdefault(c, {})[slug] = name
    out, conflicts = {}, {}
    for k, choices in sorted(provenance.items()):
        if len(choices) == 1:
            out[k] = next(iter(choices))
        else:
            conflicts[k] = choices
    cat = json.loads(a.catalog.read_text(encoding="utf-8-sig"))
    review = dict(taxonomy_totals=totals, unambiguous_names=len(out), ambiguous_names=len(conflicts),
                  promotions=len(cat), matched_promotions=sum(key(r["merchant_name"]) in out for r in cat),
                  distinct_catalog_names=len({key(r["merchant_name"]) for r in cat}),
                  matched_catalog_names=len({key(r["merchant_name"]) for r in cat if key(r["merchant_name"]) in out}),
                  matched_by_category=Counter(out[key(r["merchant_name"])] for r in cat if key(r["merchant_name"]) in out),
                  ambiguous_catalog={k:conflicts[k] for k in sorted({key(r["merchant_name"]) for r in cat} & conflicts.keys())})
    with a.report.open("x", encoding="utf-8") as f:
        json.dump(review, f, ensure_ascii=False, indent=2)
    payload = json.dumps(dict(categoryOrder=[r["name"] for r in taxonomy], merchantCategories=out),
                         ensure_ascii=False, separators=(",", ":"))
    a.output.write_text("// Verified public Tarjetea categories; excludes conflicting merchant names.\n"
                        "globalThis.PaybackTarjeteaCategories = " + payload + ";\n", encoding="utf-8")
    print(json.dumps({k:v for k,v in review.items() if k != "ambiguous_catalog"}, ensure_ascii=True))


if __name__ == "__main__":
    main()
