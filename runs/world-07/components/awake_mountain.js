// the finished 300 m mountain, unrotated, origin at the glowing centre of its summit floor, sea at local y -300.5; params: part 1 tight agate coils with six rose ribbon turns and mossy seams (base r 149 m), 2 rose spiral summit floor r 12 m with glowing inner curl + light, rim ferns, moss, crystals and frost lace, 3 big ferns and crystal clusters along the slope seams, 4 waterfalls in carved beds with spray, 5 silver teal sea r 2100 m seen from above with horizon mist, reflecting loose_coast part 3 placed at local (0,-300,153) scale 1.3, 6 great North Wind frost ribbon wheeling round the summit with six-pointed snow
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt,exp,floor}=Math,N=2*PI,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;vec3 nb=vec3(0);float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float st(vec2 p){float R=length(p),a=atan(p.y,p.x+1e-5),k=mod(a+.5236,1.0472)-.5236,d=R*abs(sin(k)),x=R*cos(k);return max(Sm(.07,.025,d)*Sm(.48,.42,R),Sm(.06,.02,abs(x-.24-d*.8))*Sm(.16,.12,d));}
vec3 rose(float i){float z=hs(vec2(i,7.));return z<.28?vec3(.20,.022,.045):z<.62?vec3(.42,.10,.13):z<.86?vec3(.62,.19,.17):vec3(.50,.13,.10);}
vec3 slate(float i){float z=hs(vec2(i,9.));return z<.35?vec3(.055,.10,.17):z<.7?vec3(.11,.175,.28):z<.87?vec3(.17,.24,.33):vec3(.46,.15,.13);}
vec3 WP(float f){float s=sin(f),k=cos(f),R=50.+18.*k*k;return vec3(R*s,-7.+32.*s*s,-R*k);}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\nnormal=normalize(normal+(viewMatrix*vec4(nb,0.)).xyz);')};m.customProgramCacheKey=_=>'awake1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,sh=!m.transparent)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;d.rotation.order='YXZ';for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
Q=new T.PlaneGeometry(1,1),U1=19/30,
rad=d=>12+10*(1-exp(-d/6))+.25*d+52*exp(-(300-d)/14),
rel=u=>{let[a,b,H]=u<.2999?[0,.3,1.6]:u<U1-1e-4?[.3,U1,2.8]:[U1,1,2.5],x=(2*u-a-b)/(b-a);return H*max(0,1-abs(x)**3)},
P=(a,d,u,o=0)=>{let R=rad(d),s=10/6*exp(-d/6)+.25+52/14*exp(-(300-d)/14),l=sqrt(1+s*s),k=rel(u)*B(0,9,d)+o;return[(R+k/l)*sin(a),-.3-d+k*s/l,(R+k/l)*cos(a)]},
uo=(a,d)=>{let q=d/50-a/N;return q-floor(q)},
fern=()=>c.lib.mergeGeometries([...Array(7)].map((_,i)=>{let t=i*N/7+r(-.25,.25),l=r(.75,1.05),H=r(.5,.75);return mk(1,5,(u,v)=>{let R=.05+l*v,o=(u-.5)*.34*sin(PI*min(1,v*.88+.12));return[R*sin(t)+o*cos(t),H*v*(1.75-v),R*cos(t)-o*sin(t)]})})),
FM=()=>X(`float a=abs(w.x-.5)*2.,I=floor(id+.5);if(fwidth(w.y)<.05&&a>.14&&abs(fract(w.y*11.-a*1.3)-.5)>.36)discard;D=mix(vec3(.012,.10,.03),vec3(.10,.42,.09),clamp(w.y*.8+.4*(hs(vec2(I,3.))-.3),0.,1.))*(1.-.3*Sm(.14,0.,a));E=D*(.14+.25*w.y);`,{roughness:.55},'transformed.x+=uv.y*uv.y*.07*sin(e*2.1+id*1.7+position.x*3.);transformed.z+=uv.y*uv.y*.05*sin(e*1.6+id);'),
crys=()=>{let q=[[0,0,1,.13,0,0]];for(let i=0;i<4;i++){let t=i*1.57+r(-.4,.4);q.push([.16*sin(t),.16*cos(t),r(.4,.75),r(.07,.1),r(.25,.55)*cos(t),-r(.25,.55)*sin(t)])}let G=c.lib.mergeGeometries(q.map(([x,z,H,W,a,b])=>new T.LatheGeometry([[0,0],[W,0],[W*.85,H*.78],[0,H]].map(v=>new T.Vector2(...v)),6).rotateX(a).rotateZ(b).translate(x,-.04,z).toNonIndexed()));G.computeVertexNormals();return G},
CM=()=>X(`float fa=abs(dot(normalize(vNormal),normalize(vViewPosition))),z=hs(vec2(floor(id+.5),4.));vec3 k=z<.45?vec3(.62,.74,.82):vec3(.34,.14,.72);D=k*(.45+.6*Sm(0.,.8,lp.y))*(.85+.3*vn(lp.xy*14.+30.));E=k*(.10+.5*pow(1.-fa,2.)+.18*Sm(.5,1.,lp.y));diffuseColor.a=.88;`,{transparent:true,roughness:.08}),
RB=`float i=floor(b),f=b-i,fd=Sm(1.2,.3,fw),ln=Sm(.13+fw,.03,min(f,1.-f))*step(.45,hs(vec2(i+step(.5,f),5.)));`;
[0,
_=>{
A(mk(30,480,(u,v)=>{let t=-1+7.1*v;return[...P(N*t,min(304,max(0,50*(t+u))),u),u,t]}),X(`float u=w.x,V=length(vViewPosition),I=u<.3?0.:u<.63333?1.:2.,x=I<.5?(u-.15)/.15:I<1.5?(u-.46667)/.16667:(u-.81667)/.18333,ax=abs(x),al=w.y*90.+300.;
float b=x*(I<.5?7.:9.)+2.6*fb(vec2(al*.11,x*1.2+I*5.+20.))+.5*vn(vec2(al*.8,x*3.+9.))+60.+I*30.,fw=min(fwidth(b),2.);${RB}
vec3 av=I<.5?vec3(.42,.10,.12):vec3(.11,.165,.25);D=mix(av,I<.5?rose(i):slate(i),max(fd,.3));D=mix(D,vec3(.66,.50,.40),.7*ln*max(fd,.25));D*=.78+.4*vn(vec2(b*3.,al*.5));
float m=Sm(.70,.93,ax+.3*(fb(vec2(al*.5,x*4.+I*9.+30.))-.5))*Sm(-302.,-292.,lp.y);D=mix(D,mix(vec3(.018,.085,.02),vec3(.10,.27,.05),fb(vec2(al*1.6,x*22.+60.))),.9*m);D*=1.-.65*Sm(.965,1.,ax);
D*=mix(.5,1.,Sm(-300.,-295.,lp.y+3.*vn(vec2(al*.2,3.))));rg=mix(.2,.95,m);E=D*.13;`,{roughness:.3}))},
_=>{
let FY=R=>-.003*max(0,R-3.5)**2;
A(mk(72,41,(u,v)=>{let R=12.3*v,a=u*N;return[R*sin(a),FY(R)-.9*B(11.85,12.35,R),R*cos(a)]}),X(`vec2 q=lp.xz;float V=length(vViewPosition),R=length(q)+1e-4,an=atan(q.y,q.x+1e-5)/6.28318,s=R/2.4-an,t=fract(s),x=2.*t-1.,b=t*13.+2.2*fb(q*.42+30.)+.5*vn(q*2.3+50.)+40.,fw=length(vec2(dFdx(R),dFdy(R)))*5.6;${RB}
D=mix(vec3(.42,.10,.12),rose(i),max(fd,.25));D=mix(D,vec3(.70,.53,.43),.75*ln*fd);D*=.8+.35*vn(vec2(b*4.,an*30.+40.));
float d=min(t,1.-t)*2.4,ed=Sm(.07,.015,d);nb=vec3(q.x,0.,q.y)/R*x*x*x*.38*Sm(.3,1.5,R);
float pu=Sm(.56,.64,fb(q*.55+70.))*Sm(2.5,4.,R);D*=1.-.35*pu;rg=mix(.27,.06,pu);D*=1.-.6*ed;
float mo=Sm(.24,.04,d+.35*(fb(q*3.+20.)-.4))*Sm(5.5,10.,R);D=mix(D,mix(vec3(.02,.09,.02),vec3(.10,.27,.05),vn(q*19.+40.)),.85*mo);rg=mix(rg,.95,mo);
float fr=Sm(9.2,11.8,R+1.5*(fb(q*.7+9.)-.5))*Sm(-5.,-8.5,q.y),la=Sm(.09,.02,abs(vn(q*4.+15.)-.5))+.7*Sm(.08,.02,abs(vn(q*9.+35.)-.5));D=mix(D,vec3(.62,.78,.92),fr*min(1.,.2+.7*la));
E=D*.12;float inr=Sm(2.75,2.2,R),pl=.88+.12*sin(e*1.3-s*4.);E+=vec3(1.,.135,.25)*(2.6*Sm(.035,.012,d)+.75*exp(-d*9.))*inr*pl+vec3(1.,.4,.45)*1.6*Sm(.12,.03,R);D*=1.-.6*Sm(.05,.02,d)*inr;
vec2 c0=floor(q*26.),cf=fract(q*26.)-.5;float z=hs(c0);E+=step(.965,z)*Sm(.3,.08,length(cf))*pow(.5+.5*sin(e*2.+z*900.),6.)*vec3(1.4,1.15,.9)*Sm(16.,6.,V);`,{roughness:.27}));
let at=(d,a,R,s)=>{d.position.set(R*sin(a),FY(R)-.03,-R*cos(a));d.rotation.y=r(0,N);let k=s*(.55+.45*B(.2,.8,abs(a)));d.scale.set(k,k*r(.8,1.1),k)};
I(130,fern(),FM(),d=>at(d,r(-PI,PI),r(10.9,12.05),r(.28,.6)));
I(80,new T.SphereGeometry(1,9,5,0,N,0,PI/2),X('float n=vn(lp.xz*17.+id*5.+30.)*.6+.4*vn(lp.xy*38.+60.);D=mix(vec3(.014,.075,.018),vec3(.13,.32,.05),n*(.4+.7*lp.y));E=D*.14;',{roughness:1},'transformed*=.85+.35*vn(position.xz*3.+id*7.+20.);'),d=>{let s=r(.12,.42);at(d,r(-PI,PI),r(10.8,12),1);d.scale.set(s,s*r(.35,.6),s*r(.7,1.1))});
I(26,crys(),CM(),(d,i)=>{at(d,(i%2?1:-1)*(.3+2.8*(i+.5)/26)+r(-.08,.08),r(11.2,11.9),r(.45,1.15));d.rotation.x=r(-.12,.12)});
let l=new T.PointLight('#ff5a78',5,7,2);l.position.set(0,.6,0);g.add(l)},
_=>{
let pl=(d,s)=>{let u=c.pick([0,.3,U1]),t=c.rng()**.8*5.8+.15,a=(t-u)*N,q=P(a,50*t,u,.2);d.position.set(...q);d.rotation.set(.75,a,r(-.3,.3));d.scale.set(s,s*r(.8,1.2),s)};
I(200,fern(),FM(),d=>pl(d,r(1.4,3.6)));I(62,crys(),CM(),d=>pl(d,r(2.5,7)))},
_=>{
let F=[],Z=[];[[.15,8],[-.75,55],[.95,95],[1.75,20],[2.5,70],[-2.75,12],[-2.05,105],[-1.4,30]].forEach(([a,d0],n)=>{let W=r(4.5,6.5);F.push(mk(4,120,(u,v)=>{let d=d0+(301-d0)*(1-v),A1=a+.02*sin(d*.06+n)+(u-.5)*W*(.6+.4*(1-v))/rad(d);return[...P(A1,d,uo(A1,d),.8),u+2*n,(d-d0)/40]}));
for(let i=0;i<4;i++){let R=rad(300)+r(-2,5),q=a+r(-.03,.03);Z.push([R*sin(q),-299+r(0,3),R*cos(q),r(10,20)])}});
A(c.lib.mergeGeometries(F),BM(`float n=floor(w.x*.5),u=clamp(w.x-2.*n,0.,1.),a=abs(u-.5)*2.,s=.6*vn(vec2(u*9.+n*9.,w.y*16.-e*2.2+190.))+.4*vn(vec2(u*24.+n*5.,w.y*42.-e*4.5+290.)),wa=Sm(.62,.4,a+.25*(s-.5));vec3 bd=mix(vec3(.035,.05,.075),vec3(.04,.14,.035),Sm(.75,.95,a+.4*(vn(vec2(w.y*60.,u*5.+n))-.5)));D=mix(bd,mix(vec3(.42,.58,.70),vec3(.98,.93,.87),s),wa);diffuseColor.a=max(wa*(.6+.4*s),.85*Sm(1.,.8,a))*Sm(0.,.06,w.y);`));
I(Z.length,Q,BM('vec2 q=(w-.5)*2.;float n=fb(q*1.7+id*3.+vec2(e*.08,20.-e*.1));D=mix(vec3(.62,.66,.74),vec3(1.,.86,.70),Sm(-.5,.7,q.x+q.y));diffuseColor.a=.5*Sm(.9,.15,length(q)+.7*(n-.5))*Sm(1.,.75,length(q));',0,`transformed=${BB};`),(d,i)=>{let[x,y,z,s]=Z[i];d.position.set(x,y,z);d.scale.setScalar(s)})},
_=>{
let M=[[330,-520,1.15],[600,-820,1.65],[-300,-560,1.25],[-640,-800,1.7],[-520,-400,.9]].map(([x,z,s])=>`vec3(${(x*1.3).toFixed(2)},${(z*1.3+153).toFixed(2)},${(s*1.3).toFixed(3)})`);
A(mk(64,12,(u,v)=>[2100*v*sin(u*N),-300.5,2100*v*cos(u*N)]),BM(`vec3 P=lp+og,rd=normalize(P-cameraPosition);float V=length(P-cameraPosition);vec2 q=lp.xz;
vec2 n=(vec2(vn(q*vec2(.05,.09)+e*.06),vn(q*vec2(.05,.09)+vec2(70.,-e*.05)))-.5)*.17*Sm(1500.,200.,V)+(vec2(vn(q*.4+e*.3),vn(q*.4+vec2(9.,-e*.3)))-.5)*.12*Sm(520.,60.,V)+(vec2(vn(q*.012+e*.01),vn(q*.012+30.))-.5)*.06;
vec3 No=normalize(vec3(n.x,1.,n.y)),RR=reflect(rd,No);RR.y=abs(RR.y)+.008;RR=normalize(RR);float fr=mix(.12,1.,pow(1.-clamp(dot(-rd,No),0.,1.),2.6));
vec3 k=mix(vec3(.76,.62,.55),vec3(.12,.31,.57),Sm(0.,.5,RR.y));k=mix(k,vec3(.70,.79,.86),.3);
vec3 C[5]=vec3[5](${M});float fo=Sm(7.,1.,abs(length(q)-151.-2.5*sin(e*.5+vn(q*.08)*9.)));
for(int i=4;i>=0;i--){vec3 c=C[i];float dm=length(q-c.xy)-83.*c.z;fo=max(fo,.6*Sm(9.,1.,abs(dm-3.)));float a=dot(RR.xz,RR.xz)+1e-5,t=dot(c.xy-q,RR.xz)/a;if(t<=0.)continue;float y=RR.y*t/c.z,d=length(q+RR.xz*t-c.xy)/c.z,pr=48.-.165*y+34.*exp(-y/10.),m=Sm(pr+3.,pr-3.,d)*step(y,228.);if(m<=0.)continue;
float bw=abs(fract(y/34.+.2)-.5),b=Sm(.35,.24,bw),hz=min(1.,1.-exp(-t*t*8e-7)+.4*exp(-y/45.));vec3 s=mix(vec3(.05,.08,.14),vec3(.22,.07,.09),Sm(.35,.65,vn(vec2(y*.07+float(i)*9.,3.))));k=mix(k,mix(s,vec3(.74,.60,.55),hz),m*(.1+.8*b));}
vec3 U=mix(vec3(.012,.085,.15),vec3(.03,.27,.34),fb(q*.011+40.));U=mix(U,vec3(.06,.42,.43),.7*Sm(215.,155.,length(q)+30.*(fb(q*.03+20.)-.5)));
D=mix(U,k,fr);D+=vec3(.55,.62,.66)*.28*Sm(.60,.78,fb(q*vec2(.006,.016)+vec2(e*.01,60.)))*Sm(.35,.7,vn(q*vec2(.09,.2)+e*.1));
float sd=max(0.,dot(RR,normalize(vec3(.88,.32,-.34))));D+=vec3(1.,.66,.36)*(1.6*pow(sd,180.)+.6*pow(sd,14.)*Sm(.5,.8,vn(q*vec2(.1,.22)+vec2(e*.2,-e*.15))));
D=mix(D,vec3(.80,.86,.88),.75*fo*Sm(.3,.62,vn(q*.35+e*.12)));
#ifdef USE_FOG
D=mix(D,fogColor,Sm(500.,1900.,V));
#endif
`,{transparent:false,depthWrite:true}),false);
A(mk(64,1,(u,v)=>[2090*sin(u*N),-301+400*v,2090*cos(u*N)]),BM(`float n=fb(vec2(lp.x*.004+lp.z*.003+40.,lp.y*.02+20.));D=vec3(.58,.50,.55);
#ifdef USE_FOG
D=fogColor;
#endif
diffuseColor.a=Sm(1.,.72,w.y+.16*(n-.5));`,{fog:false}),false).renderOrder=-6},
_=>{
let FR='vec3 F=normalize(WP(f+.02)-P),Rn=normalize(cross(F,vec3(0.,1.,0.))),Un=cross(Rn,F);';
A(mk(8,240,(u,v)=>[u-.5,v,0]),BM(`float x=abs(w.x-.5)*2.,n=fb(vec2(w.x*6.+30.,w.y*34.-e*.35+50.)),m=vn(vec2(w.x*26.+9.,w.y*60.-e*.6+90.)),ed=Sm(.62,.95,x);D=mix(vec3(.17,.47,.86),vec3(.78,.91,1.),clamp(n*.9+.35*ed+.25*(m-.5),0.,1.));
vec2 q=vec2(w.x*6.,w.y*200.),o=floor(q);q=fract(q)-.5;float z=hs(o+7.),s=st(q*1.05)*step(.45,z)*(.35+.65*pow(.5+.5*sin(e*1.7+z*60.),3.));D+=vec3(1.,.93,.82)*.8*s;
diffuseColor.a=min(.92,(.16+.5*Sm(.3,.75,n)+.35*ed*m+.6*s)*Sm(1.,.9,x+.25*(m-.5)))*Sm(0.,.12,w.y)*Sm(1.,.94,w.y);`,{},`{float v=position.y,f=-2.3+v*3.7+e*.05,tp=Sm(-.02,.3,v)*Sm(1.03,.85,v);vec3 P=WP(f);${FR}float c=v*19.+e*.3,th=.95*sin(v*13.+e*.35);P+=3.2*(cos(c)*Un+sin(c)*Rn);transformed=P+(cos(th)*Un+sin(th)*Rn)*position.x*6.*tp;}`),false);
I(330,Q,BM('vec2 q=w-.5;float s=st(q);if(s<.02)discard;D=mix(vec3(.55,.80,1.),vec3(1.5,1.2,.85),hs(vec2(floor(id+.5),2.)));diffuseColor.a=s*.9;',{fog:false},`{float a=float(gl_InstanceID),v=hs(vec2(a,1.)),k=fract(e*(.05+.04*hs(vec2(a,2.)))+hs(vec2(a,3.))),f=-2.3+v*3.7+e*.05,R=e*(.5+hs(vec2(a,8.)))+a,z=.3+.5*hs(vec2(a,4.));vec3 P=WP(f)+(vec3(hs(vec2(a,5.)),hs(vec2(a,6.)),hs(vec2(a,7.)))-.5)*9.-vec3(0.,k*16.,0.);
if(a<90.5){z=.03+.05*hs(vec2(a,4.));P=vec3((hs(vec2(a,5.))-.5)*18.+.5*sin(e*.6+a),6.5*(1.-k),(hs(vec2(a,7.))-.5)*16.-2.+.4*cos(e*.5+a));}
float C=cos(R),S=sin(R);vec3 b=${BB.replaceAll('position.x','(position.x*C-position.y*S)').replaceAll('position.y)','(position.x*S+position.y*C))')};transformed=P+b*z*Sm(0.,.1,k)*Sm(1.,.88,k);}`))}
][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}