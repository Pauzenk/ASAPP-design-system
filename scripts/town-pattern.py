"""Draws the Security Asapp town pattern: a seamless 800x400 isometric town tile.
Run: python3 scripts/town-pattern.py  (writes src/patterns/town.svg and town-navy.svg)"""
import random, re
N=20; C=20; R=5          # tile of N x N cells, road every R cells
W,H=2*N*C, N*C
def P(x,y,z=0): return (x*C - y*C + W/2, (x+y)*C/2 - z)
def pts(ps): return ' '.join('%.1f,%.1f'%p for p in ps)
G=dict(bg='#D9DBE0',road='#C9CCD3',kerb='#B9BDC6',dash='#E4E6EA',paving='#D3D6DC',
  water='#AEB4BF',water_hi='#C3C8D1',quay='#9EA3AE',quay_top='#C0C4CC',
  left='#C7CAD1',right='#B3B7C0',top='#E9EBEE',roofL='#8F949F',roofR='#A3A8B2',roofT='#B5B9C2',
  win='#A2A7B1',tree='#A9AEB7',tree_hi='#BFC3CA',trunk='#8E939D',shadow='rgba(40,44,56,.14)',
  car=('#8C919C','#7A7F8A','#A7ABB4'),bridge='#B5B9C1',bridgeS='#9DA2AC')
