# Contributing

Thank you for helping. Corrections are as valuable as new entries.

## Quick rules

0. **Time limit:** nothing dated after 1300 CE. Historical people need a `period` (years CE). Ancient text sources need `dated_to`. See `SCOPE.md`.

1. Every fact needs a **source** (from `data/sources.yaml`) and a **location** (kanda, chapter, verse or page).
2. Write summaries **in your own words**. Do not paste from copyrighted translations or commentaries.
3. Run `python scripts/validate.py` before submitting. It must print `OK - no errors`.
4. Keep `status: draft` unless you have checked the fact in a printed or reliable edition. Say which edition in your pull request.
5. When retellings differ, add a `variants` entry to the story instead of choosing one.
6. Be respectful: these texts are sacred to many people.

## Spotting a mistake

Open an issue with: the character `id`, what is wrong, and a source (text and location) for the correction.
