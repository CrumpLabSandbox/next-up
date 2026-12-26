// summit of the finished mountain and its view, unrotated, origin at the glowing centre of the summit floor, sea at local y -300.5; params: part 2 polished garnet agate floor r 12 m with carved five-turn mossy groove, rose glow to 5 m + light, rim ferns, moss, crystals, frost lace; 5 teal-silver sea r 6000 m (depth clamped so the camera far plane never clips it) with mist wall, reflects far_coils at local (0,-300,153) scale 1.3; 6 North Wind as five twisting frost strands with powder veil and 700 flakes; 7 seventy low cloud cards in banks round the far mountains; 8 extra contact shadow disc for one figure (origin at feet, move it with the figure); 9 molten amber zipper scar 220 m along -Z, its +Z end bent 112 m down
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt,hypot}=Math,N=2*PI,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;vec3 nb=vec3(0);float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float st(vec2 p){float R=length(p),a=atan(p.y,p.x+1e-5),k=mod(a+.5236,1.0472)-.5236,d=R*abs(sin(k)),x=R*cos(k);return max(Sm(.07,.025,d)*Sm(.48,.42,R),Sm(.06,.02,abs(x-.24-d*.8))*Sm(.16,.12,d));}
vec3 rose(float i){float z=hs(vec2(i,7.));return z<.3?vec3(.13,.018,.035):z<.62?vec3(.27,.055,.075):z<.82?vec3(.40,.11,.11):vec3(.30,.075,.065);}
vec3 WP(float f){float s=sin(f),k=cos(f),R=50.+18.*k*k;return vec3(R*s,-7.+32.*s*s,-R*k);}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q).replace('#include <project_vertex>','$&\ngl_Position.z=min(gl_Position.z,gl_Position.w*.999999);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\nnormal=normalize(normal+(viewMatrix*vec4(nb,0.)).xyz);')};m.customProgramCacheKey=_=>'crest1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
CA='vec3 cA=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cU=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
A=(G,m,sh=!m.transparent)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;d.rotation.order='YXZ';for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
Q=new T.PlaneGeometry(1,1),
fern=()=>c.lib.mergeGeometries([...Array(7)].map((_,i)=>{let t=i*N/7+r(-.25,.25),l=r(.75,1.05),H=r(.5,.75);return mk(1,5,(u,v)=>{let R=.05+l*v,o=(u-.5)*.34*sin(PI*min(1,v*.88+.12));return[R*sin(t)+o*cos(t),H*v*(1.75-v),R*cos(t)-o*sin(t)]})})),
crys=()=>{let q=[[0,0,1,.13,0,0]];for(let i=0;i<4;i++){let t=i*1.57+r(-.4,.4);q.push([.16*sin(t),.16*cos(t),r(.4,.75),r(.07,.1),r(.25,.55)*cos(t),-r(.25,.55)*sin(t)])}let G=c.lib.mergeGeometries(q.map(([x,z,H,W,a,b])=>new T.LatheGeometry([[0,0],[W,0],[W*.85,H*.78],[0,H]].map(v=>new T.Vector2(...v)),6).rotateX(a).rotateZ(b).translate(x,-.04,z).toNonIndexed()));G.computeVertexNormals();return G};
({2:_=>{
let FY=R=>-.003*max(0,R-3.5)**2;
A(mk(72,41,(u,v)=>{let R=12.3*v,a=-u*N;return[R*sin(a),FY(R)-.9*B(11.85,12.35,R),R*cos(a)]}),X(`vec2 q=lp.xz;float V=length(vViewPosition),R=length(q)+1e-4,an=atan(q.y,q.x+1e-5)/6.28318,s=R/2.4-an,t=fract(s),x=2.*t-1.,fR=length(vec2(dFdx(R),dFdy(R)));
float b0=t*10.+2.4*fb(q*.42+30.)+.6*vn(q*1.7+50.)+40.,b=b0+.85*sin(b0*.95+5.*vn(q*.23+15.)),fw=min(2.,fR*6.),i=floor(b),f=b-i,fd=Sm(1.2,.3,fw);
D=mix(rose(i),rose(i+1.),Sm(1.-min(.5,fw+.06),1.,f));D=mix(vec3(.25,.055,.065),D,max(fd,.25));
D*=1.+.45*(hs(vec2(floor(b*7.),3.))-.5)*Sm(.9,.25,fw*7.)*step(.4,hs(vec2(i,11.)));
float ln=Sm(.07+fw,.02,min(f,1.-f))*step(.8,hs(vec2(i+step(.5,f),5.)));D=mix(D,vec3(.46,.33,.28),.22*ln*fd);
float c1=fb(q*1.5+11.),c2=fb(q*9.+60.);D*=.6+.5*c1+.35*c2;D=mix(D,D*1.55+vec3(.030,.012,.014),.6*Sm(.48,.8,c1));
float nr=Sm(16.,6.,V),ck=Sm(.012,.002,abs(fb(q*.9+80.)-.5))*Sm(.5,.7,vn(q*.5+12.));D*=1.-.6*ck*nr;
vec2 u=q*1.6+90.,o=floor(u);u=fract(u)-.5-.6*(vec2(hs(o),hs(o+9.))-.5);float qr=.04+.08*hs(o+5.),qd=length(u)+.05*(vn(q*14.+20.)-.5),qz=step(.86,hs(o+17.));D*=1.-.45*qz*Sm(qr*1.7,qr*1.1,qd);D=mix(D,vec3(.45,.40,.42)*(.7+.6*vn(q*34.+30.)),.85*qz*Sm(qr,qr*.75,qd));
float d=min(t,1.-t)*2.4,hw=max(.04,fR*.8),ed=Sm(hw*1.25,hw*.6,d)*min(1.,.25+.04/hw),bv=Sm(.13,.05,d)*(1.-Sm(.05,.03,d));
nb=vec3(q.x,0.,q.y)/R*(x*x*x*.22+sign(x)*.75*bv*nr)*Sm(.3,1.5,R);
float pu=Sm(.56,.68,fb(q*.55+70.))*Sm(2.5,4.,R);D*=1.-.25*pu;rg=mix(.34,.16,pu);rg=mix(rg,.7,ed);D*=1.-.88*ed;
float mo=Sm(.20,.05,d+.32*(fb(q*3.+20.)-.42))*Sm(5.,7.,R);D=mix(D,mix(vec3(.018,.075,.018),vec3(.09,.24,.045),vn(q*19.+40.)),.88*mo);rg=mix(rg,.95,mo);
float fr=Sm(9.2,11.8,R+1.5*(fb(q*.7+9.)-.5))*Sm(-5.,-8.5,q.y),la=Sm(.09,.02,abs(vn(q*4.+15.)-.5))+.7*Sm(.08,.02,abs(vn(q*9.+35.)-.5));D=mix(D,vec3(.55,.72,.88),fr*min(1.,.12+.65*la));
E=D*.1;float inr=Sm(5.,2.3,R),pl=.88+.12*sin(e*1.3-s*4.);E+=vec3(1.,.102,.188)*(2.5*Sm(max(.05,hw),.012,d)+.6*exp(-d*8.))*inr*pl+vec3(1.,.36,.42)*1.6*Sm(.12,.03,R);
vec2 c0=floor(q*26.),cf=fract(q*26.)-.5;float z=hs(c0);E+=step(.975,z)*Sm(.3,.08,length(cf))*pow(.5+.5*sin(e*2.+z*900.),6.)*vec3(1.1,.9,.7)*Sm(16.,6.,V);`,{roughness:.34}),false);
let at=(d,a,R,s)=>{d.position.set(R*sin(a),FY(R)-.03,-R*cos(a));d.rotation.y=r(0,N);let k=s*(.55+.45*B(.2,.8,abs(a)));d.scale.set(k,k*r(.8,1.1),k)};
I(130,fern(),X(`float a=abs(w.x-.5)*2.,I=floor(id+.5);if(fwidth(w.y)<.05&&a>.14&&abs(fract(w.y*11.-a*1.3)-.5)>.36)discard;D=mix(vec3(.012,.10,.03),vec3(.10,.42,.09),clamp(w.y*.8+.4*(hs(vec2(I,3.))-.3),0.,1.))*(1.-.3*Sm(.14,0.,a));E=D*(.14+.25*w.y);`,{roughness:.55},'transformed.x+=uv.y*uv.y*.07*sin(e*2.1+id*1.7+position.x*3.);transformed.z+=uv.y*uv.y*.05*sin(e*1.6+id);'),d=>at(d,r(-PI,PI),r(10.9,12.05),r(.28,.6)));
I(80,new T.SphereGeometry(1,9,5,0,N,0,PI/2),X('float n=vn(lp.xz*17.+id*5.+30.)*.6+.4*vn(lp.xy*38.+60.);D=mix(vec3(.014,.075,.018),vec3(.13,.32,.05),n*(.4+.7*lp.y));E=D*.14;',{roughness:1},'transformed*=.85+.35*vn(position.xz*3.+id*7.+20.);'),d=>{let s=r(.12,.42);at(d,r(-PI,PI),r(10.8,12),1);d.scale.set(s,s*r(.35,.6),s*r(.7,1.1))});
I(26,crys(),X(`float fa=abs(dot(normalize(vNormal),normalize(vViewPosition))),z=hs(vec2(floor(id+.5),4.));vec3 k=z<.45?vec3(.62,.74,.82):vec3(.34,.14,.72);D=k*(.45+.6*Sm(0.,.8,lp.y))*(.85+.3*vn(lp.xy*14.+30.));E=k*(.10+.5*pow(1.-fa,2.)+.18*Sm(.5,1.,lp.y));diffuseColor.a=.88;`,{transparent:true,roughness:.08}),(d,i)=>{at(d,(i%2?1:-1)*(.3+2.8*(i+.5)/26)+r(-.08,.08),r(11.2,11.9),r(.45,1.15));d.rotation.x=r(-.12,.12)});
let l=new T.PointLight('#ff5a78',6,8,2);l.position.set(0,.6,0);g.add(l)},
5:_=>{
let M=[[330,-520,1.15],[190,-1000,1.65],[-300,-560,1.25],[-330,-1050,1.7],[-520,-400,.9]].map(([x,z,s])=>`vec3(${(x*1.3).toFixed(2)},${(z*1.3+153).toFixed(2)},${(s*1.3).toFixed(3)})`);
A(mk(64,24,(u,v)=>[6000*v*v*sin(u*N),-300.5,6000*v*v*cos(u*N)]),BM(`vec3 P=lp+og,rd=normalize(P-cameraPosition);float V=length(P-cameraPosition);vec2 q=lp.xz;
vec2 n=(vec2(vn(q*vec2(.05,.09)+e*.06),vn(q*vec2(.05,.09)+vec2(70.,-e*.05)))-.5)*.17*Sm(1500.,200.,V)+(vec2(vn(q*.4+e*.3),vn(q*.4+vec2(9.,-e*.3)))-.5)*.12*Sm(520.,60.,V)+(vec2(vn(q*.012+e*.01),vn(q*.012+30.))-.5)*.06;
vec3 No=normalize(vec3(n.x,1.,n.y)),RR=reflect(rd,No);RR.y=abs(RR.y)+.008;RR=normalize(RR);float fr=mix(.12,1.,pow(1.-clamp(dot(-rd,No),0.,1.),2.6));
float sw=fb(q*vec2(.0011,.0045)+vec2(e*.004,20.)),sy=RR.y+(.10+.16*sw)*Sm(400.,2200.,V);
vec3 k=mix(vec3(.66,.60,.58),vec3(.08,.29,.52),Sm(0.,.5,sy));k=mix(k,vec3(.52,.68,.74),.28);
vec3 C[5]=vec3[5](${M});float fo=Sm(7.,1.,abs(length(q)-151.-2.5*sin(e*.5+vn(q*.08)*9.)));
for(int i=4;i>=0;i--){vec3 c=C[i];float dm=length(q-c.xy)-83.*c.z;fo=max(fo,.6*Sm(9.,1.,abs(dm-3.)));float a=dot(RR.xz,RR.xz)+1e-5,t=dot(c.xy-q,RR.xz)/a;if(t<=0.)continue;float y=RR.y*t/c.z,d=length(q+RR.xz*t-c.xy)/c.z,pr=48.-.165*y+34.*exp(-y/10.),m=Sm(pr+3.,pr-3.,d)*step(y,228.);if(m<=0.)continue;
float bw=abs(fract(y/34.+.2)-.5),b=Sm(.35,.24,bw),hz=min(1.,1.-exp(-t*t*8e-7)+.3*exp(-y/45.));vec3 s=mix(vec3(.05,.08,.14),vec3(.22,.07,.09),Sm(.35,.65,vn(vec2(y*.07+float(i)*9.,3.))));k=mix(k,mix(s,vec3(.55,.52,.56),hz),m*(.1+.7*b));}
vec3 U=mix(vec3(.010,.085,.15),vec3(.02,.27,.33),fb(q*.011+40.));U=mix(U,vec3(.05,.42,.43),.7*Sm(215.,155.,length(q)+30.*(fb(q*.03+20.)-.5)));
D=mix(U,k,fr*.88);
D+=vec3(.55,.62,.66)*.5*Sm(.70,.80,fb(q*vec2(.08,.95)+vec2(e*.06,40.+2.*vn(q*.03))))*Sm(.52,.74,fb(q*vec2(.006,.012)+vec2(e*.01,60.)))*Sm(1500.,500.,V);
float sd=max(0.,dot(RR,normalize(vec3(.88,.32,-.34))));D+=vec3(1.,.66,.36)*(1.6*pow(sd,180.)+.6*pow(sd,14.)*Sm(.5,.8,vn(q*vec2(.1,.22)+vec2(e*.2,-e*.15))));
D=mix(D,vec3(.80,.86,.88),.7*fo*Sm(.42,.68,fb(q*.4+e*.1)));
D=mix(D,vec3(.651,.546,.565),.9*Sm(1800.,5600.,V));
D+=vec3(.80,.84,.82)*.42*Sm(.60,.86,vn(q*vec2(.018,.05)+vec2(e*.15,-e*.12)))*Sm(.42,.66,sw)*Sm(700.,1700.,V)*Sm(5800.,3000.,V);`,{depthWrite:true,fog:false}),false).renderOrder=-7;
A(mk(64,3,(u,v)=>[5950*sin(u*N),-301+260*v,5950*cos(u*N)]),BM('float n=fb(vec2(lp.x*.0014+lp.z*.001+40.,w.y*3.+20.));D=vec3(.651,.546,.565);diffuseColor.a=Sm(1.,.2,w.y+.2*(n-.5));',{fog:false}),false).renderOrder=-6},
6:_=>{
let FR='vec3 F=normalize(WP(f+.02)-P),Rn=normalize(cross(F,vec3(0.,1.,0.))),Un=cross(Rn,F);';
A(c.lib.mergeGeometries([0,1,2,3,4].map(k=>mk(4,200,(u,v)=>[u-.5,v,k]))),BM(`float x=abs(w.x-.5)*2.,K=floor(id+.5)*13.,a=vn(vec2(w.x*9.+K,w.y*26.-e*.30+50.)),b=vn(vec2(w.x*20.+K,w.y*44.-e*.62+90.)),d=vn(vec2(w.x*40.+K,w.y*80.-e*1.2+140.)),n=.45*a+.33*b+.22*d;
float de=Sm(.32,.72,n),fy=Sm(1.,.25,x+.95*(.6*b+.4*d-.35)),su=Sm(-15.,55.,lp.x)*Sm(.25,.75,a);
D=mix(vec3(.078,.347,.807),vec3(.738,.887,1.),de);D=mix(D,vec3(1.,.694,.392)*1.1,.6*su*de);
vec2 q=vec2(w.x*5.,w.y*600.),o=floor(q);q=fract(q)-.5;float z=hs(o+7.+K),s=st(q*1.05)*step(.833,z)*pow(.5+.5*sin(e*2.2+z*300.),4.);D+=vec3(1.,.93,.82)*.9*s;
diffuseColor.a=min(.92,mix(.05,.75,pow(de,1.35))*fy+.7*s*fy)*Sm(0.,.14,w.y)*Sm(1.,.92,w.y);`,{},`{id=position.z;float v=position.y,f=-2.3+v*3.7+e*.05,tp=Sm(-.02,.3,v)*Sm(1.03,.85,v);vec3 P=WP(f);${FR}float ph=id*1.2566+v*24.+e*.25,rd=(1.7+.7*sin(id*2.+v*17.+e*.2))*(.35+.65*tp),th=ph+1.57+.7*sin(v*9.+id);P+=rd*(cos(ph)*Un+sin(ph)*Rn);transformed=P+(cos(th)*Un+sin(th)*Rn)*position.x*(1.75+.75*sin(id*2.4+v*21.))*tp;lp=transformed;}`),false).renderOrder=2;
A(mk(3,160,(u,v)=>[u,v,0]),BM(`float n=fb(vec2(w.y*46.+w.x*2.5-e*.25+40.,w.x*2.2-e*.18+60.)),m=vn(vec2(w.y*170.+w.x*5.-e*.5,w.x*3.+20.));vec2 q=vec2(w.x*42.-e*.7,w.y*900.),o=floor(q);float z=hs(o+3.),s=step(.95,z)*Sm(.4,.1,length(fract(q)-.5))*pow(.5+.5*sin(e*2.6+z*700.),5.);
D=mix(vec3(.30,.55,.90),vec3(.85,.93,1.),n)+vec3(1.,.8,.55)*s;D=mix(D,vec3(1.,.75,.48),.35*Sm(0.,60.,lp.x));diffuseColor.a=(.42*Sm(.42,.78,.65*n+.35*m)*pow(1.-w.x,1.4)*Sm(0.,.12,w.x)+.8*s*(1.-w.x))*Sm(0.,.15,w.y)*Sm(1.,.9,w.y);`,{},`{float v=position.y,f=-2.36+v*3.7+e*.05;vec3 P=WP(f);${FR}transformed=P-vec3(0.,10.*position.x,0.)+Rn*(position.x*3.*sin(v*31.+e*.3))-F*position.x*5.;lp=transformed;}`),false).renderOrder=1;
I(700,Q,BM('vec2 q=w-.5;float s=st(q);if(s<.02)discard;D=mix(vec3(.55,.80,1.),vec3(1.5,1.2,.85),hs(vec2(floor(id+.5),2.)));diffuseColor.a=s*.9;',{fog:false},`{${CA}float a=float(gl_InstanceID),v=hs(vec2(a,1.)),k=fract(e*(.05+.04*hs(vec2(a,2.)))+hs(vec2(a,3.))),f=-2.34+v*3.7+e*.05,R=e*(.5+hs(vec2(a,8.)))+a,z=.1+.25*pow(hs(vec2(a,4.)),1.6);vec3 P=WP(f)+(vec3(hs(vec2(a,5.))+hs(vec2(a,9.)),hs(vec2(a,6.))+hs(vec2(a,10.)),hs(vec2(a,7.))+hs(vec2(a,11.)))-1.)*5.5-vec3(0.,k*k*13.,0.);
if(a<90.5){z=.02+.035*hs(vec2(a,4.));P=vec3((hs(vec2(a,5.))-.5)*18.+.5*sin(e*.6+a),6.5*(1.-k),(hs(vec2(a,7.))-.5)*16.-2.+.4*cos(e*.5+a));}
float C=cos(R),S=sin(R);transformed=P+(cA*(position.x*C-position.y*S)+cU*(position.x*S+position.y*C))*z*Sm(0.,.1,k)*Sm(1.,.88,k);}`)).renderOrder=3},
7:_=>{
let L=[],add=(x,z)=>{let H=r(20,45);L.push([x,-r(45,90)-H/2,z,r(120,300),H])};
for(let[x,z,s]of[[429,-523,1.5],[247,-1147,2.1],[-390,-575,1.6],[-429,-1212,2.2],[-676,-367,1.2]])for(let i=0;i<9;i++){let a=i/9*N+r(-.25,.25),R=s*r(48,80);add(x+R*1.5*sin(a),z+R*cos(a))}
for(let[a,R,n]of[[-.95,1050,6],[-.07,1720,7],[.5,1380,6],[1,900,6]])for(let i=0;i<n;i++){let b=a+(i-(n-1)/2)*62/R+r(-.02,.02),q=R+r(-90,90);add(q*sin(b),-q*cos(b))}
L.sort((a,b)=>hypot(b[0],b[2])-hypot(a[0],a[2]));
I(L.length,Q,BM(`float J=floor(id+.5),k=fract(e*.0025+hs(vec2(J,8.))),x=(w.x-.5)*2.,y=w.y,n=fb(vec2(x*3.2+J*7.3+20.,y*1.5+J*3.1+e*.008)),m=fb(vec2(x*9.+J*5.,y*4.+30.)),tp=(.22+.72*n+.14*(m-.5))*sqrt(max(0.,1.-x*x));
float l=Sm(.1,.95,y/max(tp,.05)*.75+.18*x+.6*(m-.5)+.1);D=mix(vec3(.231,.287,.509),vec3(1.,.644,.371),l);D+=vec3(.25,.15,.07)*Sm(.16,.03,tp-y)*Sm(-.8,.8,x);
diffuseColor.a=.88*Sm(0.,.2,tp-y)*Sm(0.,.32,y+.2*(m-.5))*Sm(1.,.55,abs(x))*Sm(0.,.15,k)*Sm(1.,.85,k);`,{},`{${CA}vec3 S=vec3(instanceMatrix[0][0],instanceMatrix[1][1],instanceMatrix[2][2]);transformed=(cA*position.x*S.x+cU*position.y*S.y-vec3((fract(e*.0025+hs(vec2(id,8.)))-.5)*120.,0.,0.))/S;}`),(d,i)=>{let[x,y,z,W,H]=L[i];d.position.set(x,y,z);d.scale.set(W,H,W)}).renderOrder=-3},
8:_=>{A(mk(1,1,(u,v)=>[(u-.5)*1.4,.034,(.5-v)*1.4]),BM('D=vec3(.03,.008,.018);diffuseColor.a=.42*Sm(.48,.05,length(w-.5));',{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),false)},
9:_=>{A(mk(2,72,(u,v)=>[(u-.5)*26,-112*(1-v)**1.6,-220*v]),BM(`float x=lp.x,z=-lp.z,tp=Sm(0.,45.,z),a=abs(x),hc=max(1.1*tp,fwidth(x)*(.25+.9*tp)),fz=fwidth(z)/5.,en=Sm(0.,40.,z+4.)*Sm(220.,200.,z),t=abs(fract(z/5.+(x>0.?0.:.5))-.5),pu=.9+.1*sin(e*.9),H=a/(.25+.75*tp);
float tooth=Sm(hc+3.*tp,hc+2.7*tp,a)*mix(.5,Sm(.29,.21,t),Sm(.7,.25,fz))*Sm(.05,.4,tp),co=Sm(hc,hc*.55,a),ha=min(.95,1.4*(.62*exp(-H*H/5.)+.30*exp(-H*H/28.)));
vec3 k=mix(vec3(.694,.117,.012)*1.2,vec3(1.,.323,.03)*1.25,exp(-H*H/6.));k=mix(k,vec3(1.,.323,.03)*1.9*(.85+.3*vn(vec2(a*4.,z))),tooth);k=mix(k,vec3(1.,.631,.216)*2.4,co);
D=k*pu;diffuseColor.a=min(1.,max(max(co,tooth*.95),ha))*en*Sm(12.8,8.,a);`,{fog:false}),false)}
})[p.part||2]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}