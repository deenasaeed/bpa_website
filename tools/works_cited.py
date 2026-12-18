#!/usr/bin/env python3
"""
Build the Marlowby Works Cited PDF (MLA 9) for the BPA submission.

    python3 tools/works_cited.py            # uses cached source details
    python3 tools/works_cited.py --refresh  # re-downloads details from Wikimedia

Where the entries come from:
  * every photo in PHOTOS and PRODUCT_PHOTOS in js/data.js, so a photo added
    to the site is cited automatically the next time this runs;
  * OTHER_SOURCES below, for things that are not photos (fonts, tools, AI).

Dates, titles and page links for Wikimedia Commons photos are looked up once
and saved in tools/works_cited_cache.json. Sources that are not on Commons
need an entry in NON_COMMONS below.

The PDF is written to submission/Marlowby Works Cited.pdf by printing an
HTML version with headless Google Chrome.
"""
import html
import json
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "tools" / "works_cited_cache.json"
OUT = ROOT / "submission" / "Marlowby Works Cited.pdf"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
ACCESSED = date(2026, 12, 18)  # date the sources were last checked; update on a refresh

# Photos used on the site that are not hosted on Wikimedia Commons, keyed by URL.
NON_COMMONS = {
    "https://www.flickr.com/photos/70253321@N00/2822294001": {
        "title": "peperoncini habanero sott'olio", "container": "Flickr", "date": "2008-09-02"},
}

# What the team changed in a photo (needed for CC BY / CC BY-SA), keyed by URL or Commons file name.
CHANGES = {
    "Coffee_%26_Chicory_blend_package_from_Try-Me_Coffee,_New_Orleans.jpg":
        "Cut out from its background; original label covered with a Marlowby maker label.",
    "Candle_With_Gold_Stand.jpg": "Cut out from its background; stand cropped off.",
    "https://www.flickr.com/photos/70253321@N00/2822294001":
        "One jar cut out from its background; Marlowby maker label added.",
}

# Sources that are not photos. "sort" is the word the entry is alphabetized by.
OTHER_SOURCES = [
    {"sort": "omnibus",
     "html": 'Omnibus-Type. &ldquo;Archivo.&rdquo; <i>Google Fonts</i>, Google, '
             'fonts.google.com/specimen/Archivo. Accessed {acc}. Font licensed under the SIL Open Font License 1.1.'},
    {"sort": "apple",
     "html": 'Apple. &ldquo;VNGenerateForegroundInstanceMaskRequest.&rdquo; <i>Apple Developer Documentation</i>, '
             'Apple Inc., developer.apple.com/documentation/vision/vngenerateforegroundinstancemaskrequest. '
             'Accessed {acc}. Used to cut product photos out of their backgrounds.'},
    {"sort": "help designing",
     "html": '&ldquo;Help designing, coding and writing the Marlowby website&rdquo; prompts. <i>Claude</i>, '
             'Anthropic, Dec. 2026, claude.ai.'},
]

PERSON_NAMES = {  # photographers credited by real name: listed "Last, First" per MLA
    "Michael Barera", "Eric Baetscher", "Harrison Keely", "Quintin Soloviev", "Daniel Schwen",
    "Wagner Tamanaha", "Jovi Waqa", "Elena Ferrer", "Lee Campbell", "Dmitri Popov",
    "Julian Hanslmaier", "Amelia Bartlett", "Tim Wright", "Jared Sluyter", "Willem van Bergen",
}
MONTHS = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."]


def mla_date(d):
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}"


def mla_name(name):
    if name == "Willem van Bergen":
        return "van Bergen, Willem"
    if name in PERSON_NAMES:
        first, last = name.split(" ", 1)
        return f"{last}, {first}"
    return name


def bare_url(url):
    """MLA 9 drops http(s):// from URLs; %27 and %26 are shown as ' and & to read cleanly."""
    return urllib.parse.unquote(re.sub(r"^https?://", "", url))


