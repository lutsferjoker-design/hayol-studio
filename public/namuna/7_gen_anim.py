# python 7_gen_anim.py  ->  7_yulduz_tilagi_anim.svg  (animatsiyali: yuradi, qo'l silkitadi, ko'z pirpiraydi)
import random
R=random.Random(11); O="#1d1722"; o=[]; a=o.append
R2=random.Random(5)   # faqat animatsiya uchun (rasm joylashuvi o'zgarmaydi)
LOOP=14        # bir yurish sikli (sekund)
DIST_A=120     # chap odam o'ngga necha px yuradi
DIST_C=-110    # o'ngdagi odam chapga necha px yuradi
DIST_DOG=110   # it necha px yuguradi
def G(t,i,at,st): return f'<{t}Gradient id="n_{i}" {at}>'+''.join(f'<stop offset="{p}" stop-color="{c}" stop-opacity="{q}"/>' for p,c,q in st)+f'</{t}Gradient>'
V='x1="0" y1="0" x2="0" y2="1"'; H='x1="0" y1="0" x2="1" y2="0"'
def sk(i,l,d): return G('radial',i,'cx=".6" cy=".4" r=".7"',[(0,l,1),(1,d,1)])
defs=[
G('linear','sky',V,[(0,'#050b1f',1),(.5,'#15305a',1),(1,'#34607f',1)]),
G('radial','glow','',[(0,'#fff8c0',.95),(.3,'#ffd05a',.5),(1,'#ff9a2a',0)]),
G('radial','moon','',[(0,'#eaf3ff',.55),(1,'#eaf3ff',0)]),
G('radial','mw','',[(0,'#9bb8f0',.24),(1,'#9bb8f0',0)]),
G('radial','warm','',[(0,'#ffb347',.6),(1,'#ffb347',0)]),
G('linear','ground',V,[(0,'#5a452f',1),(1,'#221911',1)]),
G('linear','trail','x1="0" y1="0" x2="1" y2="1"',[(0,'#fff',0),(1,'#fff4b8',1)]),
G('radial','room','cx=".5" cy=".75" r=".75"',[(0,'#ffe590',1),(.55,'#e0903a',1),(1,'#7a4520',1)]),
G('linear','beam','gradientUnits="userSpaceOnUse" x1="800" y1="78" x2="700" y2="470"',[(0,'#ffe9a0',.38),(1,'#ffe9a0',0)]),
G('linear','cone',V,[(0,'#ffd37a',.5),(1,'#ffd37a',0)]),
G('radial','vig','cx=".5" cy=".5" r=".72"',[(.55,'#000',0),(1,'#050a18',.55)]),
G('linear','robeA',H,[(0,'#4a2230',1),(.55,'#7a3e4e',1),(1,'#ad5c6e',1)]),
G('linear','inA',H,[(0,'#9d8a86',1),(1,'#e6d5ce',1)]),
G('linear','robeB',H,[(0,'#9c3b2b',1),(.6,'#d9604a',1),(1,'#f58f66',1)]),
G('linear','robeC',H,[(0,'#b0ab94',1),(.5,'#7d7a68',1),(1,'#4a473b',1)]),
G('linear','inC',H,[(0,'#ecdcc0',1),(1,'#a08c70',1)]),
sk('skA','#f0dbd6','#b89c9c'),sk('skB','#f6dfcf','#cba690'),sk('skC','#e6cfc3','#ab9088'),
'<filter id="n_b6" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>',
'<filter id="n_grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 -.25"/></filter>']
a('<rect width="1200" height="500" fill="url(#n_sky)"/>')
a('<ellipse transform="rotate(-18 450 120)" cx="450" cy="120" rx="580" ry="60" fill="url(#n_mw)"/>')
for _ in range(80):
    cx_=R.uniform(0,1200);cy_=R.uniform(0,250);r_=R.uniform(.5,1.9);op_=R.uniform(.5,1)
    a(f'<circle class="tw" style="--o:{op_:.2f};animation-duration:{R2.uniform(2,5):.1f}s;animation-delay:-{R2.uniform(0,5):.1f}s" cx="{cx_:.0f}" cy="{cy_:.0f}" r="{r_:.1f}" fill="#fff" opacity="{op_:.2f}"/>')
