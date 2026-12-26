// golden plains at the rim of the world, unrotated; params: part 1 ground r 5200 m (honey, russet, straw and green fields, teal river, low hills, tree shadow, door light pool, glowing rim 650 m north), 2 orange groves, river-bank trees, far village and rim light curtain, 5 long hedgerows of 900 trees along field edges (parts 1, 2, 5 at the world origin), 3 silver tree trunk with buttress roots, limbs, thumbprint door and its four-pointed star + light, 4 domed crown inner masses + half the leaves, 6 other half of the leaves (parts 3, 4, 6 at the tree foot, [-25,7,490])
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt,exp,hypot,floor,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 nv;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 SU=vec3(.883,.321,-.341);
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;nv=vec3(0.,1.,0.);id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q+'\nwp=transformed;\n#ifdef USE_INSTANCING\nwp=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif\n').replace('#include <project_vertex>','$&\ngl_Position.z=min(gl_Position.z,gl_Position.w*.99999);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'rim3'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(.1,.1,1).cross(t).normalize(),k=R(v);o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z]})},
ht=(x,z)=>{let R=hypot(x,z),d=hypot(x+25,z-490);return .25*B(700,2700,R)*B(-500,300,z)*(70+150*(.5+.5*sin(x*.0023+1.3*sin(z*.0016)+1))**1.5+90*abs(sin(z*.0027+x*.0016+.8*sin(x*.0031))))+8*exp(-d*d/5600)+3*sin(x*.011+1)*cos(z*.013)*B(90,220,d)},
rx=z=>-215+60*sin(z*.0085)+25*sin(z*.021+1),
TR=(n,f)=>{let G=new T.IcosahedronGeometry(1,0);G.attributes.normal.copy(G.attributes.position);I(n,G,X('float n=vn(lp.xy*5.+id*3.+30.),su=Sm(-.1,.9,dot(normalize(lp),SU));D=mix(vec3(.012,.05,.014),vec3(.05,.15,.03),n*.6+.4*Sm(-.6,.8,lp.y));D=mix(D,vec3(.26,.25,.045),.6*su);D*=.55+.45*Sm(-.8,.2,lp.y);E=D*(.08+.35*su);',{},'transformed*=.8+.4*vn(position.xy*2.+position.z+id*3.+20.);'),f)},
PT=(d,x,z,s)=>{d.position.set(x,ht(x,z)+s*.7,z);d.rotation.y=r(0,N);d.scale.set(s,s*r(.9,1.3),s)},
H=(i,k,a,b)=>{let s=sin(i*127.1+k*311.7)*43758.5453;return a+(b-a)*(s-floor(s))},
CL=[];for(let i=0;i<62;i++){let s=min(.985,-.2+1.2*i/60),q=sqrt(1-s*s),a=i*2.39996;CL.push([V3(88*q*sin(a)+H(i,1,-5,5),138+84*s,88*q*cos(a)+H(i,2,-5,5)),H(i,3,23,31)])}
let LI=`float ao=Sm(.70,1.08,length((wp-vec3(0.,138.,0.))/vec3(112.,110.,112.)));
vec3 oo=normalize((wp-vec3(0.,118.,0.))*vec3(1.,.9,1.)),nn=normalize(normalize(nv)*.75+oo*.65);float su=Sm(-.12,.85,dot(nn,SU));
vec3 li=(mix(vec3(.20,.29,.50),vec3(1.6,1.15,.62),su)+vec3(.10,.13,.17)*max(0.,nn.y))*(.32+.68*ao),gr=mix(vec3(.03,.14,.04),vec3(.14,.40,.10),n);`,
LF=()=>I(7000,new T.PlaneGeometry(1,1),BM('vec2 q=(w-.5)*2.;float R=length(q),a=atan(q.y,q.x+1e-5),J=floor(id+.5),lf=.42+.56*pow(abs(cos(a*2.5+J)),.7);if(R>lf)discard;float n=clamp(hs(vec2(J,4.))*.75+.35*(1.-R)+.12*sin(e*2.+J*1.7),0.,1.);'+LI+`
float ph=wp.x*.011+wp.y*.008+wp.z*.004+1.1*(fb(vec2(wp.x*.013+wp.y*.006+60.,wp.z*.013+wp.y*.012+60.))-.5)-e*.09,f=abs(fract(ph)-.5)*2.+.4*(vn(vec2(wp.x*.06+90.,wp.y*.06+wp.z*.03+90.))-.5)+.3*(hs(vec2(J,8.))-.5),wv=Sm(.46,.16,f),tw=pow(.5+.5*sin(e*(2.+1.5*hs(vec2(J,5.)))+J*2.4),4.);
D=mix(gr,mix(vec3(.50,.60,.66),vec3(1.25,1.25,1.15),clamp(.25*n+.85*tw,0.,1.)),wv)*li;D*=1.-.3*Sm(.08,0.,abs(q.x))*Sm(.9,.3,R);`,{transparent:false,depthWrite:true},'nv=mat3(instanceMatrix)*vec3(0.,0.,1.);transformed.xy*=1.+.08*sin(e*1.8+float(gl_InstanceID));'),(d,i)=>{let[C,R]=CL[i%62],o=C.clone().sub(V3(0,112,0)).normalize(),n;for(let k=0;k<6;k++){n=V3(r(-1,1),r(-1,1),r(-1,1)).normalize();if(n.dot(o)>.05)break}d.position.copy(C).addScaledVector(V3(n.x,n.y*.86,n.z),R*r(.94,1.12)+(i%20?0:r(1,6)));let t=d.position.clone().add(n).add(V3(r(-.6,.6),r(-.6,.6),r(-.6,.6)));d.lookAt(t);d.rotateZ(r(0,N));d.scale.setScalar(r(2,4))});
({1:_=>{
A(mk(150,60,(u,v)=>{let R=5200*v**2.4,a=u*N,x=R*sin(a),z=R*cos(a);return[x,ht(x,z),z]}),X(`vec2 q=lp.xz;float ed=5000.-length(q-vec2(0.,4350.));if(ed<0.)discard;
float V=length(vViewPosition),t=fb(q*.0045+60.)*15.+q.y*.004,i=floor(t),f=t-i,fw=min(.5,fwidth(t)),nr=Sm(900.,250.,V);
float t2=fb(q.yx*.0038+140.)*9.+q.x*.006,j=floor(t2),f2=t2-j,fw2=min(.5,fwidth(t2)),z=hs(vec2(i+j*7.,3.)),z2=hs(vec2(i+j*5.,11.));
vec3 k=mix(vec3(.42,.20,.03),vec3(.70,.40,.08),z2);vec3 cr0=z<.32?vec3(.64,.34,.05):z<.56?vec3(.36,.13,.03):z<.80?vec3(.68,.43,.12):vec3(.15,.25,.04);k=mix(k,cr0,.75);
k*=.80+.40*mix(.5,vn(q*.35+90.),nr);k*=.82+.36*fb(q*.022+30.);
float an=z2*3.1,sr=dot(q,vec2(cos(an),sin(an)))*.2;k*=1.+.22*sin(sr*6.28)*Sm(.45,.15,fwidth(sr));
k*=.86+.28*Sm(.3,.8,vn(q*.018+vec2(e*.25,-e*.4)+90.));
k=mix(k,vec3(.13,.13,.04),.22*Sm(.10+fw,.02,f));k=mix(k,vec3(.13,.13,.04),.22*Sm(.06+fw2,.01,min(f2,1.-f2)));k=mix(k,vec3(.78,.52,.20),.12*Sm(.12+fw,.16,f)*Sm(.26+fw,.18,f)*nr);
float gv=Sm(.46,.68,fb(q*.006+50.)+.24*(fb(q*.05+70.)-.5));k=mix(k,vec3(.045,.13,.025)*(.5+1.1*mix(.5,vn(q*.2+90.),nr)),gv);
vec2 s=q-vec2(-25.,490.);float d=length(s);k=mix(k,vec3(.06,.18,.035)*(.6+.8*fb(q*.12+50.)),Sm(170.,70.,d+50.*(vn(q*.03+30.)-.5)));
float dr=abs(q.x-(-215.+60.*sin(q.y*.0085)+25.*sin(q.y*.021+1.)))/1.15,rv=Sm(13.,10.,dr);k=mix(k,vec3(.05,.15,.035),.85*Sm(34.,15.,dr+8.*(vn(q*.08+20.)-.5)));
k=mix(k,mix(vec3(.05,.24,.32),vec3(.30,.55,.68),Sm(.25,.8,fb(vec2(q.x*.05+40.,q.y*.018-e*.15+90.))))*(.75+.25*Sm(12.,5.,dr)),rv);
float gl=rv*Sm(.80,.88,vn(vec2(q.x*.42+60.,q.y*.16-e*.6+90.)))*Sm(.4,.7,vn(q*.03+e*.1+20.));
float rd=abs(q.x-(130.+40.*sin(q.y*.006+2.)));k=mix(k,vec3(.46,.29,.13),.75*Sm(4.5,2.5,rd)*Sm(100.,200.,d));
float al=dot(s,vec2(-.933,.36)),cr=abs(dot(s,vec2(.36,.933))),sh=max(Sm(24.,12.,cr)*Sm(0.,20.,al)*Sm(560.,480.,al),Sm(1.1,.85,length(vec2((al-545.)/235.,cr/112.))+.3*(fb(q*.03+60.)-.5)));k*=mix(vec3(1.),vec3(.36,.44,.66),.85*sh);
k*=1.-.28*Sm(.5,.7,fb(q*.0016+vec2(30.-e*.004,30.)));
k=mix(k,vec3(.10,.20,.30)*(.7+.6*fb(q*.004+50.)),.75*Sm(1500.,3800.,V));
float hz=min(1.,.85*Sm(1800.,5200.,V)+.10*Sm(700.,1700.,V));D=k*(1.-hz);E=k*.10*(1.-hz)+vec3(.62,.50,.40)*hz+vec3(1.,.70,.32)*gl*.7*(1.-sh)+vec3(.392,1.,.658)*.30*exp(-dot((s-vec2(0.,-44.))/vec2(17.,22.),(s-vec2(0.,-44.))/vec2(17.,22.)))*(.9+.1*sin(e*1.6))+vec3(1.,.70,.36)*(1.3*exp(-ed/22.)+.45*exp(-ed/140.))*(.9+.1*sin(e*.7+q.x*.01));`,{roughness:.95}))},
2:_=>{
let C=[];while(C.length<26){let x=r(-650,750),z=r(170,1150);if(hypot(x+25,z-490)>150&&abs(x-rx(z))>70)C.push([x,z,r(25,70)])}
TR(1400,(d,i)=>{let x,z,s=r(3,6);if(i<850)for(let n=0;n<9;n++){let[a,b,R]=C[i%26],t=r(0,N),q=R*sqrt(c.rng());x=a+q*sin(t);z=b+q*cos(t);if(abs(x-rx(z))>22)break}else{z=r(90,1300);x=rx(z)+(i%2?1:-1)*r(19,28);s=r(2.4,4.6)}PT(d,x,z,s)});
I(42,c.lib.mergeGeometries([new T.BoxGeometry(1,.7,1.3).translate(0,.35,0),new T.ConeGeometry(.92,.6,4).rotateY(PI/4).scale(1,1,1.25).translate(0,1,0)]),X('bool R=lp.y>.695;D=R?mix(vec3(.14,.20,.27),vec3(.25,.25,.25),hs(vec2(id,2.))):vec3(.62,.42,.21)*(.8+.3*hs(vec2(id,5.)));if(!R&&hs(floor(vec2(lp.x+lp.z,lp.y)*5.)+id)>.7)D=vec3(.10,.05,.03);E=D*.15;'),(d,i)=>{let s=i%2?1:-1,x=165+s*r(9,38),z=505+i*3+r(-3,3),q=r(7,10);d.position.set(x,ht(x,z)-.5,z);d.rotation.y=r(-.25,.25);d.scale.set(q,q*r(.8,1.15),q)});
A(mk(96,2,(u,v)=>{let a=(u-.5)*.84;return[5000*sin(a),-30+150*v,4350-5000*cos(a)]}),BM('float y=w.y*150.-30.,n=fb(vec2(w.x*60.+20.,w.y*2.-e*.05+20.));D=mix(vec3(1.,.90,.68),vec3(1.,.50,.36),Sm(0.,70.,y));diffuseColor.a=(.9*exp(-abs(y)/7.)+.5*exp(-max(0.,y)/35.)*(.5+n))*Sm(0.,.12,w.y)*Sm(1.,.7,w.y)*Sm(0.,.12,w.x)*Sm(1.,.88,w.x);',{blending:2,fog:false}))},
5:_=>{
let fr=x=>x-floor(x),hs=(x,y)=>{let a=fr(x*.1031),b=fr(y*.1031),d=a*(b+33.33)+b*(a+33.33)+a*(a+33.33);return fr((a+b+2*d)*(a+d))},vn=(x,y)=>{let i=floor(x),j=floor(y),f=x-i,k=y-j;f*=f*(3-2*f);k*=k*(3-2*k);let a=hs(i,j),b=hs(i,j+1);a+=(hs(i+1,j)-a)*f;b+=(hs(i+1,j+1)-b)*f;return a+(b-a)*k},
F=(x,z)=>{let a=x*.0045+60,b=z*.0045+60;return 15*(vn(a,b)*.5+vn(a*2.1+7,b*2.1+7)*.3+vn(a*4.3+3,b*4.3+3)*.2)+z*.004},P=[];
for(let n=0;n<120&&P.length<900;n++){let x=r(-800,700),z=r(150,1200),K=round(F(x,z));for(let k=0;k<64&&P.length<900;k++){let f=F(x,z),a=(F(x+2,z)-f)/2,b=(F(x,z+2)-f)/2,q=hypot(a,b)+1e-5,t=max(-12,min(12,(K-f)/q));a/=q;b/=q;x+=a*t;z+=b*t;if(k>5){if(hypot(x+25,z-490)>150&&abs(x-rx(z))>30&&abs(t)<8&&z>60)P.push([x+r(-1.2,1.2),z+r(-1.2,1.2)]);x-=b*6.5;z+=a*6.5}}}
TR(P.length,(d,i)=>PT(d,...P[i],r(2.2,4.4)))},
3:_=>{
let RR=(y,a)=>13.5-.033*y+7*exp(-y/20)+(.5-.5*cos(6*a+.5*sin(2*a)))**4*(40+14*sin(a*2+1))*exp(-max(0,y+4)/9)+.9*abs(sin(a*17+.6*sin(y*.07)))+.5*sin(a*41+y*.03),
BK=X(`float a=w.x*6.28318,y=wp.y,n=vn(vec2(w.x*150.+9.,y*.05+20.)),m=fb(vec2(w.x*46.+9.,y*.13+20.));vec3 wn=(vec4(normalize(vNormal)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;float su=Sm(-.05,.8,dot(wn,SU)),dd=length(wp-vec3(0.,5.,-21.));
D=mix(vec3(.10,.125,.155),vec3(.50,.52,.53),clamp(.25+.6*n+.5*(m-.5),0.,1.));D*=1.-.55*Sm(.35,.12,n);D=mix(D,mix(vec3(.03,.10,.03),vec3(.11,.27,.07),m),.8*Sm(26.,2.,y+22.*(m-.4))*Sm(.2,.7,m+.3*wn.y));D*=1.-.55*Sm(85.,125.,y);D*=1.-.45*Sm(44.,26.,dd);
E=D*mix(vec3(.14,.20,.34),vec3(1.,.66,.36)*.6,su)+vec3(.392,1.,.658)*D*.6*exp(-dd/9.);`);
A(mk(132,44,(u,v)=>{let y=140*v**2.2-5,a=u*N,R=RR(y,a);return[R*sin(a),y,R*cos(a)]}),BK);
let L=[];for(let i=0;i<15;i++){let a=i*2.4+.4,y=r(84,122),R=r(62,84),s=sin(a),k=cos(a);L.push(tb([[s*6,y-8,k*6],[s*R*.35,y+9,k*R*.35],[s*R*.7,y+22,k*R*.7],[s*R,y+42,k*R]],v=>4.6*(1-v)+.9,7,9))}
A(c.lib.mergeGeometries(L),BK);
let Z=-20.9;
A(mk(1,1,(u,v)=>[(.5-u)*4,.2+v*7,Z]),BM(`vec2 q=vec2((w.x-.5)*4.,w.y*7.);float hw=q.y<3.?1.3:1.3*(1.-pow(clamp((q.y-3.)/2.,0.,1.),1.6)),d=abs(q.x)-hw,o=exp(-abs(d)*7.)*Sm(5.5,4.9,q.y)+exp(-abs(length(q-vec2(0.,5.))-.02)*7.)*.5;
vec3 k=vec3(.16,.19,.20)*(.6+.8*vn(vec2(q.x*9.+20.,q.y*.8)));vec2 l=(q-vec2(0.,1.5))*vec2(5.,3.);float R=length(l),s=abs(fract(R*5.-atan(l.y,l.x+1e-5)/6.28318)-.5)*2.;float pu=.8+.2*sin(e*1.6);
k=mix(k,vec3(.65,.85,.80)*(.4+1.2*Sm(.35,.7,s))*pu,Sm(1.,.9,R));D=k+vec3(.62,1.,.80)*2.*o*pu;diffuseColor.a=max(o,Sm(.03,-.03,d)*step(q.y,5.));`));
A(new T.PlaneGeometry(1,1),BM(`vec2 q=(w-.5)*2.,a=abs(q);float R=length(q),pu=.9+.1*sin(e*1.6);
float ry=exp(-a.x*58.)*exp(-a.y*3.4)+exp(-a.y*58.)*exp(-a.x*3.8);
float k=1.8*exp(-R*R*420.)+.24*exp(-R*7.)+.85*ry;D=mix(vec3(.392,1.,.658),vec3(1.),Sm(.4,1.3,k))*3.;diffuseColor.a=min(1.,k*pu)*Sm(1.,.6,R);`,{blending:2,fog:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-2000},`transformed=${BB}*85.+vec3(1.7,17.,-54.);`)).renderOrder=4;
I(150,new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=vec3(.75,1.,.92);diffuseColor.a=.7*Sm(1.,.1,R)*(.5+.5*sin(e*1.3+id*2.));',{blending:2,fog:false},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))-e*.012);transformed=${BB}*(.35+.5*hs(vec2(a,2.)))+vec3((hs(vec2(a,3.))-.5)*36.+2.*sin(e*.3+a),1.+38.*k,-22.-34.*hs(vec2(a,4.)));}`),()=>{});
let l=new T.PointLight('#a8ffd4',600,70,2);l.position.set(0,5,Z-7);g.add(l)},
4:_=>{
I(62,new T.SphereGeometry(1,14,9),BM('float n=vn(lp.xy*16.+lp.z*7.+id*5.+60.)*.6+.4*vn(lp.zy*31.+90.);'+LI+'D=gr*li*.32;',{transparent:false,depthWrite:true},'transformed*=.84+.34*vn(position.xy*2.4+position.z*1.7+float(gl_InstanceID)*7.+20.);nv=position;'),(d,i)=>{d.position.copy(CL[i][0]);d.scale.set(CL[i][1],CL[i][1]*.86,CL[i][1])});LF()},
6:LF
})[p.part||1]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}