def read_photos():
    """PHOTOS and PRODUCT_PHOTOS straight from js/data.js."""
    src = (ROOT / "js" / "data.js").read_text()
    photos = []
    block = src[src.index("const PHOTOS = {"):]
    block = block[:block.index("\n};")]
    for by, lic, file in re.findall(r'by: "([^"]*)", lic: "([^"]*)", file: "([^"]*)"', block):
        photos.append({"by": by, "lic": lic, "file": file[5:]})       # drop "File:"
    if "const PRODUCT_PHOTOS" in src:
        block = src[src.index("const PRODUCT_PHOTOS"):]
        block = block[:block.index("\n];")]
        for by, lic, url in re.findall(r'by: "([^"]*)", lic: "([^"]*)",\s*url: "([^"]*)"', block):
            m = re.match(r"https://commons\.wikimedia\.org/wiki/File:(.+)", url)
            photos.append({"by": re.sub(r" \(Flickr\)$", "", by), "lic": lic, **({"file": m.group(1)} if m else {"url": url})})
    return photos


def commons_details(files, refresh):
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    missing = [f for f in files if refresh or f not in cache]
    for i in range(0, len(missing), 20):
        batch = missing[i:i + 20]
        params = {"action": "query", "prop": "imageinfo", "iiprop": "url|extmetadata", "format": "json",
                  "titles": "|".join("File:" + urllib.parse.unquote(f).replace("_", " ") for f in batch)}
        req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params),
                                     headers={"User-Agent": "marlowby-works-cited/1.0 (student project)"})
        pages = json.load(urllib.request.urlopen(req, timeout=30))["query"]["pages"].values()
        by_title = {p["title"]: p for p in pages}
        for f in batch:
            p = by_title[("File:" + urllib.parse.unquote(f).replace("_", " "))]
            ii = p["imageinfo"][0]
            when = re.sub(r"<.*?>", "", ii["extmetadata"].get("DateTime", {}).get("value", ""))[:10]
            cache[f] = {"title": p["title"][5:].rsplit(".", 1)[0], "date": when, "url": ii["descriptionurl"]}
    CACHE.write_text(json.dumps(cache, indent=1, sort_keys=True) + "\n")
    return cache


def build_entries(refresh):
    photos = read_photos()
    details = commons_details([p["file"] for p in photos if "file" in p], refresh)
    acc = mla_date(ACCESSED)
    entries = []
    for p in photos:
        if "file" in p:
            d = details[p["file"]]
            title, container, url, when = d["title"], "Wikimedia Commons", d["url"], d["date"]
            change = CHANGES.get(p["file"])
        else:
            d = NON_COMMONS[p["url"]]
            title, container, url, when = d["title"], d["container"], p["url"], d["date"]
            change = CHANGES.get(p["url"])
        y, m, dd = (int(x) for x in when.split("-"))
        lic = p["lic"] if p["lic"] != "CC0" else "CC0 (public domain)"
        text = (f'{html.escape(mla_name(p["by"]))}. &ldquo;{html.escape(title)}.&rdquo; <i>{container}</i>, '
                f'{mla_date(date(y, m, dd))}, {html.escape(bare_url(url))}. Accessed {acc}. Photograph, {html.escape(lic)}.')
        if change:
            text += " " + html.escape(change)
        entries.append((mla_name(p["by"]).lower(), text))
    for s in OTHER_SOURCES:
        entries.append((s["sort"], s["html"].format(acc=acc)))
    return sorted(entries, key=lambda e: re.sub(r"[^a-z0-9 ]", "", e[0]))


def page_html(entries):
    items = "\n".join(f"<p class=\"entry\">{text}</p>" for _, text in entries)
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Works Cited</title>
<style>
  @page {{ size: letter; margin: 1in; @top-right {{ content: "Marlowby " counter(page); font: 12pt "Times New Roman", Times, serif; }} }}
  body {{ margin: 0; font: 12pt/2 "Times New Roman", Times, serif; color: #000; }}
  h1 {{ margin: 0; font: inherit; text-align: center; }}
  .entry {{ margin: 0; padding-left: .5in; text-indent: -.5in; overflow-wrap: anywhere; }}
</style></head><body>
<h1>Works Cited</h1>
{items}
</body></html>"""


def main():
    entries = build_entries("--refresh" in sys.argv)
    OUT.parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "works-cited.html"
        page.write_text(page_html(entries))
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={tmp}/profile",
                        "--no-pdf-header-footer", f"--print-to-pdf={OUT}", page.as_uri()],
                       check=True, capture_output=True)
    print(f"Wrote {OUT.relative_to(ROOT)} with {len(entries)} sources.")


if __name__ == "__main__":
    main()
