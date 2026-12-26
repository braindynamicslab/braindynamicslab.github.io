#!/usr/bin/env python3
"""Rebuild js/research-map.js, the research map on the Papers page, from papers/_posts.

Run this after adding or editing a paper:  python3 _scripts/research-map/generate.py
Needs PyYAML (pip install pyyaml). See README.md in this folder.
"""
import glob, html, os, re, subprocess, sys, tempfile
import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
SITE = 'https://bdl.stanford.edu'

# The themes, in the order they sit around the map (put related ones next to each other), and their colors.
THEMES = [
    ('Brain dynamics, TDA, and embedding', '#800000'),
    ('Computational modeling', '#2f5fa8'),
    ('Precision psychiatry & neuromodulation', '#1c7f7a'),
    ('Meditation & psychedelics', '#6b4fa0'),
    ('Creativity & social interaction', '#b07d1a'),
    ('Development & genetics', '#5f8a3a'),
]
# words too common in this field to say that two papers are related
IGNORE = ['brain', 'human', 'abstract', 'background', 'methods', 'conclusions', 'participants', 'associated']


def authors(a):
    """'Saggar M., Xie H.' or 'Saggar, M., Xie, H.' -> ['Saggar M.', 'Xie H.']"""
    a = re.sub(r'\(.*?\)', '', a)
    a = re.sub(r'(Saggar M\.) (?=[A-Z][a-z])', r'\1, ', a)  # a missing comma
    a = re.sub(r'\s*&\s*|\band\b', ', ', a).replace('*', '').replace('...', '…')
    out = []
    for x in (y.strip() for y in a.split(',')):
        if not x:
            continue
        if out and ' ' not in out[-1] and re.fullmatch(r'[A-Z][A-Z.\- ]{0,7}', x):
            out[-1] += ' ' + x
        else:
            out.append(x)
    return ['Saggar M.' if re.fullmatch(r'Saggar,? M\.?', x) else x for x in out]


def main():
    papers, in_theme = [], {n: [] for n, _ in THEMES}
    for f in sorted(glob.glob(os.path.join(REPO, 'papers', '_posts', '*.md'))):
        name = os.path.basename(f)[:-3]
        slug = name[11:]
        _, front, body = re.split(r'^---\s*$', open(f, encoding='utf8').read(), maxsplit=2, flags=re.M)
        m = yaml.safe_load(front.replace('\t', ' '))
        if m.get('theme') not in in_theme:
            sys.exit(f'{name}.md: theme is {m.get("theme")!r}. Use one of: ' + ' | '.join(in_theme) +
                     '\n(or add a new theme and color to THEMES in generate.py)')
        in_theme[m['theme']].append(slug)
        journal = str(m.get('journal') or '')
        body = re.sub(r'^#+.*$', '', re.sub(r'<[^>]+>', ' ', body), flags=re.M)
        p = dict(key=slug, title=re.sub(r'<[^>]+>', '', str(m['title'])).strip(), authors=authors(str(m['authors'])),
                 year=m['year'], venue=journal, url=f'{SITE}/papers/{slug}/',
                 abstract=html.unescape(re.sub(r'\s+', ' ', body)).strip())
        if m.get('image'):
            p['image'] = SITE + str(m['image']).strip()
        if 'rxiv' in journal.lower():
            p['status'] = 'working'  # drawn as a hollow dot, "Preprint"
        if m.get('preprint_year'):
            p['posted'] = m['preprint_year']
        papers.append(p)
    themes = [dict(name=n, color=c, papers=in_theme[n]) for n, c in THEMES if in_theme[n]]
    with tempfile.TemporaryDirectory() as tmp:
        for fn, d in (('papers.yaml', dict(name='Saggar M.', papers=papers)),
                      ('themes.yaml', dict(themes=themes, ignore_words=IGNORE))):
            with open(os.path.join(tmp, fn), 'w', encoding='utf8') as o:
                yaml.safe_dump(d, o, allow_unicode=True, sort_keys=False, width=1000)
        subprocess.run([sys.executable, os.path.join(HERE, 'build.py'), '--papers', os.path.join(tmp, 'papers.yaml'),
                        '--themes', os.path.join(tmp, 'themes.yaml'), '--out', os.path.join(tmp, 'site')],
                       check=True, stdout=subprocess.DEVNULL)
        js = open(os.path.join(tmp, 'site', 'research-map.js'), encoding='utf8').read()
    with open(os.path.join(REPO, 'js', 'research-map.js'), 'w', encoding='utf8') as o:
        o.write(js.replace(SITE + '/', '/'))  # same-site links
    print(f'js/research-map.js: {len(papers)} papers; ' + '; '.join(f'{t["name"]} {len(t["papers"])}' for t in themes))


if __name__ == '__main__':
    main()
