"""Checks the data for mistakes. Run:  python scripts\\validate.py
Exit code 0 = all good. Errors must be fixed; warnings are suggestions."""
import sys

from common import load_all, utf8_console

utf8_console()
d = load_all()
vocab = d["vocab"]
source_ids = {s["id"] for s in d["sources"]}
errors, warnings = [], []
LATEST = (vocab.get("scope") or {}).get("latest_year_ce", 1300)   # nothing dated after this year (CE) is allowed
HISTORICAL = {"king", "queen", "scholar", "poet", "writer", "work"}   # real people: must carry a dated period



def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


# --- sources: ancient texts must be dated, and no later than the cut-off ---
for s_ in d["sources"]:
    if s_.get("kind") == "text":
        if s_.get("dated_to") is None:
            err(f"source {s_['id']}: a text source needs dated_to (year CE of its latest layer)")
        elif s_["dated_to"] > LATEST:
            err(f"source {s_['id']}: dated {s_['dated_to']} CE, after the {LATEST} CE limit")

# --- entities ---
ids = {}
for e in d["entities"]:
    where = f'{e.get("_file")}: {e.get("id", "?")}'
    for field in ("id", "name", "category", "summary", "status"):
        if not e.get(field):
            err(f"{where}: missing '{field}'")
    if e.get("id") in ids:
        err(f"{where}: duplicate id (also in {ids[e['id']]})")
    ids[e.get("id")] = e.get("_file")
    if e.get("category") not in vocab["categories"]:
        err(f"{where}: unknown category '{e.get('category')}'")
    per = e.get("period")
    if e.get("category") in HISTORICAL and not per:
        err(f"{where}: historical people need a 'period' like {{from: 600, to: 650}} (years CE, negative for BCE)")
    if per:
        a_, b_ = per.get("from"), per.get("to")
        if not isinstance(a_, int) or not isinstance(b_, int):
            err(f"{where}: period needs whole-number years for 'from' and 'to'")
        else:
            if a_ > b_:
                err(f"{where}: period starts after it ends")
            if b_ > LATEST or a_ > LATEST:
                err(f"{where}: period ends {b_} CE, after the {LATEST} CE limit")
    if e.get("category") == "term":
        att_ = e.get("attested") or {}
        if not isinstance(att_.get("by"), int) or not att_.get("evidence"):
            err(f"{where}: a term needs attested: {{by: <year CE>, evidence: <text>}} (earliest dated evidence)")
        elif att_["by"] > LATEST:
            err(f"{where}: earliest evidence {att_['by']} CE is after the {LATEST} CE limit")
    for t_ in e.get("texts") or []:
        if t_ not in vocab["texts"]:
            err(f"{where}: unknown text '{t_}'")
    if e.get("status") not in vocab["status"]:
        err(f"{where}: unknown status '{e.get('status')}'")
    if not e.get("attestations"):
        err(f"{where}: needs at least one attestation (source + location)")
    for a in e.get("attestations") or []:
        if a.get("source") not in source_ids:
            err(f"{where}: unknown source '{a.get('source')}'")
        if not a.get("location"):
            err(f"{where}: attestation missing location")
    if len(e.get("summary", "")) > 400:
        warn(f"{where}: summary is long ({len(e['summary'])} chars); keep it brief and in your own words")

    # review rules: the status must be backed by a book we actually have
    local_ids = {s["id"] for s in d["sources"] if s.get("local")}
    has_local = any(a.get("source") in local_ids for a in e.get("attestations") or [])
    if e.get("status") in ("reviewed", "partly_reviewed") and not has_local:
        err(f"{where}: status '{e.get('status')}' needs an attestation from a checked book (source with local: true)")
    if e.get("status") == "partly_reviewed" and not e.get("todo"):
        err(f"{where}: 'partly_reviewed' needs a 'todo' note saying what is still unchecked")
    if e.get("status") == "reviewed" and e.get("todo"):
        err(f"{where}: 'reviewed' entries must not have a 'todo' note")
    for v in e.get("variants") or []:
        if v.get("source") not in source_ids or not v.get("note"):
            err(f"{where}: bad variant entry {v}")

