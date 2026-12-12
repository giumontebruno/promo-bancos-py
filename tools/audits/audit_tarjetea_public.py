"""Index public Tarjeteá pages for reconciliation only; never writes Payback data."""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import time
from urllib.error import HTTPError
from urllib.parse import urlparse
from urllib.request import Request, urlopen
import urllib.robotparser
import xml.etree.ElementTree as ET

from bs4 import BeautifulSoup

ORIGIN = "https://tarjetea.com.py"
AGENT = "Payback-PY catalog comparison"
CARD = re.compile(r"([a-z_]+)-(\d+)-(\d+)-(\d{4}-\d\d-\d\d)-(\d{4}-\d\d-\d\d)-[a-z0-9]+")
MONEY = re.compile(r"Gs\.?\s*([\d.]+)", re.I)


def get(path):
    with urlopen(Request(ORIGIN + path, headers={"User-Agent": AGENT}), timeout=15) as r:
        if urlparse(r.geturl()).netloc != urlparse(ORIGIN).netloc:
            raise ValueError("Unexpected redirect")
        data = r.read(12_000_001)
        if len(data) > 12_000_000:
            raise ValueError("Response exceeds maximum size")
        return data


def parse(html):
    page = BeautifulSoup(html, "html.parser", from_encoding="utf-8")
    if page.h1 is None:
        raise ValueError("Missing public merchant heading")
    merchant = re.sub(r"^Beneficios en\s+", "", page.h1.get_text(" ", strip=True), flags=re.I)
    rows = []
    for pane in page.select("[data-slot=tabs-content]"):
        suffix = pane.get("id", "").split("-content-", 1)
        if len(suffix) != 2 or not re.fullmatch(r"[a-z0-9-]+", suffix[1]):
            continue
        for card in pane.select("[data-slot=card][id]"):
            match = CARD.fullmatch(card["id"])
            if not match:
                continue
            kind, value, campaign, starts, ends = match.groups()
            fields = list(card.stripped_strings)
            terms = {}
            for i, field in enumerate(fields[:-1]):
                if field in ("Compra mínima:", "Tope de compra:", "Tope de reintegro:"):
                    m = MONEY.search(fields[i+1])
                    if m:
                        terms[field] = int(m[1].replace(".", ""))
            links = {a["href"] for a in card.select("a[href]")
                     if urlparse(a["href"]).scheme == "https"}
            rows.append(dict(bank=suffix[1], kind=kind, value=int(value),
                             campaign=campaign, starts_on=starts, ends_on=ends,
                             terms=terms, public_references=sorted(links)))
    return merchant, rows


def main():
    a = argparse.ArgumentParser(description=__doc__)
    a.add_argument("--out", required=True, type=Path)
    a.add_argument("--limit", type=int, default=20)
    a.add_argument("--first", nargs="*", default=[])
    args = a.parse_args()
    if not 1 <= args.limit <= 250:
        a.error("Use bounded batches of at most 250 URLs")
    robots = urllib.robotparser.RobotFileParser()
    robots.parse(get("/robots.txt").decode("utf8").splitlines())
    time.sleep(2)
    sitemap = ET.fromstring(get("/sitemap.xml"))
    ns = {"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
    paths = list(dict.fromkeys(urlparse(x.text).path for x in sitemap.findall(".//s:loc", ns)
               if x.text and re.fullmatch(r"https://tarjetea\.com\.py/stores/\d+", x.text)))
    if not paths:
        raise ValueError("Empty public sitemap")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    done = {json.loads(s)["path"] for s in args.out.read_text(encoding="utf8").splitlines()
            if s.strip()} if args.out.exists() else set()
    priority = [f"/stores/{n}" for n in args.first if str(n).isdigit() and f"/stores/{n}" in paths]
    todo = [p for p in dict.fromkeys(priority + paths) if p not in done][:args.limit]
    print(f"Public store pages: {len(paths)}; already checked: {len(done)}; batch: {len(todo)}",flush=True)
    failures = 0
    for path in todo:
        time.sleep(2)
        if not robots.can_fetch(AGENT, ORIGIN + path):
            continue
        try:
            merchant, rows = parse(get(path))
            result = dict(path=path, checked_at=datetime.now(timezone.utc).isoformat(),
                          merchant=merchant, rows=rows)
        except HTTPError as e:
            print(f"HTTP {e.code} for {path};" + (" stopping" if e.code in (401,403,429,503) else " not indexed"),flush=True)
            if e.code in (401,403,429,503): raise SystemExit(2)
            failures += 1
            if failures >= 3: raise SystemExit(3)
            continue
        except (ValueError, OSError) as e:
            print(f"Unable to index {path}: {e}",flush=True)
            failures += 1
            if failures >= 3: raise SystemExit(3)
            continue
        with args.out.open("a",encoding="utf8") as out:
            out.write(json.dumps(result,ensure_ascii=False)+"\n")
        print(f"{path}: {merchant}, {len(rows)} entries for review",flush=True)


if __name__ == "__main__":
    main()
