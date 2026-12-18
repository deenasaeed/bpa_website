#!/usr/bin/env python3
"""
Marlowby site builder.

Every page shares one header, menu, footer and set of pop-ups. Instead of
copying that markup into eight files by hand, each page's own content lives in
src/pages/, and this script wraps it in src/layout.html to write the finished
.html files at the top of the project.

Run it after editing anything in src/:
    python3 build.py

The finished pages need no server-side code.
"""
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"

# Menu order. (page key, file, label)
NAV = [
    ("home", "index.html", "Home"),
    ("how", "how-it-works.html", "How it works"),
    ("plans", "plans.html", "Plans &amp; gifts"),
    ("route", "route.html", "The 2027 route"),
    ("makers", "makers.html", "Makers"),
    ("about", "about.html", "About us"),
    ("faq", "faq.html", "FAQ &amp; contact"),
]

POSTCARD = (SRC / "postcard.html").read_text()
SITE = "https://marlowby.example.com/"  # placeholder domain, same as sitemap.xml


def version():
    """Short fingerprint of the CSS and JS, so browsers fetch fresh copies after a change."""
    h = hashlib.sha1()
    for f in ["css/styles.css", "js/main.js", "js/data.js"]:
        h.update((ROOT / f).read_bytes())
    return h.hexdigest()[:8]


def nav_links(current):
    rows = []
    for i, (key, href, label) in enumerate(NAV, 1):
        cur = ' aria-current="page"' if key == current else ""
        rows.append(f'      <li><a class="drawer-link" href="{href}"{cur}>{label}</a></li>')
    cur = ' aria-current="page"' if current == "credits" else ""
    rows.append(f'      <li class="drawer-small"><a href="credits.html"{cur}>Credits &amp; works cited</a></li>')
    return "\n".join(rows)


def parse(page_file):
    """Each page starts with a comment of settings: <!--meta key="value" ... -->"""
    text = page_file.read_text()
    m = re.match(r'\s*<!--meta(.*?)-->\s*', text, re.S)
    meta = dict(re.findall(r'(\w+)="([^"]*)"', m.group(1))) if m else {}
    return meta, text[m.end():] if m else text


def build():
    layout = (SRC / "layout.html").read_text()
    v = version()
    built = []
    for page_file in sorted((SRC / "pages").glob("*.html")):
        meta, body = parse(page_file)
        html = layout
        fields = {
            "title": meta.get("title", "Marlowby"),
            "description": meta.get("description", ""),
            "page": meta.get("page", page_file.stem),
            "version": v,
            "nav_links": nav_links(meta.get("page")),
            "content": body.rstrip(),
            "postcard": "" if meta.get("postcard") == "no" else POSTCARD.rstrip(),
            "head_extra": meta.get("head", ""),
            "canonical": SITE + ("" if page_file.name == "index.html" else page_file.name),
        }
        for key, val in fields.items():
            html = html.replace("{{" + key + "}}", val)
        if "{{" in html:
            raise SystemExit(f"Unfilled placeholder in {page_file.name}")
        out = ROOT / meta.get("out", page_file.name)
        out.write_text(html)
        built.append(out.name)
    print(f"Built {len(built)} pages (assets v{v}): " + ", ".join(built))


if __name__ == "__main__":
    build()
