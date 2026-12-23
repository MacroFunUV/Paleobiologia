"""Build the English and Valencian editions from the public reader."""
import json, re, shutil, subprocess, tempfile, zipfile
from pathlib import Path

def translations(site, downloads, quarto):
    book = json.loads((site/'assets/libro-trilingue.json').read_text(encoding='utf8'))
    base='https://macrofunuv.github.io/Paleobiologia/'
    figs = [row[4]['id'].lstrip('#') for c in book['chapters'] for _,rows in c['sections'] for row in rows if row[0]=='img']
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
            return re.sub(r'@([\w-]+)',ref,text).replace('](#repaso)',']('+base+'juegos/)')
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            (root/'assets').mkdir()
            body=['---\ntitle: '+name+'\nauthor: Humberto G. Ferrón\nlang: '+lang+'\ntoc: true\ntoc-depth: 2\nnumber-sections: false\nexecute:\n  enabled: false\n---']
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
                                    body.append('![]('+src+'){width=80%}\n\n'+label+inline(s))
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
            body.append('# '+local('Glossary','Glossari'))
            body.append('| Castellano | English | Valencià |\n|---|---|---|\n'+'\n'.join('| '+' | '.join(row)+' |' for row in sorted(book['glossary'],key=lambda x:x[k])))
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
            stem='paleobiologia-esencial-'+code+'-parcial'
            src=root/(stem+'.qmd')
            src.write_text('\n\n'.join(body),encoding='utf8')
            for fmt,ext in [('typst','pdf'),('epub','epub')]:
                subprocess.run([quarto,'render',src.name,'--to',fmt],cwd=root,check=True)
                output=root/(stem+'.'+ext)
                assert output.stat().st_size>10000
                assert output.read_bytes()[:2]==(b'%P' if ext=='pdf' else b'PK')
                if ext=='epub':
                    with zipfile.ZipFile(output) as z:
                        assert z.testzip() is None and z.read('mimetype')==b'application/epub+zip'
                shutil.copy2(output,downloads/output.name)
                print(output.name,output.stat().st_size)