def build(pal=G, seed=5):
    rnd=random.Random(seed)
    objs=[]; ground=[]
    def add(d,s):
        # skip objects that fall wholly outside the tile (keeps the file small)
        p=re.search(r'(-?\d+\.\d),(-?\d+\.\d)',s)
        if p:
            x,y=float(p.group(1)),float(p.group(2))
            if x<-90 or x>W+90 or y<-40 or y>H+120: return
        objs.append((d,s))
    def quad(a,b,c,d,f): return f'<polygon points="{pts([a,b,c,d])}" fill="{f}"/>'
    def box(x0,y0,x1,y1,h,z=0,roof=None,ridge='x',rh=6,depth=None,wins=True,chim=False,cols=None):
        q=dict(pal,**rnd.choices(pal['variants'],pal['vw'])[0]) if (cols is None and 'variants' in pal) else pal
        L,Rr,T=cols or (q['left'],q['right'],q['top'])
        a,b,c,d=P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)
        A,B,Cc,D=P(x0,y0,z+h),P(x1,y0,z+h),P(x1,y1,z+h),P(x0,y1,z+h)
        s=quad(d,c,Cc,D,L)+quad(c,b,B,Cc,Rr)
        if wins and h>=8:
            for zz in range(int(z)+4,int(z+h)-2,6):
                nx=max(1,int((x1-x0)*3)); ny=max(1,int((y1-y0)*3))
                for k in range(nx):
                    p=P(x0+(x1-x0)*(k+.5)/nx,y1,zz); s+=f'<polygon points="{pts([p,(p[0]+2.2,p[1]+1.1),(p[0]+2.2,p[1]-1.9),(p[0],p[1]-3)])}" fill="{pal["win"]}"/>'
                for k in range(ny):
                    p=P(x1,y0+(y1-y0)*(k+.5)/ny,zz); s+=f'<polygon points="{pts([p,(p[0]-2.2,p[1]+1.1),(p[0]-2.2,p[1]-1.9),(p[0],p[1]-3)])}" fill="{pal["win"]}"/>'
        if roof=='flat' or roof is None:
            s+=quad(A,B,Cc,D,T)
        elif roof=='gable':
            if ridge=='x':
                ym=(y0+y1)/2; M0,M1=P(x0,ym,z+h+rh),P(x1,ym,z+h+rh)
                s+=quad(A,B,M1,M0,q['roofT'])+quad(D,Cc,M1,M0,q['roofL'])+f'<polygon points="{pts([Cc,B,M1])}" fill="{Rr}"/>'
            else:
                xm=(x0+x1)/2; M0,M1=P(xm,y0,z+h+rh),P(xm,y1,z+h+rh)
                s+=quad(A,D,M1,M0,q['roofT'])+quad(B,Cc,M1,M0,q['roofR'])+f'<polygon points="{pts([D,Cc,M1])}" fill="{L}"/>'
        elif roof=='mansard':
            i_=.18; h2=rh
            A2,B2,C2,D2=P(x0+i_,y0+i_,z+h+h2),P(x1-i_,y0+i_,z+h+h2),P(x1-i_,y1-i_,z+h+h2),P(x0+i_,y1-i_,z+h+h2)
            s+=quad(A,B,B2,A2,q['roofT'])+quad(D,Cc,C2,D2,q['roofL'])+quad(Cc,B,B2,C2,q['roofR'])+quad(A2,B2,C2,D2,q['roofT'])
        if chim:
            cx,cy=x0+.25+rnd.random()*(x1-x0-.5),y0+.3
            p=P(cx,cy,z+h+rh*.6); s+=f'<rect x="{p[0]-1.5:.1f}" y="{p[1]-6:.1f}" width="3" height="6" fill="{pal["roofL"]}"/>'
        add(depth if depth is not None else x1+y1,s)
    def tree(x,y,s=1):
        p=P(x,y); add(x+y+.01,f'<ellipse cx="{p[0]:.1f}" cy="{p[1]:.1f}" rx="{4.5*s:.1f}" ry="{2.2*s:.1f}" fill="{pal["shadow"]}"/><rect x="{p[0]-.7:.1f}" y="{p[1]-5*s:.1f}" width="1.4" height="{5*s:.1f}" fill="{pal["trunk"]}"/><circle cx="{p[0]:.1f}" cy="{p[1]-8*s:.1f}" r="{4.6*s:.1f}" fill="{pal["tree"]}"/><circle cx="{p[0]-1.5*s:.1f}" cy="{p[1]-9.5*s:.1f}" r="{2*s:.1f}" fill="{pal["tree_hi"]}"/>')
    def lamp(x,y):
        p=P(x,y); add(x+y+.02,f'<rect x="{p[0]-.5:.1f}" y="{p[1]-11:.1f}" width="1" height="11" fill="{pal["trunk"]}"/><circle cx="{p[0]:.1f}" cy="{p[1]-11.5:.1f}" r="1.4" fill="{pal["top"]}"/>')
    def car(x,y,alongy):
        c=pal['car']
        if alongy: box(x-.12,y-.28,x+.12,y+.28,3,cols=c,wins=False,depth=x+y+.4)
        else: box(x-.28,y-.12,x+.28,y+.12,3,cols=c,wins=False,depth=x+y+.4)
    def spire(x,y,h=34):
        box(x-.35,y-.35,x+.35,y+.35,h,wins=False,depth=x+y+.6)
        a,b,c=P(x-.35,y+.35,h),P(x+.35,y+.35,h),P(x+.35,y-.35,h); t=P(x,y,h+26)
        add(x+y+.61,f'<polygon points="{pts([a,b,t])}" fill="{pal["roofL"]}"/><polygon points="{pts([b,c,t])}" fill="{pal["roofR"]}"/>')
    def dome(x,y,h=22,r=.7):
        box(x-r,y-r,x+r,y+r,h,wins=True,depth=x+y+r)
        p=P(x,y,h); add(x+y+r+.01,f'<ellipse cx="{p[0]:.1f}" cy="{p[1]:.1f}" rx="{r*C*1.3:.1f}" ry="{r*C*.65:.1f}" fill="{pal["roofT"]}"/><path d="M{p[0]-r*C*1.3:.1f},{p[1]:.1f} A{r*C*1.3:.1f},{r*C*1.2:.1f} 0 0 1 {p[0]+r*C*1.3:.1f},{p[1]:.1f}" fill="{pal["roofR"]}"/><rect x="{p[0]-1:.1f}" y="{p[1]-r*C*1.2-5:.1f}" width="2" height="5" fill="{pal["roofL"]}"/>')
    # ground
    for i in range(-3,N+3):
        for j in range(-3,N+3):
            a,b,c,d=P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)
            f=pal['road'] if (i%R==0 or j%R==0) else pal['paving']
            ground.append(quad(a,b,c,d,f))
    # lane dashes on roads
    for k in range(-1,N//R+2):
        v=k*R
        for t in range(-3,N+3):
            for (p0,p1) in [(P(t,v+.5),P(t+.5,v+.5)),(P(v+.5,t),P(v+.5,t+.5))]:
                ground.append(f'<line x1="{p0[0]:.1f}" y1="{p0[1]:.1f}" x2="{p1[0]:.1f}" y2="{p1[1]:.1f}" stroke="{pal["dash"]}" stroke-width="1"/>')
    # blocks
    for oi in (-1,0,1):
        for oj in (-1,0,1):
            for bi in range(N//R):
                for bj in range(N//R):
                    x0,y0=bi*R+1+oi*N, bj*R+1+oj*N   # 4x4 inner cells
                    p=P(x0+2,y0+2)
                    if p[0]<-150 or p[0]>W+150 or p[1]<-150 or p[1]>H+150: continue
                    r2=random.Random((bi*31+bj*7+seed))
                    kind=r2.choices(['perimeter','perimeter','church','dome','modern','park'],[4,0,1,1,1,1])[0]
                    if kind=='park':
                        for k in range(10): tree(x0+.4+r2.random()*3.2,y0+.4+r2.random()*3.2,r2.choice([.8,1,1.2]))
                        continue
                    if kind=='modern':
                        box(x0+.2,y0+.2,x0+2,y0+3.8,r2.choice([34,42]),roof='flat')
                        box(x0+2.3,y0+.4,x0+3.8,y0+2,22,roof='flat'); tree(x0+3,y0+3,1.1)
                        continue
                    # perimeter terraced block with courtyard
                    edge=[(u,0) for u in range(4)]+[(3,v) for v in range(1,4)]+[(u,3) for u in range(2,-1,-1)]+[(0,v) for v in (2,1)]
                    for (u,v) in edge:
                        h=r2.choice([14,16,18,20,24]); rf=r2.choice(['mansard','mansard','gable','flat'])
                        box(x0+u+.05,y0+v+.05,x0+u+.95,y0+v+.95,h,roof=rf,ridge='x' if v in (0,3) else 'y',rh=5,chim=r2.random()<.5)
                    tree(x0+1.5,y0+1.5,.9); tree(x0+2.3,y0+2.2,.8)
                    if kind=='church': spire(x0+2,y0+2,30)
                    if kind=='dome': dome(x0+2,y0+2,20,.75)
    # street trees, lamps & cars
    for oi in (-N,0,N):
        for oj in (-N,0,N):
            for bi in range(N//R):
                for bj in range(N//R):
                    x,y=bi*R+oi,bj*R+oj
                    lamp(x+.15,y+.15)
                    if (bi+bj)%2==0:
                        for t in (1.5,3.5): tree(x+t,y+.5,.7)
                    else:
                        for t in (1.5,3.5): tree(x+.5,y+t,.7)
                    if (bi*3+bj)%2==0: car(x+2.5,y+.3,False)
                    if (bi+bj*5)%3==0: car(x+.7,y+3.2,True)
    objs.sort(key=lambda o:o[0])
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{pal["bg"]}"/>'+''.join(ground)+''.join(s for _,s in objs)+'</svg>'
V=[ # beige walls, orange roofs
 dict(left='#F4DCC8',right='#EAC8AE',top='#FFF4EA',roofL='#E9A57A',roofR='#F2BA92',roofT='#FFD2B1'),
 # cream walls, light grey roofs
 dict(left='#F7E9DC',right='#EBD7C6',top='#FFF8F1',roofL='#B9BAC4',roofR='#CACBD3',roofT='#DCDDE3'),
 # light grey walls, dark slate roofs
 dict(left='#E2E2E8',right='#CFD0D8',top='#F2F2F5',roofL='#6F7284',roofR='#848799',roofT='#9A9DAD'),
 # warm beige walls, dark slate roofs
 dict(left='#EFD9C6',right='#DFC3AC',top='#FBEEE2',roofL='#5E6173',roofR='#74778A',roofT='#8C8FA0'),
 # grey walls, grey roofs (modern)
 dict(left='#D4D5DD',right='#BFC0CA',top='#E9E9EE',roofL='#9C9EAB',roofR='#AEB0BC',roofT='#C4C5CE'),
]
BEIGE=dict(G, bg='#F3E9E0',road='#E3DCD7',kerb='#D3CBC5',dash='#F6F0EA',paving='#EEE4DB',
  left='#F4DCC8',right='#EAC8AE',top='#FFF4EA',roofL='#E9A57A',roofR='#F2BA92',roofT='#FFD2B1',
  win='#CFC3BC',tree='#C9CBB8',tree_hi='#DCDDCD',trunk='#A99B90',shadow='rgba(80,70,60,.12)',
  car=('#8E91A2','#74778A','#B3B5C2'),variants=V,vw=[3,2,2,2,1])
NV=[
 dict(left='#353849',right='#30323F',top='#3D4053',roofL='#272935',roofR='#2E303D',roofT='#424559'),
 dict(left='#3A3D50',right='#323445',top='#44475B',roofL='#4A4E66',roofR='#535772',roofT='#5D617C'),
 dict(left='#333545',right='#2D2F3C',top='#3B3E50',roofL='#5A4644',roofR='#66504B',roofT='#735A52'),
]
NAVY=dict(G, bg='#2C2E3C',road='#292B38',kerb='#33364A',dash='#363949',paving='#2F3140',
  left='#353849',right='#30323F',top='#3D4053',roofL='#272935',roofR='#2E303D',roofT='#424559',
  win='#45485C',tree='#3A4048',tree_hi='#434A52',trunk='#3A3D4E',shadow='rgba(0,0,0,.18)',
  car=('#3F4256','#35384A','#4A4E66'),variants=NV,vw=[3,2,1])

if __name__=='__main__':
    import os
    d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','patterns')
    open(os.path.join(d,'town.svg'),'w').write(build(BEIGE))
    open(os.path.join(d,'town-navy.svg'),'w').write(build(NAVY))
    print('wrote town.svg, town-navy.svg',W,H)
