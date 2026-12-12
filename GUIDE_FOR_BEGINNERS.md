# Guide for beginners

You don't need to be a programmer. Everything here is plain text you can edit in Notepad, plus two double-click helpers.

## The big picture

```
data/ (plain text you edit)  ->  checker  ->  builder  ->  website + spreadsheets + database
```

You only ever edit the files in `data/`. Everything else is made from them automatically.

## Everyday tasks

### See the website
Double-click **`build_and_view.bat`**. It checks your data, rebuilds everything, and opens the website in your browser.
(The relationship graph needs an internet connection to draw.)

### Check your data for mistakes
Double-click **`check_data.bat`**. It lists any typo, missing source or broken link, in plain words.

### Add or fix a character
1. Open one of the files in `data/entities/` in Notepad (or VS Code).
2. Copy an existing block and change it:
   ```yaml
   - id: sugriva            # short lowercase name, no spaces. Never change it later.
     name: Sugriva
     aliases: [Sugreeva]    # other spellings and names
     category: vanara       # pick from data/vocab.yaml
     summary: One or two sentences, in your own words.
     attestations: [{source: valmiki, location: "Kishkindha"}]
     status: draft          # change to "reviewed" only after you checked a real edition
   ```
3. Save, then double-click `check_data.bat`.

### Add a relationship
Open `data/relations/ramayan.yaml` and add one line:
```yaml
- {from: rama, type: ally_of, to: sugriva, source: valmiki, location: "Kishkindha", confidence: high}
```
Direction matters for `parent_of` (parent first), `killed` (killer first), `teacher_of`, `serves`, `avatar_of`.
Spouse, sibling, ally and enemy only need writing once.

### Check a fact against your own books
Open a terminal in this folder and run:
```
python scripts\find_mentions.py hanuman
```
It lists which of your reference books mention the character and on which pages. (It needs a private page index of your books; set the environment variable `CHARACTER_DB_INDEX` to its path first.) Open those pages, confirm the fact, then set the entry to `reviewed`.
The results go into the `local/` folder, which is never published.

## The rules that keep the database trustworthy

1. **Every fact needs a source and a location.** The checker refuses entries without one.
2. **Write summaries in your own words.** Don't paste from books. Facts and relationships are free to use; wording is copyrighted.
3. **When retellings disagree, record both** in the story's `variants` list.
4. **Mark things you're unsure about** `medium` or `low` confidence.
5. **Keep personal documents out.** The public repository contains only the `_character_db` folder, and nothing from your PDF collection.

## Publishing it (when you're ready)

Do this only after you've reviewed some entries and are happy for the world to see it.

1. Create a free account at github.com.
2. Create a new **public** repository (for example `hindu-texts-characters`). Don't add any files on that page.
3. In this folder, run these in a terminal (replace `YOUR-NAME`):
   ```
   git init
   git add .
   git commit -m "First version: Ramayan pilot"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/hindu-texts-characters.git
   git push -u origin main
   ```
4. On GitHub: **Settings -> Pages -> Build from branch -> `main` and folder `/docs`**. After a minute your website is live.
5. To get a permanent citable reference (DOI), connect the repository to **zenodo.org** and create a release.

Before step 3, ask me to do a final pre-publish check. I'll confirm that nothing private is in the folder and that the data passes every check.

## When something goes wrong

- **"ERROR: ... unknown character"** means a name in a relationship doesn't match any `id`. Check the spelling.
- **A line with a colon in the text breaks things.** Put the text in quotes: `note: "Rama: the hero"`.
- **Indentation matters** in these files. Keep the spaces exactly as in the examples.
- Anything else: copy the error message and ask.
