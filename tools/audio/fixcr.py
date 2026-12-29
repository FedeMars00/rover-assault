import glob,struct,numpy as np,sys
def rough(b):
    n=len(b)//3
    if n<5:return None
    a=np.frombuffer(b[:n*3],np.uint8).reshape(-1,3).astype(np.int32);v=(a[:,0]|a[:,1]<<8|a[:,2]<<16);v=np.where(v>=1<<23,v-(1<<24),v).astype(float)
    return np.abs(np.diff(v,2)).mean()+1
ok=ko=0
for f in sorted(glob.glob('/home/claude/smp/karoryfer.black-and-green-guitars/Samples/**/*.wav',recursive=True)):
    b=open(f,'rb').read();L=struct.unpack('<I',b[4:8].replace(b'\r\n',b'\n')+b'\0')[0] if False else None
    h=b.find(b'data');hd=b[:h].replace(b'\r\n',b'\n');rest=b[h:]
    # intestazione del blocco dati
    t=rest[:12].replace(b'\r\n',b'\n');dl=struct.unpack('<I',t[4:8])[0];skip=8+(rest[:12].count(b'\r\n') if rest[4:9].count(b'\r\n') else 0);d=rest[skip:]
    if len(d)>=dl and len(d)-dl<=200 and b.count(b'\r\n')<60 and struct.unpack('<I',hd[4:8])[0]+8==len(b): ok+=1;continue
    out=bytearray();i=0;pos=[];p=d.find(b'\r\n')
    while p>=0:pos.append(p);p=d.find(b'\r\n',p+2)
    pos.append(len(d));last=0;kept=0
    for q in range(len(pos)-1):
        p=pos[q];nx=pos[q+1];out+=d[last:p];al=len(out)%3;st=max(0,len(out)-al-12);
        A=bytes(out[st:])+d[p+1:min(nx,p+80)];B=bytes(out[st:])+d[p:min(nx,p+80)];ra,rb=rough(A),rough(B)
        keep=ra is not None and rb is not None and rb<ra*.35
        if keep:kept+=1
        out+=d[p:p+2] if keep else d[p+1:p+2];last=p+2
    out+=d[last:]
    n=dl//3*3;x=bytes(out[:n]);w=hd+b'data'+struct.pack('<I',len(x))+x;w=w[:4]+struct.pack('<I',len(w)-8)+w[8:]
    e=len(out)-dl
    if abs(e)<=80: open(f,'wb').write(w);ok+=1
    else: ko+=1;print(f[-40:],e,kept)
print(ok,ko)