for x,y,s in[(250,50,7),(520,30,6),(960,60,8),(1100,130,6),(60,160,6)]:
    k=s*.2; a(f'<path d="M{x} {y-s}L{x+k:.1f} {y-k:.1f}L{x+s} {y}L{x+k:.1f} {y+k:.1f}L{x} {y+s}L{x-k:.1f} {y+k:.1f}L{x-s} {y}L{x-k:.1f} {y-k:.1f}Z" fill="#fff" opacity=".9"/>')
a('<circle cx="150" cy="80" r="80" fill="url(#n_moon)"/><circle cx="150" cy="80" r="30" fill="#f6f2dc"/><circle cx="141" cy="74" r="6" fill="#e3dcc0"/><circle cx="160" cy="90" r="4" fill="#e3dcc0"/><circle cx="158" cy="68" r="3" fill="#e3dcc0"/>')
for cx,cy,rx in[(300,215,190),(980,200,200),(620,170,150)]:
    a(f'<g class="cld" style="animation-duration:{R2.uniform(26,44):.0f}s;animation-delay:-{R2.uniform(0,20):.0f}s"><ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="14" fill="#5c86b3" opacity=".22"/><ellipse cx="{cx-20}" cy="{cy-6}" rx="{rx*.7:.0f}" ry="7" fill="#8fb4dc" opacity=".16"/></g>')
# uchar yulduz
a('<g class="shim">')
a('<polygon points="380,-5 786,66 812,92" fill="url(#n_trail)"/>')
for _ in range(16):
    t=R.random(); a(f'<circle cx="{380+t*410:.0f}" cy="{-5+t*75+R.uniform(-10,10):.0f}" r="{R.uniform(.8,2.2)*(.4+t):.1f}" fill="#fff4b8" opacity="{.4+t*.5:.2f}"/>')
a('</g>')
a('<circle class="gl" cx="800" cy="78" r="180" fill="url(#n_glow)"/>')
S='M800 4L812 64L884 78L812 92L800 156L788 92L716 78L788 64Z'
a('<g class="stB">')
a(f'<path d="{S}" fill="#fff0a0" opacity=".9" filter="url(#n_b6)"/><path d="{S}" fill="#fff6c0" stroke="#ffd25a" stroke-width="3"/>')
a('</g><g class="stS">')
a(f'<path d="{S}" transform="translate(800 78) rotate(45) scale(.5) translate(-800 -78)" fill="#fffbe0" stroke="#ffd25a" stroke-width="3"/><circle cx="800" cy="78" r="12" fill="#fff"/>')
a('</g>')
a('<line class="shoot" x1="1010" y1="38" x2="1048" y2="20" stroke="#fff" stroke-width="2" style="animation-delay:2s"/>')
a('<line class="shoot" x1="470" y1="90" x2="506" y2="72" stroke="#dff1ff" stroke-width="1.6" style="animation-duration:19s;animation-delay:9s"/>')
# tog'-tepalar, teraklar, butalar
a('<path d="M0 300Q250 250 500 300T1000 280T1200 290V500H0Z" fill="#1a3764"/><path d="M0 335Q200 290 420 322T900 312T1200 300V500H0Z" fill="#102544"/>')
for x,h in[(95,330),(1115,300)]:
    for dx,dy,c in((-4,-3,"#4b82a8"),(0,0,"#0b1a30")): a(f'<ellipse cx="{x+dx}" cy="{420-h/2+dy}" rx="20" ry="{h/2}" fill="{c}"/>')
def bush(cx,cy,s,n=9):
    pts=[(cx+R.uniform(-45,45)*s,cy+R.uniform(-30,30)*s,R.uniform(24,38)*s) for _ in range(n)]
    for dx,dy,c in((-4,-5,"#4b82a8"),(0,0,"#0f2239")):
        for x,y,r in pts: a(f'<circle cx="{x+dx:.0f}" cy="{y+dy:.0f}" r="{r:.0f}" fill="{c}"/>')
    for x,y,r in pts[:5]: a(f'<circle cx="{x-r*.25:.0f}" cy="{y-r*.3:.0f}" r="{r*.5:.0f}" fill="#16304f"/>')
