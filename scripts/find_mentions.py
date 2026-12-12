"""Finds where a character is mentioned in your local reference-book index.
Use it to CHECK facts against real books (never to copy text into the public repo).

  python scripts\\find_mentions.py hanuman            one character
  python scripts\\find_mentions.py hanuman rama sita   several
  python scripts\\find_mentions.py --all               every character (slow; writes local/mentions.csv)

Reads (read-only):  a private local SQLite page index of reference books. Set the environment variable
                    CHARACTER_DB_INDEX to its path. The index is not part of the repository.
Writes to:          local\\   (this folder is NOT published)
"""
import csv
import os
import re
import sqlite3
import sys
import unicodedata

from common import ROOT, load_folder, utf8_console

utf8_console()
INDEX = os.environ.get("CHARACTER_DB_INDEX", "")


def fold(text):
    """Lower-case and strip accents so 'Śūrpaṇakhā' matches 'Surpanakha'."""
    t = unicodedata.normalize("NFKD", text.lower())
    return "".join(ch for ch in t if not unicodedata.combining(ch))


def pattern_for(entity):
    names = {entity["name"]} | set(entity.get("aliases") or [])
    parts = sorted({re.escape(fold(n)) for n in names if len(n) >= 4}, key=len, reverse=True)
    return re.compile(r"\b(?:" + "|".join(parts) + r")\b") if parts else None


def main():
    if not INDEX or not os.path.exists(INDEX):
        sys.exit("This tool needs a private local page index. Set CHARACTER_DB_INDEX to the path of its index.sqlite file.")
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    want_all = "--all" in sys.argv
    entities = [e for e in load_folder("entities") if e["category"] != "place"]
    if not want_all:
        if not args:
            sys.exit(__doc__)
        known = {e["id"]: e for e in entities}
        missing = [a for a in args if a not in known]
        if missing:
            sys.exit("Unknown character id(s): " + ", ".join(missing))
        entities = [known[a] for a in args]
    pats = {e["id"]: pattern_for(e) for e in entities}

    con = sqlite3.connect("file:" + INDEX + "?mode=ro", uri=True)
    titles = dict(con.execute("SELECT id, title FROM books"))
    hits = {e["id"]: {} for e in entities}                    # id -> book -> [pages]
    for book, page, text in con.execute("SELECT book, page, text FROM pages"):
        folded = fold(text or "")
        for e in entities:
            p = pats[e["id"]]
            if p and p.search(folded):
                hits[e["id"]].setdefault(book, []).append(page)
    con.close()

    os.makedirs(os.path.join(ROOT, "local"), exist_ok=True)
    out_path = os.path.join(ROOT, "local", "mentions.csv" if want_all else "mentions_" + "_".join(args) + ".csv")
    with open(out_path, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["character", "book", "pages_with_mention", "first_pages"])
        for e in entities:
            books = hits[e["id"]]
            total = sum(len(v) for v in books.values())
            print(f"\n{e['name']}: {total} pages in {len(books)} books")
            for book, pages in sorted(books.items(), key=lambda kv: -len(kv[1]))[:8]:
                print(f"   {len(pages):4d}  {titles.get(book, book)[:70]}  (pp. {', '.join(map(str, pages[:6]))}{'…' if len(pages) > 6 else ''})")
            for book, pages in sorted(books.items(), key=lambda kv: -len(kv[1])):
                w.writerow([e["id"], titles.get(book, book), len(pages), " ".join(map(str, pages[:15]))])
    print("\nFull list saved to", out_path)


main()
