// coiled mountains of the unwound coast at night, unrotated, origin on the axis at sea level; params: kind 0 black glass 320 m with thin tapering fire veins and shell facets, 1 hammered verdigris copper 280 m with lantern bell-flowers, 2 salt-white 350 m with rose coral, 3 agate 300 m with ferns, crystals and waterfalls, 4 half-wound broken slate mountain 420 m built from three entities at the same place (seg 0 lower coils, 1 middle loops, 2 top coil with torn slab lip at local (-9,301,184), falling fragments), each with resting rocks. Ledge of kinds 0-3 at helix turn n: angle 2 pi n (x=r sin, z=-r cos), height (n+1)*H/(turns+1)
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sqrt,floor,round}=Math,N=2*PI,e={value:0},r=c.range,K=p.kind||0,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h='#define Sm smoothstep'+NL+`uniform float e;varying vec2 w;varying vec3 lp;varying float id;float H=0.;float rg=-1.;float NF=0.;
const vec3 SD=vec3(.48,.42,-.77);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float T3(vec3 q,vec3 n){n*=n;q+=200.;return vn(q.zy)*n.x+vn(q.xz)*n.y+vn(q.xy)*n.z;}
float F3(vec3 q,vec3 n){n*=n;q+=200.;return fb(q.zy)*n.x+fb(q.xz)*n.y+fb(q.xy)*n.z;}
vec4 VO(vec2 p){vec2 i=floor(p),f=fract(p);vec4 b=vec4(9.);for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),q=i+o,d=o+.15+.7*vec2(hs(q),hs(q+19.7))-f;float l=dot(d,d);if(l<b.x)b=vec4(l,d,hs(q+5.3));}}return b;}
`,
FA='float fa=min(1.,abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition))));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 AM=vec3(.17,.25,.50)*(.55+.45*wn.y),rm=vec3(.16,.33,1.)*pow(1.-fa,3.)*Sm(-.5,.7,wn.y);',
X=(f,o={},q='',m=c.pbr('#fff',{side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}').replace('#include <roughnessmap_fragment>','$&'+NL+'if(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&'+NL+'{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);if(NF>0.)normal=normalize(mix(normal,normalize(cross(sx,sy)+vec3(0.,0.,1e-12)),NF));vec3 a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'ncoast2'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref=[1,.1,.1],U=0)=>{let C=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=C.getPoint(v),t=C.getTangent(v),m=V3(...ref).cross(t).normalize(),q=R.call?R(v):R;o.addScaledVector(m,-cos(u*N)*q).addScaledVector(t.cross(m),sin(u*N)*q);return[o.x,o.y,o.z,u+U,v]})},
MG=l=>c.lib.mergeGeometries(l);
if(K==4){
let Z=p.seg||0,NE=14.857,
Q=n=>{let l=B(7.4,8.6,n),k=B(13,14.5,n),f=N*n-1.99,R=n<8?138-6.25*n:n<13?88-7.2*(n-8):52-22*k,q=l*(1-k),z=-R*cos(f);return[6*k+q*6*sin(n*1.7)+R*sin(f),(n<8?26.25*n+13:n<13?223+38.2*(n-8):414-102*k)+q*5*sin(f+n)-.42*k*z,158*k+q*6*sin(n*2.3+1)+z,f,27.5-15.5*l,24-15*l]},
AL=n=>N*(n<8?138*n-3.125*n*n:n<13?904+88*(n-8)-3.6*(n-8)**2:1254+42*(n-13)),
hj=(x,y)=>{let s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)},
vj=(x,y)=>{let i=floor(x),j=floor(y),a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);let s=hj(i,j),q=hj(i,j+1);s+=(hj(i+1,j)-s)*a;q+=(hj(i+1,j+1)-q)*a;return s+(q-s)*b},
SC=(i,n)=>{i%=28;let q=Q(n),W=q[5]/2,Y=q[4]/2,s=AL(n),am=.33+.67*B(7,8.4,n),bu=am*3*(2*vj(s/32,3.3)-1),ro=am*1.3*(vj(s/4.7+9,i*1.7)-.5),
bi=k=>am*4*max(0,.7*vj(s/6.5,k)+.3*vj(s/2.6,k+20)-.42)/.58,bt=bi(50),bb=bi(90),kb=j=>j&&j<4?j*.5-1+.32*(vj(s/45+j*9,j*7.3)-.5):j/2-1,o,k;
if(i<6){let j=i>>1;o=-W-.5*bu+ro+am*1.8*(vj(s/17+j*23,j*5.1)-.5);k=Y*(.9-.36*i)}
else if(i<11){o=W*.4*(i-8);k=-Y+ro+(i>9?bb*.5:0)}
else if(i<23){let j=(i-11)/3|0,m=(i-11)%3,a=kb(j)+.03,b=kb(j+1)-.03;k=Y*(a+(b-a)*m/2);o=W+bu+ro+am*(2.4*(vj(s/19+j*31,j*7.7)-.5)+[-.4,.6,-.3,.1][j]-(m?0:.45));
if(i>14)k=min(k,Y-bt-.3*(22-i));if(i<19)k=max(k,-Y+bb+.3*(i-11));if(i==22)o-=bt*.6;if(i==11)o-=bb*.6}
else{o=W*.4*(25-i);k=Y+ro*.8-(i<24?bt*.5:0)}
return[o,k,s]},
LP=(o,k,n)=>{let[x,y,z,f]=Q(n);return[x+sin(f)*o,y+k,z-cos(f)*o]},
PT=(i,n)=>{let[o,k,s]=SC(i,n);return[...LP(o,k,n),k,s]},
RK=`NF=.55;float fl=length(fwidth(lp)),b=F3(lp*.04,wn),g6=T3(lp/6.,wn),g1=mix(.5,T3(lp/1.5,wn),Sm(.75,.25,fl)),g4=mix(.5,T3(lp/.4,wn),Sm(.2,.07,fl)),st=mix(.5,vn(vec2(kk*1.3+2.*b+40.,ss*.04+9.)),Sm(.4,.12,fl)),up=max(0.,wn.y),sd=1.-abs(wn.y);
float qx=ss/3.4+.9*vn(vec2(kk*.35+30.,ss*.12)),ci=floor(qx),qy=kk/7.+3.*hs(vec2(ci,5.))+20.,fy=fract(qy),ch=hs(vec2(ci,floor(qy)+9.)),fr=step(.45,ch)*Sm(.16+fl*.7,.04,abs(fract(qx)-.3-.4*ch)*3.4)*Sm(0.,.2,fy)*Sm(1.,.6,fy)*Sm(.6,.2,fl)*sd;
float dn=Sm(.50,.78,vn(vec2(ss*.5+1.5*b+20.,kk*.07+9.)))*(.35+.65*fract(kk/3.1+20.))*sd;
D=mix(vec3(.020,.028,.055),vec3(.13,.16,.23),clamp(-.22+.45*g6+.4*g1+.25*g4+.35*b+.15*(st-.5)+.30*up,0.,1.));D*=(1.-.7*fr)*(1.-.5*dn);rg=mix(.92,.5,dn);
H=(1.3*g6+.45*g1+.10*g4-.35*fr+.2*st)*Sm(4.,1.2,fl);
E=D*AM*1.9+vec3(.16,.30,1.)*.35*pow(1.-fa,2.5)*Sm(0.,.7,dot(wn,SD))+vec3(.03,.05,.12)*Sm(.45,1.,wn.y)*.35;`,
[n0,n1,sg,nr]=[[-1,7.4,480,45],[7.4,11.4,480,45],[11.4,NE,440,30]][Z];
A(mk(28,sg,(u,v)=>PT(round(u*28),n0+(n1-n0)*v)),X('float kk=w.x,ss=w.y;'+RK,{roughness:.9}));
I(nr,new T.DodecahedronGeometry(1,0),X('D=mix(vec3(.025,.034,.062),vec3(.12,.15,.22),.5*hs(vec2(id,4.))+.45*max(0.,wn.y));H=.25*T3(lp*3.+id,wn);E=D*AM*1.9+rm*.2;',{roughness:.92}),d=>{let i=Z?23+floor(r(0,3.99)):23,s=.25+1.25*c.rng()**2.2,[x,y,z]=PT(i,r(n0+(Z?.05:1.1),n1-.06));d.position.set(x,y+.25*s,z);d.rotation.set(r(0,6),r(0,6),r(0,6));d.scale.set(s,s*.7,s*.85)});
if(!Z)A(new T.CircleGeometry(84,40).rotateX(-PI/2).translate(0,212,0),X('D=vec3(.03,.04,.07)*(.6+.8*F3(lp*.1,wn));E=D*AM;'));
if(Z==2){
A(mk(28,3,(u,v)=>{let[o,k]=SC(round(u*28),NE),q=1-v;return LP(o*q+.8*sin(u*40)*q*v,k*q+.8*sin(u*31)*q*v,NE-v*3.5/188)}),X('D=vec3(.012,.016,.030)*(.6+.8*T3(lp*.8,wn));H=.5*T3(lp,wn);E=D*AM;'));
let l=[],kO=[-6,-3.2,-.3,2.6,6],kI=[-6,-2.4,.8,3.4,6],Ln=[5.5,3,7,2.4,2.2,6,3.2,4.6];
for(let i=0;i<8;i++){let ou=i<4,E=ou?kO:kI,j=i%4,oc=ou?2.5:-2.4,ow=ou?4.3:3.9,kc=(E[j]+E[j+1])/2,kh=E[j+1]-E[j]-.4,L=Ln[i],ta=r(-1.8,1.8),tk=r(-1.8,1.8),G=new T.BoxGeometry(1,1,1,3,3,5).toNonIndexed(),P=G.attributes.position;
for(let n=0;n<P.count;n++){let x=P.getX(n),y=P.getY(n),z=P.getZ(n)+.5,q=1-.28*z*z,t=-2.5+z*(L+2.5)+z*z*(x*ta+y*tk),o=oc+x*ow*q,k=kc+y*kh*q;
o+=.9*(vj(k*.9+i*7,t*.8+20)-.5);k+=.7*(vj(x*3+i*5+30,t*.9+40)-.5);t+=.9*z*(vj(x*4+i*3+9,y*4+60)-.5);P.setXYZ(n,...LP(o,k,NE+t/188))}
G.computeVertexNormals();l.push(G)}
A(MG(l),X('float kk=lp.y-301.,ss=dot(lp.xz,vec2(-.866,-.5));'+RK+'NF=0.;float di=length(lp-vec3(-9.,301.5,185.)),ed=min(min(w.x,1.-w.x),min(w.y,1.-w.y));E+=vec3(1.,.069,.102)*.8*Sm(.10,.02,ed)*Sm(8.,1.5,di)*(.35+.9*g1)*(.9+.1*sin(e*1.1));',{roughness:.9}));
I(46,new T.IcosahedronGeometry(1,0),X('D=vec3(.08,.10,.16)*(.7+.6*hs(vec2(id,4.)));E=D*AM+rm*.2;',{flatShading:false},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))+e*.012),t=a+e*.3;mat2 R=mat2(cos(t),sin(t),-sin(t),cos(t));vec3 q=position*vec3(1.,.7,.85);q.xy=R*q.xy;q.yz=R*q.yz;transformed=q*(.12+.75*pow(hs(vec2(a,2.)),3.))*Sm(0.,.05,k)*Sm(1.,.85,k)+vec3(-9.+14.*(hs(vec2(a,3.))-.5),299.-75.*k*k-5.*hs(vec2(a,6.)),182.+9.*(hs(vec2(a,5.))-.5));}`))}
}else{
let[HT,NT,Rb,Rt]=[[320,11,80,14],[280,9,80,16],[350,11,90,15],[300,9,120,20]][K],P=HT/(NT+1),R=n=>Rb-(Rb-Rt)*n/NT,
MT=[`float fl=length(fwidth(lp)),a=F3(lp*.045,wn);vec4 c=VO(vec2(atan(lp.x,lp.z)*13.+60.,lp.y*.25+60.));vec2 ti=vec2(hs(vec2(c.w*91.,3.)),hs(vec2(c.w*57.,8.)))-.5;
vec3 vd=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz),tn=normalize(wn+.55*vec3(ti.x,ti.y,c.w-.5));
float ma=Sm(.50,.58,F3(lp*.020+60.,wn)),tw=Sm(.32,.66,T3(lp*.05+70.,wn)),v1=abs(F3(lp*vec3(.07,.035,.07)+9.,wn)-.5),v2=abs(T3(lp*.14+30.,wn)-.5);
float ve=Sm(.0135*tw+.0025,.002*tw,v1)*ma*Sm(.05,.3,tw),vb=Sm(.022*tw+.003,.003,v2)*Sm(.09,.02,v1)*ma*tw*.6,pu=pow(.5+.5*sin(lp.y*.07-e*.7+a*6.),3.),ht=max(ve,vb)*tw*(.55+.45*pu);
D=vec3(.008,.010,.018)*(.7+.6*a);rg=.08+.12*c.w;H=1.2*c.x*Sm(2.,.5,fl)+.05*sin(sqrt(c.x)*22.)*Sm(.4,.1,fl);
vec3 fc=mix(vec3(.35,.04,.01),vec3(1.,.19,.022),Sm(.15,.6,ht));fc=mix(fc,vec3(1.,.50,.12),Sm(.75,.98,ht));
E=rm*.35+vec3(.14,.24,.60)*(.9*pow(max(0.,dot(reflect(-vd,tn),SD)),14.)+.10*pow(1.-max(0.,dot(vd,tn)),3.)+.05*c.w)+fc*max(ve,vb)*(.40+.55*pu)+vec3(.35,.04,.01)*.22*Sm(.08,0.,v1)*ma*tw;`,
`float fl=length(fwidth(lp)),a=F3(lp*.05,wn),t=T3(lp*.35,wn),t2=mix(.5,T3(lp*1.4,wn),Sm(.8,.25,fl));float ry=w.x*3.86,ro=floor(ry),qx=w.y*28.+.5*ro+.25*(hs(vec2(ro,3.))-.5);
float se=Sm(.28+fl*.5,.05,min((.5-abs(fract(qx)-.5))*11.,(.5-abs(fract(ry)-.5))*9.))*Sm(1.2,.4,fl)*step(w.x,.77),ph=hs(vec2(floor(qx)+40.,ro+9.));
float hd=(.778-w.x)*36.,L=2.+6.*vn(vec2(w.y*90.+20.,7.)),dr=Sm(L,L*.3,hd)*Sm(-.1,.3,hd)*Sm(.42,.70,vn(vec2(w.y*220.+30.,hd*.08+3.)));
D=mix(vec3(.03,.12,.11),vec3(.14,.32,.27),clamp(.75*(a-.25)+.3*(t-.5)+.25*(t2-.5)+.55*dr,0.,1.))*(.88+.24*ph);
float ew=Sm(.045,.008,abs(w.x-.768))*Sm(.38,.62,.6*t+.4*t2);D=mix(D,vec3(.34,.13,.05),.85*ew);D*=1.-.6*se;D*=1.-.45*Sm(.06,.0,w.x);
H=(.8*t+.10*t2-.12*se)*Sm(2.5,.8,fl);rg=.35+.30*clamp(.5*t2+.7*dr,0.,1.);E=D*AM*1.7+rm*.25;`,
'float a=F3(lp*.06,wn),t=T3(lp*.5,wn),s=vn(vec2(w.y*120.+40.,w.x*3.));D=mix(vec3(.36,.40,.52),vec3(.72,.73,.80),clamp(.5*a+.4*s+.3*(t-.3),0.,1.));float co=Sm(.57,.65,F3(lp*.05+40.,wn)+.12*(t-.5));D=mix(D,vec3(.62,.17,.20)*(.6+.8*t),.75*co);H=.8*a+.35*t;E=D*AM*1.05+rm*.3+vec3(.5,.6,.9)*.25*step(.975,hs(floor(lp.xz*1.2)+floor(lp.y*1.2)*7.+900.))*(.5+.5*sin(e*1.4+lp.x));',
'float a=F3(lp*.05,wn),t=T3(lp*.45,wn),q=fract(w.x*3.+.5*a+.15*vn(vec2(w.y*8.+30.,w.x*4.))),f=fract(w.y);D=mix(vec3(.30,.09,.10),vec3(.46,.33,.27),Sm(.1,.4,q));D=mix(D,vec3(.08,.20,.22),Sm(.5,.8,q));D=mix(D,vec3(.30,.09,.10),Sm(.92,1.,q));float mo=Sm(.55,.72,a+.35*max(0.,wn.y)+.15*(t-.5));D=mix(D,vec3(.025,.085,.040)*(.6+.9*t),mo);float wa=max(Sm(.016,.006,abs(f-.035)),Sm(.013,.005,abs(f-.93)))*Sm(-1.,1.,lp.y);D=mix(D,vec3(.45,.58,.75),wa*(.5+.5*vn(vec2(f*900.,lp.y*.12+e*1.6))));H=.5*t*mo+.4*a;E=D*AM*(1.+wa)+rm*.25;'][K],MM=X(MT,{metalness:[.1,.6,0,0][K],roughness:.75});
A(mk((NT+1)*50|0,9,(u,v)=>{let n=u*(NT+1)-1,f=N*n,s=min(1,v*9/7),q=max(0,(v*9-7)/2),Rn=R(n),ro=Rn+(3.6+1.8*(c.noise2(n*13+60,s*3+20)-.5))*sqrt(max(0,1-(2*s-1)**4)),ri=n>NT-1?0:R(n+1)-1.5,k=q>0?Rn+(ri-Rn)*q:s>=.999?Rn:ro;return[k*sin(f),n*P+P*s,-k*cos(f),v,n]}),MM);
let at=(d,n,ins,s)=>{let f=N*n,k=R(n)-ins;d.position.set(k*sin(f),(n+1)*P-.1,-k*cos(f));d.rotation.y=-f;d.scale.setScalar(s)};
if(K==0){
I(130,new T.ConeGeometry(.55,1,5).translate(0,.5,0),X('D=vec3(.012,.014,.022);rg=.12;E=rm*.7+vec3(1.,.20,.03)*(.30*Sm(.35,0.,lp.y)+.45*Sm(.03,0.,abs(vn(lp.xy*5.+id)-.5)));'),(d,i)=>{at(d,r(3,NT),r(.6,3.6),1);let s=r(1.6,5.5);d.rotation.x=r(-.3,.2);d.rotation.z=r(-.3,.3);d.scale.set(s*.45,s,s*.45)});
let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:2,fog:false});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&'+NL+`{float a=id,k=fract(hs(vec2(a,1.))+e*.010*(.5+hs(vec2(a,2.)))),y=90.+250.*k,f=6.28318*hs(vec2(a,3.))+.25*sin(e*.2+a),R=max(6.,80.-.206*y)+4.+9.*hs(vec2(a,4.));vec3 P=vec3(R*sin(f),y,-R*cos(f));float V=distance(P+modelMatrix[3].xyz,cameraPosition);transformed=P+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*(.12+V*.006*(.4+.6*hs(vec2(a,5.))));}`);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{float q=length(w-.5)*2.;diffuseColor=vec4(1.,.36,.07,.5*Sm(1.,.05,q)*(.5+.5*sin(e*1.6+id*2.3)));}')};m.customProgramCacheKey=_=>'ncoastember2';I(110,new T.PlaneGeometry(1,1),m)}
if(K==1){
let G=MG([tb([[0,0,0],[.1,2.4,.1],[0,4.6,-.7],[0,5.1,-1.9],[0,4.6,-2.6]],v=>.16-.08*v,6,8),mk(12,6,(u,v)=>{let q=[[.12,0],[.5,.22],[.78,.85],[.86,1.45],[1.05,2],[1.5,2.45],[1.62,2.42]][round(v*6)],k=q[0]*(1+(v>.8?.10*cos(u*N*6):0));return[k*sin(u*N),4.65-q[1],-2.6+k*cos(u*N),u+2,v]}),tb([[0,4.4,-2.6],[0,2.1,-2.6]],v=>.07+.10*v*v,5,3,[1,.1,.1],4),mk(2,5,(u,v)=>[(u-.5)*1.1*sin(PI*min(1,v*.9+.05)),2.4*v*(1.5-v),.3+1.9*v,u+6,v])]);
I(62,G,X('float k=floor(w.x*.5+.001),inn=gl_FrontFacing?1.:0.;D=k<.5||k>2.5?vec3(.035,.13,.075)*(.7+.5*w.y):k<1.5?vec3(.485,.434,.631)*(.55+.45*w.y)*(.86+.14*cos(w.x*75.4))*mix(.65,1.,inn):vec3(.8,.55,.25);E=D*AM*1.1+rm*.25;if(k>.5&&k<1.5)E+=vec3(1.,.59,.216)*.50*inn*Sm(1.,.15,w.y)+vec3(1.,.55,.30)*.05*(1.-inn)*Sm(.1,.6,w.y);if(k>1.5&&k<2.5)E+=vec3(1.,.59,.216)*.6;',{},'{float k=Sm(1.5,5.,position.y);transformed.x+=k*.04*sin(e*.5+float(gl_InstanceID)*2.1);}'),d=>at(d,r(2.5,NT-.05),r(.2,2),r(1,2)))}
if(K==2){
let l=[tb([[0,0,0],[.1,.9,0],[0,1.9,.05]],v=>.16-.07*v,5,3)];for(let i=0;i<9;i++){let s=i%2?1:-1,y=.5+.17*i,a=.95-.07*i,q=1.35-.09*i,z=.25*sin(i*2.4);l.push(tb([[0,y,0],[s*q*sin(a)*.6,y+q*cos(a)*.45,z*.6],[s*q*sin(a),y+q*cos(a)+.2,z]],v=>.095*(1-v)+.025,4,3,[.1,.1,1]))}
I(76,MG(l),X('D=mix(vec3(.40,.085,.12),vec3(.86,.38,.38),Sm(.2,2.2,lp.y)*.8+.2*vn(lp.xy*7.+id));E=D*AM*1.2+D*vec3(1.,.5,.6)*.10*Sm(.8,2.4,lp.y)+rm*.25;'),d=>at(d,r(2,NT-.05),r(.3,3),r(1.2,3.4)))}
if(K==3){
let l=[];for(let i=0;i<8;i++){let t=i*N/8,q=1+.2*sin(i*3);l.push(mk(2,5,(u,v)=>{let o=(u-.5)*.5*sin(PI*min(1,v*.86+.14)),k=.05+1.3*q*v;return[k*sin(t)+o*cos(t),1.6*v*(1.5-v),k*cos(t)-o*sin(t)]}))}
I(110,MG(l),X('float a=abs(w.x-.5)*2.;if(a>.2&&abs(fract(w.y*11.-a*1.3)-.5)>.38)discard;D=mix(vec3(.02,.075,.04),vec3(.08,.24,.12),w.y);E=D*AM*1.2;'),d=>at(d,r(3,NT),r(.4,4),r(1.5,3.6)));
I(60,new T.ConeGeometry(.4,1,6).translate(0,.5,0),X('vec3 k=mix(vec3(.45,.20,.75),vec3(.15,.55,.60),step(.5,hs(vec2(id,2.))));D=k*.5;rg=.15;E=k*(.16+.35*lp.y)*(.9+.1*sin(e+id))+rm*.4;'),d=>{at(d,r(3,NT),r(.6,4),1);let s=r(2,6);d.rotation.x=r(-.4,.2);d.rotation.z=r(-.3,.3);d.scale.set(s*.4,s,s*.4)})}}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}