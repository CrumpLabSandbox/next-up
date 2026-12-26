// the remembered afternoon, unrotated, origin at the hero's feet on the road, low sun in the southwest, 7 s day-skip cycle; params: part 1 ground r 500 m with dusty pebbled rutted road (centre x = RX(z)), 12 m green hill at (4,66), painted joined cool shadow; 2 backlit grass tufts in honey, olive and russet drifts, zone 0 near, 1 mid field south, 2 north round the door; 3 clover, blue flowers and pollen; 4 amber to clear blue sky dome with gilded cloud banks plus film grain, vignette and skip scratch overlay; 5 forty-five hazy distant trees south, southeast and southwest with a gap behind the hill
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,exp,hypot}=Math,N=2*PI,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
RX=z=>-6*B(10,38,z)+10*B(34,70,z),TX=z=>RX(z)+2.05+.35*sin(z*1.1)+.5*exp(-max(z,-2)*.25),
HT=(x,z)=>{let R=hypot(x,z);return 12*exp(-((x-4)**2*.8+(z-66)**2)/650)*B(8,32,z)+B(2,14,abs(x-RX(z)))*B(8,30,R)*(.35*sin(x*.13+1)*cos(z*.11)+.25*sin(x*.05+z*.07))+B(110,400,R)*(6+7*sin(x*.013+1)*cos(z*.011+2))},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 og;varying float id;float H=0.;float SK=0.;vec3 NB=vec3(0.);
const vec3 SU=vec3(-.461,.2505,.852);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float OL(vec2 p){return Sm(.56,.64,fb(p*.19+60.));}
float RU(vec2 p){return Sm(.62,.69,fb(p*.21+130.));}
float RX(float z){return -6.*Sm(10.,38.,z)+10.*Sm(34.,70.,z);}
float TX(float z){return RX(z)+2.05+.35*sin(z*1.1)+.5*exp(-max(z,-2.)*.25);}
float TW(float z){float k=fract(e/7.),d=3.+k*12.6;return Sm(d+.1,d-.3,z)*Sm(d-6.,d-4.5,z)*Sm(0.,.06,k)*Sm(1.,.93,k);}
`,
X=(f,o,q='',pv='',m=c.pbr('#fff',{side:2,roughness:.9,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q+'\nwp=transformed;\n#ifdef USE_INSTANCING\nwp=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif\n').replace('#include <project_vertex>','$&\n'+pv);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));if(NB.y>0.)normal=normalize(mat3(viewMatrix)*NB);else normal=normalize(normal+mat3(viewMatrix)*SU*SK);}')};m.customProgramCacheKey=_=>'gday3'+f+q+pv;return m},
BM=(f,o,q,pv)=>X(f,0,q,pv,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
A=(G,m,s=false)=>{let o=new T.Mesh(G,m);o.receiveShadow=s;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o};
({1:_=>{
let wa=t=>500*(.15*t+.85*t*t*t);
A(mk(110,110,(u,v)=>{let x=wa(2*u-1),z=-wa(2*v-1);return[x,HT(x,z),z]}),X(`vec2 q=lp.xz;float V=length(vViewPosition),a=abs(q.x-RX(q.y)),n1=fb(q*1.7+40.),nr=Sm(30.,8.,V),rn=Sm(25.,10.,V),pn=Sm(16.,5.,V),fi=mix(.5,vn(q*41.),nr),n2=fb(q*.23+70.),st=mix(.5,vn(q*vec2(7.,2.6)+90.),Sm(70.,20.,V));
float rd=Sm(1.66,1.36,a+.5*(n1-.5)),ac=a+.08*(vn(q*11.+20.)-.5)*rn,ce=Sm(.38,.16,a+.3*(vn(q*3.1+9.)-.5)),rz=(ac-.78)/.19,ru=exp(-rz*rz);rd*=1.-.85*ce;
vec3 du=mix(vec3(.34,.24,.14),vec3(.54,.40,.25),n1*.7+.3*fi)*(1.-.26*ru);
float ex=Sm(.07,0.,abs(abs(ac-.78)-.21))*rn;du*=1.-.5*ex*vn(q*47.+9.);
vec2 u=q*28.,o=floor(u);float pr=.14+.16*hs(o+77.),pd=length(fract(u)-.5-.38*(vec2(hs(o+9.),hs(o+31.))-.5)),ps=step(.80,hs(o+200.))*pn,pb=ps*Sm(pr,pr*.7,pd);
du*=1.-.4*ps*Sm(pr*1.7,pr,pd);du=mix(du,mix(vec3(.22,.165,.12),vec3(.58,.47,.34),hs(o+5.)),pb);
float hh=exp(-((q.x-4.)*(q.x-4.)*.8+(q.y-66.)*(q.y-66.))/650.),hg=Sm(.10,.38,hh+.12*(n2-.5)),ol=OL(q),rs=RU(q);
vec3 gr=mix(vec3(.16,.10,.025),vec3(.42,.27,.08),clamp(.6*n2+.5*st-.05,0.,1.));gr=mix(gr,vec3(.17,.20,.055)*(.55+.9*st),.8*ol);gr=mix(gr,vec3(.32,.13,.035)*(.55+.9*st),.75*rs);
float sf=mix(.5,fb(q*vec2(1.1,3.4)+40.),Sm(170.,50.,V));gr*=mix(1.,.40+1.2*sf,Sm(8.,14.,a)*(1.-hg));
float hd=fb(q*vec2(.10,.13)+20.);vec3 hc=mix(vec3(.075,.11,.025),vec3(.22,.25,.06),clamp(.7*n2+.3*st,0.,1.));hc=mix(hc,vec3(.42,.28,.08)*(.7+.5*n2),.8*Sm(.48,.66,hd));hc*=mix(vec3(1.),vec3(.46,.64,.74),.85*Sm(-3.,10.,q.x-4.));gr=mix(gr,hc,hg);
gr*=mix(.62,1.,Sm(12.,45.,V));gr=mix(gr,vec3(.10,.11,.03)*(.5+fi),.7*ce*rn);
D=mix(gr,du,rd);
float sh=0.;vec2 sd=vec2(.476,-.8795),sc=vec2(.8795,.476);for(int i=0;i<2;i++){vec2 k=q-vec2(.9*float(i),0.);float al=dot(k,sd),cr=abs(dot(k,sc));sh=max(sh,Sm(.40,.26,cr)*Sm(-.12,.12,al)*Sm(7.4,5.4,al));sh=max(sh,.8*exp(-dot(k,k)/.12));}
vec2 lk=q-vec2(.45,0.);sh=max(sh,Sm(.46,.38,abs(dot(lk,sc)))*Sm(.42,.24,abs(dot(lk,sd)-3.2)));
vec2 t=q-vec2(0.,-19.7);sh=max(sh,.7*exp(-dot(t,t)/.1));D*=mix(vec3(1.),vec3(.30,.34,.46),sh);
H=(-.035*ru*rd+.012*fi*rd+.02*n1)*nr+.007*pb-.008*ex*fi;SK=.4;
float gz=1.-min(1.,abs(dot(normalize(vNormal),normalize(vViewPosition))));
E=D*.10+vec3(1.,.527,.145)*.42*hg*pow(gz,3.)*Sm(-1.,13.,4.-q.x)+vec3(1.,.60,.14)*.28*exp(-abs(q.x-TX(q.y))*2.5)*TW(q.y);`,{roughness:.97}),true)},
2:_=>{
let Z=p.zone||0,P=[],U=[],Q=[];
for(let i=0;i<6;i++){let t=i*1.05+r(-.4,.4),R=r(.02,.17),x=R*cos(t*2.3),z=R*sin(t*2.3),H=r(.6,1),l=r(.08,.36),W=r(.010,.017),s=sin(t),k=cos(t);
[[-1,0],[1,0],[1,.55],[-1,0],[1,.55],[-1,.55],[-1,.55],[1,.55],[0,1]].forEach(([o,v])=>{let d=l*v*v;P.push(x+s*d+k*o*W,H*v*(1-.12*v),z+k*d-s*o*W);U.push(o*.5+.5,v);Q.push(0,1,0)})}
let G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(Q,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));
let[z0,z1,w1]=[[-8,16,12],[16,54,34],[-32,-8,14]][Z];
I(1600,G,X(`float z=hs(vec2(floor(id+.5),3.)),y=clamp(w.y,0.,1.),V=length(vViewPosition),hl=Sm(1.2,3.5,wp.y);D=mix(vec3(.07,.05,.015),mix(vec3(.36,.20,.045),vec3(.58,.36,.10),z),Sm(0.,.75,y));D=mix(D,vec3(.20,.24,.06)*(.3+.9*y),.9*max(OL(wp.xz),.8*hl));D=mix(D,vec3(.38,.15,.04)*(.3+.9*y),.85*RU(wp.xz)*(1.-hl));
float vs=Sm(.35,.95,dot(normalize(wp+og-cameraPosition),SU));E=D*(.05+.14*y*y)+vec3(1.,.62,.22)*.35*pow(y,5.)*vs*(1.-.85*hl)*Sm(80.,15.,V)+vec3(1.,.60,.14)*exp(-abs(wp.x-TX(wp.z))*3.2)*TW(wp.z)*.75*(1.-.5*y);NB=normalize(vec3(0.,1.,0.)+SU);`,{roughness:.85},'{float k=uv.y*uv.y;vec2 b=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);transformed.x+=k*(.10*sin(e*1.3+b.x*.4+b.y*.3)+.03*sin(e*3.1+b.x*2.));transformed.z+=k*.05*sin(e*1.1+b.y*.5);}'),(d,i)=>{let x=0,z=0,a=0,hf=1;
for(let n=0;n<20;n++){z=r(z0,z1);let s=c.rng()<.5?-1:1;hf=1;if(i%14==0){a=r(0,.24);hf=.24}else{a=1.42+r(0,.25)+w1*c.rng()**1.25;hf=.5+.5*B(1.4,3,a)}x=RX(z)+s*a;let q=hypot(x+4,z-5);if(q<1.55||hypot(x,z+20)<2.3||HT(x,z)>4)continue;hf*=.26+.74*B(1.5,4.5,q);break}
if(abs(x-TX(z))<.6)hf*=.7;let k=Z==1?r(1.7,2.6):r(.85,1.35);d.position.set(x,HT(x,z)-.02,z);d.rotation.y=r(0,N);d.scale.set(k,hf*r(.42,.68)*(Z==1?1.15:1),k)})},
3:_=>{
let MG=l=>c.lib.mergeGeometries(l.map(G=>G.index?G.toNonIndexed():G)),st=H=>mk(1,1,(u,v)=>[(u-.5)*.006,H*v,0]),
at=(d,i)=>{let x,z;if(i%5==0){let t=r(0,N),R=r(1.45,2.1);x=-4+R*sin(t);z=5+R*cos(t)}else{z=r(-14,18);x=RX(z)+(c.rng()<.5?-1:1)*(1.4+(i%3?r(0,1.1):r(0,8)))}let s=r(.8,1.5);d.position.set(x,HT(x,z),z);d.rotation.y=r(0,N);d.scale.setScalar(s)},
SW='transformed.x+=position.y*position.y*.35*sin(e*1.4+id);';
I(420,MG([st(.26),new T.IcosahedronGeometry(.024,0).translate(0,.27,0),...[0,1,2].map(i=>mk(1,1,(u,v)=>{let t=i*2.1,o=(u-.5)*.045,R=.004+.045*v;return[R*sin(t)+o*cos(t),.13+.008*v,R*cos(t)-o*sin(t)]}))]),X('float k=step(.243,lp.y);D=mix(vec3(.07,.15,.03),mix(vec3(.46,.31,.26),vec3(.62,.55,.44),Sm(.255,.285,lp.y)),k)*(.8+.3*hs(floor(lp.xy*260.)+id));E=D*.10;NB=normalize(vec3(0.,1.,0.)+SU);',{},SW),at);
I(230,MG([st(.3),...[0,1,2,3,4].map(i=>mk(1,1,(u,v)=>{let t=i*N/5,o=(u-.5)*.026*(.5+v),R=.003+.028*v;return[R*sin(t)+o*cos(t),.3+.012*v,R*cos(t)-o*sin(t)]}))]),X('float k=step(.298,lp.y),R=length(lp.xz);D=mix(vec3(.07,.15,.03),mix(vec3(.80,.55,.10),vec3(.12,.22,.70),Sm(.006,.010,R)),k);E=D*.2;NB=normalize(vec3(0.,1.,0.)+SU);',{},SW),at);
I(340,new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=vec3(1.,.66,.26);diffuseColor.a=.45*Sm(1.,.1,R)*(.5+.5*sin(e*1.2+id*2.));',{blending:2,fog:false},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))+e*.008);transformed=${BB}*(.012+.03*pow(hs(vec2(a,2.)),3.))+vec3((hs(vec2(a,3.))-.5)*20.+.5*sin(e*.3+a),.1+4.5*hs(vec2(a,5.))+.2*sin(e*.5+a*2.),-8.+28.*k);}`))},
4:_=>{
A(new T.SphereGeometry(3000,48,24),BM(`vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(-d.x,d.z)*57.2958,s=max(0.,dot(d,SU));
vec3 k=mix(vec3(.62,.30,.11),vec3(.86,.44,.15),Sm(-3.,1.,el));k=mix(k,vec3(.86,.50,.27),Sm(2.,6.,el));k=mix(k,vec3(.56,.55,.50),Sm(5.,9.,el));k=mix(k,vec3(.25,.45,.61),Sm(8.,14.,el));k=mix(k,vec3(.11,.27,.50),Sm(20.,55.,el));
k+=vec3(1.,.62,.26)*(.15*pow(s,14.)+.45*pow(s,260.));
vec4 C[8]=vec4[8](vec4(-33.,9.6,24.,1.5),vec4(5.,7.6,19.,.8),vec4(-7.,13.6,23.,1.3),vec4(37.,9.8,21.,1.1),vec4(58.,18.5,28.,1.9),vec4(-62.,18.,30.,2.2),vec4(152.,13.,42.,2.),vec4(-132.,11.,46.,1.8));
for(int i=0;i<8;i++){vec4 b=C[i];float I=float(i),da=mod(az-b.x+180.,360.)-180.,x=da/b.z,y=(el-b.y)/b.w;if(abs(x)>1.||abs(y)>2.)continue;
float n=fb(vec2(da*.17+I*17.+e*.004+60.,el*.8+I*7.+30.)),m=fb(vec2(da*.55+I*9.+90.,el*2.8+40.)),tp=sqrt(1.-x*x)*(.30+1.5*n)+.9*(m-.5),bt=-.75+.9*(m-.5)+.5*(n-.5);
float ci=Sm(0.,.55,tp-y)*Sm(bt-.2,bt+.35,y)*Sm(1.,.45,abs(x)+.5*(m-.5));
float su=.30+.70*pow(s,5.),lo=Sm(bt+1.1,bt+.1,y),ed=Sm(.6,.1,ci);vec3 q=mix(vec3(.34,.265,.30),vec3(.52,.42,.41),Sm(-.2,1.,y)*(.5+.6*m));q=mix(q,vec3(1.,.474,.130)*1.05,clamp((lo+.5*ed)*su,0.,1.));k=mix(k,q,.8*ci);}
k+=vec3(1.,.745,.352)*1.6*Sm(.9990,.9996,s);
vec2 u=normalize(d.xz+1e-5);for(int i=0;i<2;i++){float I=float(i),t=(2.6-1.2*I)*(.35+.8*fb(u*(5.+3.*I)+I*13.+30.));k=mix(mix(vec3(.64,.35,.17),vec3(.48,.27,.13),I),k,Sm(-.05,.05,el-t));}
D=k+(hs(gl_FragCoord.xy)-.5)*.008;diffuseColor.a=1.;`,{fog:false},'','gl_Position.z=gl_Position.w*.9999999;')).renderOrder=-10;
A(new T.PlaneGeometry(1,1),BM(`float tq=mod(floor(e*12.),97.),n=hs(floor(gl_FragCoord.xy*.6)+tq*vec2(17.,31.)),k=fract(e/7.),v=.26*Sm(.42,.92,length((w-.5)*vec2(1.25,1.1))),a=.07*abs(n-.5),sc=Sm(.955,.965,k)*Sm(.0024,.0006,abs(w.x-.5-.33*sin(tq*9.)+.002*sin(w.y*30.)))*step(.3,vn(vec2(w.y*9.,tq)));
D=mix(vec3(.10,.05,.02),vec3(1.,.82,.55),step(.5,n));D=mix(D,vec3(.07,.03,.015),v/(v+a+.001));D=mix(D,vec3(1.,.86,.6),sc);diffuseColor.a=max(a+v,sc*.55);`,{fog:false,depthTest:false},'','gl_Position=vec4(uv*2.-1.,0.,1.);')).renderOrder=999},
5:_=>{
let ic=(R,x,y,z,n)=>new T.IcosahedronGeometry(R,n).translate(x,y,z),CZ=[-73,-57,-42,-31,-21,20,32,45,62],
G=c.lib.mergeGeometries([ic(.38,0,.6,0,1),ic(.25,.25,.46,.05,0),new T.CylinderGeometry(.03,.05,.36,5,1,true).toNonIndexed().translate(0,.17,0)]);
I(45,G,BM(`float V=length(wp+og-cameraPosition),n=vn(lp.xy*11.+id*5.+30.),l=Sm(-.05,.45,lp.y-.5-lp.x*.7);
D=mix(vec3(.144,.102,.034)*(.7+.6*n),vec3(.584,.323,.133),min(.85,.8*Sm(130.,420.,V)+.3*Sm(.35,0.,lp.y)))+vec3(1.,.527,.145)*.13*l;`,{transparent:false,depthWrite:true,fog:false},'transformed*=.88+.28*vn(position.xy*5.+position.z*4.+float(gl_InstanceID)*7.+20.);'),(d,i)=>{let j=i%9,a=(CZ[j]+r(-5,5))/57.3,R=175+(j*.382%1)*170+r(-5,30),x=-R*sin(a),z=R*cos(a),s=r(6,11),k=s*r(1,1.35);d.position.set(x,HT(x,z)-.4,z);d.scale.set(k,s,k)})}
})[p.part||1]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}