for p in[(40,215,1.8),(150,270,1.5),(50,350,1.6),(1160,205,1.8),(1055,270,1.5),(1150,350,1.6),(300,335,1.0),(850,335,1.0)]: bush(*p)
# uy (aivon)
x0,y0,y1=330,185,425
pal=["#5a3a22","#684328","#4f321d","#74502d","#5f3d24"]
for i in range(20):
    x=x0+i*24; a(f'<rect x="{x}" y="{y0}" width="24" height="{y1-y0}" fill="{R.choice(pal)}" stroke="#24150c" stroke-width="2"/>')
    for _ in range(2):
        gx=x+R.uniform(4,20); y=y0+R.uniform(5,60); a(f'<path d="M{gx:.0f} {y:.0f}V{y+R.uniform(90,170):.0f}" stroke="#24150c" stroke-width="1.2" opacity=".35"/>')
    for ny in(y0+12,y1-12): a(f'<circle cx="{x+12}" cy="{ny}" r="1.6" fill="#1a0e07"/>')
a(f'<ellipse cx="600" cy="360" rx="270" ry="150" fill="url(#n_warm)" opacity=".75"/>')
a(f'<g stroke="{O}" stroke-width="5"><rect x="330" y="296" width="480" height="16" fill="#5b3a22"/><rect x="510" y="250" width="180" height="175" rx="6" fill="url(#n_room)"/><path d="M600 250V425" stroke="#5a3418" stroke-width="3" opacity=".5"/><polygon points="520,425 530,392 560,380 590,392 600,425" fill="#c9a25a" stroke="#6a4a1c" stroke-width="2"/></g>')
for _ in range(14): a(f'<path d="M{R.uniform(525,595):.0f} {R.uniform(395,422):.0f}l{R.uniform(-10,10):.0f} -12" stroke="#8a6a2c" stroke-width="1.5"/>')
a(f'<g stroke="{O}" stroke-width="5"><polygon points="300,190 570,92 840,190 826,206 570,116 314,206" fill="#5b3a22"/></g>')
for (px,py,sx,tx) in[(300,190,270,14),(840,190,-270,-14)]:
    for k in range(1,12):
        t=k/12; X=px+sx*t; Y=190-98*t; a(f'<path d="M{X:.0f} {Y:.0f}l{tx*.7:.0f} 14" stroke="#2f1b0e" stroke-width="2.5" opacity=".55"/>')
a('<path d="M312 192L570 98L828 192" fill="none" stroke="#a07848" stroke-width="3"/><path d="M570 98L828 192" fill="none" stroke="#ffd77a" stroke-width="3" opacity=".7"/>')
a(f'<g stroke="{O}" stroke-width="5"><rect x="326" y="190" width="32" height="250" fill="#6a4528"/><rect x="782" y="190" width="32" height="250" fill="#6a4528"/><path d="M358 215L420 190V210L358 255ZM782 215L720 190V210L782 255Z" fill="#5b3a22"/></g><path d="M804 192V440" stroke="#ffd77a" stroke-width="3" opacity=".6"/>')
a(f'<g class="lan"><circle class="flk" cx="470" cy="248" r="64" fill="url(#n_glow)" opacity=".7"/><path d="M470 192V228" stroke="{O}" stroke-width="2.5"/><g stroke="{O}" stroke-width="3"><path d="M456 230L470 220L484 230Z" fill="#3a2515"/><rect x="458" y="230" width="24" height="34" rx="4" fill="#ffcf6a"/></g></g>')
# yer
a(f'<path d="M0 405Q300 385 600 398T1200 392V500H0Z" fill="url(#n_ground)" stroke="{O}" stroke-width="4"/><ellipse cx="600" cy="445" rx="380" ry="50" fill="url(#n_warm)"/><polygon points="515,425 685,425 800,495 400,495" fill="url(#n_cone)"/>')
for _ in range(70):
    x=R.uniform(330,880); y=R.uniform(418,495); a(f'<path d="M{x:.0f} {y:.0f}l{R.uniform(6,16):.0f} {R.uniform(-5,5):.0f}" stroke="#d1aa5e" stroke-width="1.8" opacity="{R.uniform(.3,.6):.2f}"/>')
for _ in range(14): a(f'<ellipse cx="{R.uniform(30,1170):.0f}" cy="{R.uniform(430,495):.0f}" rx="{R.uniform(3,7):.0f}" ry="2.5" fill="#2e241a" opacity=".7"/>')
for x in list(range(10,250,30))+list(range(970,1200,30)):
    y=R.uniform(440,495); a(f'<path d="M{x} {y:.0f}l-4 -14 5 10 2 -16 3 15 5 -11 -3 16z" fill="#1f3d24"/>')
