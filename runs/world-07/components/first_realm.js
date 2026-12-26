// the whole world below the open zip in crisp morning sun, self-lit shaders with their own haze (sun from east), unrotated; valley floor is world y -130; param o [x,z,(y)] = world point the entity sits at for parts that use world coordinates; params: part 1 land, river, silver sea (o), 2 five-turn hill r 85 h 70 (local), 3 market village of 34 houses (o), 4 emerald forest and orange groves (o), 5 silver tree 150 m (local), 6 organ-pipe canyon (o), 7 sky city (local), 8 five coiled mountains (o), 9 crumb road of sixty square pastry crumbs with colour wisps from (-5.4,-3.6,20) to the tree crown (o with y), 10 baker's house with crooked chimney, oven glow and the single smoke thread (o), 11 open zip 8 x 14 m with loaf-sized amber teeth, torn tape and the wet stone edge (origin at middle of its foot)
export function build(T,p,c){let g=new T.Group,B=new T.Group,NL=String.fromCharCode(10),{sin,cos,PI,abs,max,min,floor,exp,hypot,sign,atan2}=Math,N=2*PI,r=c.range,e={value:0},PT=p.part||1,O=p.o||[0,0],d=new T.Object3D;
B.position.set(-O[0],-(O[2]||0),-O[1]);g.add(B);
let ss=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
hs=(i,j)=>{let s=sin(i*127.1+j*311.7)*43758.5453;return s-floor(s)},
vn=(x,z)=>{let i=floor(x),j=floor(z),a=ss(0,1,x-i),b=ss(0,1,z-j),m=(p,q,t)=>p+(q-p)*t;return m(m(hs(i,j),hs(i+1,j),a),m(hs(i,j+1),hs(i+1,j+1),a),b)},
RV=z=>-60+70*sin(z*.0085)+35*sin(z*.019+1),
CO=x=>1180+150*sin(x*.003)+25*sin(x*.021)-min(max(x,0),900)*.35,
H=(x,z)=>{let n=vn(x/190+50,z/190+50),v=30*max(0,n-.3)+6*vn(x/70+90,z/70+90)+70*n*ss(450,1500,abs(x))+22*ss(-120,-300,x)*ss(650,800,z);return v*(1-.96*exp(-((x+30)**2+(z-545)**2)/19600))*(1-.9*exp(-((x-125)**2+(z-620)**2)/8100))*ss(8,75,abs(x-RV(z)))*ss(0,170,CO(x)-z)},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 nw;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 SL=vec3(.93,.33,-.16);
float RV(float z){return -60.+70.*sin(z*.0085)+35.*sin(z*.019+1.);}
float CO(float x){return 1180.+150.*sin(x*.003)+25.*sin(x*.021)-min(max(x,0.),900.)*.35;}
vec3 hz(vec3 k,vec3 v){float D=length(v);vec3 d=v/D;return mix(mix(vec3(.58,.61,.68),vec3(.84,.54,.38),Sm(.15,1.,d.x)),k,exp(-pow(D/2300.,1.5)));}
vec3 li(vec3 a,vec3 n){return a*(vec3(.30,.36,.50)+vec3(1.45,1.08,.68)*max(dot(n,SL),0.)+vec3(.16,.12,.08)*max(n.y,0.));}
`,
BM=(f,o={},q='')=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;
s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=0.;mat4 MM=modelMatrix;'+NL+'#ifdef USE_INSTANCING'+NL+'id=float(gl_InstanceID);MM=modelMatrix*instanceMatrix;'+NL+'#endif'+NL).replace('#include <begin_vertex>','$&'+NL+q+'wp=(MM*vec4(transformed,1.)).xyz;nw=mat3(MM)*normal;').replace('#include <project_vertex>','$&'+NL+'gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);');
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k=vec3(0.),v=wp-cameraPosition,V=-normalize(v),n=normalize(nw+1e-6);if(dot(n,V)<0.)n=-n;float al=1.,fr=1.-max(dot(n,V),0.);'+f+'diffuseColor=vec4(max(k,0.),al);}')};m.customProgramCacheKey=_=>'firstrealm1'+f+q;return m},
TR={transparent:true,depthWrite:false},AD={...TR,blending:2},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:U}=G.attributes;for(let i=0;i<P.count;i++){let q=f(U.getX(i),U.getY(i));P.setXYZ(i,q[0],q[1],q[2]);if(q.length>3)U.setXY(i,q[3],q[4])}G.computeVertexNormals();return G},
A=(G,m,o=0)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;B.add(q);return q},
IN=(G,m,n,f,o=0)=>{let I=new T.InstancedMesh(G,m,n);for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.set(1,1,1);f(i);d.updateMatrix();I.setMatrixAt(i,d.matrix)}I.frustumCulled=false;I.renderOrder=o;B.add(I)},
tg=(G,k)=>{if(G.index)G=G.toNonIndexed();let U=G.attributes.uv;for(let i=0;i<U.count;i++)U.setX(i,k);return G},MG=a=>c.lib.mergeGeometries(a),
IG=t=>{let G=new T.IcosahedronGeometry(1,t),P=G.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.88+.16*sin(x*5+1)*cos(z*4+y*3)+.07*sin(y*9+x*7);P.setXYZ(i,x*k,y*k,z*k)}return G},
FN='n=normalize(cross(dFdx(wp),dFdy(wp))+1e-9);if(dot(n,V)<0.)n=-n;',
PIPE=()=>MG([tg(new T.CylinderGeometry(1,1.1,1,12,1,true).translate(0,.5,0),1),tg(new T.SphereGeometry(1,12,5,0,N,0,PI/2).scale(1,.1,1).translate(0,1,0),2)]),
HOUSE=bk=>{let R=new T.BoxGeometry(9.4,4.4,8.2),P=R.attributes.position;for(let i=0;i<P.count;i++)if(P.getY(i)>0)P.setX(i,0);let a=[tg(new T.BoxGeometry(8,7,7).translate(0,3.5,0),1),tg(R.translate(0,9.1,0),2),tg(new T.BoxGeometry(5.6,.25,2.6).rotateX(.35).translate(0,3.1,4.7),4)];
if(bk)a.push(tg(new T.BoxGeometry(1.5,4.2,1.5).rotateZ(-.10).translate(2.6,10.6,1),3),tg(new T.BoxGeometry(1.4,3.4,1.4).rotateZ(.12).translate(2.8,13.9,1),3),tg(new T.BoxGeometry(1.9,.4,1.9).translate(2.65,15.6,1),3));else a.push(tg(new T.BoxGeometry(1.1,3.6,1.1).translate(2.3,10.2,1.5),3));return MG(a)},
HM=()=>BM(FN+`float a=fb(lp.xz*.9+lp.y*1.3+id*7.+40.);vec3 K;
if(w.x<1.5){float u=abs(n.x)>abs(n.z)?lp.z:lp.x;u=abs(lp.x)>3.98?lp.z:lp.x;K=mix(vec3(.60,.38,.17),vec3(.86,.64,.36),a);float tm=max(Sm(.22,.12,abs(lp.y-3.6)),Sm(.20,.10,abs(abs(u)-2.0)));K=mix(K,vec3(.13,.07,.035),.8*tm);vec2 q=vec2(abs(u)-1.,mod(lp.y,3.5)-1.8);if(max(abs(q.x)*1.3,abs(q.y))<.62)K=vec3(.10,.09,.09);}
else if(w.x<2.5){float s=abs(fract(lp.y*1.8)-.5);K=mix(vec3(.17,.23,.32),vec3(.34,.40,.48),a)*(.75+.5*s);K=mix(K,vec3(.17,.30,.07),.75*Sm(.52,.68,fb(lp.xz*.5+id*3.+90.)));if(abs(lp.y-9.1)<.1)K*=.9;}
else if(w.x<3.5)K=mix(vec3(.55,.35,.16),vec3(.82,.60,.32),a);
else{float t=mod(id,3.);K=t<.5?vec3(.90,.52,.06):t<1.5?vec3(.68,.06,.07):vec3(.03,.42,.42);if(fract(lp.x*.9)>.5)K=vec3(.86,.80,.66);}
k=hz(li(K,n),v);`);
({1:_=>A(mk(116,118,(u,v)=>{let a=2*u-1,x=sign(a)*abs(a)**2.2*4200,z=-250+5900*v*v;return[x,H(x,z),z]}),BM(`vec2 P=wp.xz;float px=fwidth(P.x)+fwidth(P.y),h0=wp.y+130.,n1=fb(P*.012+90.),n2=fb(P*.06+200.);
vec2 q=P*.0135+vec2(vn(P*.008+40.),vn(P*.008+90.))*1.6+30.,i=floor(q),f=fract(q);float c=hs(i+200.),ed=min(min(f.x,1.-f.x),min(f.y,1.-f.y)),a=c*40.;
vec3 G=mix(vec3(.09,.24,.045),vec3(.21,.38,.08),n2),K=c<.30?vec3(.66,.40,.07):c<.5?vec3(.74,.53,.17):c<.72?G:c<.86?vec3(.30,.42,.09):vec3(.10,.21,.05);
K*=1.+.18*sin(dot(P,vec2(cos(a),sin(a)))*1.1)*Sm(3.,.8,px);
K*=1.-.35*Sm(.28,0.,fract(h0/3.5))*Sm(3.,10.,h0);K=mix(K,vec3(.045,.12,.03),Sm(.075,.03,ed)*.85);K=mix(K,G*.8,Sm(25.,60.,h0));
float gv=exp(-pow((P.x+75.)/85.,2.))*Sm(650.,720.,P.y)*Sm(1150.,1000.,P.y);K=mix(K,vec3(.05,.13,.035)*(.7+.7*n2),.85*gv);
float vd=length((P-vec2(-32.,545.))*vec2(1.3,1.));K=mix(K,vec3(.44,.36,.20)*(.7+.5*n2),Sm(85.,60.,vd)*.75);
k=li(K*(.72+.56*n1),n)*mix(.70,1.,Sm(.38,.55,fb(P*.0022+vec2(e*.002,30.))));
float rd=abs(P.x-RV(P.y));k=mix(k,li(vec3(.56,.47,.32),n),Sm(17.,11.,rd)*.7);
k=mix(k,mix(vec3(.42,.55,.66),vec3(1.05,.98,.90),.35+.6*vn(vec2(P.x*.2+90.,P.y*.09-e*.4))),Sm(11.,8.,rd));
float cz=P.y-CO(P.x),gl=vn(vec2(P.x*.018+e*.03,P.y*.05+20.)),g2=vn(vec2(P.x*.09-e*.1,P.y*.16+70.));
vec3 S=mix(vec3(.28,.41,.52),vec3(.74,.77,.80),.25+.5*gl)+vec3(1.,.72,.44)*.55*pow(g2,5.);
k=mix(k,S,Sm(-6.,4.,cz));k+=vec3(.5,.48,.44)*exp(-abs(cz)/7.);
k=hz(k,v);`)),
2:_=>{let f=(R,a)=>{let t=min(1,max(0,(85-R)/70)),q=a/N,s=5*t-q,F=floor(s),y=(F+ss(.38,1,s-F)+q)/5;y=min(1,max(0,y));let m=ss(.93,1,t);return 70*(y+(1-y)*m)};
A(mk(88,60,(u,v)=>{let a=u*N,R=85*(1-v);return[R*sin(a),f(R,a)-.4,R*cos(a)]}),BM(`float R=length(lp.xz),a=atan(lp.x,lp.z);if(a<0.)a+=6.28318;float t=clamp((85.-R)/70.,0.,1.),s=5.*t-a/6.28318,f=fract(s),n1=fb(lp.xz*.12+90.);
vec3 K=mix(vec3(.13,.30,.06),vec3(.68,.46,.11),Sm(.40,.60,fb(vec2(a*3.+20.,floor(s)*7.+40.))))*(.7+.6*n1);
vec2 q=vec2(a*R*.16+90.,f*5.),i=floor(q);float o=length(fract(q)-.5);K=mix(K,mix(vec3(.05,.15,.035),vec3(.85,.34,.03),step(.86,vn(lp.xz*2.5+80.))),Sm(.42,.32,o)*step(.45,hs(i+7.))*step(.4,f));
float rd=Sm(.40,.35,f)*Sm(0.,.03,f)*step(.02,t);K=mix(K,vec3(.86,.77,.60)*(.85+.3*n1),rd);
if(t>.93){float y=abs(fract(R/15.*5.-a/6.28318)-.5);K=mix(vec3(.84,.72,.50),vec3(.40,.30,.18),Sm(.42,.48,y));}
k=hz(li(K,n),v);`))},
3:_=>IN(HOUSE(0),HM(),34,i=>{let s=i%2?1:-1,q=i>>1,b=q>8,x=-32+s*(10+(b?17:0)+r(-1,2)),z=492+q%9*13.5+(b?6:0)+r(-2,2),k=r(1.1,1.4);d.position.set(x,H(x,z)-.3,z);d.rotation.set(r(-.04,.04),-s*PI/2+r(-.25,.25),r(-.05,.05));d.scale.set(k,k*r(.9,1.25),k)}),
4:_=>IN(IG(1),BM(`float F=step(id,249.5),h1=hs(vec2(id,3.)),a=fb(lp.xy*4.+lp.z*3.+id*2.+30.),b=vn(lp.zy*13.+lp.x*9.+id+60.);
vec3 K=mix(mix(vec3(.03,.17,.07),vec3(.13,.38,.09),a),vec3(.34,.25,.06),.6*step(.86,h1));K=mix(mix(vec3(.04,.13,.03),vec3(.11,.24,.05),a),K,F);
if(F<.5&&b>.76)K=vec3(.95,.38,.03);n=normalize(n+vec3(a-.5,b-.5,.5-a)*.9);
k=li(K*(.55+.8*b),n)*mix(.35,1.,Sm(-.7,.5,lp.y));k+=K*vec3(1.4,.9,.3)*.5*pow(fr,2.)*Sm(-.2,.8,nw.x);k=hz(k,v);`),355,i=>{let x,z,k;if(i<250){do{x=r(185,460);z=r(430,840)}while(hypot(x-125,z-620)<98);k=r(11,18)}else{let q=i%3;if(q){x=r(-160,5);z=r(690,1060)}else{x=r(-260,-150);z=r(420,760)}if(abs(x-RV(z))<18)x-=45;k=r(4.5,7)}d.position.set(x,H(x,z)+k*.62,z);d.rotation.y=r(0,N);d.scale.set(k,k*r(.85,1.15),k)}),
5:_=>{let M=BM('float q=atan(lp.x,lp.z),b=vn(vec2(q*14.+40.,lp.y*.09+20.)),b2=vn(vec2(q*40.+90.,lp.y*.3));k=li(mix(vec3(.24,.26,.29),vec3(.68,.70,.72),.7*b+.3*b2),n);k=mix(k,li(vec3(.16,.30,.10),n),.6*Sm(18.,2.,lp.y)*b2);k=hz(k,v);');
A(mk(40,16,(u,v)=>{let a=u*N,q=(1-v)**4,R=8-2*v+16*q*(1+.45*cos(a*6))+.5*cos(a*17);return[R*sin(a),v*84,R*cos(a)]}),M);
for(let i=0;i<8;i++){let a=i/8*N+.3,K=new T.CatmullRomCurve3([[0,52+i%3*6,0],[18*sin(a),74,18*cos(a)],[44*sin(a),92,44*cos(a)]].map(q=>new T.Vector3(...q)));A(new T.TubeGeometry(K,8,2.6,7),M)}
IN(IG(1),BM(`float a=fb(lp.xy*3.5+lp.z*4.+id*3.+30.),b=vn(lp.zy*15.+lp.x*11.+id*5.+70.),wv=Sm(.36,.62,vn(vec2(wp.x*.030-e*.22+50.,wp.y*.035+wp.z*.02))+.35*(b-.5));
vec3 K=mix(vec3(.05,.24,.11),vec3(.74,.82,.84),wv)*(.55+.8*a);n=normalize(n+vec3(a-.5,b-.5,.5-b)*.9);k=li(K,n)*mix(.5,1.,Sm(60.,110.,wp.y+130.));k+=vec3(1.,.86,.62)*.7*wv*pow(b,6.)*Sm(-.3,.6,nw.x);k=hz(k,v);`),150,i=>{let t=(i+.5)/150,y=1-1.22*t,R=Math.sqrt(1-y*y),a=i*2.39996,q=i%4?1:.62,k=r(12,18);d.position.set(60*q*R*sin(a),92+44*q*y,60*q*R*cos(a));d.rotation.y=r(0,N);d.scale.set(k,k*.8,k)})},
6:_=>IN(PIPE(),BM(`float a=atan(lp.x,lp.z),fl=.5+.5*cos(a*9.),b=fb(vec2(wp.y*.16+.6*vn(wp.xz*.05+40.)+60.,id*.1));vec3 K=mix(vec3(.50,.15,.045),vec3(.98,.50,.17),b)*(.62+.45*fl);
if(w.x>1.5)K*=.55;else{vec2 q=vec2(a*2.6+9.,wp.y*.13+hs(vec2(id,2.))+40.);if(length((fract(q)-.5)*vec2(1.,1.2))<.17&&hs(floor(q))>.45)K=vec3(.16,.05,.02)+vec3(1.,.55,.12)*.5*step(.7,hs(floor(q)+5.));}
k=li(K,n)*mix(.45,1.,Sm(0.,.4,lp.y));k=hz(k,v);`),130,i=>{let s=i%2?1:-1,l=r(-80,80),o=s*(13+abs(r(-1,1))*38),x=O[0]+l*.55+o*.83,z=O[1]+l*.83-o*.55,R=r(3.2,6.5),t=r(24,62)*(1-.3*abs(o)/52);d.position.set(x,H(x,z)-8,z);d.scale.set(R,t,R);d.rotation.set(0,r(0,N),r(-.02,.02))}),
7:_=>{IN(PIPE(),BM(`float a=atan(lp.x,lp.z),q1=hs(vec2(id,4.));vec3 K=vec3(.88,.86,.90)*(.86+.14*cos(a*10.));if(w.x>1.5)K=q1>.4?vec3(.95,.42,.48):vec3(.42,.66,.92);
k=li(K,n)*.92+vec3(.10,.09,.14);if(w.x<1.5){vec2 q=vec2(a*1.6+9.,wp.y*.16+q1*9.+30.);vec2 f=abs(fract(q)-.5);if(f.x<.13&&f.y<.30)k=vec3(1.1,.74,.32);}else k+=vec3(1.,.8,.7)*.5*pow(max(dot(n,normalize(V+SL)),0.),24.);k=hz(k,v);`),42,i=>{let a=i*2.39996,R=7.6*Math.sqrt(i+.3),t=(66-R*.75)*r(.6,1.1),q=r(2.3,4.4);d.position.set(R*sin(a),-6,R*cos(a)*.8);d.scale.set(q,t,q)});
IN(IG(1),BM(`float a=fb(lp.xy*2.6+lp.z*2.+id*3.+30.);n=normalize(n+(a-.5)*.7);k=li(vec3(.90,.88,.92)*(.8+.3*a),n)*.85+vec3(.13,.11,.17);k=mix(k,vec3(.52,.48,.66),.5*Sm(.2,-.8,lp.y));k=hz(k,v);`),54,i=>{let a=i*2.39996,R=8.2*Math.sqrt(i+.5),k=r(9,15);d.position.set(R*sin(a),-9-r(0,6),R*cos(a)*.8);d.scale.set(k*1.25,k*.6,k);d.rotation.y=r(0,N)});
for(let i=0;i<5;i++){let x=-44+i*21,z=-34-6*sin(i*2);A(mk(1,8,(u,v)=>[x+(u-.5)*(3+3*v),-6-46*v,z]),BM('k=vec3(.92,.93,1.);al=.75*Sm(1.,.1,w.y)*Sm(.5,.15,abs(w.x-.5))*(.6+.6*vn(vec2(w.x*9.+wp.x,w.y*7.-e*1.1+40.)));k=hz(k,v);',TR),3)}},
8:_=>{A(MG([[330,1330,95,170],[470,1450,105,205],[620,1370,95,175],[790,1500,110,215],[650,1760,150,290]].map(([X,Z,R,t],i)=>mk(48,50,(u,v)=>{let a=u*N,s=7*v-u,f=s-floor(s),q=R*(1-.76*v**.9)*(.90+.17*max(0,sin(PI*f))**.5);return[X+q*sin(a),t*(v+.02*sin(a+i))-2,Z+q*cos(a),i,s]}))),BM(`float f=fract(w.y),a=fb(vec2(w.y*9.+20.,(wp.x+wp.z)*.03+40.)),b=fb(wp.xy*.05+wp.z*.03+90.),gr=Sm(.16,.0,min(f,1.-f)),ve=Sm(.05,.0,abs(b-.5));vec3 K,E=vec3(0.);
if(w.x<.5){K=mix(vec3(.40,.16,.12),vec3(.86,.62,.46),abs(fract(w.y*4.+b)-.5)*2.);K=mix(K,vec3(.12,.26,.09),.6*gr);}
else if(w.x<1.5){K=vec3(.035,.035,.05);E=vec3(1.,.32,.05)*(.75*ve+.35*gr)+vec3(.5,.55,.65)*.45*pow(fr,3.);}
else if(w.x<2.5)K=mix(vec3(.08,.36,.28),vec3(.42,.70,.54),a)*(.8+.4*b);
else if(w.x<3.5)K=mix(vec3(.94,.92,.90),vec3(.92,.55,.52),.7*Sm(.52,.66,b));
else{K=mix(vec3(.05,.10,.30),vec3(.12,.26,.62),a);E=vec3(.10,.42,1.)*(.45*gr+.5*ve);}
k=li(K*(1.-.7*gr),n)+E;k=hz(k,v);`))},
9:_=>{let CR=new T.CatmullRomCurve3([[-5.4,-3.6,20],[-14,-7.5,60],[-30,-14,130],[-58,-23,260],[-75,-29,420],[-46,-30,600],[8,-26,735],[44,-20,775]].map(q=>new T.Vector3(...q))),G=new T.BoxGeometry(1,.74,1,6,5,6),P=G.attributes.position;
for(let i=0;i<P.count;i++){let x=P.getX(i)*2,y=P.getY(i)/.37,z=P.getZ(i)*2,k=(abs(x)**9+abs(y)**9+abs(z)**9)**(-1/9),b=1+.035*sin(y*9+x*2)+.07*(vn(x*1.7+20,z*1.7+y+20)-.5);P.setXYZ(i,x*k*.5*b,y*k*.37*(1+.10*(vn(x*2+40,z*2+40)-.5)),z*k*.5*b)}G.computeVertexNormals();
IN(G,BM(`float tp=Sm(.27,.33,lp.y),y=lp.y*21.+1.5*vn(lp.xz*3.+id*3.+20.)+.7*vn(lp.xz*11.+lp.y*3.+50.),s=abs(fract(y)-.5)*2.,F=Sm(1.2,.3,fwidth(y)),a=fb(lp.xz*7.+lp.y*5.+id*5.+30.),b=vn(vec2(lp.x*26.+lp.z*31.+90.,lp.y*40.+20.));s=mix(.5,s,F);
vec3 K=mix(vec3(.66,.33,.07),vec3(1.,.74,.34),.25+.55*s+.35*(a-.5))*(.82+.3*b);K=mix(K,mix(vec3(.52,.21,.035),vec3(.95,.58,.17),a),tp);
float po=Sm(.70,.78,vn(lp.xy*15.+lp.z*17.+id*7.+60.));K*=1.-.6*po*(1.-tp*.6);n=normalize(n+vec3(0.,(s-.5)*.7,0.)*(1.-tp));
k=li(K,n)*.92+vec3(1.,.47,.10)*(.13+.30*(1.-s)*(1.-tp)*(.5+a)+.25*po);k+=vec3(1.,.72,.36)*.45*pow(fr,2.5)*Sm(-.2,.7,n.x);k+=vec3(1.,.8,.5)*.35*tp*pow(max(dot(n,normalize(V+SL)),0.),30.);k=hz(k,v);`),60,i=>{let x=i/59,q=CR.getPointAt(.36*x+.64*x*x),k=i<2?3:r(3.2,5);d.position.copy(q);d.rotation.set(r(-.14,.14),r(-.45,.45),r(-.14,.14));d.scale.set(k,k,k)});
[[1,.36,.25],[.12,.72,.42],[.55,.32,.95]].forEach((C,j)=>A(mk(3,130,(u,v)=>{let q=CR.getPointAt(v*v*.6+v*.4),a=v*22+j*2.1,R=2.6+4*v,W=(u-.5)*(1.1+3*v);return[q.x+R*cos(a)+W*sin(a),q.y+R*.7*sin(a)+W,q.z]}),BM('k=vec3('+C.map(v=>v.toFixed(2))+')*.34*pow(1.-abs(w.x-.5)*2.,1.5)*Sm(.35,.7,vn(vec2(w.y*26.-e*.12+30.,w.x*1.5+20.)))*Sm(0.,.04,w.y)*Sm(1.,.9,w.y)*Sm(6.,26.,length(v));',AD),4))},
10:_=>{let y=H(O[0],O[1]),X=O[0],Z=O[1],vv=(a,b,q)=>'vec3('+[X+a,y+b,Z+q].map(v=>v.toFixed(2))+')',RT='normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]))';
IN(HOUSE(1),HM(),1,i=>{d.position.set(X,y-.3,Z);d.rotation.set(0,PI,.02);d.scale.set(1.5,1.5,1.5)});
A(mk(4,80,(u,v)=>[u-.5,v*115,0]),BM('float Y=lp.y,x=abs(w.x-.5)*2.,m=vn(vec2(w.x*2.+20.,Y*.11-e*.35+60.)),m2=vn(vec2(w.x*4.+50.,Y*.28-e*.6+90.));k=mix(vec3(.80,.82,.88),vec3(1.15,.82,.45),Sm(48.,82.,Y))*(.86+.2*m2)+vec3(.12,.08,.03)*Sm(.6,.2,w.x);al=Sm(1.,.25,x+.35*(m-.5))*mix(.95,.55,Sm(50.,90.,Y))*Sm(115.,78.,Y)*(.78+.35*m);',TR,'{float Y=position.y,q=max(Y-56.,0.);transformed='+vv(-4,23.2,-1.5)+'+vec3(-.011*q*q+.5*sin(Y*.09-e*.4)*Y/60.,Y-.0042*q*q,0.)+'+RT+'*position.x*(2.5+.035*Y+.10*q);}'),6);
A(new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;k=vec3(1.,.40,.07)*(2.2*exp(-R*R*34.)+.55*exp(-R*4.))*Sm(1.,.4,R)*(.92+.08*sin(e*7.)*sin(e*3.1));',AD,'transformed='+vv(-9.5,3.2,-8)+'+('+RT+'*position.x+vec3(0.,position.y,0.))*17.;'),5)},
11:_=>{let wd=y=>4*(1-(max(0,min(1,y/14)))**1.9),S=new T.SphereGeometry(1,14,8),Q=S.attributes.position,L=[];for(let i=0;i<Q.count;i++){let x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),k=(abs(x)**3.4+abs(y)**3.4+abs(z)**3.4)**(-1/3.4);Q.setXYZ(i,x*k*(1-.12*y*y),y*k,z*k)}S.computeVertexNormals();
let s=0,y=0,nx=.15;while(y<14){let q=.01,a=wd(y),b=wd(y+q);s+=hypot(q,b-a);y+=q;if(s>=nx){let t=atan2(b-a,q);for(let k of[-1,1])L.push([k*(b+.26*cos(t)),y-.26*sin(t),k*t]);nx+=.315}}
for(let i=0;i<4;i++)for(let k of[-1,1])L.push([k*.16,14.3+.31*i+(k>0?.15:0),0]);
IN(S,BM(`vec2 q=lp.xy;float R=length(q),sp=abs(fract(R*4.2-atan(q.y,q.x+1e-5)/6.28318)-.5)*2.,F=Sm(.8,.2,fwidth(R)*8.)*Sm(.95,.8,R)*step(.5,abs(lp.z)),a=fb(lp.xy*1.7+lp.z+id*5.+30.),su=max(dot(n,SL),0.),th=Sm(.2,.95,vn(lp.xy*1.2+id*3.+70.));
k=mix(vec3(.42,.13,.015),vec3(.98,.55,.13),clamp(.15+.9*a,0.,1.))*(.30+.95*su);k*=1.-.4*F*Sm(.4,.1,sp);
k+=vec3(1.,.46,.09)*(.16+.34*pow(fr,1.6)+.30*th*Sm(-.6,.6,nw.x));k+=vec3(1.,.85,.6)*.9*pow(max(dot(n,normalize(V+SL)),0.),50.);`),L.length,i=>{let q=L[i];d.position.set(q[0],q[1],0);d.rotation.z=-q[2];d.scale.set(.25,.128,.19)});
for(let k of[-1,1])A(mk(5,70,(u,v)=>[k*(wd(v*14)+.44+.75*u),v*14.4-.05,.05+.06*sin(u*5+v*21)*u]),BM('float j=w.x+.32*(fb(vec2(lp.y*1.7+30.,4.))-.5)+.10*(vn(vec2(lp.y*13.+9.,7.))-.5);if(j>.86)discard;float a=sin(lp.x*95.)*sin(lp.y*95.);k=li(mix(vec3(.10,.08,.13),vec3(.26,.17,.22),fb(lp.xy*2.+40.))*(1.+.3*a*Sm(.03,.01,length(fwidth(lp)))),n)+vec3(1.,.42,.10)*(.10*exp(-w.x*6.)+.18*Sm(.74,.86,j));'));
A(mk(1,1,(u,v)=>[(u-.5)*900,.007,-.16*(1-v)]),BM('float a=vn(vec2(wp.x*.7+500.,3.)),b=vn(vec2(wp.x*7.+900.,wp.z*20.)),q=pow(w.y,2.);k=mix(vec3(.42,.12,.80),vec3(.75,.05,.14),Sm(.35,.65,a))*q*(.30+1.3*pow(b,4.))+vec3(1.,.7,.4)*.5*Sm(.90,.98,w.y)*b;',AD),3);
A(mk(1,1,(u,v)=>[(u-.5)*900,-1.4*v,0]),BM('float a=vn(vec2(wp.x*.7+500.,wp.y*2.+30.)),b=vn(vec2(wp.x*9.+900.,wp.y*1.5+50.));k=vec3(.012,.013,.02)+mix(vec3(.30,.08,.60),vec3(.55,.03,.10),Sm(.35,.65,a))*(.10+.5*pow(b,4.))*Sm(1.,.0,w.y);'))}
})[PT]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}