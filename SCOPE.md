# Scope of the Virasat Dictionary

*Virasat* means heritage. The Virasat Dictionary is an open, source-cited reference to the cultural heritage of ancient India.

## What it covers

**Now**
- Characters of the Ramayan and the Mahabharat: who they are, how they are related, the stories they appear in, and where retellings differ.

**Planned, in later additions**
- **Temple architecture nomenclature:** the terms for parts, styles and building types, with their regional and textual equivalents, definitions, and the sources that use them.
- **Historical people:** kings, queens, sages, scholars, poets, writers and other makers of the tradition.
- Later texts and traditions (Puranas, Upanishads, Darshanas, Sutras, Agamas) as their characters and teachers are added.

## The time limit

**Nothing dated after the end of the 13th century CE (the year 1300) is included.**

This applies to everything the dictionary describes:

- **People and events.** A king, poet or scholar must have lived and been active by 1300 CE. Their record carries a `period` with whole-number years (negative for BCE).
- **Works.** An ancient text may be cited as a source only if it was complete by 1300 CE. Each such source carries a `dated_to` year.
- **Terms and monuments.** A term or building must be attested by 1300 CE.
- **Mythological characters** are included as the early texts describe them. Later retellings are left out. For that reason the variants taken from the *Ramcharitmanas* (16th century) and the *Adhyatma Ramayan* (later medieval) were removed.

**Temple-architecture terms.** Each term carries `attested: {by: <year>, evidence: <text>}`: the earliest dated evidence we have that the feature was in use, for example a dated monument or a text of known date. That year must be 1300 CE or earlier. The name of a feature is recorded as the books use it; the dating rests on the feature itself, because most of our sources are modern studies describing dated monuments. Where a term appears only in a later source, it is left out.

**Modern books are different.** Translations, catalogues and scholarly studies published today (for example Dutt, Menon, Rao) may be used as references to check facts about the early period. The limit is about the subject matter, not the date of the book.

The checker (`scripts/validate.py`) enforces this limit: a historical person without a period, a period running past 1300, or an undated or later text source is rejected.

## Notes

- "13th century" is inclusive: the cut-off is the end of 1300 CE (confirmed by the project owner, 2026-12-12). It is set as `latest_year_ce` in `data/vocab.yaml`.
- Every entry needs a source and a location. See `CONTRIBUTING.md`.
