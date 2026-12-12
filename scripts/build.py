"""Builds everything from the YAML files. Run:  python scripts\\build.py
Outputs:
  build/characters.sqlite   a database anyone can open with free tools (e.g. DB Browser for SQLite)
  build/entities.csv, relations.csv, stories.csv   spreadsheets (open in Excel)
  docs/data.js              data used by the website (docs/index.html)
"""
import csv
import json
import os
import sqlite3
import subprocess
import sys

from common import ROOT, load_all, utf8_console

utf8_console()
# never build from data that fails the checks
if subprocess.call([sys.executable, os.path.join(ROOT, "scripts", "validate.py")]) != 0:
    sys.exit("Fix the errors above, then run build.py again.")

d = load_all()
for e in d["entities"]:
    e["texts"] = e.get("texts") or [e["_file"].split("_")[0]]   # which text(s) a character belongs to
out = os.path.join(ROOT, "build")
os.makedirs(out, exist_ok=True)

# ---- SQLite ----
db_path = os.path.join(out, "characters.sqlite")
if os.path.exists(db_path):
    os.remove(db_path)
c = sqlite3.connect(db_path)
c.executescript("""
CREATE TABLE entities(id TEXT PRIMARY KEY, name TEXT, category TEXT, summary TEXT, status TEXT, todo TEXT);
CREATE TABLE entity_texts(entity_id TEXT, text TEXT);
CREATE TABLE entity_variants(entity_id TEXT, source TEXT, note TEXT);
CREATE TABLE aliases(entity_id TEXT, alias TEXT);
CREATE TABLE attestations(entity_id TEXT, source TEXT, location TEXT);
CREATE TABLE relations(from_id TEXT, type TEXT, to_id TEXT, source TEXT, location TEXT, confidence TEXT, note TEXT, variant INT);
CREATE TABLE relation_checks(from_id TEXT, type TEXT, to_id TEXT, source TEXT, location TEXT);
CREATE TABLE stories(id TEXT PRIMARY KEY, title TEXT, kanda TEXT, summary TEXT, source TEXT, status TEXT);
CREATE TABLE story_characters(story_id TEXT, entity_id TEXT);
CREATE TABLE story_variants(story_id TEXT, source TEXT, note TEXT);
CREATE TABLE sources(id TEXT PRIMARY KEY, title TEXT, kind TEXT, note TEXT);
""")
for s in d["sources"]:
    c.execute("INSERT INTO sources VALUES(?,?,?,?)", (s["id"], s["title"], s["kind"], s.get("note")))
for e in d["entities"]:
    c.execute("INSERT INTO entities VALUES(?,?,?,?,?,?)", (e["id"], e["name"], e["category"], e["summary"], e["status"], e.get("todo")))
    for t_ in e["texts"]:
        c.execute("INSERT INTO entity_texts VALUES(?,?)", (e["id"], t_))
    for v in e.get("variants") or []:
        c.execute("INSERT INTO entity_variants VALUES(?,?,?)", (e["id"], v["source"], v["note"]))
    for a in e.get("aliases") or []:
        c.execute("INSERT INTO aliases VALUES(?,?)", (e["id"], a))
    for a in e["attestations"]:
        c.execute("INSERT INTO attestations VALUES(?,?,?)", (e["id"], a["source"], a["location"]))
for r in d["relations"]:
    c.execute("INSERT INTO relations VALUES(?,?,?,?,?,?,?,?)",
              (r["from"], r["type"], r["to"], r["source"], r["location"], r["confidence"], r.get("note"), 1 if r.get("variant") else 0))
    for k in r.get("checked_in") or []:
        c.execute("INSERT INTO relation_checks VALUES(?,?,?,?,?)", (r["from"], r["type"], r["to"], k["source"], k["location"]))
for s in d["stories"]:
    c.execute("INSERT INTO stories VALUES(?,?,?,?,?,?)",
              (s["id"], s["title"], s.get("kanda"), s["summary"], s["source"], s["status"]))
    for ch in s["characters"]:
        c.execute("INSERT INTO story_characters VALUES(?,?)", (s["id"], ch))
    for v in s.get("variants") or []:
        c.execute("INSERT INTO story_variants VALUES(?,?,?)", (s["id"], v["source"], v["note"]))
c.commit()
c.close()

# ---- CSV (UTF-8 with BOM so Excel opens it correctly) ----
def write_csv(name, header, rows):
    with open(os.path.join(out, name), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)

write_csv("entities.csv", ["id", "name", "aliases", "texts", "category", "status", "summary", "still_unchecked"],
          [[e["id"], e["name"], "; ".join(e.get("aliases") or []), "; ".join(e["texts"]), e["category"], e["status"], e["summary"], e.get("todo", "")]
           for e in d["entities"]])
write_csv("relations.csv", ["from", "type", "to", "source", "location", "confidence", "variant", "checked_in_book", "note"],
          [[r["from"], r["type"], r["to"], r["source"], r["location"], r["confidence"], "yes" if r.get("variant") else "", "; ".join(k["source"] + ": " + k["location"] for k in r.get("checked_in") or []), r.get("note", "")]
           for r in d["relations"]])
write_csv("stories.csv", ["id", "title", "kanda", "characters", "summary", "source", "status"],
          [[s["id"], s["title"], s.get("kanda", ""), "; ".join(s["characters"]), s["summary"], s["source"], s["status"]]
           for s in d["stories"]])

# ---- website data ----
def clean(rows):
    return [{k: v for k, v in row.items() if not k.startswith("_")} for row in rows]

payload = {
    "vocab": d["vocab"],
    "sources": {s["id"]: s for s in d["sources"]},
    "entities": clean(d["entities"]),
    "relations": clean(d["relations"]),
    "stories": clean(d["stories"]),
}
with open(os.path.join(ROOT, "docs", "data.js"), "w", encoding="utf-8") as f:
    f.write("window.DATA = " + json.dumps(payload, ensure_ascii=False, indent=1) + ";\n")

print("Built: build/characters.sqlite, build/*.csv, docs/data.js")
print("Open docs/index.html in your browser to see the result.")
