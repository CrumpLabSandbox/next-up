// mooncap root hollow at blue hour, unrotated, origin on the moss (trunk wall and closed door at local z 1.3, tree axis at (0,23)), lit in the shader by the sunset thread at local (0.525,1.08,-3); params: part 1 whole silver trunk and limbs with long ridged bark, door closed to a faint pointed seam, dark spiral lock, 2 two buttress roots, 3 cushioned velvet moss floor whose edge dissolves into twilight_plain, 4 ferns, moss cushions, pewter leaves in drifts, small mooncaps, picked stump, 5 drifting silver spores + cool blue rim light, 6 blue-hour sky dome r 5900 m with nine stars at compass 112-134, 7 extra ferns and cushions along the root and trunk feet, 8 scarlet kite leaning on the east root with looped tail and settled spores (entity at hollow-local (4.1,0,-3.3), unrotated)
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,exp,hypot,sign,tan}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 og;varying float id;float H=0.;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float T3(vec3 q,vec3 n){n*=n;q+=200.;return vn(q.zy)*n.x+vn(q.xz)*n.y+vn(q.xy)*n.z;}
float F3(vec3 q,vec3 n){n*=n;q+=200.;return fb(q.zy)*n.x+fb(q.xz)*n.y+fb(q.xy)*n.z;}
float CU(vec2 p){vec2 i=floor(p),f=fract(p);float a=0.;for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),d=o+.2+.6*vec2(hs(i+o),hs(i+o+19.7))-f;float R=.5+.42*hs(i+o+7.3);a=max(a,1.-dot(d,d)/(R*R));}}return a;}
vec3 PG(vec2 q){float n=fb(q*.11+300.),m=fb(q*.9+90.);return mix(vec3(.022,.052,.036),vec3(.050,.095,.062),n)*(.7+.6*m);}
float sp(vec2 l,float n){return abs(fract(length(l)*n-atan(l.y,l.x+1e-5)/6.28318)-.5)*2.;}
float HD(vec2 q){float k=q.y<3.?1.3:1.3*(1.-pow(clamp((q.y-3.)/2.,0.,1.),1.6));return max(abs(q.x)-k,q.y-5.);}
vec3 SC(float t){vec3 K[4]=vec3[4](vec3(1.,.27,.04),vec3(1.,.50,.16),vec3(1.,.17,.20),vec3(.50,.18,.72));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.1,.9,t-float(i)));}
const vec3 AM=vec3(.07,.11,.20),PA=vec3(.22,.30,.46);
vec3 TL(vec3 q,vec3 n){vec3 L=vec3(.525,1.08,-3.)-q;float d=length(L);return SC(d*.16-e*.07)*(.3+.7*max(0.,dot(n,L/d)))*(.7+.6*vn(q.xy*1.3+q.z*vec2(.9,1.1)+vec2(e*.35,-e*.25)+60.))*6.5/(1.+.22*d*d);}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.85,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q+'\nwp=transformed;\n#ifdef USE_INSTANCING\nwp=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif\n');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{vec3 wn=(vec4(normalize(vNormal+1e-6)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'qhollow3'+f+q;return m},
BM=(f,o,q='',pv='',m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q).replace('#include <project_vertex>','$&\n'+pv);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'qhollowb3'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,sh=true)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref,us,vs)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),k=R(v);o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z,u*us,v*vs]})},
MG=l=>c.lib.mergeGeometries(l),
BK=()=>X(`float V=length(vViewPosition),fw=max(fwidth(w.x),fwidth(w.y)*.3),fl=length(fwidth(lp)),n1=Sm(.2,.07,fw),n2=Sm(.07,.025,fw),n3=Sm(.016,.006,fw),c1=Sm(.045,.015,fl),c2=Sm(.016,.005,fl);
vec2 p=w+90.;p.x+=.6*fb(w*vec2(.5,.25)+50.)+.10*vn(w*vec2(1.3,.8)+70.);
float q1=p.x*2.5,i1=floor(q1),f1=abs(fract(q1)-.5)*2.,o1=Sm(.22,.62,vn(vec2(i1*7.3,p.y*.34+i1*3.7))),rn=1.-abs(2.*fb(vec2(p.x*1.6,p.y*.22))-1.);
float q2=p.x*7.+.6*vn(w*vec2(2.,.7)+40.),i2=floor(q2),f2=abs(fract(q2)-.5)*2.,o2=Sm(.35,.7,vn(vec2(i2*5.1,p.y*.9+i2*2.3)));
float k=mix(.78,mix(1.,Sm(0.,.8,f1),.25+.75*o1)*(.6+.4*rn),n1),k2=mix(.86,1.-.35*o2*(1.-Sm(0.,.8,f2)),n2),fi=mix(.5,vn(p*vec2(34.,3.)),n3);
vec2 lq=vec2(w.x*8.,w.y*14.),lo=floor(lq),lf=fract(lq)-.5;float le=step(.84,hs(lo+300.))*Sm(1.,.5,length(lf/vec2(.28,.13)))*Sm(12.,5.,V)*Sm(.012,.004,fw);
D=mix(vec3(.06,.075,.11),mix(vec3(.20,.23,.28),vec3(.38,.42,.47),clamp(.15+.55*rn+.3*fi,0.,1.)),k*k2)*(.87+.26*fb(w*vec2(.28,.2)+130.));D*=1.-.3*le;
float mm=F3(lp*.8,wn),cl=mix(.5,T3(lp*13.,wn),c1),cf=mix(.5,T3(lp*37.,wn),c2);
float li=Sm(.62,.72,.6*T3(lp*2.6,wn)+.4*mix(.5,T3(lp*11.,wn),c1))*k;D=mix(D,vec3(.26,.32,.27),.35*li);
vec2 q=vec2(lp.x+.5,lp.y);float on=step(lp.z,4.)*step(abs(q.x),2.2)*step(q.y,6.),dd=HD(q)+.06*(fb(q*3.+30.)-.5),se=on*Sm(.030,.008,abs(dd))*(.55+.45*vn(q*5.+20.));
vec2 l=(q-vec2(0.,1.5))/vec2(.11,.145);float lk=on*Sm(1.08,.94,length(l)),lr=on*Sm(.35,0.,abs(length(l)-1.2)),ri=Sm(.3,.65,sp(l,5.));
float mo=Sm(.58,.68,mm+.26*max(wn.y,-.3)+.16*(1.-k)*n1+.24*Sm(1.8,0.,lp.y)-.11*Sm(1.5,5.,lp.y)+.16*(cl-.5)+.16*on*exp(-max(0.,q.y)*1.5)*Sm(1.8,1.,abs(q.x)))*(1.-lk);
D*=1.-.32*se;D*=1.-.35*lr;D=mix(D,mix(vec3(.012,.045,.022),vec3(.09,.21,.07),cl*.45+.55*cf),mo);
D=mix(D,vec3(.055,.06,.075)*(.5+.9*ri),lk);
H=mix(.05*k+.022*k2+.004*fi-.012*se,.045+.028*cl+.010*cf,mo);H=mix(H,.03+.008*ri,lk);H*=Sm(45.,14.,V)*Sm(.06,.018,fl);rg=mix(mix(.62,.97,mo),.4,lk);
vec3 tl=TL(lp,wn);E=D*AM*(.6+.4*k)+D*tl+tl*(.05*se*step(0.,q.x)*Sm(4.2,1.,q.y)+.035*lk*ri);D*=1.-.5*Sm(80.,125.,lp.y);`),
RR=(y,d)=>{let a=d+PI,s=abs(d),x=-21.7*tan(max(-1,min(1,d)))+.5,
R=13.5-.033*y+7*exp(-max(0,y)/20)+(.5-.5*cos(6*a+.5*sin(2*a)))**4*(40+14*sin(a*2+1))*exp(-max(0,y+3)/9)*B(.55,1,s)+.5*abs(sin(a*17+.6*sin(y*.07)))+.25*sin(a*41+y*.03),
k=B(.5,.3,s)*B(15,6,y);return k?R+((21.7+(.13*sin(d*70+.3*sin(y*.8))+.08*sin(d*150))*B(1.4,2.3,abs(x)))/cos(d)-R)*k:R},
KC=i=>new T.CatmullRomCurve3([[7.7,9.6,5],[7,7,1.4],[6.6,5.1,-1.5],[6.9,3.9,-5],[8.2,2.5,-10],[10.5,1.2,-16],[14,.1,-23]].map(([x,y,z])=>V3(i*(x+(i<0?.15*sin(z):0)),y,z))),
rp=(i,K,u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),l=hypot(t.x,t.z),a=u*N,q=cos(a),sa=sin(a),W=(2.6*(1-v)+.6)*(1.12-.55*max(0,q))+.2*(1-v*.7)*(abs(sin(u*40+2*sin(v*9)+i))-.5)+.2*(1-v*.6)*sin(u*17+v*13+i),s=sign(sa)*abs(sa)**.8*W,y=q>0?(o.y+.15*sin(v*30+i*2)+.1*sin(v*71))*q**.7:3*q;return[o.x+s*t.z/l,y,o.z-s*t.x/l]},
fy=(x,z)=>{let d=hypot(x,z+2),t=hypot(x,z-23);return(8*exp(-t*t/5600)-7.85)*B(11,24,d)-2.5*B(28,34,d)+.06*(c.noise2(x*1.1+50,z*1.1+50)-.5)},
at=(d,x,z,s)=>{d.position.set(x,fy(x,z)-.02,z);d.rotation.y=r(0,N);d.scale.setScalar(s)},inn=z=>4.35+(z<-1?.02*(z+1)**2:0),
edge=(d,s,o=0,z0=-13)=>{let z,k;do{z=r(z0,.9);k=c.rng()<.5?-1:1}while(k>0&&abs(z+3.4)<1.3);at(d,k*(inn(z)-r(-.1,.6)-o),z,s)},
FG=(n,f)=>{let F=MG([...Array(8)].map((_,i)=>{let t=i*N/8+r(-.25,.25),l=r(.7,1.05),q=r(.45,.8);return mk(1,6,(u,v)=>{let R=.04+l*v,o=(u-.5)*.36*sin(PI*min(1,v*.86+.14));return[R*sin(t)+o*cos(t),q*v*(1.7-v),R*cos(t)-o*sin(t)]})}));
I(n,F,X('float a=abs(w.x-.5)*2.;if(fwidth(w.y)<.06&&a>.13&&abs(fract(w.y*13.-a*1.4)-.5)>.34)discard;D=mix(vec3(.010,.05,.024),vec3(.08,.24,.09),clamp(w.y*.8+.4*(hs(vec2(id,3.))-.3),0.,1.))*(1.-.35*Sm(.13,0.,a));E=D*AM*(.9+w.y)+D*TL(wp,wn)*.8;',{roughness:.6},'transformed.x+=uv.y*uv.y*.04*sin(e*.9+id*1.7+position.x*3.);'),f).castShadow=true},
CG=(n,f)=>I(n,new T.SphereGeometry(1,10,6,0,N,0,PI/2),X('float n=vn(lp.xz*17.+id*5.+30.)*.5+.5*vn(lp.xy*41.+60.);D=mix(vec3(.010,.040,.020),vec3(.075,.19,.06),n*(.4+.7*lp.y));H=.01*n;E=D*AM+D*TL(wp,wn)*.8;',{roughness:1},'transformed*=.85+.35*vn(position.xz*3.+id*7.+20.);'),f);
({1:_=>{
A(mk(180,72,(u,v)=>{let t=2*u-1,d=PI*(.13*t+.87*t**3),y=-4+140*v**2.6,R=RR(y,d);return[-R*sin(d),y,23-R*cos(d),d*21,y]}),BK());
let L=[];for(let i=0;i<15;i++){let a=i*2.4+.4,y=r(83,121),R=r(62,84),s=sin(a),k=cos(a);L.push(tb([[s*6,y-8,23+k*6],[s*R*.35,y+9,23+k*R*.35],[s*R*.7,y+22,23+k*R*.7],[s*R,y+42,23+k*R]],v=>4.6*(1-v)+.9,7,9,[.1,.1,1],20,80))}A(MG(L),BK())},
2:_=>{A(MG([-1,1].map(i=>{let K=KC(i);return mk(60,110,(u,v)=>[...rp(i,K,u,v),u*12+20*i+30,v*30])})),BK())},
3:_=>{let wa=t=>.35*t+.65*t**3;
A(mk(72,72,(u,v)=>{let x=32*wa(2*u-1),z=-2+32*wa(2*v-1);return[x,fy(x,z),z]}),X(`float V=length(vViewPosition),dc=length(lp.xz+vec2(0.,2.));vec2 q=lp.xz+80.;if(Sm(21.,30.,dc)>.04+.92*(.55*vn(q*1.7)+.45*vn(q*9.)))discard;
float m=fb(q*.55),s=fb(q*2.3+20.),fi=mix(.5,vn(q*38.),Sm(18.,7.,V)),mo=Sm(.36,.46,m+.25*(s-.5)),cu=CU(q*2.1+.45*vec2(vn(q*2.1),vn(q*2.1+30.)));
D=mix(mix(vec3(.022,.017,.017),vec3(.065,.047,.038),s)*(.6+.8*fi),mix(vec3(.010,.040,.020),vec3(.075,.18,.055),.3*s+.6*cu)*(.6+.8*fi)*mix(.35,1.,Sm(0.,.4,cu)),mo);
H=(.11*cu*mo+.03*s+.010*fi)*Sm(18.,7.,V);
float sh=0.;for(int i=0;i<3;i++){vec2 k=lp.xz-(i==0?vec2(-.1,-3.):i==1?vec2(1.15,-3.):vec2(.525,-3.8));sh+=exp(-dot(k,k)/(i==2?.06:.11));}
D*=1.-.72*min(1.,sh);D*=1.-.45*Sm(3.4,4.6,abs(lp.x))*Sm(-12.,-6.,lp.z);D*=1.-.4*Sm(.2,1.3,lp.z);
float b=Sm(12.,21.,dc+3.*(m-.5));D=mix(D,PG(wp.xz+og.xz),b);E=D*mix(AM,PA,b)+D*TL(lp,wn)*.85;`,{roughness:.95}),false)},
4:_=>{
FG(96,(d,i)=>{i<14?at(d,-.5+(i%2?1:-1)*r(1.8,3.6),r(.5,1),r(.22,.45)):edge(d,r(.3,.75))});
CG(70,(d,i)=>{let s=r(.14,.45);i<9?at(d,-.5+r(-1.7,1.7),r(.85,1.2),s*=.7):edge(d,1);d.scale.set(s,s*r(.35,.6),s*r(.7,1.1))});
I(130,mk(2,4,(u,v)=>{let W=.045*sin(PI*min(1,v*.95+.04)),x=2*u-1;return[x*W*.9,.026*x*x+.04*sin(v*PI)+.02*v*v,(v-.5)*.14]}),X('float a=abs(w.x-.5);D=mix(vec3(.24,.30,.38),vec3(.13,.18,.25),hs(vec2(id,2.)))*(1.-.4*Sm(.08,0.,a))*(1.-.2*Sm(.3,.5,abs(fract(w.y*8.-a*3.)-.5)));E=D*AM+D*TL(wp,wn)*.45*Sm(2.2,1.4,length(wp.xz-vec2(.525,-3.)));',{metalness:.2,roughness:.5}),(d,i)=>{let z,x;if(i%3){let k=i%16<8?-1:1;z=[-9,-7.2,-5.6,-1.4,-.2,-8,-6.3,-1][i%8]+r(-.5,.5);x=k*(inn(z)-.05-.7*c.rng()**1.8)}else{z=r(-10,.9);x=r(-1,1)*inn(z)}at(d,x,z,r(.7,1.35));d.position.y+=.03+(i%3?r(0,.05):0);d.rotation.x=r(-.5,.5);d.rotation.z=r(-.5,.5)});
I(30,new T.LatheGeometry([[0,0],[.014,0],[.010,.07],[.028,.074],[.052,.070],[.047,.094],[.027,.115],[0,.123]].map(a=>new T.Vector2(...a)),12),X('float k=Sm(.067,.073,lp.y);D=mix(vec3(.30,.29,.29),vec3(.30,.36,.42),k)*(.8+.3*vn(vec2(w.x*20.+id,lp.y*60.)));E=D*AM+D*TL(wp,wn)*.5+vec3(.25,.42,.55)*.07*k*(.8+.2*sin(e*.9+id*2.));',{roughness:.6}),d=>edge(d,r(.6,1.4),.25));
let st=A(new T.CylinderGeometry(.065,.085,.11,20,2),X('float R=length(lp.xz);D=vec3(.46,.42,.35)*(.8+.3*vn(vec2(w.x*40.,lp.y*20.+9.)));if(lp.y>.054)D=mix(vec3(.54,.50,.42),vec3(.34,.28,.21),Sm(.2,.5,abs(fract(R*90.)-.5))*.5);E=D*AM+D*vec3(1.,.4,.15)*.2;'));st.position.set(-1.7,.07,-2.2)},
5:_=>{
let l=new T.PointLight('#6f9cff',10,14,2);l.position.set(0,4.8,-9);g.add(l);
I(900,new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=mix(vec3(.45,.60,.95),vec3(.70,.80,.95),hs(vec2(floor(id+.5),9.)));diffuseColor.a=.55*Sm(1.,0.,R)*Sm(1.,.1,R)*(.5+.5*sin(e*1.1+id*2.));',{blending:2},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))-e*.010*(.6+hs(vec2(a,2.)))),z=1.-12.*hs(vec2(a,3.));vec3 C=vec3((hs(vec2(a,5.))-.5)*9.+.25*sin(e*.4+a),.04+6.*k*k,z+.2*cos(e*.3+a*2.));
transformed=C+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*(.014+.028*pow(hs(vec2(a,4.)),3.))*Sm(1.,2.6,distance(C+modelMatrix[3].xyz,cameraPosition));}`))},
6:_=>{
let o=A(new T.SphereGeometry(5900,48,24),BM(`vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(d.x,-d.z)*57.2958,s=max(0.,dot(d,normalize(vec3(-.64,.04,-.75)))),pw=length(vec2(dFdx(el),dFdy(el)));
vec3 k=mix(vec3(.018,.028,.07),vec3(.112,.074,.170),Sm(-3.,.5,el));k=mix(k,vec3(.025,.046,.160),Sm(0.,10.,el));k=mix(k,vec3(.0055,.0125,.062),Sm(10.,22.,el));
k+=vec3(.50,.17,.12)*.35*pow(s,5.)*Sm(16.,0.,el)*Sm(-4.,1.,el);
for(int i=0;i<2;i++){float I=float(i),y=(el-(i==0?10.8:16.6)-.8*sin(az*.05+I*2.)-1.8*(fb(vec2(az*.11+I*9.+60.,3.))-.5))/(.62-.14*I),mk=exp(-y*y)*Sm(.32,.62,fb(vec2(az*.10+I*17.+70.+e*.003,el*.5+20.)))*Sm(46.,16.,abs(az-124.-I*8.));k=mix(k,vec3(.040,.046,.115)+vec3(.13,.042,.065)*Sm(.4,-1.1,y),.6*mk);}
vec3 S[9]=vec3[9](vec3(121.,16.6,2.),vec3(114.6,18.7,.8),vec3(116.9,13.1,.9),vec3(118.7,20.4,.7),vec3(124.4,19.3,.9),vec3(126.7,14.5,.7),vec3(129.2,18.1,1.),vec3(132.4,20.5,.8),vec3(113.4,10.9,.7));
for(int i=0;i<9;i++){vec2 u=vec2((az-S[i].x)*cos(el/57.2958),el-S[i].y);float l=length(u),z=max(i==0?.15:.075,(i==0?1.5:1.)*pw);k+=vec3(.80,.89,1.)*S[i].z*exp(-l*l/(z*z));
if(i==0){vec2 a=abs(u);float t=max(.028,.6*pw);k+=vec3(.70,.84,1.)*(.10*exp(-l*2.6)+.9*exp(-a.x/t)*exp(-a.y*3.4)+.9*exp(-a.y/t)*exp(-a.x*3.4));}}
D=k+(hs(gl_FragCoord.xy)-.5)*.005;diffuseColor.a=1.;`,{},'','gl_Position.z=gl_Position.w*.9999999;'),false);o.renderOrder=-10},
7:_=>{
let ft=(d,i)=>{if(i%5==0){at(d,-.5+(i%2?1:-1)*r(1.95,3.9),r(.5,1),1);return}edge(d,1,-.05,-15)};
FG(90,(d,i)=>{ft(d,i);let s=r(.35,.85);d.scale.set(s,s*1.5,s)});
CG(50,(d,i)=>{ft(d,i);let s=r(.18,.48);d.scale.set(s,s*r(.4,.65),s*r(.7,1.1))})},
8:_=>{
let K=KC(1),kx=9;for(let a=0;a<=40;a++)for(let b=0;b<300;b++){let[x,y,z]=rp(1,K,b/300,.28+.3*a/40);if(abs(y-1.17)<.12&&abs(z+3.42)<.14)kx=min(kx,x)}
kx=min(4.4,max(3.7,(kx>8?4.45:kx)-.4));
let kp=(a,b,o=0)=>{let k=.62*(b+1);return[kx+.31*k-.95*o,.945*k-.044*a+.31*o+.01,-3.3-.1*k-.436*a]};
A(mk(14,14,(u,v)=>kp(u-v,u+v-1,-.04*sin(u*PI)*sin(v*PI))),X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y));D=vec3(.78,.028,.018)*(1.-.45*ed)*(.8+.35*vn(w*30.))*(1.-.35*Sm(.024,.008,a));E=D*AM*1.5+D*TL(lp,wn)*.8*(.75+.5*vn(w*5.+20.));',{roughness:.75}));
A(MG([tb([kp(0,-1.03),kp(0,0,.03),kp(0,1.03)],_=>.013,7,6,[1,0,0],1,1),tb([kp(-1.03,0),kp(0,0,.03),kp(1.03,0)],_=>.013,7,6,[.1,1,.1],1,1)]),X('D=vec3(.60,.48,.32)*(.75+.4*vn(vec2(w.x*9.,w.y*40.)));E=D*AM+D*TL(lp,wn)*.6;'));
let P=[...Array(49)].map((_,i)=>{let t=i/48,a=t*6*PI,q=min(1,t*8);return V3(kx-.04-1.25*t-.2*sin(a)*q,.05+.012*sin(a*.5+1),-3.3-.02+(.21*(1-cos(a))+.12*sin(t*5))*q)}),C=new T.CatmullRomCurve3(P),l=[mk(1,130,(u,v)=>{let o=C.getPoint(v),t=C.getTangent(v),q=(u-.5)*.055,n=hypot(t.x,t.z)+1e-6;return[o.x+q*t.z/n,o.y+.014*sin(v*60)*(u-.5)+.008*sin(v*37),o.z-q*t.x/n]})];
for(let i=1;i<9;i++){let o=C.getPoint(i/9);for(let s of[-1,1])l.push(mk(8,5,(u,v)=>{let q=v*PI,a=u*N;return[o.x+s*.06+.065*cos(q),o.y+.012+.018*sin(q)*sin(a),o.z+.036*sin(q)*cos(a)]}))}
A(MG(l),X('D=vec3(.50,.50,.54)*(.75+.3*vn(w*vec2(6.,30.)));E=D*AM+D*TL(lp,wn)*.3;',{roughness:.9}));
I(16,new T.IcosahedronGeometry(.007,0),X('D=vec3(.60,.68,.82);E=vec3(.45,.58,.80)*(.4+.25*sin(e*1.2+id*2.));'),d=>{let a,b;do{a=r(-1,1);b=r(-1,1)}while(abs(a)+abs(b)>.8);d.position.set(...kp(a,b,.012));d.scale.setScalar(r(.7,1.4))});
for(let o of g.children)o.position.set(-4.1,0,3.3)}
})[p.part||1]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}