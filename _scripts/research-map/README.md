# Research map

The map at the top of the Papers page. It is built from the entries in `papers/_posts`.

After adding or editing a paper, rebuild it and commit `js/research-map.js`:

    python3 _scripts/research-map/generate.py

Each paper needs these fields:

- `theme:` exactly one of the themes listed in `generate.py`. It sets the paper's circle.
- `tags:` its keywords. They feed the search and the keyword buttons under the map.
- `preprint_year:` (optional) for a published paper, the year its preprint came out, if earlier.

To add or rename a theme, change `THEMES` in `generate.py` and the `theme:` of its papers.

`build.py` and `src/` come from [research-map](https://github.com/xuyiqing/research-map) 1.1.0 by Yiqing Xu
(MIT, see `LICENSE`), changed for this site: colors, "Preprint" labels, links to our own paper pages, and
`research-map:theme` / `research-map:clear` events that let the page filter its list of papers.
