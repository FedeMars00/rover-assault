"""colpi del Drone orfano: python3 drone_colpi.py out.jpg pianeta passi hp"""
import sys,re
s=open('/home/claude/rev/bivi_colpi.py').read()
A=sys.argv;sys.argv=['x',A[1],'blaster',A[2],'1','-',A[3],A[4]]
s=s.replace("c.enHp(hp)}","c.enHp(hp);0}").replace("c.setLvl(w,l);","c.setLvl(w,l);c.rgGive('drone',1);")
exec(compile(s,'b','exec'))
