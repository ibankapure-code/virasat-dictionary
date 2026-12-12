# Virasat Dictionary

*Virasat* means heritage. An open, source-cited dictionary of India's early cultural heritage. It starts with the characters of the Hindu epics (who they are, how they are related, which stories they appear in, and exactly where each fact comes from). Later additions will cover temple architecture nomenclature and the kings, queens, sages, scholars, poets and writers of the tradition.

**Timeline:** nothing dated after the 13th century CE (the year 1300) is included. See `SCOPE.md`.

**Pilot:** 243 entries (130 epic characters and places, 98 temple-architecture terms, and 15 historical people and works), 354 relationships and 52 stories. The Ramayan and Mahabharat are covered by their cast and main episodes, with a first group of Puranic avatar stories. The temple terms cover the Nagara and Dravida styles, Orissan names, early Karnata (Chalukya) forms, and Pallava, Rashtrakuta, later Chalukya and Hoysala developments. History covers dated kings and the authors and works of the temple-building tradition. More temple-architecture terms (Orissan, Karnata and Chalukyan forms, mouldings, plans, regional names), historical people, and the Puranas, Upanishads, Darshanas, Sutras and Agamas follow in later phases (see `SCOPE.md`).

> **Status.** Every entry has been checked against a text. For the Ramayan these are the Valmiki Ramayan (Dutt's public-domain prose translation), the Mahabharata's retelling (Menon's translation), and Rao's *Elements of Hindu Iconography*. "Reviewed" means checked in a translation, not against the Sanskrit original. The Mahabharat set is checked in Menon's translation, and the core family and war facts are double-checked in Ganguli's. Each relationship shows whether it was confirmed, and two Ramayan ones are still unchecked. See `VERIFICATION_LOG.md`.

## What is in this repository

| Folder | What it holds |
|---|---|
| `data/entities/` | One record per character (name, aliases, short summary, source) |
| `data/relations/` | Links between characters (parent, spouse, killed, ally...) with source and confidence |
| `data/stories/` | Episodes, including where different retellings disagree |
| `data/sources.yaml` | The list of texts and books everything cites |
| `data/vocab.yaml` | The allowed categories, relationship types and confidence levels |
| `scripts/` | Tools that check the data and build the website and spreadsheets |
| `build/` | Generated: a SQLite database and CSV spreadsheets (Excel-friendly) |
| `docs/` | Generated: the website |

## The website

The site in `docs/` is a single-page app with: a searchable home page, browsable characters, stories and temple terms, **an interactive temple diagram** (click any part of a Nagara or Dravida temple, or a floor plan), a **network explorer**, **family trees**, a **timeline** of temple terms by their earliest dated evidence, a keyboard search palette (press `/`), and a light and dark theme. It runs from plain files, with no server, and works on a phone.

## How it is built

1. People write plain-text data files (`.yaml`).
2. `python scripts/validate.py` checks them for mistakes.
3. `python scripts/build.py` produces the database, spreadsheets and website.

New to this? Read **GUIDE_FOR_BEGINNERS.md**.

## Principles

- **Every fact has a source and a location** (text and kanda/chapter/page). No source, no entry.
- **Retellings differ, so we record both.** Valmiki, Tulsidas and the Adhyatma Ramayan tell some episodes differently. Variants are kept, not merged away.
- **Summaries are in our own words.** We never copy passages from copyrighted translations or commentaries.
- **Confidence is explicit.** `high`, `medium` or `low`, and later additions to a text (such as the Bala and Uttara kandas) are flagged.

## Licence

- **Data** (everything in `data/`, `build/` and the website content): [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Credit "Virasat Dictionary". See `LICENSE-DATA.md`.
- **Code** (everything in `scripts/` and the website code): MIT. See `LICENSE`.
