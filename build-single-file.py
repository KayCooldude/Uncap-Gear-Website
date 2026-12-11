"""Bundles index.html + every css/ and js/ file into ONE html file (uncap-gear-single-file.html).
Use it when you want to host the site as a single file. Run:  python3 build-single-file.py"""
import re, pathlib
root = pathlib.Path(__file__).parent
html = (root / "index.html").read_text(encoding="utf-8")
read = lambda p: (root / p).read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', lambda m: "<style>\n" + read(m.group(1)) + "</style>", html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', lambda m: "<script>\n" + read(m.group(1)) + "</script>", html)
(root / "uncap-gear-single-file.html").write_text(html, encoding="utf-8")
print("written: uncap-gear-single-file.html")
