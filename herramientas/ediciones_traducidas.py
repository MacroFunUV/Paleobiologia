"""Build the three downloadable editions from the approved sources."""
import json, re, shutil, subprocess, tempfile, zipfile
from pathlib import Path


import xml.etree.ElementTree as ET

BASE = 'https://macrofunuv.github.io/Paleobiologia/'
SUBTITLE = {'es':'Edición parcial · Introducción', 'en':'Partial edition · Introduction',
            'va':'Edició parcial · Introducció'}


def description(info, k):
    value = ' '.join(info['alt'][k].split())
    if not value:
        raise ValueError(f"Missing alternative text for {info['id']}")
    return value.replace('"', '”')


def verify_epub(path):
    with zipfile.ZipFile(path) as z:
        if z.testzip() or z.read('mimetype') != b'application/epub+zip':
            raise ValueError(path)
        for file in z.namelist():
            if file.endswith('.xhtml'):
                for img in ET.fromstring(z.read(file)).findall('.//{*}img'):
                    if not img.get('alt','').strip():
                        raise ValueError(f"Missing description in {file}: {img.get('src')}")


def render(root, downloads, quarto, code, name, lang, body, extra=''):
    stem = 'paleobiologia-esencial-'+code+'-parcial'
    src = root/(stem+'.qmd')
    for fmt, ext in [('typst','pdf'), ('epub','epub')]:
        header = ('---\ntitle: '+name+'\nsubtitle: '+SUBTITLE[code]+
                  '\nauthor: Humberto G. Ferrón\nlang: '+lang+
                  '\nnumber-sections: false\nexecute:\n  enabled: false\n'+extra)
        if fmt == 'typst':
            header = ('---\nlang: '+lang+'\nnumber-sections: false\nexecute:\n  enabled: false\n'+extra+
                      'toc: false\npapersize: a4\nfontsize: 11pt\nmainfont: Libertinus Serif\n'
                      'margin:\n  x: 25mm\n  y: 25mm\n---\n\n')
            depth = 3 if code=='es' else 2
            header += '''~~~{=typst}
#set document(title: "TITLE", author: "Humberto G. Ferrón")
#set page(numbering: none)
#let ocean = rgb("#174a43")
#let ochre = rgb("#b08542")
#v(16mm)
#text(size: 12pt, fill: ocean, tracking: 1pt)[UNIVERSITAT DE VALÈNCIA]
#v(36mm)
#line(length: 22%, stroke: 2pt + ochre)
#v(4mm)
#text(size: 33pt, weight: "bold", fill: ocean)[TITLE]
#v(4mm)
#text(size: 18pt)[SUBTITLE]
#v(14mm)
#text(size: 16pt, style: "italic")[Humberto G. Ferrón]
#v(1fr)
#line(length: 100%, stroke: 0.8pt + ocean)
#text(size: 11pt, fill: ocean)[MacroFunUV]
#pagebreak()
#set page(numbering: "1")
#show heading: set text(fill: ocean)
#outline(depth: DEPTH, indent: auto)
#pagebreak(weak: true)
#set par(justify: true)
~~~

'''.replace('SUBTITLE',SUBTITLE[code]).replace('TITLE',name).replace('DEPTH',str(depth))
        else:
            header += 'toc: true\ntoc-depth: 3\n---\n\n'
        src.write_text(header+body,encoding='utf8')
        subprocess.run([quarto,'render',src.name,'--to',fmt],cwd=root,check=True)
        output=root/(stem+'.'+ext)
        with output.open('rb') as f:
            if output.stat().st_size<10000 or f.read(2)!=(b'%P' if ext=='pdf' else b'PK'):
                raise ValueError(output)
        if fmt=='epub':
            verify_epub(output)
        shutil.copy2(output, downloads/output.name)
        if code=='es':
            shutil.copy2(output, downloads.parent/'es'/output.name)
        print(output.name,output.stat().st_size)


