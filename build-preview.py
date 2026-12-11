#!/usr/bin/env python3
"""Bundle index.html + css/js + images into preview-single-file.html."""
import base64, io, json, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))

def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()

def data_uri(path, max_px=None, quality=68):
    full = os.path.join(ROOT, path)
    if max_px:
        try:
            from PIL import Image
            im = Image.open(full).convert('RGB')
            im.thumbnail((max_px, max_px))
            buf = io.BytesIO()
            im.save(buf, 'WEBP', quality=quality, method=6)
            raw = buf.getvalue()
        except Exception:
            raw = open(full, 'rb').read()
    else:
        raw = open(full, 'rb').read()
    return 'data:image/webp;base64,' + base64.b64encode(raw).decode()

html = read('index.html')
html = html.replace('<link rel="stylesheet" href="css/styles.css">',
                    '<style>\n' + read('css/styles.css') + '\n</style>')
for img in ('assets/kettle-poster.webp', 'assets/kettle-ordinary.webp'):
    html = html.replace('src="%s"' % img, 'src="%s"' % data_uri(img, 900, 75))

# Only inline samples actually referenced by the catalogue, so removed
# styles' images stay out of the bundle even if files remain on disk.
catalogue = read('js/prompt-styles.js')
samples = {}
for name in sorted(os.listdir(os.path.join(ROOT, 'assets/samples'))):
    if name.endswith('.webp') and ("'%s'" % name[:-5] in catalogue or '"%s"' % name[:-5] in catalogue):
        samples['assets/samples/' + name] = data_uri('assets/samples/' + name, 512, 68)

scripts = ['js/prompt-styles.js', 'js/product-suggestions.js', 'js/command.js',
           'js/templates.js', 'js/render.js']
for src in scripts:
    html = html.replace('<script src="%s"></script>' % src,
                        '<script>\n' + read(src) + '\n</script>')
html = html.replace('<script src="js/app.js"></script>',
                    '<script>window.DS_SAMPLE_DATA=' + json.dumps(samples) + ';</script>\n'
                    '<script>\n' + read('js/app.js') + '\n</script>')

out = os.path.join(ROOT, 'preview-single-file.html')
with open(out, 'w', encoding='utf-8') as f:
    f.write(html)
print('preview-single-file.html', round(os.path.getsize(out) / 1024 / 1024, 2), 'MB,',
      len(samples), 'samples inlined')
