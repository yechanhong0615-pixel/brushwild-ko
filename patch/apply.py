#!/usr/bin/env python3
"""Apply the Korean UI patch to a release build (dist). No game logic changes."""
import sys, re, json, shutil
from pathlib import Path
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path('dist').resolve()
here=Path(__file__).resolve().parent
html=root/'index.html'; manifest=root/'static/manifest.webmanifest'
if not html.is_file() or not manifest.is_file():
    raise SystemExit('Brushwild build index.html or static/manifest.webmanifest missing')
s=html.read_text(encoding='utf-8')
if 'id="app"' not in s: raise SystemExit('Unexpected upstream layout; patch not applied')
s=re.sub(r'<html\s+lang="[^"]+"', '<html lang="ko"',s,count=1)
s=re.sub(r'<title>.*?</title>', '<title>브러시와일드 한국어판</title>',s,count=1)
s=re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*(")',r'\1브러시와일드 KO\2',s,count=1)
s=s.replace('Brushwild could not start','브러시와일드를 실행할 수 없습니다.').replace('Brushwild needs JavaScript and WebGL 2 to draw its world.','게임을 실행하려면 JavaScript와 WebGL 2가 필요합니다.')
if 'brushwild-ko.js' not in s:
    if '</body>' not in s: raise SystemExit('Missing body close')
    s=s.replace('</body>','<script src="./brushwild-ko.js"></script>\n</body>',1)
html.write_text(s,encoding='utf-8')
m=json.loads(manifest.read_text(encoding='utf-8')); m.update(name='브러시와일드 한국어판',short_name='Brushwild KO',lang='ko',display='fullscreen',orientation='any',description='펜과 색연필로 그린 오픈월드 RPG · 비공식 한국어 UI 패치')
manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
shutil.copy2(here/'ko.js',root/'brushwild-ko.js')
(root/'KOREAN-PATCH.txt').write_text('Unofficial Korean UI patch, v0.1. Original Brushwild: https://github.com/kevintngo/procedural-rpg (MIT). Original license is included separately.\n',encoding='utf-8')
print('Korean UI patch applied to',root)