# it
a(f'<g class="dogW"><g class="dogF"><g stroke="{O}" stroke-width="3"><g class="tail"><path d="M414 450Q396 446 402 428" fill="none" stroke-width="7"/><path d="M414 450Q396 446 402 428" fill="none" stroke="#b38a5a" stroke-width="3"/></g><rect class="dl1" x="426" y="462" width="9" height="15" rx="3" fill="#b38a5a"/><rect class="dl2" x="452" y="462" width="9" height="15" rx="3" fill="#b38a5a"/><g class="dogB"><ellipse cx="440" cy="452" rx="28" ry="17" fill="#b38a5a"/><g class="dogH"><path d="M460 424L466 408L476 420Z" fill="#6b4a2a"/><circle cx="472" cy="430" r="14" fill="#c49a68"/><ellipse cx="484" cy="424" rx="9" ry="6" fill="#d8b283"/><circle cx="486" cy="420" r="2.5" fill="{O}" stroke="none"/><circle cx="472" cy="426" r="2.2" fill="{O}" stroke="none"/></g></g></g></g></g>')
a('<g fill="#000" opacity=".38" filter="url(#n_b6)"><ellipse class="shA" cx="230" cy="478" rx="90" ry="9"/><ellipse class="shB" cx="600" cy="478" rx="90" ry="9"/><ellipse class="shC" cx="930" cy="478" rx="90" ry="9"/></g>')
for i,pts in enumerate(["800,78 560,500 700,500","800,78 690,500 790,500","800,78 870,500 990,500"]): a(f'<polygon class="bm" style="animation-delay:-{i*1.7}s" points="{pts}" fill="url(#n_beam)"/>')
# personajlar
def limb(d,c,w=26,cls=''): a(f'<g class="{cls}"><path d="{d}" fill="none" stroke="{O}" stroke-width="{w+8}"/><path d="{d}" fill="none" stroke="{c}" stroke-width="{w}"/></g>')
def rim(d): a(f'<path d="{d}" fill="none" stroke="#ffd77a" stroke-width="3" opacity=".8"/>')
def fold(d): a(f'<path d="{d}" fill="none" stroke="#1a0c14" stroke-width="2" opacity=".4"/>')
def feet(*xs,w=True):
    for i,x in enumerate(xs): c=f"fw{i}" if w else ""; a(f'<ellipse class="{c}" cx="{x}" cy="475" rx="22" ry="10" fill="#3b2a22"/>')
def eyes(cx,cy,gap,dy=-4,dl=0):
    for s in(-1,1):
        x=cx+s*gap; a(f'<g class="blink" style="transform-origin:{x}px {cy}px;animation-delay:{dl}s"><ellipse cx="{x}" cy="{cy}" rx="6.5" ry="8.5" fill="#fff" stroke-width="2"/><circle cx="{x}" cy="{cy+dy}" r="3.2" fill="{O}" stroke="none"/><circle cx="{x+1.2}" cy="{cy+dy-1.2}" r="1" fill="#fff" stroke="none"/></g>')
        a(f'<path d="M{x-8} {cy-14}Q{x} {cy-21} {x+8} {cy-13}" fill="none" stroke="#2b2530" stroke-width="2.6"/>')
