"""shell.html + materials.json + sym.svg.html -> index.html (재료·시안 뷰어)"""
import json, pathlib, sys
d = pathlib.Path(__file__).parent
s = (d/'shell.html').read_text()
s = s.replace('%%LOGO%%', (d/'logo.svg.html').read_text().strip())
s = s.replace('%%SYM%%', (d/'sym.svg.html').read_text().strip())
s = s.replace('%%DATA%%', json.dumps(json.loads((d/'materials.json').read_text()), ensure_ascii=False, separators=(',', ':')))
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else d/'index.html'
out.write_text(s); print('wrote', out, len(s))