def spanish(book, downloads, quarto):
    original=Path(__file__).resolve().parents[1]/'ediciones/es'
    photos={r[4]['src']:r[4] for c in book['chapters'] for _,rows in c['sections']
            for r in rows if r[0]=='img' and r[4]['src'].startswith('assets/')}
    def read(name):
        return (original/name).read_text(encoding='utf8')
    def enrich(m):
        attrs=m[2]
        if 'fig-alt=' not in attrs:
            attrs+=' fig-alt="'+description(photos[m[1]],0)+'"'
        return ']('+m[1]+'){'+attrs+'}'
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        shutil.copytree(original/'assets',root/'assets')
        for file in ['referencias.bib','paleobiologia.csl']:
            shutil.copy2(original/file,root/file)
        chapters=re.findall(r'^    - ([\w-]+\.qmd)\s*$', read('_quarto.yml'), re.M)
        if not chapters or 'introduccion.qmd' not in chapters:
            raise ValueError('Missing Spanish chapters')
        body='\n\n'.join(read(ch) for ch in chapters)
        body=re.sub(r'\{\{< include (_bloques/[\w-]+\.qmd) >\}\}',lambda m:read(m[1]),body)
        if '{{< include' in body:
            raise ValueError('Unresolved chapter')
        body=re.sub(r'\]\((assets/[^)]+)\)\{([^}\n]*)\}',enrich,body)
        body=re.sub(r'(?m)^Edición parcial en castellano · Noviembre de 2026\.\s*$', '',body)
        body=re.sub(r'(?m)^\[!\[Kahoot de repaso de la síntesis evolutiva\].*?create\.kahoot\.it/.*$',
                    '[Repaso]('+BASE+'juegos/?lang=CAS)',body)
        body=body.replace('Haz clic en la imagen para abrir el Kahoot y repasar las ideas principales de la síntesis evolutiva.',
                          'Introduce la clave de aula y elige el Kahoot sobre la síntesis evolutiva.')
        render(root,downloads,quarto,'es','Paleobiología Esencial','es',body,
               "bibliography: referencias.bib\ncsl: paleobiologia.csl\nnocite: '@*'\nciteproc: true\n")

def translations(site, downloads, quarto):
    book = json.loads((site/'assets/libro-trilingue.json').read_text(encoding='utf8'))
    base='https://macrofunuv.github.io/Paleobiologia/'
    figs = [row[4]['id'].lstrip('#') for c in book['chapters'] for _,rows in c['sections'] for row in rows if row[0]=='img']
    spanish(book, downloads, quarto)
    for k,code,lang,name in [(1,'en','en-GB','Essential Palaeobiology'),(2,'va','ca','Paleobiologia essencial')]:
        def local(a,b):
            return a if k==1 else b
        def inline(text):
            def ref(m):
                key=m[1]
                if key in figs:
                    return 'Fig. '+str(figs.index(key)+1)
                r=book['refs'].get(key)
                if not r:
                    return m[0]
                authors=[v.split(',')[0] for v in r['author'].split(' and ')]
                short=authors[0]+' et al.' if len(authors)>2 else local(' and ',' i ').join(authors)
                return short+(', '+str(r['year']) if r.get('year') else '')
            return re.sub(r'@([\w-]+)',ref,text).replace('](#repaso)',']('+base+'juegos/?lang='+local('ENG','VAL')+')')
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            (root/'assets').mkdir()
            body=[]
            body += [inline(row[k]) for row in book['intro'][:3]]
            for ch in book['chapters']:
                body.append('# '+ch['title'][k])
                for pid,rows in ch['sections']:
                    for row in rows:
                        kind=row[0]
                        s=row[k+1]
                        if kind=='anchor' or not s:
                            continue
                        if kind=='code':
                            body.append('~~~r\n'+s+'\n~~~')
                        elif kind=='img':
                            info=row[4]
                            src=info['src']
                            label='**Fig. '+str(figs.index(info['id'].lstrip('#'))+1)+'.** '
                            if src.startswith('assets/'):
                                origin=site/'es'/src
                                if origin.is_file() and origin.resolve().is_relative_to((site/'es/assets').resolve()):
                                    shutil.copy2(origin,root/src)
                                    body.append('![]('+src+'){width=70% fig-alt="'+description(info,k)+'"}\n\n'+label+inline(s))
                                    continue
                                src=base+'es/'+src
                            body.append(label+'['+local('View illustration','Consulta la il·lustració')+']('+src+') · '+inline(s))
                        elif kind.startswith('h'):
                            if row[1]!=ch['title'][0]:
                                body.append('#'*max(2,int(kind[1])-1)+' '+inline(s))
                        else:
                            body.append(inline(s))
                    for tid,after,questions in book['questions']:
                        if after==pid:
                            body.append('**'+local('Study questions','Preguntes de repàs')+' · '+tid+'**')
                            body.append('\n'.join('- '+q[k] for q in questions))
            body.append('# '+local('References','Bibliografia'))
            for r in sorted(book['refs'].values(),key=lambda x:(x['author'],str(x.get('year','')))):
                entry=r['author'].replace(' and ',local(' and ',' i '))+' ('+str(r.get('year','–'))+'). '+r['title']
                extra=', '.join(str(r[key]) for key in ['journal','booktitle','series','volume','number','pages','publisher','edition'] if r.get(key))
                if extra:
                    entry+=' · '+extra
                url='https://doi.org/'+r['doi'] if r.get('doi') else r.get('url')
                if url:
                    entry+=' ['+local('Source','Font')+']('+url+')'
                body.append(entry)
            body.append('# '+local('Licence','Llicència'))
            body.extend(row[k] for row in book['licence'])
            render(root, downloads, quarto, code, name, lang, '\n\n'.join(body))