def hand(x,y,sk_,cls=''): a(f'<g class="{cls}"><ellipse cx="{x}" cy="{y}" rx="13" ry="15" fill="url(#n_{sk_})"/><path d="M{x-7} {y+1}q7 4 14 0M{x-6} {y+7}q6 3 12 0" fill="none" stroke-width="1.8" opacity=".6"/></g>')
a(f'<g stroke="{O}" stroke-width="4">')
# chap: chol
a('<g class="walkA"><g class="flipA">')
feet(204,258)
a('<g class="swA"><g class="bbA">')
a('<path d="M178 292Q230 268 282 292L302 470H158Z" fill="url(#n_robeA)"/><path d="M212 290Q230 304 248 290L254 470H206Z" fill="url(#n_inA)"/><path d="M164 405H296L298 424H162Z" fill="#3b2f2f"/>')
fold("M190 330Q186 400 176 470");fold("M270 330Q276 400 288 470");rim("M282 292L302 470")
limb("M190 308Q152 292 194 246","#7a3e4e",cls="armAL");limb("M270 308Q308 292 266 246","#9a5062",cls="armAR")
a('<g class="hA">'); a('<rect x="218" y="246" width="24" height="30" fill="url(#n_skA)"/><ellipse cx="197" cy="216" rx="6" ry="9" fill="url(#n_skA)"/><ellipse cx="263" cy="216" rx="6" ry="9" fill="url(#n_skA)"/><ellipse cx="230" cy="215" rx="33" ry="40" fill="url(#n_skA)"/>')
a('<path d="M197 196Q196 156 230 156Q264 156 263 196Q230 186 197 196Z" fill="#1d2430"/><path d="M203 185Q230 176 257 185" fill="none" stroke="#e8e0c8" stroke-width="3" stroke-dasharray="2 5"/><path d="M199 228Q230 294 261 228Q246 248 230 248Q214 248 199 228Z" fill="#3a3238"/><path d="M208 238Q214 262 230 270" fill="none" stroke="#5a5058" stroke-width="2" opacity=".6"/>')
eyes(230,208,12,dl=1.2); a('<ellipse class="mth" style="transform-origin:230px 238px" cx="230" cy="238" rx="6" ry="8" fill="#1a0f12" stroke="none"/>'); a('</g>'); hand(194,240,'skA','armAL'); hand(266,240,'skA','armAR')
a('</g></g></g></g>')
# o'rta: qiz
a('<g class="hopB">'); feet(570,630,w=False); a('<g class="swB">')
a('<path d="M548 300L516 470H684L652 300Z" fill="#2b6470"/><path d="M562 298Q600 284 638 298L674 470H526Z" fill="url(#n_robeB)"/><path d="M550 392H650V410H550Z" fill="#e0b070"/>')
fold("M575 330Q568 400 556 470");fold("M628 330Q634 400 646 470");fold("M600 410Q600 440 598 470");rim("M638 298L674 470")
limb("M566 312Q532 272 524 196","#c9553f",cls="armBL");limb("M634 312Q668 272 676 196","#e8744f",cls="armBR");hand(523,186,'skB','armBL');hand(677,186,'skB','armBR')
a('<g class="hB">'); a('<path d="M562 225Q558 322 574 332H626Q642 322 638 225Z" fill="#b9915e"/><path d="M570 250Q566 300 578 328M630 250Q634 300 622 328" fill="none" stroke="#8c6a3c" stroke-width="2" opacity=".6"/><rect x="588" y="276" width="24" height="26" fill="url(#n_skB)"/><ellipse cx="600" cy="248" rx="32" ry="38" fill="url(#n_skB)"/><path d="M568 240Q568 206 600 206Q632 206 632 240Q620 224 600 224Q580 224 568 240Z" fill="#b9915e"/>')
a('<path d="M587 242Q591 237 596 242M604 242Q609 237 613 242" fill="none" stroke-width="3"/><path d="M587 233Q592 229 597 232M603 232Q608 229 613 233" fill="none" stroke="#6a4a2a" stroke-width="2"/><path d="M592 262Q600 270 608 262" fill="none" stroke-width="3"/><ellipse cx="588" cy="256" rx="6" ry="3.5" fill="#f08a7a" opacity=".4" stroke="none"/><ellipse cx="612" cy="256" rx="6" ry="3.5" fill="#f08a7a" opacity=".4" stroke="none"/><ellipse cx="600" cy="240" rx="52" ry="62" fill="url(#n_warm)" stroke="none"/>'); a('</g></g></g>')
# o'ng: ko'rsatayotgan kishi
a('<g class="walkC"><g class="flipC">'); feet(902,958); a('<g class="swC"><g class="bbC">')
a('<path d="M880 295Q930 272 980 295L1000 470H860Z" fill="url(#n_robeC)"/><path d="M915 295Q930 308 945 295L956 470H904Z" fill="url(#n_inC)"/><path d="M866 402H994L996 422H864Z" fill="#4a3a2e"/>')
fold("M890 330Q886 400 876 470");fold("M975 330Q982 400 992 470");rim("M880 295L860 470")
limb("M975 315Q1005 380 994 422","#6a6858",cls="armCH");hand(994,428,'skC','armCH');limb("M918 318Q868 300 842 232","#8f8b77",cls="armCP")
a('<g class="armCP">'); a(f'<path d="M842 228L826 190" fill="none" stroke="{O}" stroke-width="12"/><path d="M842 228L826 190" fill="none" stroke="#e6cfc3" stroke-width="6"/>'); hand(844,236,'skC'); a('</g>')
a('<g class="hC">'); a('<rect x="918" y="250" width="24" height="30" fill="url(#n_skC)"/><ellipse cx="897" cy="224" rx="6" ry="9" fill="url(#n_skC)"/><ellipse cx="963" cy="224" rx="6" ry="9" fill="url(#n_skC)"/><ellipse cx="930" cy="222" rx="33" ry="40" fill="url(#n_skC)"/><path d="M893 208Q888 166 930 162Q974 166 967 208Q930 190 893 208Z" fill="#dcd5c6"/><path d="M897 198Q930 184 964 198M900 184Q930 172 960 184M905 172Q930 163 955 172" fill="none" stroke="#a69f8d" stroke-width="2.5"/><path d="M902 236Q930 296 958 236Q944 252 930 252Q916 252 902 236Z" fill="#2b2530"/>')
eyes(930,216,11,dl=3.1); a('<ellipse class="mth" style="transform-origin:930px 243px" cx="930" cy="243" rx="6" ry="8" fill="#1a0f12" stroke="none"/>'); a('</g>')
a('</g></g></g></g>')
a('</g>')
a('<ellipse cx="640" cy="260" rx="560" ry="250" fill="url(#n_warm)" opacity=".3"/>')
for i in range(16):
    x,y=R.uniform(300,900),R.uniform(280,420); a(f'<g class="ff" style="--dx:{R2.uniform(-40,40):.0f}px;--dy:{R2.uniform(-45,20):.0f}px;animation-duration:{R2.uniform(5,10):.1f}s;animation-delay:-{R2.uniform(0,8):.1f}s"><circle cx="{x:.0f}" cy="{y:.0f}" r="5" fill="#ffe08a" opacity=".2"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{R.uniform(1,2.4):.1f}" fill="#ffe9a0"/></g>')
