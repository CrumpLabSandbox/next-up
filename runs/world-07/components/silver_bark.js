// crisp silver tree set for the root hollow, unrotated, origin at the hero's feet, door to the south (+Z), tree axis at local (0,23); deep plated bark shader with moss and lichen; params: part 1 trunk and limbs with two tall pointed see-through arches beside the door (x 3.3 and -4.05, y 1.9-7.4), 3 carved pointed door 5x2.6 m at x -0.5 with five-turn thumbprint whorl, lock, tree and five winds + soft light, 4 ferns, bracket fungi, mushrooms and moss cushions on bark, 6 two buttress roots, 7 arch frames with leafy branches
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,exp,hypot,sign,tan,atan}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;float H=0.;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float vo(vec2 p,out float j){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;j=0.;for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),q=i+o,d=o+.15+.7*vec2(hs(q),hs(q+19.7))-f;float l=dot(d,d);if(l<a){b=a;a=l;j=hs(q+5.3);}else if(l<b)b=l;}}return sqrt(b)-sqrt(a);}
vec3 rb(float t){vec3 K[5]=vec3[5](vec3(1.,.068,.03),vec3(1.,.323,.009),vec3(.006,.456,.102),vec3(.005,.392,.578),vec3(.144,.034,.871));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(.4,1.,t-float(i)));}
float sp(vec2 l,float n){return abs(fract(length(l)*n-atan(l.y,l.x+1e-5)/6.28318)-.5)*2.;}
float gw(vec2 p,float cx,float hw){float x=abs(p.x-cx),k=p.y<4.6?hw:hw*(1.-pow(clamp((p.y-4.6)/2.8,0.,1.),1.7));return max(max(x-k,1.9+.4*pow(min(1.,x/hw),3.)-p.y),p.y-7.4);}
float win(vec3 q){vec3 o=vec3(-1.,3.4,-6.5);vec2 s=(o+(q-o)*7.8/(q.z+6.5)).xy;return min(gw(s,3.3,1.3),gw(s,-4.05,1.25));}
const vec3 AM=vec3(.31,.27,.31),GL=vec3(.392,1.,.658);
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.85,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'sbark1'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref=[.1,1,.1],us=1,vs=1)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),k=R(v);o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z,u*us,v*vs]})},
MG=l=>c.lib.mergeGeometries(l),
BK=tu=>X(`float V=length(vViewPosition),fw=max(fwidth(w.x),fwidth(w.y)*.5);${tu?'if(lp.z>.8&&win(lp)<0.)discard;':''}
vec2 p=w+90.;p.x+=.22*fb(vec2(w.x*.9+50.,w.y*.7+50.))+.05*vn(w*vec2(6.,3.)+90.);
float j1,j2,a=vo(p*vec2(3.,.7),j1),b=vo(p*vec2(11.,3.4),j2),n1=Sm(.16,.05,fw),n2=Sm(.045,.014,fw),n3=Sm(.024,.010,fw);
float k=mix(.6,Sm(.02,.30,a),n1),k2=mix(.7,Sm(.01,.16,b),n2),fi=mix(.5,vn(p*vec2(30.,4.)),n3),mm=fb(w*vec2(.8,.55)+70.);
D=mix(vec3(.026,.030,.038),mix(vec3(.24,.26,.29),vec3(.50,.52,.53),j1*.5+.5*fi),k*(.42+.58*k2));D*=.82+.36*mix(.5,j2,n2);
float li=Sm(.62,.70,vn(w*3.1+130.)*.6+.4*vn(w*13.+108.))*k;D=mix(D,vec3(.38,.46,.30),.45*li);
vec3 wn=(vec4(normalize(vNormal)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;
float cl=vn(w*17.+400.),cf=mix(.5,vn(w*43.+300.),Sm(.03,.012,fw)),mo=Sm(.60,.66,mm+.28*wn.y+.22*exp(-max(0.,lp.y)/1.8)+.10*(1.-k)+.18*(cl-.5));
D=mix(D,mix(vec3(.014,.055,.012),vec3(.18,.36,.05),cl*.45+.55*cf),mo);
H=mix(.055*k+.014*k2+.005*fi,.05+.028*cl+.010*cf,mo)*Sm(45.,14.,V);rg=mix(.60,.97,mo);
vec3 R=rb(w.x*.09+w.y*.13+.35*vn(w*.5+20.)-e*.03);
E=D*AM*(.5+.5*k)+(D*R*1.7+R*.018)*mo*exp(-max(0.,lp.y)/7.)+D*GL*.55*exp(-length(lp-vec3(-.5,1.5,.8))/1.3);D*=1.-.5*Sm(80.,125.,lp.y);`),
RR=(y,d)=>{let a=d+PI,s=abs(d),x=-21.7*tan(max(-1,min(1,d)))+.5,
R=13.5-.033*y+7*exp(-max(0,y)/20)+(.5-.5*cos(6*a+.5*sin(2*a)))**4*(40+14*sin(a*2+1))*exp(-max(0,y+3)/9)*B(.55,1,s)+.5*abs(sin(a*17+.6*sin(y*.07)))+.25*sin(a*41+y*.03),
k=B(.5,.3,s)*B(15,6,y);return k?R+((21.7+(.13*sin(d*70+.3*sin(y*.8))+.08*sin(d*150))*B(1.4,2.3,abs(x)))/cos(d)-R)*k:R},
KR=[-1,1].map(i=>new T.CatmullRomCurve3([[7.7,9.6,5],[7,7,1.4],[6.6,5.1,-1.5],[6.9,3.9,-5],[8.2,2.5,-10],[10.5,1.2,-16],[14,.1,-23]].map(([x,y,z])=>V3(i*(x+(i<0?.15*sin(z):0)),y,z)))),
rp=(i,u,v)=>{let K=KR[i<0?0:1],o=K.getPoint(v),t=K.getTangent(v),l=hypot(t.x,t.z),a=u*N,q=cos(a),sa=sin(a),W=(2.6*(1-v)+.6)*(1.12-.55*max(0,q))+.2*(1-v*.7)*(abs(sin(u*40+2*sin(v*9)+i))-.5)+.2*(1-v*.6)*sin(u*17+v*13+i),s=sign(sa)*abs(sa)**.8*W,y=q>0?(o.y+.15*sin(v*30+i*2)+.1*sin(v*71))*q**.7:3*q;return[o.x+s*t.z/l,y,o.z-s*t.x/l]};
({1:_=>{
A(mk(180,72,(u,v)=>{let t=2*u-1,d=PI*(.13*t+.87*t**3),y=-4+140*v**2.6,R=RR(y,d);return[-R*sin(d),y,23-R*cos(d),d*21,y]}),BK(1));
let L=[];for(let i=0;i<15;i++){let a=i*2.4+.4,y=r(83,121),R=r(62,84),s=sin(a),k=cos(a);L.push(tb([[s*6,y-8,23+k*6],[s*R*.35,y+9,23+k*R*.35],[s*R*.7,y+22,23+k*R*.7],[s*R,y+42,23+k*R]],v=>4.6*(1-v)+.9,7,9,[.1,.1,1],20,80))}A(MG(L),BK())},
6:_=>{A(MG([-1,1].map(i=>mk(60,110,(u,v)=>[...rp(i,u,v),u*12+20*i+30,v*30]))),BK(1))},
3:_=>{
A(mk(30,48,(u,v)=>{let x=(u-.5)*3.1,y=-.15+5.4*v,l=x*x+(y-1.5)**2;return[x-.5,y,1.1-.12*exp(-l/.09)]}),X(`vec2 q=vec2(lp.x+.5,lp.y);float px=fwidth(q.y)+.5*fwidth(q.x);float hw=q.y<3.?1.3:1.3*(1.-pow(clamp((q.y-3.)/2.,0.,1.),1.6)),d=max(abs(q.x)-hw,q.y-5.),pu=.88+.12*sin(e*2.4);if(d>.14)discard;
#define LN(x,wd) Sm((wd)+px*.7,(wd)-px*.3,abs(x))
float a=abs(q.x),gr=max(LN(d+.09,.013),LN(d+.37,.013));
vec2 b=vec2(d+.23,(fract(q.y/.26)-.5)*.26)/.115;gr=max(gr,Sm(.55,.25,sp(b,1.6))*Sm(1.,.9,length(b)));
vec2 l=q-vec2(0.,1.5),o=l*vec2(1.,.82);float R=length(l),oR=length(o),wh=Sm(.60,.28,sp(o/.66,5.))*Sm(.665,.64,oR)*Sm(.13,.16,oR);
gr=max(gr,max(wh,LN(oR-.73,.016)));
float t=q.y-2.5;gr=max(gr,LN(a,.065-.03*t)*step(0.,t)*step(t,1.45));
for(int i=0;i<5;i++){float I=float(i),y0=2.85+.24*I,L=.62-.1*I,yb=y0+.45*a+.25*a*a,yt=y0+.45*L+.25*L*L,m=Sm(L+.01,L-.01,a);gr=max(gr,LN(q.y-yb,.015)*m);gr=max(gr,LN(q.y-yb-.055,.018)*m*step(.25,sin(a*70.+I))*step(.06,a));gr=max(gr,Sm(.055,.040,length(vec2(a-L-.03,q.y-yt-.02))));}
vec2 s2=(q-vec2(0.,4.22))/.13;gr=max(gr,Sm(.55,.25,sp(s2,1.8))*Sm(1.,.9,length(s2)));
vec3 cg=vec3(0.);for(int i=0;i<5;i++){float I=float(i),m=LN(q.y-.13-.095*I-.035*sin(q.x*9.+I*.9),.017)*Sm(.90,.86,a);gr=max(gr,m);cg+=rb(I*.2+.02)*m;}
float pl=abs(fract(q.x/.37+.5)-.5)*.37,gn=fb(vec2(q.x*24.+40.+1.5*vn(q*vec2(3.,1.)+20.),q.y*1.7+30.)),se=Sm(.012+px*.5,.003,pl)*(1.-Sm(.80,.70,oR));
D=mix(vec3(.085,.085,.09),vec3(.40,.39,.36),gn*gn*1.5)*(.85+.3*hs(vec2(floor(q.x/.37+.5),3.)));D*=(1.-.80*gr)*(1.-.6*se);D+=vec3(.06,.055,.045)*Sm(.40,.36,abs(d+.23)*2.5)*(1.-gr);
H=-.026*gr-.012*se+.005*gn;rg=mix(.55,.85,gr);
E=D*AM+GL*pu*(.42*wh*exp(-oR*1.4)+.05*gr*exp(-R*.6))+cg*.35*pu+vec3(.55,1.,.76)*.85*exp(-abs(d)*42.)*pu;
vec2 z=l/vec2(.085,.115);float zr=length(z);D*=1.-.5*Sm(.35,0.,abs(zr-1.25));E=mix(E,mix(GL*.10,vec3(.70,1.,.85)*1.5,Sm(.3,.65,sp(z,5.)))*pu,Sm(1.06,.94,zr));`,{roughness:.6}));
let P=[];for(let i=-10;i<=10;i++){let s=sign(i),a=abs(i);P.push(a>7?[s*1.45-.5,3-(a-7)*1.1,1.12]:[s*1.45*(1-(1-a/7)**1.6)-.5,3+2.2*(1-a/7),1.12])}
A(MG([tb(P,v=>.13+.03*sin(v*70),12,90,[0,0,1],.9,12),tb(P.map((q,i)=>[(q[0]+.5)*(1.09+.05*sin(i*1.7))-.5,q[1]+.08+.05*cos(i*1.7),1.06+.09*cos(i*1.7)]),v=>.055+.012*sin(v*50),8,90,[0,0,1],.5,12)]),BK());
let L=new T.PointLight('#a8ffd4',2.6,9,1.8);L.position.set(-.5,1.7,.1);g.add(L);g.k=t=>{L.intensity=2.6*(.88+.12*sin(t*2.4))}},
7:_=>{
let l=[],bs=[];for(let[cx,hw]of[[3.3,1.3],[-4.05,1.25]]){let P=[];for(let i=-14;i<=14;i++){let s=sign(i),a=abs(i)/14;P.push(a>.5?[cx+s*hw,4.6-(a-.5)*4.6,1.1]:[cx+s*hw*(1-(1-2*a)**1.7),4.6+2.8*(1-2*a),1.1])}
P.push([cx+hw*.5,1.95,1.1],[cx,1.85,1.1],[cx-hw*.5,1.95,1.1],[cx-hw,2.3,1.1]);
l.push(tb(P,v=>.17+.035*sin(v*60+cx),12,120,[0,0,1],1.1,15),tb(P.map((q,i)=>[cx+(q[0]-cx)*(1.08+.06*sin(i*1.3)),q[1]+.08*cos(i*1.1),1.02+.13*cos(i*1.3)]),v=>.075+.02*sin(v*40),8,120,[0,0,1],.5,15))}
bs=[[[4.7,2.6,1.3],[4.1,3.2,1.6],[3.2,3.55,1.8],[2.1,4.4,1.7]],[[3.7,3.4,1.7],[3.9,4.2,1.9],[4.3,5.0,1.9]],[[-2.7,2.6,1.3],[-3.3,3.0,1.6],[-4.2,3.1,1.8],[-5.3,3.8,1.7]],[[-5.4,5,1.3],[-4.7,5.65,1.6],[-3.8,5.5,1.9],[-2.8,6.1,1.7]]];
for(let b of bs)l.push(tb(b,v=>.055*(1-v)+.016,7,22,[0,0,1],.35,3));
A(MG(l),BK());
let Ks=bs.map(b=>new T.CatmullRomCurve3(b.map(a=>V3(...a))));
I(130,mk(2,4,(u,v)=>{let W=.05*sin(PI*min(1,v*.95+.04)),x=2*u-1;return[x*W,.012*abs(x)+.02*sin(v*PI),v*.17]}),X('float a=abs(w.x-.5),z=hs(vec2(floor(id+.5),2.));D=mix(vec3(.55,.62,.62),vec3(.10,.26,.07),step(.45,z))*(1.-.4*Sm(.08,0.,a))*(1.-.25*Sm(.3,.5,abs(fract(w.y*8.-a*3.)-.5)));E=D*AM*1.2+D*vec3(1.,.55,.2)*.35;',{metalness:.2,roughness:.4},'transformed.y+=uv.y*.02*sin(e*2.+id);'),(d,i)=>{let v=r(.12,1);d.position.copy(Ks[i%4].getPoint(v)).add(V3(r(-.03,.03),r(-.03,.03),r(-.05,.05)));d.rotation.set(r(-1,1.2),r(0,N),r(-.6,.6));d.scale.setScalar(r(.7,1.35))})},
4:_=>{
let Y=V3(0,1,0),wz=(x,y)=>{let d=-atan(x/21.7);return 23-RR(y,d)*cos(d)},ok=(x,y)=>!(abs(x+.5)<1.75&&y<5.6)&&!(y>1.6&&y<7.6&&(abs(x-3.3)<1.45||abs(x+4.05)<1.4)),
rs=()=>{let i=c.rng()<.5?-1:1,v=r(.2,.72),u=i*r(.15,1.45)/N;if(u<0)u+=1;let a=V3(...rp(i,u,v)),n=V3(...rp(i,u+.004,v)).sub(a).cross(V3(...rp(i,u,v+.004)).sub(a)).normalize();if(n.dot(V3(-i*.5,1,-.2))<0)n.negate();return{p:a,n}},
site=()=>{let q=c.rng();if(q<.36)for(;;){let x=r(-6.2,6.2),y=.08+6*c.rng()**1.6;if(ok(x,y))return{p:V3(x,y,wz(x,y)),n:V3(0,0,-1)}}
if(q<.52){let s=r(-1,1);return{p:V3((c.rng()<.5?3.3:-4.05)+s*1.2,2+.35*abs(s)**3,1.04),n:V3(0,.9,-.45).normalize()}}return rs()},
put=(d,o,up,s)=>{d.position.copy(o.p);d.quaternion.setFromUnitVectors(Y,o.n.clone().addScaledVector(Y,up).normalize()).multiply(new T.Quaternion().setFromAxisAngle(Y,r(0,N)));d.scale.setScalar(s)},
F=MG([...Array(8)].map((_,i)=>{let t=i*N/8+r(-.25,.25),l=r(.7,1.05),q=r(.45,.8);return mk(1,6,(u,v)=>{let R=.04+l*v,o=(u-.5)*.36*sin(PI*min(1,v*.86+.14));return[R*sin(t)+o*cos(t),q*v*(1.7-v),R*cos(t)-o*sin(t)]})}));
I(100,F,X('float a=abs(w.x-.5)*2.;if(fwidth(w.y)<.06&&a>.13&&abs(fract(w.y*13.-a*1.4)-.5)>.34)discard;D=mix(vec3(.014,.09,.02),vec3(.17,.46,.08),clamp(w.y*.8+.4*(hs(vec2(id,3.))-.3),0.,1.))*(1.-.35*Sm(.13,0.,a));E=D*AM*(.8+w.y)+D*vec3(1.,.6,.2)*.2*w.y;',{roughness:.55},'transformed.x+=uv.y*uv.y*.05*sin(e*1.3+id*1.7+position.x*3.);'),d=>put(d,site(),.7,r(.12,.34)));
I(66,new T.SphereGeometry(1,8,5),X('float R=length(lp.xz),b=.5+.5*sin(R*19.+3.*vn(lp.xz*4.+30.));D=lp.y>-.1?mix(mix(vec3(.62,.36,.14),vec3(.26,.10,.04),b),vec3(.86,.74,.52),Sm(.78,.97,R)):vec3(.72,.62,.46)*(.7+.3*sin(atan(lp.x,lp.z)*50.));E=D*AM;',{roughness:.6}),(d,i)=>{if(i%3==0)d.userData.o=site();let o=d.userData.o,s=r(.07,.17)*(1-.15*(i%3));d.position.copy(o.p).add(V3((i%3-1)*.05,.085*(i%3),0));d.rotation.set(r(-.12,.12),r(0,N),r(-.12,.12));d.scale.set(s,s*.26,s*.9)});
I(50,new T.LatheGeometry([[0,0],[.016,0],[.011,.075],[.03,.08],[.056,.074],[.05,.1],[.028,.122],[0,.13]].map(a=>new T.Vector2(...a)),10),X('float k=Sm(.071,.077,lp.y),z=hs(vec2(floor(id+.5),6.));vec2 u=vec2(w.x*9.,lp.y*70.);vec2 f=fract(u)-.5;float sp1=step(.55,hs(floor(u)+id))*Sm(.34,.24,length(f))*k;vec3 cp=z<.5?vec3(.78,.25,.05):vec3(.62,.70,.66);D=mix(vec3(.72,.64,.50),mix(cp,cp*.6,Sm(.08,.13,lp.y)*.4),k);D=mix(D,vec3(.92,.84,.66),sp1*.9);E=D*AM+cp*k*.16*(.8+.2*sin(e*1.1+id*2.));',{roughness:.45}),(d,i)=>{if(i<20){let x=(i%2?1:-1)*r(2.9,4.3);put(d,{p:V3(x,.01,r(-3.6,.6)),n:Y.clone()},0,r(.8,2))}else put(d,site(),1.6,r(.5,1.3))});
I(60,new T.SphereGeometry(1,9,5,0,N,0,PI/2),X('float n=vn(lp.xz*17.+id*5.+30.)*.5+.5*vn(lp.xy*41.+60.);D=mix(vec3(.015,.065,.014),vec3(.20,.40,.06),n*(.4+.7*lp.y));H=.01*n;E=D*AM+D*rb(id*.13-e*.03)*1.2;',{roughness:1},'transformed*=.85+.35*vn(position.xz*3.+id*7.+20.);'),d=>{let s=r(.08,.26);put(d,site(),.3,s);d.scale.set(s,s*r(.35,.6),s*r(.7,1.1))})}
})[p.part||1]();
g.u=t=>{e.value=t;g.k&&g.k(t)};return g}export function update(o,t){o.u&&o.u(t)}