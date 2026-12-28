# Gera jogar.html (versão do site, sem modo treino e sem robô) a partir do index.html. Rode na raiz, depois de mexer no index.html ou na versão.
import re
s = open('index.html', encoding='utf8').read(); v = re.search(r"VERSAO = '([\d.]+)'", open('js/ui.js', encoding='utf8').read())[1]
a = '<script>window.JC_DEV = 1;</script>'; assert s.count(a) == 1
s = s.replace(a, f"<script>window.JC_VER = '{v}';</script>\n<script type=\"module\" src=\"js/site.js\"></script>")
s, n = re.subn(r'<meta name="claude:search"', '<meta name="description"', s); assert n == 1
open('jogar.html', 'w', encoding='utf8', newline='\n').write(s); print('jogar.html', v)