a('<rect width="1200" height="500" fill="none" filter="url(#n_grain)" opacity=".07"/><rect width="1200" height="500" fill="url(#n_vig)"/>')
def mover(n,d): return "@keyframes %s{0%%{transform:translateX(0)}46%%{transform:translateX(%dpx)}50%%{transform:translateX(%dpx)}96%%{transform:translateX(0)}100%%{transform:translateX(0)}}"%(n,d,d)
CSS="""
.tw{animation:tw 3s ease-in-out infinite}@keyframes tw{0%,100%{opacity:var(--o,1)}50%{opacity:.2}}
.cld{animation:cld 30s ease-in-out infinite alternate}@keyframes cld{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
.shim{animation:shim 3s ease-in-out infinite alternate}@keyframes shim{from{opacity:.6}to{opacity:1}}
.gl{transform-origin:800px 78px;animation:glw 3s ease-in-out infinite alternate}@keyframes glw{from{transform:scale(.93);opacity:.8}to{transform:scale(1.1);opacity:1}}
.stB{transform-origin:800px 78px;animation:stp 2.4s ease-in-out infinite alternate}@keyframes stp{from{transform:scale(1)}to{transform:scale(1.08)}}
.stS{transform-origin:800px 78px;animation:sts 6s ease-in-out infinite alternate}@keyframes sts{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.shoot{opacity:0;animation:shoot 12s linear infinite}@keyframes shoot{0%{opacity:0;transform:translate(0,0)}2%{opacity:1}13%{opacity:0;transform:translate(-260px,130px)}100%{opacity:0;transform:translate(-260px,130px)}}
.bm{transform-origin:800px 78px;animation:bm 5s ease-in-out infinite alternate}@keyframes bm{from{opacity:.55;transform:rotate(-1.4deg)}to{opacity:1;transform:rotate(1.4deg)}}
.lan{transform-origin:470px 192px;animation:swing 3.4s ease-in-out infinite alternate}@keyframes swing{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.flk{animation:flk 1.3s linear infinite}@keyframes flk{0%,100%{opacity:.7}13%{opacity:.5}27%{opacity:.8}41%{opacity:.58}58%{opacity:.85}74%{opacity:.55}}
.ff{animation:ff 7s ease-in-out infinite}@keyframes ff{0%,100%{transform:translate(0,0);opacity:.2}50%{transform:translate(var(--dx),var(--dy));opacity:1}}
.blink{animation:blink 5.5s infinite}@keyframes blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
.mth{animation:mth 2.4s ease-in-out infinite alternate}@keyframes mth{from{transform:scaleY(.8)}to{transform:scaleY(1.15)}}
.hA,.hB,.hC{animation:nod 3.2s ease-in-out infinite alternate}@keyframes nod{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}
.hA{transform-origin:230px 280px}.hB{transform-origin:600px 285px;animation-delay:-1s}.hC{transform-origin:930px 282px;animation-delay:-2s}
.fw0{animation:fL 1s ease-in-out infinite}.fw1{animation:fR 1s ease-in-out infinite}
@keyframes fL{0%,50%,100%{transform:translateY(0)}25%{transform:translateY(-7px)}}
@keyframes fR{0%,50%,100%{transform:translateY(0)}75%{transform:translateY(-7px)}}
.bbA,.bbC{animation:bob .5s ease-in-out infinite}@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.swA,.swC{animation:sway 1s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
.swA{transform-origin:230px 475px}.swC{transform-origin:930px 475px}
.armAL,.armAR,.armCH,.armCP,.armBL,.armBR{animation-iteration-count:infinite;animation-timing-function:ease-in-out;animation-direction:alternate}
.armAL{transform-origin:190px 308px;animation-name:swL;animation-duration:1s}
.armAR{transform-origin:270px 308px;animation-name:swR;animation-duration:1s}
@keyframes swL{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes swR{from{transform:rotate(6deg)}to{transform:rotate(-6deg)}}
.armCH{transform-origin:975px 315px;animation-name:swH;animation-duration:1s}
@keyframes swH{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}
.armCP{transform-origin:918px 318px;animation-name:pt;animation-duration:1.8s}
@keyframes pt{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}
.armBL{transform-origin:566px 312px;animation-name:wvL;animation-duration:.6s}
.armBR{transform-origin:634px 312px;animation-name:wvR;animation-duration:.6s}
@keyframes wvL{from{transform:rotate(-6deg)}to{transform:rotate(8deg)}}
@keyframes wvR{from{transform:rotate(6deg)}to{transform:rotate(-8deg)}}
.hopB{animation:hop 2.6s ease-in-out infinite}@keyframes hop{0%,45%,100%{transform:translateY(0)}10%{transform:translateY(-10px)}20%{transform:translateY(0)}30%{transform:translateY(-10px)}40%{transform:translateY(0)}}
.shB{transform-origin:600px 478px;animation:shb 2.6s ease-in-out infinite}@keyframes shb{0%,45%,100%{transform:scale(1)}10%{transform:scale(.85)}20%{transform:scale(1)}30%{transform:scale(.85)}40%{transform:scale(1)}}
.swB{transform-origin:600px 475px;animation:swayB 2.2s ease-in-out infinite alternate}@keyframes swayB{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
.dogB{animation:dbob .4s ease-in-out infinite}@keyframes dbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.dogH{transform-origin:462px 445px;animation:dh .4s ease-in-out infinite alternate}@keyframes dh{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.tail{transform-origin:414px 450px;animation:wag .25s ease-in-out infinite alternate}@keyframes wag{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.dl1{transform-origin:430px 462px;animation:trot .4s ease-in-out infinite alternate}
.dl2{transform-origin:456px 462px;animation:trot .4s ease-in-out infinite alternate-reverse}
@keyframes trot{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
"""
for nm,d,cx,dl in(("A",DIST_A,230,0),("C",DIST_C,930,-LOOP*.35)):
    CSS+=".walk%s,.sh%s{animation:w%s %ds linear infinite;animation-delay:%.1fs}"%(nm,nm,nm,LOOP,dl)
    CSS+=".flip%s{transform-origin:%dpx 0;animation:flip %ds linear infinite;animation-delay:%.1fs}"%(nm,cx,LOOP,dl)+mover("w"+nm,d)
CSS+=".dogW{animation:wD %ds linear infinite;animation-delay:%.1fs}.dogF{transform-origin:440px 0;animation:flip %ds linear infinite;animation-delay:%.1fs}"%(LOOP,-LOOP*.7,LOOP,-LOOP*.7)+mover("wD",DIST_DOG)
CSS+="@keyframes flip{0%%,46%%{transform:scaleX(1)}50%%,96%%{transform:scaleX(-1)}100%%{transform:scaleX(1)}}"%()
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" stroke-linejoin="round" stroke-linecap="round"><defs>'+''.join(defs)+'</defs><style>'+CSS+'</style>'+'\n'.join(o)+'</svg>'
open("7_yulduz_tilagi_anim.svg","w",encoding="utf-8").write(svg); print("tayyor:",len(svg)//1024,"KB")
