// HD film set; params: part 1 two torn film halves 4x5 m each, 1 m above origin, facing +Z, gold gap + light (left six crumbs zigzag in a honey lane, right Wend's hand with scored mushroom tart); 2 sealed glass 24x14 m at local z 0 seen from the -Z side, blurred plaza painted 2.6 m behind it (invisible from +Z), palm print at local (1,1.2), brass frame; 3 thirty glowing pastry crumbs around the origin, mostly left and right, spilling toward -Z
export function build(T,p,c){let g=new T.Group,{sin,cos,PI}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
float jg(float y){return .3*(vn(vec2(y*1.3,2.))-.5)+.12*(vn(vec2(y*7.,9.))-.5);}
void fg(inout vec3 k,vec2 p,vec2 a,vec2 b,float r,vec3 c,float n){vec2 o=b-a;float L=length(o);o/=L;vec2 u=vec2(dot(p-a,o),dot(p-a,vec2(-o.y,o.x)));float d=length(vec2(u.x-clamp(u.x,0.,L),u.y))/r;
if(d<1.16)k*=mix(1.,.18,Sm(1.16,1.,d));
if(d<1.){vec3 s=c*(1.2-.85*d*d)*(1.-.22*u.y/r)*(.9+.2*vn(p*28.+90.));
if(n>.5){for(int j=0;j<2;j++)for(int m=0;m<2;m++){float x=L-.27-.42*float(j)-.035*float(m)+.9*u.y*u.y;s*=1.-.55*Sm(.018,.003,abs(u.x-x))*Sm(1.,.6,d);}
vec2 m=(u-vec2(L+.06,.02))/vec2(.1,.115);float z=length(m);if(z<1.15)s*=.55;if(z<1.)s=vec3(.6,.36,.25)*(1.12-.35*z*z)+vec3(.12)*Sm(.5,.1,length(m-vec2(.2,-.3)));}
k=s;}}
vec3 lf(vec2 q){float hz=.35,ax=abs(q.x),v=(q.y-hz)/max(ax,.01),sd=sign(q.x)+3.;vec3 k=mix(vec3(.8,.42,.2),vec3(.13,.22,.42),Sm(0.,2.5,q.y));
float hu=3.2/max(ax,.01);
if(ax>.3&&v>-.35&&v<1.15+.35*hs(vec2(floor(hu),sd))){k=vec3(.26,.15,.07)*(.65+.6*vn(vec2(hu*9.,v*14.+40.)));vec2 o=abs(fract(vec2(hu,v*2.2))-.5);if(max(o.x,o.y)>.44)k=vec3(.06,.028,.014);else if(max(o.x,o.y)<.2&&hs(floor(vec2(hu,v*2.2))+sd*9.+30.)>.35)k=vec3(.8,.4,.11);if(v>1.)k=vec3(.06,.08,.12)*(.7+.5*fract(v*16.));k*=.6+.3*ax;}
else if(q.y<hz){float d=1./(hz+.15-q.y);vec2 u=vec2(q.x*d*4.+60.,d*8.);u.x+=.5*mod(floor(u.y),2.);vec2 f=abs(fract(u)-.5)*2.;k=mix(vec3(.12,.06,.024),vec3(.2,.1,.04),hs(floor(u)))*(.75+.4*vn(u*7.))*(1.-.75*Sm(.7,.98,pow(pow(f.x,4.)+pow(f.y,4.),.25)));k+=vec3(.3,.15,.05)*.25*exp(-ax*2.);k*=1.-.35*Sm(1.,2.,ax);}
for(int i=0;i<6;i++){float I=float(i),t=I/5.,s=mix(.04,.25,t*t);vec2 a=(q-vec2((mod(I,2.)<.5?-1.:1.)*mix(.12,.75,t)-.08,mix(.2,-1.75,pow(t,1.3))))/s;k*=1.-.8*Sm(1.,.55,length((a-vec2(1.,-.85))*vec2(.5,1.7)));
float fl=.86+.14*sin(a.y*16.+4.*vn(a*3.+I*5.+20.)),u=(a.y-1.)/.55;
if(max(abs(a.x),abs(a.y))<=1.)k=vec3(.584,.254,.045)*1.1*fl*(1.-.45*step(.8,vn(a*4.5+I*9.+30.)));if(u>0.&&u<1.&&abs(a.x-u*.55)<1.)k=vec3(.871,.527,.162)*1.15*(.88+.24*vn(a*8.+40.));u=(a.x-1.)/.55;if(u>0.&&u<1.&&abs(a.y-u*.55)<1.)k=vec3(.195,.069,.0116)*fl;}
return k;}
vec3 rt(vec2 q){vec2 t=q-vec2(-.35,.45),A=vec2(.35,-.75),ux=normalize(vec2(1.3,-1.75));float R=length(t),a=atan(t.y,t.x),u=dot(q-A,ux),v=dot(q-A,vec2(-ux.y,ux.x));
vec3 k=mix(vec3(.578,.127,.0116),vec3(.023,.0048,.0018),Sm(.9,2.8,R)),s=vec3(.40,.18,.085);
vec3 B[6]=vec3[6](vec3(1.4,1.85,.36),vec3(1.72,.85,.22),vec3(.72,2.2,.2),vec3(-1.6,2.02,.3),vec3(-1.72,-1.35,.25),vec3(-.75,-2.1,.38));for(int i=0;i<6;i++)k+=vec3(.5,.17,.035)*.32*Sm(B[i].z,B[i].z*.55,length(q-B[i].xy));
vec3 k0=k;
fg(k,q,A,A+ux*1.3,.42,s,0.);
for(int i=0;i<4;i++){float f=float(i);fg(k,q,A,vec2(-1.68+.27*f,-.05-.36*f),.2,s+vec3(.16,.07,.01)*Sm(1.,2.,length(q-A)),1.);}
fg(k,q,A+vec2(-.3,.1),A,.6,s,0.);
if(k!=k0){k*=1.-.45*Sm(.03,.006,abs(length(q-vec2(.8,-1.2))-.62))*Sm(.9,.5,length(q-A));k*=mix(1.,.22,Sm(1.52,1.12,length(t-vec2(.12,-.16))));}
if(u>.62+.16*vn(vec2(v*26.+40.,3.))&&abs(v)<.68+.03*sin(u*30.)){float n=abs(fract(v*9.)-.5),y=fract(u*11.-n*1.4);k=vec3(.42,.19,.035)*(.4+.75*Sm(0.,.35,y)*Sm(1.,.65,y))*(1.2-1.3*v*v)*(.8+.4*vn(vec2(u,v)*60.+90.));if(abs(u-.95)<.03)k*=.5;}
if(R<1.22+.035*cos(a*26.)){k=vec3(.50,.23,.06)*(.72+.35*cos(a*26.))*(.85+.3*vn(t*18.+40.))*(1.05-.35*dot(t,vec2(.6,-.7)));
if(R<1.02){k=vec3(.80,.60,.30)*(1.-.22*R*R)*(.8+.35*fb(t*7.+30.))*(1.-.22*dot(t,vec2(.6,-.7)));
for(int i=0;i<8;i++){float b=float(i)*.7854+.3927;vec2 n=vec2(cos(b),sin(b)),o=t-n*.62,m=vec2(dot(o,vec2(-n.y,n.x)),dot(o,n)),z=m-vec2(.02,-.025);
k*=1.-.5*max(Sm(1.2,.8,length(z/vec2(.18,.15)))*step(-.03,z.y),Sm(.075,.045,abs(z.x))*step(abs(z.y+.08),.1));
float cd=m.y>0.?length(m/vec2(.17,.145)):9.,sd=max(abs(m.x)/(.045-.1*m.y),abs(m.y+.07)/.085);if(min(cd,sd)<1.)k=mix(vec3(.4,.19,.06),vec3(.13,.042,.012),Sm(.62,.95,min(cd,sd)))*(.8+.4*vn(m*50.+90.));}
k*=mix(.28,1.,Sm(1.02,.8,R));k+=vec3(.5,.52,.5)*.75*exp(-dot((t-vec2(-.42,.5))*vec2(1.,1.3),(t-vec2(-.42,.5))*vec2(1.,1.3))*9.);}
float x=t.x+.02*sin(t.y*9.);if(x>.05&&x<.08)k=vec3(1.05,.6,.16);if(abs(x)<=.05)k=vec3(.055,.016,.005);}
vec2 Q=q-vec2(.62,-.1);if(R<1.2)k*=1.-.5*Sm(.36,.2,length((Q+vec2(.05,.05))*vec2(1.,.7)));
fg(k,q,vec2(.8,-.8),vec2(.6,-.08),.21,s*1.15,0.);
float rr=length(Q*vec2(1.,.72)+vec2(0,.05)),z=rr*24.;if(sg(q,vec2(.8,-.8),vec2(.6,-.08))<.185&&rr<.2)k*=1.-.45*Sm(.6,.2,fwidth(z))*Sm(.2,.42,abs(fract(z)-.5))*Sm(.2,.15,rr);
return k;}
`,
X=(f='',o,q='',m=c.pbr('#fff',{side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;let hv=h.slice(0,h.indexOf('void fg'))+'\n';s.vertexShader=hv+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=0.;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'hdfilm23'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
S=(a,b,f,m)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:Q,uv:U}=G.attributes,i=0;for(;i<Q.count;i++)Q.setXYZ(i,...f(U.getX(i),U.getY(i)));G.computeVertexNormals();let o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=!m.transparent;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D,i=0;for(;i<n;i++){d.rotation.set(0,0,0);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o)};
[0,
_=>{S(1,1,(u,v)=>[(u-.5)*8.2,1+5*v,0],X(`vec2 p=lp.xy;float x=p.x-jg(p.y),ax=abs(x);if(ax<.012||abs(p.x)>4.08-.09*vn(vec2(p.y*9.,5.))||abs(p.y-3.5)>2.49-.06*vn(vec2(p.x*9.+50.,2.)))discard;vec2 q=vec2(p.x-sign(x)*2.,p.y-3.5);vec3 k;
if(ax<.36){vec2 s=abs(vec2(ax-.2,fract(p.y/.42)*.42-.21));if(max(s.x,s.y)<.075)discard;k=vec3(.03,.015,.008)+vec3(1.,.45,.1)*1.1*exp(-ax*11.);}else k=x<0.?lf(q):rt(q);
k+=vec3(1.,.6,.25)*.35*Sm(3.96,4.04,abs(p.x));k*=(.97+.05*hs(floor(p*60.)+floor(e*12.)*7.))*(.98+.02*sin(e*9.+2.*sin(e*3.7)));D=vec3(.01);E=k*.78;`,{roughness:1}));
S(1,1,(u,v)=>[(u-.5)*2.4,.8+5.4*v,.03],BM('float d=abs(lp.x-jg(lp.y)),f=.85+.15*sin(e*8.+lp.y*5.+2.*sin(e*3.));D=vec3(1.,.56,.17)*1.5;diffuseColor.a=min(1.,Sm(.035,.008,d)+.3*exp(-d*7.))*f*Sm(0.,.06,w.y)*Sm(1.,.94,w.y)*Sm(1.2,.8,abs(lp.x));',{blending:2,fog:false}));
S(1,1,(u,v)=>[(u-.5)*15,-1+9.5*v,-.3],BM('vec2 q=(w-.5)*2.;D=mix(vec3(.6,.5,.5),vec3(1.,.47,.12),Sm(-.3,.3,q.x));diffuseColor.a=.14*pow(Sm(1.,.15,length(q)),1.5);',{blending:2,fog:false}));
let l=new T.PointLight('#ffb050',20,20,2);l.position.set(.5,3.3,1.6);g.add(l)},
_=>{S(1,1,(u,v)=>[(.5-u)*25,13.9*v,2.6],X(`vec2 q=lp.xy;vec3 AM=vec3(1.,.47,.13),k=mix(vec3(.3,.1,.17),vec3(.012,.02,.1),Sm(2.,12.,q.y));
for(int i=0;i<9;i++){float I=float(i),x=(I-4.)*3.1+.6*sin(I*5.),H=4.5+3.8*hs(vec2(I,4.)),m=mod(I,3.);vec2 a=abs(vec2(q.x-x,q.y-2.2-H*.5))/vec2(1.5,H*.5);float d=pow(pow(a.x,4.)+pow(a.y,4.),.25);k=mix(k,(m<1.?vec3(.1,.045,.02):m<2.?vec3(.26,.2,.13):vec3(.02,.09,.1))*.6,Sm(1.3,.75,d));a=abs(vec2(q.x-x,q.y-2.2-H*.68))/vec2(1.05,H*.2);k+=(hs(vec2(I,9.))<.5?AM:vec3(.39,.6,1.))*.5*Sm(1.6,.1,length(a*a));}
k=mix(k,mix(vec3(.03,.025,.07),vec3(.24,.12,.16),vn(vec2(q.x*1.2+40.,q.y*.35))),Sm(2.9,1.7,q.y));
k+=AM*.45*exp(-dot((q-vec2(1.6,.7))*vec2(.7,1.5),(q-vec2(1.6,.7))*vec2(.7,1.5)));k=mix(k,vec3(.02,.2,.23),.85*Sm(.75,.3,length((q-vec2(1.6,1.2))*vec2(1.1,.9))));
for(int i=0;i<20;i++){float I=float(i),rw=floor(I/10.),x=(mod(I,10.)-4.5)*2.2+.5*sin(I*7.);if(abs(x)<2.6)x+=sign(x)*2.4;float y=1.5-.55*rw;vec2 u=q-vec2(x,y);k=mix(k,vec3(.1,.04,.07)*(.5+hs(vec2(I,2.))),.8*Sm(.65,.2,length(u*vec2(1.3,.9))));k+=vec3(.35,.52,.85)*.55*Sm(.42,.05,length(u-vec2(0.,.62)));}
D=vec3(.01);E=k*.85;`,{side:0,roughness:1}));
S(1,1,(u,v)=>[(.5-u)*24,14*v,0],BM(`vec2 q=lp.xy,h=q-vec2(1.,1.2);float n=fb(q*vec2(.7,.4)+20.),R=length(h*vec2(1.,.85)),d=length(h*vec2(1.,.85))-.048;for(int i=0;i<4;i++){float f=float(i)-1.5;d=min(d,sg(h,vec2(f*.024,.03),vec2(f*.034,.125-.012*abs(f)))-.0125);}d=min(d,sg(h,vec2(.035,-.02),vec2(.085,.04))-.014);
D=mix(vec3(.09,.1,.26),vec3(.36,.28,.42),n);diffuseColor.a=.4+.2*n;float bl=Sm(.36,.12,R+.06*(vn(q*14.+30.)-.5));D=mix(D,vec3(.7,.72,.85),.7*bl);diffuseColor.a+=.3*bl;D=mix(D,vec3(.62,.44,.34),Sm(.008,-.006,d));diffuseColor.a=mix(diffuseColor.a,.92,Sm(.008,-.006,d));
float s=Sm(.12,0.,abs(fract((q.x+q.y*.4)/9.+.2)-.5));D+=vec3(.5,.55,.75)*.12*s;vec2 g0=abs(vec2(abs(q.x)-2.1,q.y-3.5))-vec2(1.7,2.2);D+=vec3(1.,.5,.15)*.16*Sm(.5,-.4,max(g0.x,g0.y));`,{side:0}));
let B=X('float a=sin((lp.y>13.8?lp.x:lp.y)*5.+w.x*12.566),n=vn(lp.xy*6.+90.);D=mix(vec3(.04,.04,.024),vec3(.479,.231,.045),Sm(-.6,.35,a))*(.7+.5*n);E=D*.22;',{metalness:.5,roughness:.35});
for(let s of[-1,1])S(12,8,(u,v)=>[s*12.2+.3*sin(u*N),14.4*v,.3*cos(u*N)],B);S(12,24,(u,v)=>[(v-.5)*25,14.25+.3*sin(u*N),.3*cos(u*N)],B)},
_=>{let l=[];for(let i=0;i<30;i++){let far=i<22,a=far?(i%2?1:-1)*PI/2+r(-.75,.75):i*2.4,R=far?r(.38,.73):r(.08,.33);l.push([R*sin(a),-.32+R*cos(a),r(.024,.04),r(0,N)])}
I(30,new T.BoxGeometry(1,1,1,3,3,3),X(`vec3 a=lp*1.2;float y=lp.y*30.+5.*vn(lp.xz*4.+id*3.+20.),n=vn((abs(lp.x)>.49?lp.zy:abs(lp.z)>.49?lp.xy:lp.xz)*6.+id*5.+40.);D=mix(vec3(.72,.4,.14),vec3(.95,.74,.42),.5+.5*sin(y))*(.8+.35*n);if(n>.8)D*=.35;D=mix(D,vec3(.98,.95,.88),.6*Sm(.3,.5,lp.y)*Sm(.35,.6,vn(lp.xz*9.+id*7.+50.)));E=vec3(1.,.527,.162)*(.3+.7*D.r)*(.8+.06*sin(e*1.5+id));`,{roughness:.85},'id=float(gl_InstanceID);transformed+=(vec3(vn(position.yz*3.+id*9.+50.),vn(position.xz*3.+id*7.+60.),vn(position.xy*3.+id*5.+70.))-.5)*.2;'),(d,i)=>{let[x,z,s,a]=l[i];d.position.set(x,s*.5,z);d.rotation.set(i%5?0:.4,a,i%7?0:.3);d.scale.setScalar(s)});
let Q=new T.PlaneGeometry(1,1).rotateX(-PI/2);
I(30,Q,BM('vec2 a=abs(w-.5);D=vec3(.002,.002,.005);diffuseColor.a=.8*Sm(.5,.36,max(a.x*1.1,a.y));'),(d,i)=>{let[x,z,s]=l[i];d.position.set(x,.008,z+s*.8);d.scale.set(s*1.3,1,s*2.4)});
S(1,1,(u,v)=>[(u-.5)*2.6,.005,-.32+(.5-v)*2.6],BM('float q=length(w-.5)*2.;D=vec3(1.,.527,.162);diffuseColor.a=.38*pow(Sm(1.,0.,q),1.3)*(.7+.5*vn(lp.xz*12.+40.));',{blending:2}))}][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}