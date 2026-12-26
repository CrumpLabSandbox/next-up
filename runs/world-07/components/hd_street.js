// HD TV Land street, unrotated only: wet cobbled street 12 m wide running 50 m along -Z from origin (at the glass), 12 square-jointed cabinet houses (stone plinth, corner posts, brass-lipped cornices, framed windows), 12 amber brass lamps, low dark skyline leaving a V of sky, motes, 2 lights; ground reflects film halves standing at local z -14; no params
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign,round,exp}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),C=a=>new T.Color('#'+a).toArray(),f3=x=>sign(x)*abs(x)**.3,fw=x=>sign(x)*abs(x)**.14,
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;vec3 nb=vec3(0);float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float lz(float z){return abs(fract((z+.4)/8.4+.5)-.5)*8.4;}
`,
X=(f='',o,q='',m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\nnormal=normalize(normal+(viewMatrix*vec4(nb,0.)).xyz);')};m.customProgramCacheKey=_=>'hdstreet23'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
mk=(a,b,f,k=[1,1,1],G=new T.PlaneGeometry(1,1,a,b),{position:Q,uv:U}=G.attributes,q=[],i=0)=>{for(;i<Q.count;i++){let[x,y,z,s,t]=f(U.getX(i),U.getY(i));Q.setXYZ(i,x,y,z);if(t!=null)U.setXY(i,s,t);q.push(...k)}G.setAttribute('color',new T.Float32BufferAttribute(q,3));G.computeVertexNormals();return G},
tb=(a,R,i,n,k,ref=[1,.1,.1],K=new T.CatmullRomCurve3(a.map(v=>V3(...v))))=>mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),q=R.call?R(v):R;return[...o.addScaledVector(m,-cos(u*N)*q).addScaledVector(t.cross(m),sin(u*N)*q)]},k),
bl=([x,y,z],R,k)=>mk(6,4,(u,v)=>[x+R*sin(v*PI)*sin(u*N),y+R*cos(v*PI),z+R*sin(v*PI)*cos(u*N)],k),
bx=(a,[du,dy,d],k,G=new T.BoxGeometry(d,dy,du).translate(...a),q=[])=>{for(let i=0;i<24;i++)q.push(...k);G.setAttribute('color',new T.Float32BufferAttribute(q,3));return G},
Z=new Map,A=(m,...G)=>{Z.has(m)?Z.get(m).push(...G):Z.set(m,G)};
let GR=X(`vec3 rd=normalize(lp+og-cameraPosition);float V=length(vViewPosition),ax=abs(lp.x),pv=step(5.05,ax);
vec2 q=lp.xz/(pv>.5?vec2(.52,.74):vec2(.3,.23));q.x+=.5*mod(floor(q.y),2.)+.2*(hs(vec2(floor(q.y),3.))-.5);
vec2 id=floor(q),f=fract(q)-.5,a=abs(f)*2.;float fr=Sm(.25,1.5,length(fwidth(lp.xz))*4.),hk=hs(id);
float d=pow(pow(a.x,4.)+pow(a.y,4.),.25)+.16*(vn(lp.xz*22.)-.5),jt=Sm(.82,.98,d)*(1.-.6*fr),n=vn(lp.xz*70.),ch=step(.8,vn(lp.xz*26.+hk*40.));
vec2 sl=(sign(f)*a*a*a*.55+(vec2(hs(id+3.),hs(id+5.))-.5)*.16+(vec2(n,vn(lp.xz*70.+33.))-.5)*(.2+.25*ch)*Sm(12.,5.,V))*(1.-.85*fr);nb=vec3(sl.x,0.,sl.y);
vec3 R=reflect(rd,normalize(vec3(sl.x*.35,1.,sl.y*.35)));R.y=max(R.y,.02);
vec3 k=mix(vec3(.3,.1,.15),vec3(.012,.02,.1),Sm(0.,.6,R.y)),AM=vec3(1.,.47,.13);
if(abs(R.x)>.001&&ax<6.4){float sd=sign(R.x),t=(sd*6.4-lp.x)/R.x;vec3 P=lp+R*t;float hz=-(P.z+.4)/8.4,z=hs(vec2(floor(hz)+9.,sd+4.)),Ht=11.+4.*z;
if(P.z<0.&&P.z>-51.&&P.y<Ht){k=vec3(.03,.017,.014);k+=(z<.55?AM:vec3(.39,.6,1.))*.7*Sm(.36,.26,abs(fract(hz)-.5))*Sm(.2,.14,abs(P.y/Ht-.7));vec2 o=vec2(P.z/1.45,P.y/2.);k+=AM*.5*step(.4,hs(floor(o)+60.))*Sm(.38,.2,abs(fract(o.x)-.5))*Sm(.42,.25,abs(fract(o.y)-.5))*step(P.y,.45*Ht)*step(3.,P.y);}}
if(R.z<-.01&&lp.z>-14.){vec3 P=lp+R*((-14.-lp.z)/R.z);if(abs(P.x)<4.1&&P.y>1.&&P.y<6.){k=P.x<0.?mix(vec3(.3,.15,.06),vec3(.25,.27,.4),Sm(2.,6.,P.y))*.75:AM*.4+vec3(.8,.58,.27)*Sm(1.3,.9,length(P.xy-vec2(1.65,3.95)));k+=AM*1.7*exp(-abs(P.x)*8.);}}
for(int i=0;i<6;i++)for(int j=0;j<2;j++){vec3 L=normalize(vec3(j<1?-5.3:5.3,4.2,-.4-8.4*float(i))-lp);k+=AM*2.*pow(max(dot(R,L),0.),350.);}
float dz=lz(lp.z),dx=ax-5.3;
D=mix(vec3(.045,.05,.08),vec3(.1,.07,.09),hk)*(.5+.9*fb(lp.xz*9.+hk*20.))*(1.-.8*jt)*(1.+.6*ch);if(abs(ax-5.05)<.03)D*=.3;
E=k*(.1+.85*pow(1.-abs(rd.y),3.))*(1.-.85*jt)*(.6+.6*hs(id+1.))+D*vec3(1.,.5,.17)*1.5*exp(-(dz*dz+dx*dx)*.14)*step(-51.,lp.z);
vec2 o=lp.xz*38.;float s=hs(floor(o));if(s>.88)E+=(k+vec3(.05,.06,.1))*.6*Sm(.34,.12,length(fract(o)-.5-vec2(0.,.1*s)))*Sm(10.,4.,V)*(.75+.25*sin(e*1.4+s*900.));
rg=mix(.42,.85,fr);`);
let gm=new T.Mesh(mk(1,1,(u,v)=>[(u-.5)*140,0,2.6-132*(1-v)]),GR);gm.receiveShadow=true;g.add(gm);
let WD=X(`float V=length(vViewPosition),fz=fwidth(lp.z)*2.5;vec2 P=vec2(lp.z+sign(lp.x)*70.+200.,lp.y);float a=fb(vec2(P.x*1.6+.8*vn(P*.35),P.y*.16)),b=vn(vec2(P.x*26.+3.*vn(P*.6),P.y*.9)),y=lp.y-3.8,z=lz(lp.z),pn=P.x/.4;D*=(.55+.5*a)*(.83+.21*b);D*=1.-.15*Sm(9.,4.,V)*vn(vec2(P.x*110.,P.y*3.));
if(w.x>5.){D*=.86+.28*hs(vec2(floor(pn),3.));D*=1.-.72*Sm(.45,.48,abs(fract(pn)-.5))*Sm(.8,.25,fz);}
D*=.5+.5*Sm(0.,2.5,lp.y);nb=vec3(0.,0.,(b-.5)*.06);E=D*(.12+.4*vec3(1.,.55,.2)*exp(-(z*z+y*y)*.07));`,{roughness:.5}),
SC=X(`float z=floor((w.x+2.)/4.);vec2 q=vec2(w.x-4.*z,w.y);vec3 G=D;D=vec3(.02);E=G*.75*(.95+.05*sin(e*3.+z*5.))*(1.1-.3*dot(q,q))*(.5+.75*fb(q*vec2(1.3,2.)+z*7.+20.+vec2(e*.05,0.)))*(.92+.08*sin(w.y*80.));E+=vec3(.5,.6,.8)*.1*Sm(.3,.08,length((q-vec2(-.5,.55))*vec2(.7,1.7)));rg=.2;`),
BR=X(`D*=(.5+.65*vn(lp.yz*9.+lp.x*3.))*(1.-.18*Sm(9.,4.,length(vViewPosition))*vn(vec2((lp.z+lp.x)*150.,lp.y*14.)));E=D*(.16+.35*vec3(1.,.6,.3)*exp(-abs(lp.y-4.)*.3));`,{metalness:.5,roughness:.38}),
WN=X(`vec2 o=floor(w),q=fract(w),a=abs(q-.5);float l=hs(o+20.);D=vec3(.02);E=vec3(1.,.45,.12)*(l>.3?.25+.5*l:.03)*(.7+.5*q.y)*(1.-.45*Sm(.18,.3,a.x)*step(.45,q.y))*(min(a.x,abs(q.y-.58))<.025?.15:1.)*(1.-.75*Sm(.72,.94,q.y))*(1.-.5*Sm(.36,.46,a.x));rg=.2;`),
DR=X(`vec2 q=w-.5;if(w.y>1.-.17*pow(abs(q.x)*2.,3.))discard;float pl=abs(fract(w.x*5.)-.5);D=vec3(.1,.034,.014)*(.5+.9*vn(vec2(w.x*40.,w.y*5.)))*(1.-.6*Sm(.44,.5,pl));if(abs(abs(q.y)-.3)<.022&&q.x<.2)D=vec3(.45,.25,.07);E=D*.35;vec2 m=q*vec2(1.5,2.8)-vec2(0.,.62);float R=length(m);if(R<.36){D=vec3(.5,.28,.08);E=D*.3;if(R<.29)E=vec3(1.,.5,.15)*.6*(min(abs(m.x),abs(m.y))<.02?.2:1.);}m=q*vec2(1.5,2.8)-vec2(.5,-.1);if(length(m)<.09){D=vec3(.8,.5,.16);E=D*.35;}`,{roughness:.4}),
LM=X(`bool b=abs(fract(w.x*8.)-.5)>.43;D=vec3(.2,.1,.03);E=b?vec3(.12,.05,.01):vec3(1.,.434,.08)*1.2*(.94+.06*sin(e*7.+lp.z*3.));`),
br=C('c98f3c'),sv=C('dfe6f0'),st=C('34303c'),fc=C('7a5426'),cs=['6b4226','a08c68','2a6a70'];
for(let i=0;i<12;i++){let s=i%2?1:-1,n=i>>1,z=-4.6-8.4*n,H=[13,11,17,15,14,16,15,14,14,13,12,11][i],k=C(cs[(i*2+n)%3]),kd=k.map(v=>v*.7),P=(u,y,o)=>[s*(6.4-o),y,z-s*u],sy=H*.7,b=min(H*.2,3.6);
A(WD,mk(36,4,(u,v)=>{let j=round(v*4),q=[0,.9,.97,1,1][j],a=fw(sin(u*N)),t=fw(cos(u*N)),m=max(abs(a),abs(t));if(t<0){a/=m;t/=m}let x=4*q*a,y=H/2+H/2*q*t;return[...P(x,y,[0,0,-.06,-.3,-7][j]),x+i*20+10,y]},k));
A(SC,mk(24,3,(u,v)=>{let x=v*f3(sin(u*N)),y=v*f3(cos(u*N));return[...P(-.5+2.7*x,sy+b*y,.05+.35*(1-v*v)),x+i*4,y]},[[1,.45,.13],[.39,.6,1],[.39,.6,1],[1,.45,.13],[1,.28,.36]][(i*3+n)%5]));
A(BR,tb([...Array(41)].map((_,m)=>P(-.5+2.78*f3(sin(m*N/40)),sy+(b+.08)*f3(cos(m*N/40)),.08)),.15,5,40,br,[1,0,0]));
for(let y of[sy+b*.45,sy-b*.25]){A(BR,mk(18,4,(u,v)=>{let j=round(v*4),R=[.5,.5,.42,.37,0][j]*(j==2||j==3?1+.07*(round(u*18)%2):1);return P(3.02+R*sin(u*N),y+R*cos(u*N),[0,.1,.14,.26,.28][j])},br),bx(P(3.02,y+.17,.3),[.05,.3,.05],C('3a2010')))}
let d=n%2?1.8:-1.8;A(DR,mk(1,1,(u,v)=>P(d+(u-.5)*1.6,.12+2.75*v,.05)));A(BR,tb([[-.86,0],[-.88,1.5],[-.8,2.6],[0,2.95],[.8,2.6],[.88,1.5],[.86,0]].map(([u,y])=>P(d+u,y,.08)),.09,6,14,br,[1,0,0]));A(WD,bx(P(d,.07,.35),[2.1,.14,.7],C('5a4a48')));
for(let[a,t]of[[-4.05,d-1],[d+1,4.05]])A(WD,bx(P((a+t)/2,.25,.02),[t-a,.5,.36],st));
for(let t of[-1,1])A(WD,bx(P(t*3.86,H*.49,.02),[.35,H*.97,.3],kd));
A(WD,bx(P(0,H*.46,.1),[8.1,.26,.42],kd),bx(P(0,H-.12,.12),[8.3,.42,.8],kd));A(BR,bx(P(0,H*.46+.15,.12),[8.16,.06,.5],br),bx(P(0,H+.13,.14),[8.36,.09,.9],br));
for(let j=0,y=4;y<sy-b-1.1;y+=2,j++)for(let q=0;q<5;q++){let x=-2.9+1.45*q;A(WN,mk(1,1,(u,v)=>[...P(x+(u-.5)*1.02,y+(v-.5)*1.4,.03),q+i*7+u*.98+.01,j+v*.98+.01]));A(WD,bx(P(x,y-.72,.14),[1.24,.12,.3],fc),bx(P(x,y+.68,.11),[1.12,.12,.22],fc),bx(P(x-.5,y,.1),[.12,1.32,.2],fc),bx(P(x+.5,y,.1),[.12,1.32,.2],fc))}
for(let t of[-1,1]){let l=r(2.6,4.6),x=t*r(1.3,2.6),B=P(t*.4,H*.98,-1.5),E=P(t*.4+x,H+l,-1.5+r(-.5,.5));A(BR,tb([B,P(t*.4+x*.45,H+l*.5,-1.5),E],v=>.055-.03*v,5,4,sv,[1,.1,.3]),bl(E,.11,sv))}}
let LP=[];for(let i=0;i<6;i++)for(let s of[-1,1]){let x=s*5.3,z=-.4-8.4*i,pr=(l,m,k)=>mk(8,l.length-1,(u,v)=>{let[R,y]=l[round(v*(l.length-1))];return[x+R*sin(u*N),y,z+R*cos(u*N)]},k);LP.push([x,4.2,z]);
A(BR,tb([[x,0,z],[x,1.9,z],[x,3.85,z]],v=>.042+.12*exp(-v*14)+.03*exp(-(((v-.55)/.03)**2)),8,12,br),pr([[.27,4.42],[.11,4.62],[0,4.9]],0,br));A(LM,pr([[.09,3.82],[.24,4.12],[.21,4.44],[.08,4.5]]))}
let FS=X(`float z=floor(w.x*.5);vec2 q=vec2(w.x-2.*z,w.y),a=abs(q-.5)*2.;if(pow(a.x,14.)+pow(a.y,14.)>1.)discard;D*=.05;E=vec3(.012,.01,.03);vec2 s=abs(q-vec2(.45,.7))/vec2(.36,.19);float d=pow(pow(s.x,5.)+pow(s.y,5.),.2);if(d<1.12)E=vec3(.05,.026,.01);if(d<1.)E=(mod(z,2.)<1.?vec3(1.,.47,.13):vec3(.39,.6,1.))*(.25-.1*d*d);if(q.y<.44&&a.x<.8){vec2 o=vec2(q.x*8.,q.y*10.),m=abs(fract(o)-.5);if(max(m.x,m.y)<.28&&hs(floor(o)+z*7.)>.5)E=vec3(1.,.5,.15)*.3;}`);
for(let i=0;i<9;i++){let x=(i-4)*6.6+r(-1,1),W=r(7,9.5),H=r(7,13),z=-55-(i*7%4)*5;A(FS,mk(1,1,(u,v)=>[x+(u-.5)*W,v*H,z,i*2+u*.98+.01,v],C(cs[i%3])))}
for(let[m,l]of Z){let o=new T.Mesh(c.lib.mergeGeometries(l),m);o.castShadow=o.receiveShadow=true;g.add(o)}
let ha=new T.InstancedMesh(mk(1,1,(u,v)=>[u-.5,v-.5,0]),BM('float q=length(w-.5)*2.;D=vec3(1.,.434,.08);diffuseColor.a=.22*pow(Sm(1.,0.,q),2.2);',{blending:2},'transformed=(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*4.;'),12),mt=new T.Matrix4;LP.forEach((a,i)=>ha.setMatrixAt(i,mt.makeTranslation(...a)));ha.frustumCulled=false;g.add(ha);
g.add(new T.Mesh(mk(1,1,(u,v)=>[(u-.5)*70,v*9,-52]),BM('float n=fb(vec2(w.x*9.+e*.03,w.y*2.)+9.);D=mix(vec3(.12,.07,.2),vec3(.4,.16,.23),n);diffuseColor.a=.5*pow(1.-w.y,1.4)*Sm(.1,.7,n);')));
let k=[],G=new T.BufferGeometry;for(let i=460;i--;)k.push(r(-6,6),r(.2,5.6),r(1,-30));G.setAttribute('position',new T.Float32BufferAttribute(k,3));
let o=new T.Points(G,X('float z=lz(lp.z),x=abs(lp.x)-5.3,y=lp.y-4.;D=vec3(.91,.6,.33);diffuseColor.a=(.12+.7*exp(-(x*x+y*y+z*z)*.1))*(.7+.3*sin(e*.9+lp.x*40.))*Sm(.5,.2,length(gl_PointCoord-.5));',0,'transformed+=vec3(.3,.2,.3)*sin(e*.2+position.zxy*5.);',new T.PointsMaterial({size:.032,transparent:true,depthWrite:false})));o.frustumCulled=false;g.add(o);
for(let[x,y,z,q]of[[-3.2,5.2,-3,14],[3.2,5.2,-11,12]]){let l=new T.PointLight('#ffb050',q,22,2);l.position.set(x,y,z);g.add(l)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}