"""unisce i video di video.py con l'audio vero del gioco: python3 montaggio.py uscita.mp4 "boss_1:15:6.5:Fameterna" "strada_4:4:0:Gola sepolta" ...   voce = clip:durata:inizio:scritta
Serve prima bash tools/audio/prepara.sh (cartella /home/claude/aud). Volumi come nel gioco: effetti 75%, musica 40%"""
import json,subprocess,os,sys
from PIL import Image,ImageDraw,ImageFont
V='/home/claude/proto/v/';out=sys.argv[1];C=[(a,float(b),float(c),d) for a,b,c,d in(x.split(':',3) for x in sys.argv[2:])];ev=[];t=0;n=len(C)
for i,(w,d,o,s) in enumerate(C):
    ev+=[[e[0]-o*1000+t,*e[1:]] for e in json.load(open(V+w+'.json')) if o*1000<=e[0]<(o+d)*1000];t+=d*1000
    f=ImageFont.load_default(26);b=f.getbbox(s);m=Image.new('RGBA',(b[2]+28,46),(10,8,12,200));ImageDraw.Draw(m).text((14,8),s,font=f,fill='white');m.save(f'/tmp/mo_{i}.png')
json.dump(sorted(ev,key=lambda e:e[0]),open('/tmp/mo.json','w'))
r=subprocess.run(['python3','riproduci.py','/tmp/mo.json','/tmp/mo.wav'],cwd='/home/claude/aud',env=dict(os.environ,EFF='.75',MUS='.4'),capture_output=True,text=True);print([l[:110] for l in r.stdout.split('\n') if 'LUFS' in l] or r.stderr[-300:])
a=[]
for w,d,o,s in C:a+=['-ss',str(o),'-t',str(d),'-i',V+w+'.mp4']
for i in range(n):a+=['-i',f'/tmp/mo_{i}.png']
g=''.join(f'[{i}:v][{i+n}]overlay=(W-w)/2:H-h-36[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0[v]'
subprocess.run(['ffmpeg','-y','-v','error',*a,'-i','/tmp/mo.wav','-filter_complex',g,'-map','[v]','-map',f'{2*n}:a','-af','volume=5dB,alimiter=limit=0.95','-t',str(t/1000),'-c:v','libx264','-crf','23','-preset','veryfast','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-ar','44100','-ac','2','-movflags','+faststart',out],check=True);print(os.path.getsize(out)//1000,'kB')
