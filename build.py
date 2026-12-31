import re,base64,io
from PIL import Image
r=lambda f:open(f).read()
b=io.BytesIO();Image.open('assets/kirana-mascot.png').resize((420,420)).save(b,'WEBP',quality=82)
h=re.sub(r'<link rel="(manifest|icon)"[^>]*>','',r('index.html'))
h=h.replace('</title>','</title><meta name="claude:search" content="Kirana Number Match, a number pair puzzle game in Indonesian, similar to Numberama or Take Ten, with colorful tiles, a shop, themes, music and notes.">')
h=h.replace('<link rel="stylesheet" href="style.css">','<style>'+r('style.css')+'body{padding-top:env(safe-area-inset-top)}</style>')
h=h.replace('assets/kirana-mascot.png','data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode())
h=re.sub(r'<script src=.*</script>',lambda m:''.join('<script>'+r(f).split("if('serviceWorker'")[0]+('home();' if f=='ui.js' else '')+'</script>' for f in ['game.js','ui.js','extra.js','progres.js']),h)
open('/mnt/user-data/outputs/kirana-number-match.html','w').write(h)
