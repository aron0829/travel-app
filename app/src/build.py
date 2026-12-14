"""Baut die Reise-App aus den Quellen zu einer einzigen HTML-Datei.

Aufruf:  python build.py [ausgabe.html]   (Standard: ../reise-app.html)
Braucht nur Python 3, keine weiteren Pakete.
"""
import os, sys

here = os.path.dirname(os.path.abspath(__file__))
def read(name):
    with open(os.path.join(here, name), encoding='utf-8') as f:
        return f.read()

s = read('script.js')
for key, src in [('__TRIP__', 'trip.json'), ('__GEO__', 'geo.json'), ('__IMG__', 'img.json'),
                 ('__SRC__', 'imgsrc.json'), ('__SI__', None), ('__SSRC__', None)]:
    s = s.replace(key, '{}' if src is None else read(src))
html = read('tpl2.html').replace('__JS__', s)

out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'reise-app.html')
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
with open(out, 'w', encoding='utf-8', newline='') as f:
    f.write(html)
print('geschrieben:', out, len(html) // 1024, 'KB')
