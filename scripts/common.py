"""Shared loading helpers. Reads every YAML file under data/."""
import glob
import os
import sys

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")


def load_yaml(path):
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f) or []


def load_folder(name):
    """All records from data/<name>/*.yaml, each tagged with the file it came from."""
    rows = []
    for path in sorted(glob.glob(os.path.join(DATA, name, "*.yaml"))):
        for row in load_yaml(path):
            row["_file"] = os.path.basename(path)
            rows.append(row)
    return rows


def load_all():
    return {
        "vocab": load_yaml(os.path.join(DATA, "vocab.yaml")),
        "sources": load_yaml(os.path.join(DATA, "sources.yaml")),
        "entities": load_folder("entities"),
        "relations": load_folder("relations"),
        "stories": load_folder("stories"),
    }


def utf8_console():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
