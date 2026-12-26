// the closed amber zip high over the sky city, unrotated, hero-local coordinates (hero's feet at 0,0,0 facing -Z); params: o [x,y,z] = hero-local point the entity sits at; part 1 two rows of interlocking 2 m amber teeth with thread windings and thumbprints curving up and away to -Z, tape, halo, sparks + light; 2 hairline chink with rain beads (o about [-0.3,1.27,-2.9]); 3 scarlet kite with ribbon tail pinched in the teeth (o [2,2.9,-2.5]); 4 rose thread linking kite, Tamsin at (2.5,0.5,-1.5), Wend at (-1.5,0,0) and the hero; 5 north wind frost coil 6-40 m below; 6 forty pearl towers with bridges, falls and cloud, base 181 m below
export function build(T,p,c){let g=new T.Group,G0=new T.Group,{sin,cos,max,min,abs,PI,sqrt}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a);
g.add(G0);if(p.o)G0.position.set(...p.o.map(v=>-v));
let h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float st(vec2 p){float R=length(p),a=atan(p.y,p.x+1e-5),k=mod(a+.5236,1.0472)-.5236,d=R*abs(sin(k)),x=R*cos(k);return max(Sm(.07,.025,d)*Sm(.48,.42,R),Sm(.06,.02,abs(x-.24-d*.8))*Sm(.16,.12,d));}
vec3 WP(float v){float f=v*12.5+e*.1,R=23.-9.*v;return vec3(R*sin(f),-40.+33.5*v+.7*sin(f*2.+e*.3),-R*cos(f));}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'zip1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
CA='vec3 cA=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cU=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,P=G0)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;P.add(o);return o},
I=(n,G,m,f,P=G0)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;P.add(o);return o},
tb=(a,R,i,n,ref=[.1,1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>v.isVector3?v:V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z]})},
MG=l=>c.lib.mergeGeometries(l),Q=new T.PlaneGeometry(1,1),
Z=new T.CatmullRomCurve3([[-.3,-.5,-2],[-.3,1.4,-3],[-.3,3,-4.6],[-.28,4.6,-7.5],[-.2,6.8,-13],[0,10.2,-24],[2,16.4,-45],[8,30,-90],[28,57,-180],[75,99,-320],[135,138,-450]].map(a=>V3(...a)));Z.arcLengthDivisions=1200;
let Le=Z.getLength(),fr=s=>{let u=min(1,max(0,s/Le)),o=Z.getPointAt(u),t=Z.getTangentAt(u).normalize(),S=V3().crossVectors(t,V3(0,1,0)).normalize(),n=V3().crossVectors(S,t);return{o,t,S,n}},
sc=s=>1+min(2.5,max(0,s-6)/55);
[0,
_=>{
let sh=new T.Shape([[.98,-.94],[.98,.94],[.34,.94],[.34,.66],[-.22,.33],[-.22,-.33],[.34,-.66],[.34,-.94]].map(a=>new T.Vector2(...a))),
G=new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelThickness:.06,bevelSize:.035,bevelSegments:3}).translate(0,0,-.15),Ms=[];
for(let s=0;s<Le-5;s+=2*sc(s)){let k=sc(s);for(let q of[1,-1]){let f=fr(q>0?s:s+k);Ms.push(new T.Matrix4().makeBasis(f.S.multiplyScalar(q),f.t.multiplyScalar(q),f.n).scale(V3(k,k,k)).setPosition(f.o))}}
let o=I(Ms.length,G,X(`float J=floor(id+.5),fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));vec2 q=lp.xy;float fw=fwidth(q.y)+1e-5,y=q.y+.05*sin(q.x*4.+J*2.)+.04*q.x;
float s1=vn(vec2(q.x*1.5+J*7.+20.,y*24.+40.)),s2=mix(.5,vn(vec2(q.x*3.+J*3.+20.,y*110.+150.)),Sm(.014,.004,fw)),s3=mix(.5,.5+.5*sin(y*800.+7.*s1),Sm(.0038,.0012,fw)),th=.42*s1+.36*s2+.22*s3;
vec2 u=(q-vec2(.4,0.))*vec2(1.12,1.);float R=length(u)/.3,s=abs(fract(R*5.-atan(u.y,u.x+1e-5)/6.28318)-.5)*2.,ri=mix(.5,Sm(.28,.62,s),Sm(.14,.05,fwidth(R))),in1=Sm(1.05,.98,R)*Sm(.1,.18,lp.z);
float co=exp(-1.5*dot((q-vec2(.36,0.))*vec2(1.4,.85),(q-vec2(.36,0.))*vec2(1.4,.85)));
vec3 k=mix(vec3(.50,.085,.008),vec3(1.,.34,.035),clamp(th*.75+.42*co,0.,1.));k*=.5+.85*th;k+=vec3(1.,.56,.17)*co*co*.5*(.9+.1*sin(e*.9+J*.7));
k*=mix(1.,mix(.22,1.4,ri),in1);k*=.45+.55*Sm(.13,.2,abs(lp.z));k+=vec3(1.,.5,.12)*.45*pow(1.-fa,3.);
D=k*.3;E=k*1.25*(.93+.07*sin(e*.9));`,{roughness:.28}));Ms.forEach((m,i)=>o.setMatrixAt(i,m));
A(mk(2,200,(u,v)=>{let s=Le*v*v,f=fr(s),k=sc(s);f.o.addScaledVector(f.S,(u-.5)*12*k).addScaledVector(f.n,-.34*k);return[f.o.x,f.o.y,f.o.z]}),BM(`float x=(w.x-.5)*12.,a=abs(x),s=w.y*w.y*${Le.toFixed(1)},pu=.86+.14*sin(e*.9),fw=fwidth(x);
float tp=Sm(2.15,1.75,a+.5*(vn(vec2(s*1.7+30.,x>0.?3.:9.))-.5)),wv=mix(.5,.5+.5*sin(x*70.+2.*sin(s*9.)),Sm(.06,.02,fw))*.5+.5*vn(vec2(x*9.+60.,s*1.2)),ha=.60*exp(-a*a/4.)+.30*exp(-a*a/15.);
vec3 k=mix(vec3(.80,.20,.025),vec3(1.,.42,.07),exp(-a*a/5.));k=mix(k,vec3(.95,.30,.04)*(.35+.9*wv),tp*Sm(.9,1.1,a));k=mix(k,vec3(1.,.66,.26)*1.3,Sm(1.,.6,a));
D=k*pu;diffuseColor.a=min(1.,max(.8*tp,ha*pu))*Sm(6.,3.8,a)*Sm(-.3,1.6,s)*Sm(${Le.toFixed(1)},${(Le-110).toFixed(1)},s);`,{fog:false})).renderOrder=-1;
I(80,Q,BM('float R=length(w-.5)*2.;D=vec3(1.3,.68,.2);diffuseColor.a=.9*Sm(1.,.1,R);',{fog:false},`{${CA}float a=float(gl_InstanceID),k=fract(e*(.05+.05*hs(vec2(a,1.)))+hs(vec2(a,2.)));transformed=(cA*position.x+cU*position.y)*(.018+.03*hs(vec2(a,3.)))*Sm(0.,.15,k)*Sm(1.,.7,k)/instanceMatrix[0][0]+vec3((hs(vec2(a,4.))-.5)*1.5+.2*sin(e*.7+a),-k*1.8,k*1.6);}`),(d,i)=>{let f=fr(1+i*.28);d.position.copy(f.o).addScaledVector(f.S,r(-1.4,1.4)).addScaledVector(f.n,.35)});
let l=new T.PointLight('#ffae48',26,16,2);l.position.set(-.2,2.4,-1.8);G0.add(l)},
_=>{
let f=fr(2),F=new T.Group;F.applyMatrix4(new T.Matrix4().makeBasis(f.S,f.t,f.n).setPosition(f.o));G0.add(F);
let XL=y=>abs(y)<.35?-.28:-.28+(abs(y)-.35)*1.8667;
A(mk(1,1,(u,v)=>[u-.55,(v-.5)*1.3,.29]),BM(`vec2 q=vec2(w.x-.55,(w.y-.5)*1.3);float ay=abs(q.y),x0=ay<.35?-.28:-.28+(ay-.35)*1.8667,rx=(q.x-x0)*(ay<.35?1.:.47),d=abs(rx),tp=sqrt(max(0.,1.-ay*ay/.25)),W=.012*tp,aa=fwidth(q.x)*.6,sl=Sm(W+aa,W-aa*.5,d)*step(.02,tp);
vec3 k=q.y>.04?mix(vec3(.035,.045,.06),vec3(.10,.12,.15),fb(vec2(rx*30.+e*.05+20.,q.y*9.+20.))):vec3(.006,.008,.012)+vec3(.12,.15,.19)*Sm(.62,.9,vn(vec2(rx*160.+30.,q.y*70.+60.)))*(.7+.3*sin(e*1.5+q.y*30.));
vec2 z=vec2(abs(rx),q.y-.04);if((abs(z.x-.0052)<.0015&&z.y>0.&&z.y<.017)||(z.x<.0085&&abs(z.y-.018)<.002))k=vec3(.26,.27,.29);
float sh=.6*Sm(.075,0.,d-W)*Sm(0.,.4,tp);D=mix(vec3(.13,.025,.004),k,sl);diffuseColor.a=max(sl,sh);`,{fog:false}),F).renderOrder=2;
I(22,new T.SphereGeometry(1,12,8),X('float fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));D=vec3(.45,.6,.7);E=vec3(.6,.8,.95)*(.12+.8*pow(1.-fa,3.))+vec3(1.4,1.2,.9)*Sm(.7,.85,vn(lp.xy*2.2+30.+id))*(.6+.4*sin(e*2.+id*3.));diffuseColor.a=.85;',{transparent:true,roughness:.05}),(d,i)=>{let y=r(-.48,.48),s=r(.005,.015);d.position.set(XL(y)+(i%2?1:-1)*r(.012,.024),y,.3);d.scale.set(s,s*r(1.1,1.7),s)},F)},
_=>{
let K=V3(2,2.9,-2.5),U=V3(.16,.94,.3),R=V3(.97,-.14,-.2),n=R.clone().cross(U),kp=(a,b,o=0)=>K.clone().addScaledVector(R,.44*a).addScaledVector(U,.6*b).addScaledVector(n,o),
SW='{float k=1.-clamp(length(position-vec3(2.,2.9,-2.5))-.75,0.,1.);transformed.x+=k*.02*sin(e*7.+position.y*3.);transformed.z+=k*.025*sin(e*9.+position.y*6.+position.x*4.);}',
WD=X('D=vec3(.78,.58,.34)*(.75+.4*vn(vec2(w.x*9.,w.y*40.)));E=D*.3;',{},SW),
ms=(G,m)=>{A(G,m).castShadow=true};
ms(mk(14,14,(u,v)=>kp(u-v,u+v-1,-.08*sin(u*PI)*sin(v*PI)).toArray()),X(`float a=min(abs(w.x-w.y),abs(w.x+w.y-1.)),nr=Sm(12.,4.,length(vViewPosition));vec2 b=min(w,1.-w);float ed=Sm(.03,.022,min(b.x,b.y)),n=fb(w*7.+20.);D=vec3(.75,.02,.012)*(1.-.5*ed);
E=vec3(1.,.055,.02)*(.42+.5*n)*(1.+.2*nr*sin(w.x*500.)*sin(w.y*500.))*(1.-.65*ed)*(1.-.6*Sm(.022,.006,a))+vec3(1.,.3,.05)*.35*Sm(.75,0.,length(w-vec2(.32,.55)));`,{roughness:.7},SW));
ms(MG([tb([kp(0,-1.03),kp(0,0,.03),kp(0,1.03)],.012,7,6,[1,0,0]),tb([kp(-1.03,0),kp(0,0,.03),kp(1.03,0)],.012,7,6),tb([kp(0,1),kp(1,0),kp(0,-1),kp(-1,0),kp(0,1)].flatMap((a,i,l)=>i<4?[a,a.clone().lerp(l[i+1],.5)]:[a]),.005,5,48,[.1,.1,1])]),WD);
let J=fr(5),P1=J.o.clone().addScaledVector(J.S,.72).addScaledVector(J.n,.27),P2=J.o.clone().addScaledVector(J.S,.7).addScaledVector(J.n,-.1),b0=kp(0,-1),TK=new T.CatmullRomCurve3([b0,b0.clone().lerp(P1,.35).add(V3(.1,.14,0)),b0.clone().lerp(P1,.7).add(V3(-.05,-.06,0)),P1,P2]),
RB=X('D=vec3(.95,.92,.86)*(.8+.25*vn(w*vec2(6.,30.)));E=D*vec3(1.,.78,.5)*.32;',{roughness:.8},'{float k=sin(3.14159*clamp((-2.75-position.z)/2.35,0.,1.));transformed.y+=k*.08*sin(e*9.+position.z*6.);transformed.x+=k*.07*sin(e*7.3+position.z*5.);}'),l=[];
for(let q of[0,1.6])l.push(mk(1,60,(u,v)=>{let o=TK.getPoint(v),a=v*8+q,W=(u-.5)*(.05-.015*v);return[o.x+W*cos(a),o.y+W*sin(a),o.z]}));
for(let i=1;i<9;i++){let o=TK.getPoint(i/9.6);for(let s of[-1,1])l.push(mk(8,5,(u,v)=>{let H=v*PI,a=u*N;return[o.x+s*.06+.065*cos(H),o.y+s*.02+.032*sin(H)*sin(a),o.z+.014*sin(H)*cos(a)]}));l.push(mk(1,4,(u,v)=>[o.x+(u-.5)*.03+.04*v,o.y-.14*v,o.z+.05*v]))}
ms(MG(l),RB)},
_=>{
let lo=(x,y,z,a,b,tl)=>tb([...Array(25)].map((_,n)=>[x+a*sin(n*N/24),y+tl*sin(n*N/24+1),z+b*cos(n*N/24)]),1,6,40),S=k=>{let R=k?.034:.008,q=(a,n)=>tb(a,R,k?8:6,n),L=(x,y,z,a,b,t)=>tb([...Array(25)].map((_,n)=>[x+a*sin(n*N/24),y+t*sin(n*N/24+1),z+b*cos(n*N/24)]),R,k?8:6,48);
return MG([q([[2,2.9,-2.47],[2.2,2.3,-2.2],[2.5,1.52,-1.88]],30),q([[2.5,1.46,-1.95],[2.64,1.34,-1.8],[2.7,1.26,-1.5]],12),L(2.5,1.25,-1.5,.21,.17,.015),q([[2.3,1.25,-1.44],[1.3,.98,-.2],[.5,.84,.46],[-.45,.86,.5],[-1.26,1.07,.12]],60),L(-1.5,1.08,.02,.255,.215,.02),q([[-1.27,1.07,-.1],[-.75,.92,-.3],[-.26,.99,-.12]],20),L(0,1,.02,.3,.225,.015)])},PU='float pu=pow(.5+.5*sin(e*2.4-w.y*6.28318),8.);';
A(S(0),X(PU+'D=vec3(.8,.2,.28);E=vec3(1.,.15,.27)*1.9+vec3(1.,.6,.66)*1.3*pu;')).castShadow=true;
A(S(1),X(PU+'float fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));D=vec3(0.);E=vec3(1.,.12,.25)*(1.+.6*pu);diffuseColor.a=.6*fa*fa*fa;',{transparent:true,depthWrite:false,side:0,blending:2,roughness:1,envMapIntensity:0}))},
_=>{
let FR='vec3 F=normalize(WP(v+.002)-P),Rn=normalize(cross(F,vec3(0.,1.,0.))),Un=cross(Rn,F);';
A(MG([0,1,2,3,4].map(k=>mk(4,220,(u,v)=>[u-.5,v,k]))),BM(`float x=abs(w.x-.5)*2.,K=floor(id+.5)*13.,a=vn(vec2(w.x*9.+K,w.y*26.-e*.5+50.)),b=vn(vec2(w.x*20.+K,w.y*44.-e+190.)),d=vn(vec2(w.x*40.+K,w.y*90.-e*1.9+340.)),n=.45*a+.33*b+.22*d;
float de=Sm(.3,.72,n),fy=Sm(1.,.25,x+.95*(.6*b+.4*d-.35)),su=Sm(.45,.95,w.y)*Sm(.2,.7,a);
D=mix(vec3(.078,.347,.807),vec3(.738,.887,1.),de);D=mix(D,vec3(1.,.56,.2)*1.15,.65*su*de);
vec2 q=vec2(w.x*5.,w.y*560.),o=floor(q);q=fract(q)-.5;float z=hs(o+7.+K),s=st(q*1.05)*step(.8,z)*pow(.5+.5*sin(e*2.2+z*300.),4.);D+=vec3(1.,.93,.82)*.9*s;
diffuseColor.a=min(.92,mix(.05,.75,pow(de,1.35))*fy+.7*s*fy)*Sm(0.,.14,w.y)*Sm(1.,.9,w.y);`,{},`{id=position.z;float v=position.y,tp=Sm(-.02,.2,v)*Sm(1.03,.85,v);vec3 P=WP(v);${FR}float ph=id*1.2566+v*20.+e*.35,rd=(1.7+.7*sin(id*2.+v*17.+e*.2))*(.35+.65*tp),th=ph+1.57+.7*sin(v*9.+id);P+=rd*(cos(ph)*Un+sin(ph)*Rn);transformed=P+(cos(th)*Un+sin(th)*Rn)*position.x*(1.75+.75*sin(id*2.4+v*21.))*tp;lp=transformed;}`)).renderOrder=2;
I(360,Q,BM('vec2 q=w-.5;float s=st(q);if(s<.02)discard;D=mix(vec3(.55,.80,1.),vec3(1.5,1.05,.6),hs(vec2(floor(id+.5),2.)));diffuseColor.a=s*.9;',{fog:false},`{${CA}float a=float(gl_InstanceID),v=pow(hs(vec2(a,1.)),.6),k=fract(e*(.05+.04*hs(vec2(a,2.)))+hs(vec2(a,3.))),R=e*(.5+hs(vec2(a,8.)))+a,z=.06+.16*pow(hs(vec2(a,4.)),1.6);vec3 P=WP(v)+(vec3(hs(vec2(a,5.))+hs(vec2(a,9.)),hs(vec2(a,6.))+hs(vec2(a,10.)),hs(vec2(a,7.))+hs(vec2(a,11.)))-1.)*4.5+vec3(0.,k*4.,0.);float C=cos(R),S=sin(R);transformed=P+(cA*(position.x*C-position.y*S)+cU*(position.x*S+position.y*C))*z*Sm(0.,.1,k)*Sm(1.,.8,k);}`)).renderOrder=3},
_=>{
let Y0=-181,L=[],pr=[[1.9,0],[1.5,.03],[1.05,.07],[.9,.12],[.85,.5],[.8,.74],[1.04,.76],[1.04,.785],[.72,.79],[.72,.86],[.88,.87],[.85,.9],[.7,.935],[.42,.965],[.08,.985],[.02,1]];
for(let i=0;i<40;i++){let s=i%2?1:-1,z=-78-6.3*i+r(-7,7),H=i%7==3?120:r(38,98);L.push([s*((z<-250?14:36)+c.rng()**1.3*92),z,H,H*.052+1.6])}
I(40,mk(18,15,(u,v)=>{let[R,y]=pr[Math.round(v*15)],a=u*N;return[R*sin(a),y,R*cos(a)]}),X(`float J=floor(id+.5),y=lp.y,ym=y*og.y,n=fb(vec2(w.x*14.+J*5.,ym*.12+20.)),fl=.5+.5*cos(w.x*75.4);
D=mix(vec3(.55,.58,.76),vec3(.96,.90,.86),.35+.4*fl+.25*n);E=D*.10;
if(y>.12&&y<.73){vec2 q=vec2(fract(w.x*6.),fract(ym/8.));float a=abs(q.x-.5)*2.,t=q.y-.62,m=Sm(.36,.28,length(vec2(a,max(0.,t)*3.)))*step(.16,q.y);D*=1.-.25*Sm(.55,.4,a)*(1.-m);E+=vec3(1.,.5,.12)*m*(.55+.6*hs(vec2(floor(w.x*6.)+J*7.,floor(ym/8.))));}
if(y>.868){vec3 k=hs(vec2(J,3.))<.5?vec3(.85,.34,.42):vec3(.28,.52,.85);D=k*(.75+.3*fl);E=k*.26;}
if(y>.755&&y<.79)E+=vec3(1.,.6,.25)*.12;float b=Sm(.13,.03,y+.05*(n-.5));D=mix(D,vec3(.86,.82,.88),b);`,{roughness:.45},'og=vec3(instanceMatrix[0][0],instanceMatrix[1][1],0.);'),(d,i)=>{let[x,z,H,R]=L[i];d.position.set(x,Y0,z);d.scale.set(R,H,R)});
let B=[],F=[];for(let i=0;i<36;i+=2)for(let j of[0,1]){if((i/2+j)%2)continue;let a=L[i+j],b=L[i+j+2],y=Y0+min(a[2],b[2])*.62;B.push(tb([[a[0],y,a[1]],[(a[0]+b[0])/2,y+7,(a[1]+b[1])/2],[b[0],y,b[1]]],.45,5,14))}
A(MG(B),X('D=vec3(.9,.6,.25);E=vec3(1.,.52,.14)*(.7+.25*sin(w.y*40.-e*1.5));'));
for(let i=1;i<40;i+=3){let[x,z,H,R]=L[i],y=Y0+H*.76,W=r(1.6,3),dr=min(H*.6,r(30,55)),n=F.length;F.push(mk(2,10,(u,v)=>{let q=1-v;return[x+(u-.5)*W*(1+1.6*q)+R*.4,y-dr*q,z+R*.95+3*sqrt(q),u+2*n,q]}))}
A(MG(F),BM('float n=floor(w.x*.5),u=clamp(w.x-2.*n,0.,1.),s=.6*vn(vec2(u*7.+n*9.,w.y*9.-e*1.3+190.))+.4*vn(vec2(u*17.+n*5.,w.y*22.-e*2.4+290.));D=mix(vec3(.62,.72,.86),vec3(1.,.95,.88),s);diffuseColor.a=(.3+.7*s)*Sm(1.,.4,abs(u-.5)*2.+.4*(s-.5))*Sm(1.,.45,w.y);')).renderOrder=1;
let C=[];for(let i=0;i<40;i++){let[x,z,H,R]=L[i];C.push([x+r(-8,8),Y0+r(2,9),z+R*2+3,r(34,62)])}for(let i=0;i<34;i++)C.push([r(-190,190),Y0+r(-12,4),r(-370,-90),r(60,110)]);C.sort((a,b)=>a[2]-b[2]);
I(C.length,Q,BM('vec2 q=(w-.5)*2.;float J=floor(id+.5),n=fb(q*1.9+J*5.+30.+vec2(e*.01,0.)),l=Sm(-.7,.9,q.x*.6+q.y*.75+(n-.5)*1.7);D=mix(vec3(.33,.38,.64),vec3(1.,.74,.52),l);diffuseColor.a=.82*Sm(.95,.4,length(q)+.95*(n-.5))*Sm(1.,.8,length(q));',{},`{${CA}transformed=cA*position.x+cU*position.y*.5;}`),(d,i)=>{let[x,y,z,s]=C[i];d.position.set(x,y,z);d.scale.setScalar(s)})}
][p.part||1]();
let y0=G0.position.y;g.u=t=>{e.value=t;if(p.part==4)G0.position.y=y0+.035*sin(t*.9)};return g}export function update(o,t){o.u&&o.u(t)}