"""Bundle the site into one self-contained HTML file (CSS, JS and images inlined).
Usage:  python tools/build-single-file.py [output.html]   (default: dist/amcc-website.html)
"""
import base64, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist', 'amcc-website.html')
MIME = {'jpg': 'jpeg', 'jpeg': 'jpeg', 'png': 'png', 'svg': 'svg+xml', 'webp': 'webp', 'gif': 'gif'}

def read(p): return open(os.path.join(ROOT, p), encoding='utf8').read()

html = read('index.html')
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
              lambda m: '<style>' + read(m.group(1)).replace('../../assets/', 'assets/').replace('../assets/', 'assets/') + '</style>', html)
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: '<script>' + read(m.group(1)).replace('</script', '<\\/script') + '</script>', html)

def data_uri(m):
    p = os.path.join(ROOT, m.group(0))
    if not os.path.exists(p): return m.group(0)
    ext = p.rsplit('.', 1)[1].lower()
    return f'data:image/{MIME.get(ext, ext)};base64,' + base64.b64encode(open(p, 'rb').read()).decode()

html = re.sub(r'assets/images/[\w\-./]+?\.(?:jpe?g|png|svg|webp|gif)', data_uri, html)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf8').write(html)
print(f'Wrote {OUT} ({len(html) / 1e6:.1f} MB)')
