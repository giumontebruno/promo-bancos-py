"""Read public Tarjetea category pages, following only published pagination."""
import argparse
from collections import Counter
from datetime import datetime, timezone
from html import unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from time import monotonic, sleep
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser

ORIGIN = "https://tarjetea.com.py"
AGENT = "Payback-PY catalog comparison"
CAT = re.compile(r"/categorias/[a-z0-9-]+\Z")
STORE = re.compile(r"/stores/[0-9]+\Z")
JSONLD = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)
last = 0.0


def fetch(path, robots=None):
    global last
    u = ORIGIN + path
    if robots is not None and not robots.can_fetch(AGENT, u):
        raise RuntimeError("robots disallows public path: " + path)
    sleep(max(0.0, 2.0 - (monotonic() - last)))
    last = monotonic()
    with urlopen(Request(u, headers={"User-Agent": AGENT}), timeout=18) as rsp:
        if urlsplit(rsp.geturl()).netloc != urlsplit(ORIGIN).netloc:
            raise RuntimeError("unexpected redirect")
        data = rsp.read(2_000_001)
        if len(data) > 2_000_000:
            raise RuntimeError("oversized response")
        return data.decode("utf-8")


def taxonomy(html):
    for raw in JSONLD.findall(html):
        data = json.loads(raw)
        for item in data.get("@graph", [data]):
            seq = item.get("itemListElement")
            if not isinstance(seq, list):
                continue
            cats = []
            for entry in seq:
                u = urlsplit(entry.get("url") or "")
                if u.netloc == urlsplit(ORIGIN).netloc and CAT.fullmatch(u.path):
                    cats.append({"path": u.path, "name": entry["name"]})
            if len(cats) >= 10:
                assert len({c["path"] for c in cats}) == len(cats)
                return cats
    raise RuntimeError("Category navigation not found")


class CategoryPage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.store = None
        self.in_title = False
        self.parts = []
        self.stores = {}
        self.cursors = []
        self.expected = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a":
            href = a.get("href", "")
            self.store = href if STORE.fullmatch(href) else None
            if href.startswith("?cursor="):
                self.cursors.append(href)
        elif tag == "h3" and self.store:
            self.in_title = True
            self.parts = []
        elif tag == "meta" and a.get("name") == "description":
            m = re.search(r"([\d.]+) comercios", a.get("content", ""))
            if m:
                self.expected = int(m[1].replace(".", ""))

    def handle_data(self, data):
        if self.in_title:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "h3" and self.in_title:
            name = " ".join("".join(self.parts).split())
            if name:
                self.stores[self.store] = name
            self.in_title = False
        elif tag == "a":
            self.store = None
            self.in_title = False


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--max-pages", type=int, default=650)
    a = p.parse_args()
    a.output.mkdir(parents=True, exist_ok=True)
    robots = RobotFileParser()
    robots.parse(fetch("/robots.txt").splitlines())
    meta = a.output / "taxonomy.json"
    if not meta.exists():
        cats = taxonomy(fetch("/categorias", robots))
        with meta.open("x", encoding="utf-8") as f:
            json.dump(cats, f, ensure_ascii=False, indent=2)
    cats = json.loads(meta.read_text(encoding="utf-8"))
    seen_pages = 0
    for cat in cats:
        path = cat["path"]
        dest = a.output / (path.rsplit("/", 1)[-1] + ".jsonl")
        previous = [json.loads(x) for x in dest.read_text(encoding="utf-8").splitlines()] if dest.exists() else []
        done = {r["path"] for r in previous}
        ids = {s for r in previous for s in r["stores"]}
        next_path = previous[-1]["next"] if previous else path
        while next_path:
            if seen_pages >= a.max_pages:
                print(f"Page limit at {path}", flush=True)
                return
            if next_path in done:
                raise RuntimeError("Repeated pagination cursor: " + path)
            page = CategoryPage()
            page.feed(fetch(next_path, robots))
            seen_pages += 1
            if not page.stores or not (set(page.stores) - ids):
                raise RuntimeError("No new merchant cards in " + next_path)
            next_links = [q for q in dict.fromkeys(page.cursors) if path+q not in done and path+q != next_path]
            if len(next_links) > 1:
                raise RuntimeError("Ambiguous pagination: " + next_path)
            nxt = path + next_links[0] if next_links else None
            result = dict(path=next_path, next=nxt, stores=page.stores, expected=page.expected, checked_at=datetime.now(timezone.utc).isoformat())
            with dest.open("a", encoding="utf-8") as out:
                out.write(json.dumps(result, ensure_ascii=False) + "\n")
            done.add(next_path)
            ids.update(page.stores)
            next_path = nxt
        print(f"{cat['name']}: {len(ids)} merchants, {len(done)} pages", flush=True)
    print(f"Complete directory: {len(cats)} categories", flush=True)


if __name__ == "__main__":
    main()
