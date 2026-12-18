# Gera v3/index.html a partir do index.html da raiz: mesma voz e mesma gravação, visual novo (v3.css + v3.js).
import re, pathlib
raiz = pathlib.Path(__file__).resolve().parents[1]
s = (raiz / "index.html").read_text(encoding="utf-8").replace("\r\n", "\n")
s = s.replace("url(fontes/", "url(../fontes/").replace('(marca/', '(../marca/')
s = s.replace('<div id="stage" data-t="profundo">', '<div id="stage" class="v3" data-t="profundo">')
s = s.replace('<div id="pg"></div>', '<div id="leg"></div><div id="pg"></div>')
s = s.replace("</style></head>", '</style><link rel="stylesheet" href="v3.css?v=1"></head>', 1)
i = s.rfind("</body>")
s = s[:i] + '<script src="v3.js?v=1"></script>\n' + s[i:]
assert s.count('class="v3"') == 1 and 'id="leg"' in s and "v3.js" in s
(raiz / "v3" / "index.html").write_text(s, encoding="utf-8")
print("v3/index.html", len(s))
