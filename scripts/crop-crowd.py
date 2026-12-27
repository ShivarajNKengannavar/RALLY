from pathlib import Path
from PIL import Image
p=Path('docs/assets/crowd-source.jpg')
if p.exists():
 im=Image.open(p).convert('RGB')
 w,h=im.size
 # Lower spectator tier only; exclude basketball court and scoreboard.
 im=im.crop((int(w*.06),int(h*.365),int(w*.68),int(h*.515)))
 im.resize((1800,435),Image.Resampling.LANCZOS).save('docs/assets/crowd.jpg',quality=90)
 p.unlink()