# --- relations ---
rel_types = vocab["relation_types"]
seen = set()
parents = {}
for r in d["relations"]:
    where = f'{r.get("_file")}: {r.get("from")} -{r.get("type")}-> {r.get("to")}'
    for field in ("from", "type", "to", "source", "location", "confidence"):
        if not r.get(field):
            err(f"{where}: missing '{field}'")
    if r.get("from") not in ids:
        err(f"{where}: unknown character '{r.get('from')}'")
    if r.get("to") not in ids:
        err(f"{where}: unknown character '{r.get('to')}'")
    if r.get("type") not in rel_types:
        err(f"{where}: unknown relation type '{r.get('type')}'")
    if r.get("source") not in source_ids:
        err(f"{where}: unknown source '{r.get('source')}'")
    if r.get("confidence") not in vocab["confidence"]:
        err(f"{where}: unknown confidence '{r.get('confidence')}'")
    for chk_ in r.get("checked_in") or []:
        if chk_.get("source") not in source_ids or not chk_.get("location"):
            err(f"{where}: bad checked_in entry {chk_}")
        elif chk_["source"] not in {s["id"] for s in d["sources"] if s.get("local")}:
            err(f"{where}: checked_in must cite a checked book (source with local: true)")
    if r.get("from") == r.get("to"):
        err(f"{where}: a character cannot relate to itself")
    key = (r.get("from"), r.get("type"), r.get("to"))
    if key in seen:
        err(f"{where}: duplicate relation")
    seen.add(key)
    if rel_types.get(r.get("type"), {}).get("symmetric") and (r.get("to"), r.get("type"), r.get("from")) in seen:
        err(f"{where}: symmetric relation written twice")
    if r.get("type") == "parent_of":
        parents.setdefault(r["to"], set()).add(r["from"])

# nobody can be their own ancestor
def has_cycle(node, path):
    for p in parents.get(node, ()):
        if p in path or has_cycle(p, path | {node}):
            return True
    return False


for child in parents:
    if has_cycle(child, {child}):
        err(f"family loop: {child} is their own ancestor")

# --- stories ---
story_ids = set()
for s in d["stories"]:
    where = f'{s.get("_file")}: story {s.get("id", "?")}'
    for field in ("id", "title", "summary", "characters", "source"):
        if not s.get(field):
            err(f"{where}: missing '{field}'")
    if s.get("id") in story_ids:
        err(f"{where}: duplicate story id")
    story_ids.add(s.get("id"))
    if s.get("source") not in source_ids:
        err(f"{where}: unknown source '{s.get('source')}'")
    for c in s.get("characters") or []:
        if c not in ids:
            err(f"{where}: unknown character '{c}'")
    for k_ in s.get("checked_in") or []:
        if k_.get("source") not in {x["id"] for x in d["sources"] if x.get("local")} or not k_.get("location"):
            err(f"{where}: checked_in must cite a checked book (source with local: true)")
    if s.get("status") == "reviewed" and not s.get("checked_in"):
        err(f"{where}: 'reviewed' stories need a checked_in entry")
    for v in s.get("variants") or []:
        if v.get("source") not in source_ids:
            err(f"{where}: variant has unknown source '{v.get('source')}'")

# --- gentle warnings ---
linked = {r["from"] for r in d["relations"]} | {r["to"] for r in d["relations"]}
for i in ids:
    if i not in linked:
        warn(f"{i}: has no relationships yet")
from collections import Counter
st = Counter(e.get("status") for e in d["entities"])
n_chk = sum(1 for r in d["relations"] if r.get("checked_in"))

print(f"{len(d['entities'])} characters, {len(d['relations'])} relationships, {len(d['stories'])} stories")
print(f"Characters: {st['reviewed']} reviewed, {st['partly_reviewed']} partly reviewed, {st['draft']} draft, {st['stub']} stub")
print(f"Relationships checked in a book: {n_chk} of {len(d['relations'])}")
for w in warnings:
    print("  warning:", w)
for e in errors:
    print("  ERROR:", e)
print("OK - no errors" if not errors else f"{len(errors)} error(s) to fix")
sys.exit(1 if errors else 0)
