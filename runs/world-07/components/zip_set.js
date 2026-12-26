// amber zip, North Wind and dusk city, unrotated, hero-local coordinates (hero's feet at 0,0,0 facing -Z), same curve as zip_sky; params: part 1 two rows of separate carved amber teeth (front face at .21 along the tooth normal) with dark gaps, five-turn thumbprints, soft amber glow, sparks + light; 5 wide blue-white frost coil 6-40 m below, open centre; 6 forty dusky lavender-pearl towers with rose and blue glass domes, amber windows, bridges, falls and cloud banks that also cover the TV street, base 181 m below
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a);
let h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float st(vec2 p){float R=length(p),a=atan(p.y,p.x+1e-5),k=mod(a+.5236,1.0472)-.5236,d=R*abs(sin(k)),x=R*cos(k);return max(Sm(.07,.025,d)*Sm(.48,.42,R),Sm(.06,.02,abs(x-.24-d*.8))*Sm(.16,.12,d));}
vec3 WP(float v){float f=v*12.5+e*.1,R=27.-11.*v;return vec3(R*sin(f),-40.+33.5*v+.7*sin(f*2.+e*.3),-R*cos(f));}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;')};m.customProgramCacheKey=_=>'zipset1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
CA='vec3 cA=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cU=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref=[.1,1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize();o.addScaledVector(m,-cos(u*N)*R).addScaledVector(t.cross(m),sin(u*N)*R);return[o.x,o.y,o.z]})},
MG=l=>c.lib.mergeGeometries(l),Q=new T.PlaneGeometry(1,1);
({1:_=>{
let Z=new T.CatmullRomCurve3([[-.3,-.5,-2],[-.3,1.4,-3],[-.3,3,-4.6],[-.28,4.6,-7.5],[-.2,6.8,-13],[0,10.2,-24],[2,16.4,-45],[8,30,-90],[28,57,-180],[75,99,-320],[135,138,-450]].map(a=>V3(...a)));Z.arcLengthDivisions=1200;
let Le=Z.getLength(),fr=s=>{let u=min(1,max(0,s/Le)),o=Z.getPointAt(u),t=Z.getTangentAt(u).normalize(),S=V3().crossVectors(t,V3(0,1,0)).normalize(),n=V3().crossVectors(S,t);return{o,t,S,n}},
sc=s=>1+min(2.5,max(0,s-6)/55),
sh=new T.Shape([[.96,-.93],[.96,.93],[.34,.93],[.34,.62],[-.2,.29],[-.2,-.29],[.34,-.62],[.34,-.93]].map(a=>new T.Vector2(...a))),
G=new T.ExtrudeGeometry(sh,{depth:.55,bevelEnabled:true,bevelThickness:.12,bevelSize:.08,bevelOffset:-.08,bevelSegments:3}).translate(0,0,-.46),Ms=[];
for(let s=0;s<Le-5;s+=2*sc(s)){let k=sc(s);for(let q of[1,-1]){let f=fr(q>0?s:s+k);Ms.push(new T.Matrix4().makeBasis(f.S.multiplyScalar(q),f.t.multiplyScalar(q),f.n).scale(V3(k,k,k)).setPosition(f.o))}}
let o=I(Ms.length,G,X(`float J=floor(id+.5),lf=mod(J,2.),fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));vec3 wn=(vec4(normalize(vNormal)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;
vec2 q=lp.xy;float ay=abs(q.y),d=q.x>.34?min(min(.96-q.x,.93-ay),length(vec2(q.x-.34,max(0.,.62-ay)))):min(q.x+.2,(.29+(q.x+.2)*.611-ay)*.853);
float fw=fwidth(q.y)+1e-5,y=q.y+.05*sin(q.x*4.+J*2.)+.04*q.x;
float s1=vn(vec2(q.x*1.5+J*7.+20.,y*24.+40.)),s2=mix(.5,vn(vec2(q.x*3.+J*3.+20.,y*110.+150.)),Sm(.014,.004,fw)),s3=mix(.5,.5+.5*sin(y*800.+7.*s1),Sm(.0038,.0012,fw)),th=.42*s1+.36*s2+.22*s3;
vec2 u=(q-vec2(.4,0.))*vec2(1.12,1.);float R=length(u)/.3,s=abs(fract(R*5.-atan(u.y,u.x+1e-5)/6.28318)-.5)*2.,ri=mix(.5,Sm(.28,.62,s),Sm(.2,.08,fwidth(R))),in1=Sm(1.05,.98,R)*Sm(.1,.18,lp.z);
float co=exp(-1.5*dot((q-vec2(.36,0.))*vec2(1.4,.85),(q-vec2(.36,0.))*vec2(1.4,.85)));
vec3 ht=lf<.5?vec3(1.,.479,.069):vec3(.79,.275,.028),k=mix(vec3(.392,.065,.004),ht,clamp(Sm(.12,.34,d)*(.55+.8*th),0.,1.));k*=.6+.8*th;k+=vec3(1.,.56,.17)*co*co*.25*(.9+.1*sin(e*.9+J*.7));
k*=mix(1.,mix(.10,1.3,ri),in1);k=mix(vec3(.0685,.008,.0012),k,Sm(.07,.17,d)*Sm(.02,.2,lp.z));
k+=vec3(1.,.55,.16)*.55*Sm(.04,.1,lp.z)*Sm(.206,.17,lp.z)*Sm(.1,.8,dot(wn,vec3(.64,.70,.32)));k+=vec3(1.,.4,.08)*.12*pow(1.-fa,3.);
D=k*.35;E=k*.85*(.95+.05*sin(e*.9));`,{roughness:.28}));Ms.forEach((m,i)=>o.setMatrixAt(i,m));
A(mk(2,200,(u,v)=>{let s=Le*v*v,f=fr(s),k=sc(s);f.o.addScaledVector(f.S,(u-.5)*10*k).addScaledVector(f.n,-.6*k);return[f.o.x,f.o.y,f.o.z]}),BM(`float a=abs((w.x-.5)*10.),s=w.y*w.y*${Le.toFixed(1)},pu=.86+.14*sin(e*.9),bk=Sm(1.04,.88,a),gl=Sm(4.,.9,a);
D=mix(vec3(.694,.117,.012)*1.25,vec3(.0685,.008,.0012),bk);diffuseColor.a=mix(.35*gl*gl*pu,.97,bk)*Sm(-.3,1.6,s)*Sm(${Le.toFixed(1)},${(Le-110).toFixed(1)},s);`,{fog:false})).renderOrder=-1;
I(80,Q,BM('float R=length(w-.5)*2.;D=vec3(1.1,.55,.15);diffuseColor.a=.8*Sm(1.,.1,R);',{fog:false},`{${CA}float a=float(gl_InstanceID),k=fract(e*(.05+.05*hs(vec2(a,1.)))+hs(vec2(a,2.)));transformed=(cA*position.x+cU*position.y)*(.018+.03*hs(vec2(a,3.)))*Sm(0.,.15,k)*Sm(1.,.7,k)+vec3((hs(vec2(a,4.))-.5)*1.5+.2*sin(e*.7+a),-k*1.8,k*1.6);}`),(d,i)=>{let f=fr(1+i*.28);d.position.copy(f.o).addScaledVector(f.S,r(-1.4,1.4)).addScaledVector(f.n,.35)});
let l=new T.PointLight('#ffae48',8,16,2);l.position.set(-.2,3.4,-2.2);g.add(l)},
5:_=>{
let FR='vec3 F=normalize(WP(v+.002)-P),Rn=normalize(cross(F,vec3(0.,1.,0.))),Un=cross(Rn,F);';
A(MG([0,1,2,3,4].map(k=>mk(4,220,(u,v)=>[u-.5,v,k]))),BM(`float x=abs(w.x-.5)*2.,K=floor(id+.5)*13.,a=vn(vec2(w.x*9.+K,w.y*26.-e*.5+50.)),b=vn(vec2(w.x*20.+K,w.y*44.-e+190.)),d=vn(vec2(w.x*40.+K,w.y*90.-e*1.9+340.)),n=.45*a+.33*b+.22*d;
float de=Sm(.3,.72,n),fy=Sm(1.,.25,x+.95*(.6*b+.4*d-.35)),su=Sm(.5,.95,w.y)*Sm(.2,.7,a);
D=mix(vec3(.05,.275,.807),vec3(.775,.905,1.),de*de);D=mix(D,vec3(1.,.527,.162)*1.1,.65*su*de);
vec2 q=vec2(w.x*5.,w.y*560.),o=floor(q);q=fract(q)-.5;float z=hs(o+7.+K),s=st(q*1.05)*step(.8,z)*pow(.5+.5*sin(e*2.2+z*300.),4.);D+=vec3(1.,.93,.82)*.9*s;
diffuseColor.a=min(.95,mix(.14,.9,pow(de,1.2))*fy+.7*s*fy)*Sm(0.,.14,w.y)*Sm(1.,.9,w.y);`,{},`{id=position.z;float v=position.y,tp=Sm(-.02,.2,v)*Sm(1.03,.85,v);vec3 P=WP(v);${FR}float ph=id*1.2566+v*20.+e*.35,rd=(1.7+.7*sin(id*2.+v*17.+e*.2))*(.35+.65*tp),th=ph+1.57+.7*sin(v*9.+id);P+=rd*(cos(ph)*Un+sin(ph)*Rn);transformed=P+(cos(th)*Un+sin(th)*Rn)*position.x*(2.8+.9*sin(id*2.4+v*21.))*tp;lp=transformed;}`)).renderOrder=2;
I(460,Q,BM('vec2 q=w-.5;float s=st(q);if(s<.02)discard;D=mix(vec3(.55,.80,1.),vec3(1.4,1.,.6),hs(vec2(floor(id+.5),2.)));diffuseColor.a=s*.9;',{fog:false},`{${CA}float a=float(gl_InstanceID),v=pow(hs(vec2(a,1.)),.6),k=fract(e*(.05+.04*hs(vec2(a,2.)))+hs(vec2(a,3.))),R=e*(.5+hs(vec2(a,8.)))+a,up=Sm(.5,.65,v),z=mix(.08+.16*hs(vec2(a,4.)),.12+.23*pow(hs(vec2(a,4.)),1.6),up);vec3 P=WP(v)+(vec3(hs(vec2(a,5.))+hs(vec2(a,9.)),hs(vec2(a,6.))+hs(vec2(a,10.)),hs(vec2(a,7.))+hs(vec2(a,11.)))-1.)*4.5+vec3(0.,k*mix(4.,9.,up),0.);float C=cos(R),S=sin(R);transformed=P+(cA*(position.x*C-position.y*S)+cU*(position.x*S+position.y*C))*z*Sm(0.,.1,k)*Sm(1.,.8,k);}`)).renderOrder=3},
6:_=>{
let Y0=-181,L=[],pr=[[1.9,0],[1.5,.03],[1.05,.07],[.9,.12],[.85,.5],[.8,.74],[1.04,.76],[1.04,.785],[.72,.79],[.72,.86],[.88,.87],[.85,.9],[.7,.935],[.42,.965],[.09,.985],[.035,.992],[.03,1.04],[.004,1.06]];
for(let i=0;i<40;i++){let s=i%2?1:-1,z=-78-6.3*i+r(-7,7),H=i%7==3?120:r(38,98);L.push([s*((z<-250?14:36)+c.rng()**1.3*92),z,H,H*.052+1.6])}
I(40,mk(18,17,(u,v)=>{let[R,y]=pr[Math.round(v*17)],a=u*N;return[R*sin(a),y,R*cos(a)]}),X(`float J=floor(id+.5),y=lp.y,ym=y*og.y,V=length(vViewPosition),n=fb(vec2(w.x*14.+J*5.,ym*.12+20.)),fl=.5+.5*cos(w.x*75.4),es=.93*sin(w.x*6.28318)-.36*cos(w.x*6.28318),fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));
D=mix(vec3(.26,.31,.52),vec3(.70,.62,.60),.2+.4*fl+.25*n);D=mix(D,vec3(.159,.212,.456)*(.75+.5*fl),.65*Sm(.1,-.7,es));D=mix(D,vec3(1.,.645,.352)*(.55+.35*fl),.6*Sm(.15,.9,es));E=D*.04+vec3(1.,.5,.2)*.10*Sm(.3,.95,es);
if(y>.12&&y<.73){vec2 q=vec2(fract(w.x*6.),fract(ym/8.));float a=abs(q.x-.5)*2.,t=q.y-.62,m=Sm(.36,.28,length(vec2(a,max(0.,t)*3.)))*step(.16,q.y);D*=1.-.35*Sm(.55,.4,a)*(1.-m);E+=vec3(1.,.352,.051)*m*(.72+.78*hs(vec2(floor(w.x*6.)+J*7.,floor(ym/8.))));}
if(y>.868){vec3 k=hs(vec2(J,3.))<.5?vec3(.392,.065,.107):vec3(.05,.159,.392);D=k*(.75+.35*fl);E=k*.08+(k+vec3(.25,.18,.14))*.55*pow(1.-fa,3.);rg=.12;}
if(y>.98){D=vec3(.75,.42,.12);E=vec3(1.,.5,.13)*.3;rg=.3;}
if(y>.755&&y<.79)E+=vec3(1.,.5,.15)*.10;
float b=Sm(.25,.03,y+.07*(n-.5));D=mix(D,mix(vec3(.231,.287,.509),vec3(.75,.52,.38),Sm(-.4,.9,es)),b);E=mix(E,vec3(.10,.12,.22),b);
float hz=.62*Sm(200.,430.,V);D*=1.-hz;E=E*(1.-.5*hz)+vec3(.485,.527,.658)*.55*hz;`,{roughness:.5},'og=vec3(instanceMatrix[0][0],instanceMatrix[1][1],0.);'),(d,i)=>{let[x,z,H,R]=L[i];d.position.set(x,Y0,z);d.scale.set(R,H,R)});
let B=[],F=[];for(let i=0;i<36;i+=2)for(let j of[0,1]){if((i/2+j)%2)continue;let a=L[i+j],b=L[i+j+2],y=Y0+min(a[2],b[2])*.62;B.push(tb([[a[0],y,a[1]],[(a[0]+b[0])/2,y+7,(a[1]+b[1])/2],[b[0],y,b[1]]],.45,5,14))}
A(MG(B),X('D=vec3(.8,.45,.15);E=vec3(1.,.42,.09)*(.6+.2*sin(w.y*40.-e*1.5));'));
for(let i=1;i<40;i+=3){let[x,z,H,R]=L[i],y=Y0+H*.76,W=r(1.6,3),dr=min(H*.6,r(30,55)),n=F.length;F.push(mk(2,10,(u,v)=>{let q=1-v;return[x+(u-.5)*W*(1+1.6*q)+R*.4,y-dr*q,z+R*.95+3*sqrt(q),u+2*n,q]}))}
A(MG(F),BM('float n=floor(w.x*.5),u=clamp(w.x-2.*n,0.,1.),s=.6*vn(vec2(u*7.+n*9.,w.y*9.-e*1.3+190.))+.4*vn(vec2(u*17.+n*5.,w.y*22.-e*2.4+290.));D=mix(vec3(.36,.45,.66),vec3(.88,.80,.72),s);diffuseColor.a=(.3+.7*s)*Sm(1.,.4,abs(u-.5)*2.+.4*(s-.5))*Sm(1.,.45,w.y);')).renderOrder=1;
let K=[];for(let i=0;i<40;i++){let[x,z,H,R]=L[i];K.push([x+r(-8,8),Y0+r(2,9),z+R*2+3,r(34,62)])}for(let i=0;i<34;i++)K.push([r(-190,190),Y0+r(-12,4),r(-370,-90),r(60,110)]);
for(let i=0;i<48;i++)K.push([-48+110*((i*.618)%1)+r(-4,4),r(-150,-142),-142-130*(i+.5)/48+r(-3,3),r(30,54)]);for(let i=0;i<12;i++)K.push([3+(i%2?1:-1)*r(24,40),r(-174,-168),r(-140,-85),r(26,40)]);
K.sort((a,b)=>a[2]-b[2]);
I(K.length,Q,BM('vec2 q=(w-.5)*2.;float J=floor(id+.5),n=fb(q*1.9+J*5.+30.+vec2(e*.01,0.)),l=Sm(-.6,1.,q.x*.55+q.y*.8+(n-.5)*1.7);D=mix(vec3(.231,.287,.509),vec3(1.,.645,.371),l)*.92;diffuseColor.a=.88*Sm(.95,.4,length(q)+.95*(n-.5))*Sm(1.,.8,length(q));',{},`{${CA}transformed=cA*position.x+cU*position.y*.5;}`),(d,i)=>{let[x,y,z,s]=K[i];d.position.set(x,y,z);d.scale.setScalar(s)})}
})[p.part||1]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}