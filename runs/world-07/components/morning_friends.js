// the three friends standing in the first sunrise holding the little set high, jointed, facing -Z, arms solved in update toward a set whose base centre is at world (0.06,2.04,-102) with its sides facing north and south; sun from world east; params: part 1 Wend (made for world (0,0,-102.58) rot 160: ochre coat, boots, folded rainbow wings, scaled tail curling west under the statue man's wing), 2 Tamsin on tiptoe (made for (0,0,-101.46) rot 20 scale 1.08), 4 scarlet kite on her back (same position, rotation and scale as part 2), 3 the statue man (made for (0,0,-102) rot 90: walnut television head tilted up with pale half-glow, arms straight up, enormous sun-shot rainbow wings swept back and open below Pip; also hides the engine's default blocky Wanderer body); optional pose
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sign,sqrt,hypot}=Math,N=2*PI,e={value:0},J={},r=c.range,V3=(...a)=>new T.Vector3(...a),PT=p.part||3,TT=PT==2||PT==4,R0=new T.Group,base={o:R0,A:[0,0,0],m:new Map},js=[base],cur=base;g.add(R0);if(TT)R0.position.y=.075;
let C=a=>new T.Color('#'+a),CC=(q,x,y)=>q.call?q(x,y):C(q),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.11,.11,.14);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.82,.28,.18),vec3(.09,.45,.25),vec3(.05,.46,.50),vec3(.29,.15,.60));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t,float s){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.92,.42,.05),vec3(.06,.46,.18),vec3(.03,.45,.58),vec3(.30,.12,.72));t=clamp(t,0.,.999)*5.;int i=min(int(t),4);return mix(K[i],K[min(i+1,4)],Sm(s,1.,t-float(i)));}
`,
FL='{vec4 q4=modelMatrix*vec4(transformed,1.);float ex=max(.012-q4.y,0.);if(ex>0.){q4.y+=ex*1.04;transformed=(inverse(modelMatrix)*q4).xyz;}}',
FA='float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition)))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(1.,.62,.28)*.85*pow(1.-fa,2.4)*Sm(-.35,.6,wn.x)+vec3(.45,.55,.75)*.09*pow(1.-fa,3.);',
X=(f='',o={},q='')=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&'+NL+q+FL);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'mornfr1'+f+q;return m},
j=(n,a,P=base)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;J[n]=q;W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));q.y0=W.position.y;P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i,n,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),CC(k,X,Y)]},m),
L=(a,R,q,i,n,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,CC(q,o.x,o.y)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,ss=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
SK=X('D*=.92+.12*vn(w*9.+40.);E=D*AM+.7*rm+D*vec3(1.,.5,.25)*.18*Sm(.0,.9,wn.x);',{roughness:.5}),
BN=X('E=D*AM+.6*rm;',{roughness:.6}),
LT=X('D*=.55+.65*fb(w*vec2(14.,18.)+30.);D=mix(D,vec3(.48,.39,.29),.35*Sm(.55,.8,vn(w*vec2(23.,9.)+60.)));E=D*AM+.4*rm;',{roughness:.6}),
HR=X('D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.7*rm;',{roughness:.4}),
CT=X('float cr=abs(vn(vec2(w.x*13.+w.y*9.+30.,w.y*11.+60.))-.5);D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.85+.15*cos(w.x*56.5))*(1.-.35*Sm(.05,.0,cr));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.55*rm;',{roughness:.92}),
RL=X('D=vec3(.8,.2,.28);E=vec3(1.,.20,.30)*.7;'),
M=X(`vec3 v=D;float a=abs(w.x-.5),q=clamp(w.y*(v.y<.25?1.:v.y<.75?.72:.42)+.03*sin(v.x*9.),0.,.999),bb=abs(fract(w.y*60.-a*14.)-.5),fd=Sm(.6,.2,fwidth(w.y*60.)),ov=v.y<.25?.62:v.y<.75?.52:.02;
vec3 R0=rb(q,.45);float sh=(.86+.28*hs(floor(v.xy*vec2(26.,2.)+.5)+3.))*(1.-.25*fd*Sm(.2,.45,bb))*(1.-.4*Sm(.36,.5,a));
D=R0*.62*sh*(1.-.38*Sm(ov+.22,ov,w.y));D=mix(D,vec3(.75,.68,.58),.7*Sm(.955,.98,w.y)*step(v.y,.25));if(a<.014)D=mix(D,vec3(.55,.42,.28),.6*fd);
float th=Sm(-.1,.8,-wn.x)*(.30+.70*Sm(ov-.1,ov+.25,w.y));
E=D*AM+R0*sh*vec3(1.2,.92,.60)*.50*th+rm*.35+vec3(1.,.64,.30)*.28*Sm(.43,.5,a)*Sm(.3,1.,w.y)*Sm(-.5,.4,-wn.x);`,{roughness:.75}),
hand=(i,x,y,k,q,m,G=0)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),o=(a,b,s)=>[i*(x-a),y-b*k,z*s*k];L([o(0,.035,1),o(.002+.01*G,.085,1.08),o(.006+.03*G,.140-l,1.12),o(.007+.04*G,.146-l,1.12)],v=>(.0120-.004*v**3)*k,q,7,6,m)}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.010),y-.03*k,-.072*k],[i*(x-.012),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,q,7,5,m)},
lat=(pr,i,n,q,m,bk=0,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A)+bk*b**1.4,C(q)]},m),
ring=(x,y,R)=>L([...Array(25)].map((_,n)=>[x+R*sin(n*N/24),y+.006*sin(n*N/12),R*cos(n*N/24)]),.0046,'ffffff',6,32,RL,[0,1,0]),
head=(y,s,skin,hair)=>{let F=X(`vec3 d=vec3(sin(w.y*3.14159)*sin(w.x*6.28318),cos(w.y*3.14159),sin(w.y*3.14159)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.25,.72,.64),.5*Sm(.26,0.,length(vec2(abs(q.x)-.45,q.y+.18))));float y=length(U*vec2(5.6,5.7));D=mix(D,sk*vec3(.66,.36,.31),Sm(1.4,1.05,y));if(y<1.){D=vec3(.86,.82,.78);vec2 I=U-vec2(0.,.035);if(length(I)<.095)D=vec3(.14,.06,.02);if(length(I)<.045)D=vec3(.008);if(length(I-vec2(.03,.035))<.030)D=vec3(1.4,1.05,.6);if(U.y>.14)D=sk*.7;}
if(abs(U.y-.33+.6*U.x*U.x)<.024&&abs(U.x)<.18)D=sk*.16;float m=q.y+.47-.55*q.x*q.x,W=Sm(.24,.16,abs(q.x));D=mix(D,sk*vec3(.85,.42,.4),Sm(.07,.045,abs(m))*W);D=mix(D,sk*.18,Sm(.028,.010,abs(m))*W);}
E=D*AM*1.3+.55*rm+sk*vec3(1.,.55,.26)*.26*Sm(-.1,.9,wn.x);`,{roughness:.42});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)},
sleeve=(i,x,y,a,R,q,m)=>{let A=j(LR('arm',i),[i*x,y,0],J.spine);el([i*(x-.004),y,0],[R*1.12,R*1.1,R*1.1],q,12,8,m);L([[i*x,y+.02,0],[i*x,y-a*.5,0],[i*x,y-a,0]],v=>R-.008*v,q,12,6,m);j(LR('fore',i),[i*x,y-a,0],A);el([i*x,y-a,0],[R*.92,R*.92,R*.92],q,10,7,m)};
({1:_=>{let OC='d08a2a',SN='dcb498',HC='2c1911',P=j('spine',[0,.86,0]);
lat([[.36,.29],[.62,.255],[.88,.205],[1.08,.2],[1.28,.215],[1.4,.13],[1.46,.075]],48,20,OC,CT,.05,.14);
L([[-.19,.93,.02],[0,.92,-.165],[.19,.93,.02]],.016,'5a3416',6,12,LT);for(let n=0;n<4;n++)L([[-.04,1.32-.1*n,-.155],[.04,1.32-.1*n,-.155]],.011,'e0c89a',6,2,SK,[0,1,0]);el([0,1.43,.09],[.17,.07,.11],OC,18,10,CT);
for(let i of[-1,1]){sleeve(i,.235,1.34,.33,.068,OC,CT);L([[i*.235,.76,0],[i*.235,.88,.004],[i*.235,1.03,0]],v=>.064-.006*v,OC,12,6,CT);L([[i*.235,.67,0],[i*.235,.78,0]],.028,SN,9,2,SK);hand(i,.235,.65,1,SN,SK);if(i>0)ring(.235,.715,.036);
let G=j(LR('leg',i),[i*.1,.86,0]);L([[i*.1,.88,0],[i*.1,.66,0],[i*.1,.44,0]],v=>.088-.02*v,'4a3a34',12,5,LT);j(LR('shin',i),[i*.1,.46,0],G);L([[i*.1,.48,0],[i*.1,.3,.006]],.064,'4a3a34',12,3,LT);L([[i*.1,.34,.006],[i*.1,.2,.01],[i*.1,.06,0]],v=>.076-.012*v,'7a4a26',12,5,LT);el([i*.1,.06,-.055],[.062,.058,.15],'855226',14,8,LT,f);el([i*.1,.018,-.055],[.066,.018,.155],'2a1810',14,4,LT,f);for(let n=0;n<4;n++)L([[i*.1-.035,.13+.045*n,-.072],[i*.1+.035,.15+.045*n,-.072]],.005,'d8c090',4,1,SK,[0,1,0])}
for(let s of[-1,1]){let O=[s*.09,1.16,.16],q=j(LR('wing',s),O,P),t=j(LR('tip',s),[O[0]+s*.15,O[1]+.08,O[2]+.05],q),nf=15,V=(x,y,z)=>[O[0]+s*x*.72,O[1]+y,O[2]+z];
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,F=s*(-.045+.09*d+.012*sin(n*4+y)),l=.92*([1.24-.2*d,.8-.12*d,.44-.06*d][y]+.02*sin(n*5)),W=[.125,.118,.11][y],X0=s*(.02+.23*d),Y0=.14*sin(PI*min(1,d*1.1))-.08*d;cur=d>.5?t:q;
S(2,11,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[O[0]+X0+x*cos(F)+Q*sin(F),O[1]+Y0+x*sin(F)-Q*cos(F),O[2]+.05-.1*d*d+y*.03+n*.004+.13*sin(v*2.3)+.014*(1-abs(2*u-1)),[d,y/2,0]]},M)}
cur=q;L([V(0,-.02,.04),V(.08,.12,.09),V(.18,.16,.1)],.036,'b89a78',10,8,BN);cur=t;L([V(.18,.16,.1),V(.3,.09,.07),V(.35,-.1,.02),V(.38,-.4,.02)],v=>.036-.022*v,'b89a78',10,12,BN)}
let TM=X('float v=D.r+w.y;vec2 q=vec2(w.x*18.,v*44.);q.x+=.5*mod(floor(q.y),2.);vec2 s=fract(q)-vec2(.5,.1);float d=length(s*vec2(1.,.8)),fd=Sm(.9,.35,max(fwidth(w.x*18.),fwidth(v*44.))),hl=Sm(.17,.05,length((s-vec2(0.,.18))*vec2(1.,1.6)));vec3 k=rb(fract(v*1.5+.4),.1)*(.9+.2*hs(floor(q)+40.));D=k*(.5+.4*mix(.5,Sm(.75,.2,d),fd))*(1.-.6*fd*Sm(.46,.62,d));E=D*AM+.7*rm+vec3(1.,.8,.55)*.10*hl*fd*Sm(.0,.8,wn.y);',{roughness:.42}),PM=X('E=D*(.12+.4*pow(1.-fa,2.))+.6*rm;diffuseColor.a=.55+.35*pow(1.-fa,2.);',{transparent:true,roughness:.35}),PC=['7fa89a','8a7aae','b48a92','6f9aa4','b8a070'],UP=[0,1,.05],
A1=[[0,.9,.06],[.13,.6,.38],[.48,.28,.54],[.92,.13,.50]],A2=[[.92,.13,.50],[1.38,.11,.30],[1.78,.08,.25],[2.08,.05,.45],[2.12,.03,.76]],a=j('tail',A1[0]);L(A1,v=>.18-.07*v,'000000',16,18,TM,UP);
let pl=(A,s,n0,m)=>{let K=new T.CatmullRomCurve3(A.map(v=>V3(...v)));for(let n=0;n<m;n++){let v=(n+.5)/m,o=K.getPoint(v),t=K.getTangent(v).normalize(),u=V3(0,1,0).addScaledVector(t,-t.y).normalize(),R=s(n/m),q=[],G=new T.ConeGeometry(R*.55,R*1.5,7).scale(1,1,.16).applyMatrix4(new T.Matrix4().makeBasis(t,u,t.clone().cross(u)).setPosition(o.addScaledVector(u,R*1.4))),k=C(PC[(n+n0)%5]);for(let i=G.attributes.position.count;i--;)q.push(k.r,k.g,k.b);G.setAttribute('color',new T.Float32BufferAttribute(q,3));put(G,PM)}};pl(A1,v=>.18-.07*v,0,7);j('tail2',A2[0],a);L(A2,v=>.11-.09*v,'ffffff',14,26,TM,UP);pl(A2,v=>.11-.075*v,2,11);
j('head',[0,1.44,0],P);head(1.6,1.05,SN,HC);
for(let n=0;n<50;n++){let A=r(-2,2),H=r(.1,1.7),x=.108*sin(H)*sin(A),y=1.6+.15*cos(H),z=.12*sin(H)*cos(A)+.01,l=r(.12,.26),q=r(-.07,.07);L([[x,y,z],[x*1.3+q*.4,y-l*.35,z+.03],[x*1.4+q,y-l,z+r(.02,.09)]],v=>.017*(1-v)+.002,HC,5,5,HR)}},
2:_=>{let SN='8a5232',HC='1a100c',BL='3f7cc0',P=j('spine',[0,.66,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,0,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.74,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT,[0,1,0]);
for(let i of[-1,1]){sleeve(i,.17,1.03,.32,.054,BL,CT);L([[i*.17,.60,0],[i*.17,.74,0]],.054,BL,10,3,CT);L([[i*.17,.72,0],[i*.17,.37,0]],v=>.034-.009*v,SN,9,5,SK);hand(i,.17,.35,.8,SN,SK);
let G=j(LR('leg',i),[i*.08,.66,0]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.012],[i*.08,.05,.004]],v=>.043-.016*v,SN,10,6,SK);
L([[i*.08,.055,.018],[i*.08,.005,-.045],[i*.08,-.045,-.100],[i*.08,-.056,-.140]],v=>.030-.012*v,SN,10,8,SK);el([i*.08,.035,.016],[.027,.032,.028],SN,8,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),-.058,-.150+.009*n],[.0085,.011,.016],SN,6,4,SK)}
j('head',[0,1.08,0],P);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[-.05,1.08,.14],[-.12,.94,.17],[-.15,.80,.17],[-.17,.68,.18]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.17,.66,.18],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<30;n++){let s=n%2?1:-1,q=r(-.03,.04);L([[s*.07,1.28,-.055+.004*n],[s*.1+q,1.22,-.03+.004*n],[s*(.1+.002*n)+q,1.13-.005*n,.01+.006*n]],v=>.007*(1-v)+.001,HC,4,4,HR)}},
4:_=>{j('spine',[0,.66,0]);let ct=cos(.95),st=sin(.95),kp=(a,b,o=0)=>[.43*a*ct-.6*b*st,.82+.43*a*st+.6*b*ct,.25+.04*b+o];
S(20,20,(u,v)=>[...kp(u-v,u+v-1,(.034+.012*sin(u*11+v*5))*sin(u*PI)*sin(v*PI)),[.74,.045,.022]],X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y)),wf=Sm(.55,.2,length(fwidth(w))*80.),fo=vn(vec2(w.x+w.y,w.x-w.y+2.)*vec2(2.5,8.)+30.);vec3 k=D;D*=(1.-.35*ed)*(.62+.6*fo)*(1.+.22*wf*sin(w.x*500.)*sin(w.y*500.))*(1.-.45*Sm(.030,.008,a));E=D*AM+k*vec3(1.,.6,.35)*.30*Sm(-.2,.7,-wn.x)*(1.-.6*ed)+.4*rm;',{roughness:.7}));
L([kp(0,-1.03),kp(0,0,.045),kp(0,1.03)],.012,'8a7050',7,6,SK,[.1,.1,1]);L([kp(-1.03,0),kp(0,0,.045),kp(1.03,0)],.012,'8a7050',7,6,SK,[.1,.1,1]);
for(let s of[-1,1])L([[s*.09,.94,.25],[s*.13,1.07,.09],[s*.11,1.01,-.11],[-s*.02,.84,-.15],[-s*.16,.73,-.02],[-s*.10,.71,.25]],.010,'8a785a',6,24,CT);
let RB=X('D*=.8+.25*vn(w*vec2(5.,30.));E=D*AM+.4*rm+D*vec3(1.,.8,.55)*.25*Sm(.0,.8,-wn.x);',{roughness:.95},'transformed+=vec3(.03*sin(e*1.1-uv.y*5.),0.,.025*sin(e*.9-uv.y*4.))*uv.y;');
for(let s of[-1,0,1])S(1,26,(u,v)=>[.46-.10*v+s*(.01+.06*v)+.03*sin(v*8+s*2)*v+(u-.5)*.045,.47-.52*min(1,v*1.25),.22+.04*v+(.35+.1*s)*max(0,v-.55),[.86,.83,.76]],RB)},
3:_=>{let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),
O=X('float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.80)*(.80+.30*gr)*(.90+.20*rg)*(1.-.30*Sm(.07,.01,ed));E=D*AM+.75*rm;',{roughness:.5}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM*2.+.6*rm;',{metalness:.55,roughness:.3}),
CB=X(`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.170));
if(lp.z>.175){float m=max(a.x-.195,a.y-.145);if(m<0.){D=vec3(.10,.045,.02)*(.7+.6*n);if(a.x<.15&&a.y<.12)D*=mix(.3,1.2,Sm(.26,.32,abs(fract(y/.05+.5)-.5)));if(length(a-vec2(.178,.128))<.011)D=vec3(.7,.44,.14);}else if(m<.01)D=vec3(.62,.36,.11);}E=D*AM+.8*rm;`,{roughness:.34}),
P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,18);b([0,.86,.02],[.19,.19,.13],24,12);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.26,0],P);el([i*.3,1.26,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.07,0],[.066,.23,.068],16,14);j(LR('fore',i),[i*.3,.875,0],A);b([i*.3,.69,0],[.052,.215,.053],16,14);if(i>0)L([[.3,.535,0],[.3,.51,0]],.047,'ffb850',12,2,GM);else ring(-.3,.525,.050);hand(i,.3,.44,1.08,bc,O);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(40,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('b08a5c')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'c08a3c',14,1,GM);
let BK=new T.CatmullRomCurve3([[.09,1.20,.16],[.35,1.50,.45],[.75,1.56,.85],[1.2,1.42,1.25],[1.6,1.17,1.6],[1.95,.86,1.9]].map(a=>V3(...a)));
for(let s of[-1,1]){let md=BK.getPoint(.5),q=j(LR('wing',s),[s*.09,1.20,.16],P),t=j(LR('tip',s),[s*md.x,md.y,md.z],q),nf=25,dn=V3(0,-1,0);
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,o=BK.getPoint(d),k=BK.getTangent(d).normalize(),D=V3(.12,-1,.22).normalize().lerp(k,ss(.30,1.05,d)).normalize(),nv=k.clone().cross(dn).normalize(),wv=nv.clone().cross(D).normalize(),len=(.92+.30*ss(.4,.8,d))*[1,.66,.38][y]*(1+.04*sin(n*5)),W=.175;cur=d>.5?t:q;
S(2,8,(u,v)=>{let x=(u-.5)*W*min(1,.55+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=len*v-.02,R=-(.012+y*.020+n%2*.006+.07*len*sin(v*2.2)+.010*(1-abs(2*u-1)));return[s*(o.x+wv.x*x+D.x*Q+nv.x*R),o.y+wv.y*x+D.y*Q,o.z+wv.z*x+D.z*Q+nv.z*R,[d,y/2,0]]},M)}
for(let H of[0,1]){cur=H?t:q;L([...Array(8)].map((_,i)=>{let v=BK.getPoint((i/7+H)*.5);return[s*v.x,v.y,v.z]}),v=>.042-.013*(v+H),'c9b48c',10,14,BN,[.1,1,.1])}}
j('head',[0,1.27,0],P);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.21+x*.035,1.53+sn(y)*.172+y*.04,sn(z)*.15+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.203,1.53+b*.160,-.196-.025*(1-a*a)*(1-b*b)],X('vec2 u=(w-.5)*vec2(2.5,1.96);float l=length(u);vec3 k=mix(vec3(1.,.82,.58),vec3(.62,.42,.24),Sm(.2,1.4,l));vec2 U=vec2(abs(u.x)-.36,u.y-.14);k*=1.-.62*Sm(.085,.05,length(U*vec2(1.,.8)));k*=1.-.35*Sm(.08,.0,abs(U.y-.26+.6*U.x*U.x))*Sm(.26,.12,abs(U.x));k*=1.-.16*Sm(.10,.0,abs(u.x))*Sm(.26,.0,abs(u.y+.06));k*=1.-.55*Sm(.08,.0,abs(u.y+.48-.7*u.x*u.x))*Sm(.40,.20,abs(u.x));k*=.97+.04*vn(vec2(u.x*3.+20.,u.y*30.+90.));D=vec3(.02);E=k*.46+vec3(1.,.6,.3)*.12*pow(1.-fa,2.);',{roughness:.1}));
L([...Array(33)].map((_,n)=>[.211*f4(sin(n*N/32)),1.53+.168*f4(cos(n*N/32)),-.194]),.01,'e0a848',8,56,GM,[.1,.1,1]);el([0,1.745,.05],[.085,.026,.055],'6a4019',14,6,GM);
for(let s of[-1,1]){L([[s*.03,1.75,.05],[s*.10,1.84,.18],[s*.17,1.92,.33]],.010,'c4beb2',8,5,GM);el([s*.17,1.92,.33],[.020,.020,.020],'d8d0c0',10,6,GM);el([.256,1.53+.08*s,.02],[.024,.042,.042],'e8ae4c',16,6,GM);el([-.25,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,GM)}}
})[PT]();
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;
let gq=new T.Quaternion,QB=(d,t)=>{let Y=d.clone().negate(),Z=t.clone().addScaledVector(Y,-t.dot(Y)).normalize().negate();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))},
IK=(k,H,a,b,hint,th)=>{let A=J['arm'+k],F=J['fore'+k];g.getWorldQuaternion(gq);let sc=g.getWorldScale(V3()).y,s=A.W.getWorldPosition(V3()),q=A.W.parent.getWorldQuaternion(new T.Quaternion);a*=sc;b*=sc;H=g.localToWorld(V3(...H));hint=V3(...hint).applyQuaternion(gq);th=V3(...th).applyQuaternion(gq);
let d=H.sub(s),l=min(d.length(),a+b-.004);d.normalize();let x=(a*a-b*b+l*l)/2/l,E=d.clone().multiplyScalar(x).addScaledVector(hint.addScaledVector(d,-hint.dot(d)).normalize(),sqrt(max(0,a*a-x*x))),U=QB(E.clone().normalize(),th),R=QB(d.multiplyScalar(l).sub(E).normalize(),th);
A.W.quaternion.copy(q.invert().multiply(U).multiply(A.o.quaternion.clone().invert()));F.W.quaternion.copy(U.invert().multiply(R).multiply(F.o.quaternion.clone().invert()))},
hid=[],tick=0,hide=()=>{if(tick++%90==0){let R=g;while(R.parent)R=R.parent;if(R===g)return;let me=g.getWorldPosition(V3()),v=V3();R.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||hid.includes(o))return;let m=[].concat(o.material)[0];if(!m||Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey'))return;o.getWorldPosition(v);if(hypot(v.x-me.x,v.z-me.z)>.9||v.y>2.8||v.y<-.1||!o.geometry)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius<1)hid.push(o)})}for(let o of hid)o.visible=false},
W=n=>J[n].W.rotation,up=v=>{for(let i of[-1,1]){let A=J[LR('arm',i)];A.W.position.y=A.y0+v}},
AN=PT==1?160*PI/180:20*PI/180,L2=(x,z)=>[x*cos(AN)+z*sin(AN),-x*sin(AN)+z*cos(AN)],oz=PT==1?.365:-.325,sc0=PT==1?1:1.08,nn=L2(0,sign(oz)),HT=x=>{let q=L2(x,oz);return[q[0]/sc0,2.06/sc0,q[1]/sc0]};
g.u=t=>{e.value=t;let br=sin(t*.785);
if(PT==3){hide();W('head').set(.40+.012*br,0,0);up(.06);for(let i of[-1,1]){W(LR('wing',i)).set(0,i*.02*sin(t*.6),i*.018*br);W(LR('tip',i)).set(0,i*.03*sin(t*.6-.6),i*.02*sin(t*.785-.6));IK(i<0?'L':'R',[i*.222,2.09,-.06],.385,.435,[i,-.05,.1],[0,0,1])}return}
let l=PT==1?.16:.25;W('spine').set(nn[1]*l,0,-nn[0]*l);if(PT==4)return;
W('head').set(.46+.015*br,-nn[0]*.6,0);up(.065);
let a=PT==1?.33:.32,b=.36;IK('L',HT(PT==1?.17:-.05),a,b,[-.8,-.2,.1],[-nn[1],0,nn[0]]);IK('R',HT(PT==1?-.05:.17),a,b,[.8,-.2,.1],[nn[1],0,-nn[0]]);
if(PT==1)for(let i of[-1,1])W(LR('wing',i)).z=i*.012*br};return g}export function update(o,t){o.u&&o.u(t)}