// props of the remembered afternoon, unrotated unless noted; params: part 1 open thumbprint door 5x2.6 m, freestanding silver bark arch facing +Z with carved leaf swung open to +Z on its +X hinge, view of the blue-green root hollow through it + dim light (origin at threshold centre); 2 picnic cloth 2 m square with tart, spiral reel, corner stones, circling bee (origin at its centre, may be rotated); 3 old and fresh gold-edged footprints (origin at the hero's feet, Wend at +0.9 x); 4 loose golden thread sliding south in the 7 s skip cycle; 5 rose thread from reel at (0,0.75,-19.4) to both waists
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,exp,sign}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
RX=z=>-6*B(10,38,z)+10*B(34,70,z),TX=z=>RX(z)+2.05+.35*sin(z*1.1)+.5*exp(-max(z,-2)*.25),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;float H=0.;float SK=.4;
const vec3 SU=vec3(-.461,.2505,.852);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float vo(vec2 p,out float j){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;j=0.;for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),q=i+o,d=o+.15+.7*vec2(hs(q),hs(q+19.7))-f;float l=dot(d,d);if(l<a){b=a;a=l;j=hs(q+5.3);}else if(l<b)b=l;}}return sqrt(b)-sqrt(a);}
float sp(vec2 l,float n){return abs(fract(length(l)*n-atan(l.y,l.x+1e-5)/6.28318)-.5)*2.;}
float HD(vec2 q){float k=q.y<3.?1.3:1.3*(1.-pow(clamp((q.y-3.)/2.,0.,1.),1.6));return max(abs(q.x)-k,q.y-5.);}
float TW(float z){float k=fract(e/7.),d=3.+k*12.6;return Sm(d+.1,d-.3,z)*Sm(d-6.,d-4.5,z)*Sm(0.,.06,k)*Sm(1.,.93,k);}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));normal=normalize(normal+mat3(viewMatrix)*SU*SK);}')};m.customProgramCacheKey=_=>'mprop2'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,P=g)=>{let o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;P.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref=[.1,1,.1],us=1,vs=1)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z,u*us,v*vs]})},
MG=l=>c.lib.mergeGeometries(l);
({1:_=>{
let BK=X(`float V=length(vViewPosition);vec2 p=w+90.;p.x+=.2*fb(w*vec2(.9,.7)+50.);float j1,j2,a=vo(p*vec2(3.,.8),j1),b=vo(p*vec2(11.,3.4),j2),k=Sm(.02,.3,a),k2=Sm(.01,.16,b),fi=vn(p*vec2(30.,4.)),cl=vn(w*17.+400.);
D=mix(vec3(.05,.045,.045),mix(vec3(.28,.28,.29),vec3(.55,.53,.50),j1*.5+.5*fi),k*(.42+.58*k2));
float mo=Sm(.62,.72,fb(w*vec2(.8,.6)+70.)+.45*exp(-max(0.,lp.y)*1.3)+.2*(cl-.5));D=mix(D,mix(vec3(.05,.08,.015),vec3(.28,.36,.07),cl),mo);
H=mix(.05*k+.014*k2,.04+.03*cl,mo)*Sm(40.,12.,V);E=D*.24;`),
P=(k,z)=>[...Array(21)].map((_,n)=>{let i=n-10,s=sign(i),a=abs(i);return a>7?[s*1.45*k,3-(a-7)*1.1,z]:[s*1.45*k*(1-(1-a/7)**1.6),3+(2.2+k*.4-.4)*(1-a/7),z]}),l=[];
l.push(tb(P(1.04,.12),v=>.17+.03*sin(v*70)+.12*(2*abs(v-.5))**8,14,110,[0,0,1],1.1,13),tb(P(1.06,-.14),v=>.18+.03*sin(v*60)+.14*(2*abs(v-.5))**8,14,110,[0,0,1],1.1,13));
l.push(tb(P(1.17,0).map((q,i)=>[q[0]*(1+.03*sin(i*1.7)),q[1]+.1+.05*cos(i*1.7),.14*cos(i*1.4)]),v=>.10+.02*sin(v*50)+.12*(2*abs(v-.5))**6,10,100,[0,0,1],.7,13));
for(let[s,z,L]of[[-1,.5,1.5],[1,-.4,1.7],[-1,-.7,1.3],[1,.9,1.1]])l.push(tb([[s*1.5,.7,z*.1],[s*1.75,.25,z*.4],[s*(1.7+L*.5),.08,z*.8],[s*(1.7+L),-.12,z*1.3]],v=>.17*(1-v)+.03,10,18,[0,0,1],.8,3));
A(MG(l),BK);
A(mk(1,1,(u,v)=>[(u-.5)*2.9,-.02+5.3*v,-.16]),BM(`float d=HD(lp.xy);if(d>.13)discard;vec3 rd=normalize(lp+og-cameraPosition);float t=6./max(.06,abs(rd.z));vec3 q=lp+rd*t;float tf=rd.y<0.?max(lp.y,0.)/-rd.y:999.;
float x=q.x+.5*sin(q.y*.5+1.),ri=abs(fract(x*.8+.3*fb(vec2(x*.6+30.,q.y*.3+30.)))-.5)*2.;vec3 k=mix(vec3(.012,.035,.045),vec3(.07,.17,.18),Sm(.1,.8,ri)*(.5+.7*vn(vec2(x*9.+90.,q.y*1.2+40.))));
k=mix(k,vec3(.05,.17,.06)*(.6+.7*vn(q.xy*5.+60.)),Sm(.5,.68,fb(q.xy*.8+60.)));vec2 o=(q.xy-vec2(.2,3.1))/vec2(1.5,2.2);k+=vec3(.10,.30,.30)*exp(-dot(o,o)*1.4);
if(tf<t){vec3 f=lp+rd*tf;k=mix(vec3(.02,.075,.035),vec3(.07,.22,.08),fb(f.xz*2.5+60.))*(.7+.5*vn(f.xz*19.+90.))+vec3(.05,.15,.14)*Sm(1.,6.,tf);}
vec2 z=lp.xy*7.+vec2(0.,e*.1),i=floor(z);float s=hs(i+3.);k+=vec3(.5,.9,.85)*step(.80,s)*Sm(.10,.02,length(fract(z)-.5-.5*(vec2(hs(i+7.),hs(i+11.))-.5)))*(.5+.5*sin(e*1.4+s*90.));
k*=.55+.45*Sm(0.,-.35,d);D=k*1.15;diffuseColor.a=1.;`,{transparent:false,depthWrite:true,fog:false}));
let F=new T.Group;F.position.set(1.24,0,.12);F.rotation.y=1.78;g.add(F);
let LM=X(`vec2 q=vec2(lp.x+1.3,lp.y);float px=fwidth(q.y)+.5*fwidth(q.x),d=HD(q);if(d>0.)discard;
#define LN(x,wd) Sm((wd)+px*.7,(wd)-px*.3,abs(x))
float a=abs(q.x),gr=max(LN(d+.09,.013),LN(d+.37,.013));
vec2 b=vec2(d+.23,(fract(q.y/.26)-.5)*.26)/.115;gr=max(gr,Sm(.55,.25,sp(b,1.6))*Sm(1.,.9,length(b)));
vec2 l=q-vec2(0.,1.5),o=l*vec2(1.,.82);float oR=length(o),wh=Sm(.60,.28,sp(o/.66,5.))*Sm(.665,.64,oR)*Sm(.13,.16,oR);gr=max(gr,max(wh,LN(oR-.73,.016)));
float t=q.y-2.5;gr=max(gr,LN(a,.065-.03*t)*step(0.,t)*step(t,1.45));
for(int i=0;i<5;i++){float I=float(i),y0=2.85+.24*I,L=.62-.1*I,yb=y0+.45*a+.25*a*a,yt=y0+.45*L+.25*L*L,m=Sm(L+.01,L-.01,a);gr=max(gr,LN(q.y-yb,.015)*m);gr=max(gr,LN(q.y-yb-.055,.018)*m*step(.25,sin(a*70.+I))*step(.06,a));gr=max(gr,Sm(.055,.040,length(vec2(a-L-.03,q.y-yt-.02))));gr=max(gr,LN(q.y-.13-.095*I-.035*sin(q.x*9.+I*.9),.017)*Sm(.90,.86,a));}
float pl=abs(fract(q.x/.37+.5)-.5)*.37,gn=fb(vec2(q.x*24.+40.+1.5*vn(q*vec2(3.,1.)+20.),q.y*1.7+30.)),se=Sm(.012+px*.5,.003,pl)*(1.-Sm(.80,.70,oR));
D=mix(vec3(.11,.11,.115),vec3(.46,.45,.43),gn*gn*1.5)*(.85+.3*hs(vec2(floor(q.x/.37+.5),3.)));D*=(1.-.78*gr)*(1.-.6*se);H=-.026*gr-.012*se+.005*gn;E=D*.26;
vec2 z=l/vec2(.085,.115);float zr=length(z);vec3 pe=vec3(.80,.90,.84);E+=pe*(.16*wh*exp(-oR*2.4)+.10*exp(-oR*5.));E=mix(E,pe*(.22+.65*Sm(.3,.65,sp(z,5.))),Sm(1.06,.94,zr));`,{roughness:.62});
for(let z of[-.05,.05])A(mk(1,1,(u,v)=>[-2.6*u,5*v,z]),LM,F);
let ED=P(.895,0).map(q=>[q[0]-1.3,q[1]>3?3+(q[1]-3)*.905:q[1],0]);A(tb(ED,.062,8,90,[0,0,1],.5,12),BK,F);
A(MG([.7,2.6].map(y=>new T.BoxGeometry(.7,.09,.15).translate(-.33,y,0))),X('D=vec3(.10,.085,.07)*(.7+.6*vn(lp.xy*40.+60.));E=D*.3;',{metalness:.6,roughness:.45}),F);
let L=new T.PointLight('#7fd8c8',3,5,2);L.position.set(0,2.4,.35);g.add(L)},
2:_=>{
let cy=(x,z)=>.065+.014*sin(x*5+1)*cos(z*4)+.012*sin(z*9+x*3)-.05*B(.9,1.04,max(abs(x),abs(z)));
A(mk(36,36,(u,v)=>{let x=(u-.5)*2.06,z=(.5-v)*2.06;return[x,cy(x,z),z]}),X(`vec2 q=lp.xz+1.03,f=fract(q*3.);float a=step(.5,f.x)+step(.5,f.y),nr=Sm(9.,2.5,length(vViewPosition)),wv=sin(q.x*700.)*sin(q.y*700.);D=a<.5?vec3(.74,.62,.44):a<1.5?vec3(.52,.20,.09):vec3(.34,.065,.025);D*=(.85+.25*fb(q*4.+20.))*(1.+.12*nr*wv);vec2 b=1.03-abs(lp.xz);if(min(b.x,b.y)<.018+.012*vn(q*90.))D*=.7;H=.004*vn(q*7.+30.);SK=.8;E=D*.2;`,{roughness:.95}));
let pr=[[0,0],[.125,0],[.135,.012],[.142,.028],[.15,.036],[.146,.043],[.135,.039],[.128,.031],[0,.033]],tr=A(mk(120,8,(u,v)=>{let k=Math.round(v*8),[R,y]=pr[k],a=u*N;if(k>2&&k<7){R+=.0045*cos(a*32);y+=.003*cos(a*32)}return[R*sin(a),y,R*cos(a),u*32,k]}),X(`float k=w.y,R=length(lp.xz),fi=Sm(7.02,7.1,k),n=fb(lp.xz*60.+90.);D=mix(mix(vec3(.74,.42,.13),vec3(.38,.15,.035),Sm(3.,5.6,k)*.5+.6*(n-.35)),mix(vec3(.80,.27,.02),vec3(1.,.50,.07),n),fi);float x=abs(lp.x),sc=Sm(.0035,.0018,x)*step(.5,k);D=mix(D,vec3(.16,.045,.008),sc);H=-.004*sc+.001*n;E=D*mix(.2,.42,fi)+vec3(1.,.6,.18)*.25*fi*Sm(.012,.004,x)*(1.-sc);`,{roughness:.28}));tr.position.set(0,.078,0);tr.rotation.y=.5;
I(11,new T.BoxGeometry(.014,.012,.014),X('D=vec3(.80,.52,.22);E=D*.25;'),(d,i)=>{let t=r(0,N),R=r(.18,.34);d.position.set(R*sin(t),.085,R*cos(t));d.rotation.y=t});
I(4,new T.IcosahedronGeometry(1,3),X('D=mix(vec3(.24,.21,.19),vec3(.52,.46,.39),fb(lp.xy*3.+lp.z*2.+id*7.+30.));E=D*.18;',{roughness:.6},'transformed*=.88+.22*sin(position.x*2.+id*2.)*cos(position.z*2.5+id);'),(d,i)=>{d.position.set(i&1?.92:-.92,.095,i&2?.92:-.92);d.rotation.y=i*1.7;d.scale.set(r(.10,.13),r(.055,.075),r(.09,.12))});
let R=new T.Group,AW=X('D=vec3(.68,.50,.29)*(.75+.4*vn(vec2(w.x*50.+lp.x*60.,w.y*6.+20.)));E=D*.22;',{roughness:.5});R.position.set(.42,.175,-.45);R.rotation.y=-.35;g.add(R);
A(MG([-.12,.12].map(z=>new T.CylinderGeometry(.1,.1,.02,32).rotateX(PI/2).translate(0,0,z))),AW,R);A(new T.CylinderGeometry(.062,.062,.22,20,1,true).rotateX(PI/2),X('D=vec3(.72,.62,.46)*(.55+.45*abs(sin(w.y*150.+w.x*6.3)));E=D*.2;'),R);
for(let s of[-1,1])A(new T.PlaneGeometry(.2,.2).translate(0,0,s*.1312),X('vec2 l=(w-.5)*2.;float R=length(l);if(R>1.)discard;float gv=Sm(.62,.34,sp(l,5.))*step(R,.94);D=mix(vec3(.72,.53,.30),vec3(.09,.04,.015),gv);D=mix(D,vec3(.40,.25,.12),Sm(.13,.1,R));E=D*.24;',{roughness:.45}),R);
A(tb([[.06,0,.0],[.15,-.09,.05],[.3,-.1,-.06],[.42,-.1,.05],[.5,-.1,-.02]],.0025,5,30),X('D=vec3(.76,.66,.48);E=D*.2;'),R);
let cx=1.17,cz=-.5,CL=X('float k=step(.20,lp.y);D=mix(vec3(.10,.22,.04),mix(vec3(.60,.40,.36),vec3(.78,.70,.58),Sm(.21,.26,lp.y))*(.75+.4*vn(vec2(w.x*60.,w.y*30.))),k);E=D*.26;');
A(MG([tb([[cx,0,cz],[cx+.02,.12,cz],[cx,.225,cz]],.004,6,6,[1,0,0]),new T.SphereGeometry(.032,14,10).translate(cx,.24,cz)]),CL);for(let i of[0,1,2])A(mk(3,3,(u,v)=>{let t=i*2.1+.4,o=(u-.5)*.06*sin(PI*min(1,v*.8+.2)),q=.006+.06*v;return[cx+q*sin(t)+o*cos(t),.10+.01*sin(v*3),cz+q*cos(t)-o*sin(t)]}),CL);
let b=new T.Group,wg=[];g.add(b);A(new T.SphereGeometry(1,14,10).scale(.011,.011,.019),X('float s=step(.5,fract(lp.z*95.+.2));D=mix(vec3(.05,.03,.02),vec3(.80,.46,.06),s);if(lp.z<-.012)D=vec3(.05,.03,.02);E=D*.35;',{roughness:.7}),b);
for(let s of[-1,1]){let q=new T.Group;q.position.y=.009;b.add(q);A(mk(2,2,(u,v)=>[s*.026*v,0,.004+(u-.5)*.018*sin(PI*min(1,v*.8+.15))]),BM('D=vec3(1.,.88,.66);diffuseColor.a=.5;'),q);wg.push([q,s])}
g.k=t=>{let a=t*N/3.5;b.position.set(cx+.15*cos(a),.33+.025*sin(a*3),cz+.15*sin(a));b.rotation.y=PI-a;for(let[q,s]of wg)q.rotation.z=s*(.35+.6*sin(t*70))}},
3:_=>{
let L=[],F=[];for(let s of[-1,1]){let n=0;for(let z=12;z>1.75;z-=.37){let zz=z+(s>0?.16:0),cx=RX(zz)+.45-1.37*B(1.2,3.2,zz),hf=.32+.3*B(3.2,1.7,zz);L.push([cx+s*hf+(n++%2?.075:-.075),zz,0,1])}}
for(let[x,o]of[[0,.12],[.9,.1]]){for(let k of[-1,1])F.push([x+k*o,.055,PI,1.32]);for(let n=1;n<5;n++)F.push([x+(n%2?1:-1)*.09,-.52*n,PI,1.1])}
let n0=L.length;L.push(...F);
I(L.length,new T.PlaneGeometry(.18,.38).rotateX(-PI/2),BM(`float J=floor(id+.5),fr=step(${n0-.5},J),nw=fr*mod(J-${n0}.,6.);vec2 q=(w-.5)*vec2(.18,.38);q.x+=.012*sin(q.y*9.);float a=length((q-vec2(0.,.052))/vec2(.052,.098)),b=length((q-vec2(0.,-.105))/vec2(.040,.045)),d=min(a,b),m=Sm(1.03,.92,d),rm=Sm(1.42,1.1,d)*(1.-m),tr=.75+.25*sin(q.y*190.);
float lt=Sm(-.5,.6,dot(normalize(q+1e-4),vec2(.45,-.85)));D=mix(vec3(.17,.10,.05)*(.8+.4*lt),vec3(.80,.62,.40),rm);diffuseColor.a=m*.62*tr*(.85+.25*fr)+rm*(.18+.34*lt);
float gd=fr*Sm(.17,.02,abs(d-1.02))*(nw<1.5?1.:max(0.,.85-.18*(nw-1.)));D=mix(D,vec3(1.35,.80,.22)*(.9+.1*sin(e*2.)),gd);diffuseColor.a=max(diffuseColor.a,gd*.9);`,{polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),(d,i)=>{let[x,z,a,s]=L[i];d.position.set(x,.014,z);d.rotation.y=a+(i<n0?r(-.09,.09):0);d.scale.setScalar(s)}).renderOrder=1},
4:_=>{
let P=[];for(let z=-4;z<=17;z+=.5)P.push([TX(z),.24+.09*sin(z*1.7),z]);
A(tb(P,.007,6,240),BM('D=vec3(1.,.70,.20)*2.2;diffuseColor.a=TW(lp.z);',{fog:false})).renderOrder=3;
A(tb(P,.06,8,240),BM('float x=abs(w.x-.5);D=vec3(1.,.58,.12);diffuseColor.a=.20*TW(lp.z)*(.85+.15*sin(lp.z*6.-e*5.));',{blending:2,fog:false})).renderOrder=2},
5:_=>{
let lo=(x,z,a,b,y,ph)=>[...Array(25)].map((_,n)=>{let t=n*N/24+ph;return[x+a*sin(t),y+.03*sin(t),z+b*cos(t)]}),
S=(R,i)=>MG([tb([[0,.75,-19.4],[0,.77,-13],[0,.84,-6],[0,.96,-.5]],R,i,60),tb(lo(0,-.1,.42,.4,.96,PI),R,i,50),tb([[.41,.96,-.2],[.46,.93,-.22],[.51,.97,-.2]],R,i,8),tb(lo(.9,-.1,.4,.4,1,PI/2),R,i,50)]),PU='float pu=pow(.5+.5*sin(e*2.-w.y*12.56),8.);';
A(S(.009,6),X(PU+'D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*1.5+vec3(1.,.6,.66)*.7*pu;'));
A(S(.035,8),X(PU+'float fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));D=vec3(0.);E=vec3(1.,.12,.25)*(.8+.4*pu);diffuseColor.a=.45*fa*fa*fa;',{transparent:true,depthWrite:false,side:0,blending:2,roughness:1,envMapIntensity:0}))}
})[p.part||1]();
g.u=t=>{e.value=t;g.k&&g.k(t)};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}