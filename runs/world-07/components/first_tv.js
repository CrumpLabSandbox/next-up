// the first television, Pip, switched off in direct sunlight: tiny scuffed walnut set 38 x 34 x 28 cm in glowing honey-red grain with a strong gold sun rim, screen faces +Z (rot 270 makes it face east), two worn brass dials, speaker slots, one short bent antenna standing straight up, four stubby feet; bulging clear dark glass that reflects a small round golden sun and curved bands of scarlet, turquoise, rose-apricot and brown-gold sky, with fine scratches and scuffs; soft gold air halo 1.1 m across behind it (camera-facing) and one small gold sun-bounce light on its +Z side that gilds the hands holding it; origin under its base at its centre (box centre 0.19 above); no params
export function build(T,p,c){let g=new T.Group,B=new T.Group,NL=String.fromCharCode(10),{sin,cos,abs,PI,sign}=Math,N=2*PI,e={value:0};B.position.set(0,.19,0);g.add(B);let
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 nw;varying vec3 wq;float H=0.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
X=(f,o={})=>{let m=c.pbr('#fff',{side:2,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;nw=mat3(modelMatrix)*normal;wq=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=vec3(1.),E=vec3(0.),n0=normalize(nw+1e-6),V=normalize(cameraPosition-wq);if(dot(n0,V)<0.)n0=-n0;float fa=clamp(dot(n0,V),0.,1.);vec3 rm=vec3(1.,.62,.28)*1.6*pow(1.-fa,2.4)*Sm(-.35,.6,n0.x);'+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}').replace('#include <normal_fragment_maps>','$&'+NL+'{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-12)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'firsttvday2'+f;return m},
A=(G,m,P=B)=>{let o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;P.add(o);return o},
WD=X(`float n=fb(vec2(lp.y*95.+3.*vn(lp.xz*11.+20.)+60.,lp.x*9.+lp.z*11.+20.)),f2=fb(lp.xy*13.+lp.z*9.+40.),b=vn(vec2(lp.x*220.+lp.z*190.+90.,lp.y*25.+20.));
D=mix(vec3(.17,.050,.016),vec3(.70,.27,.080),clamp(1.5*n-.25,0.,1.));D=mix(D,vec3(.62,.42,.25)*(.7+.4*n),.50*Sm(.52,.70,f2));
float sc=Sm(.030,.0,abs(vn(vec2(lp.x*17.+lp.y*41.+30.,lp.y*13.-lp.x*9.+lp.z*21.+40.))-.5))*Sm(.5,.7,vn(lp.xy*23.+lp.z*17.+70.));D=mix(D,vec3(.75,.56,.36),.7*sc);D*=.86+.24*b;H=.0008*n-.0010*sc;
vec3 a=abs(lp)/vec3(.19,.15,.14);float ed=a.x+a.y+a.z-min(a.x,min(a.y,a.z));D=mix(D,vec3(.70,.47,.27)*(.6+.6*n),.65*Sm(1.80,1.90,ed+.10*(f2-.5)));
if(lp.z>.118){float m=max(abs(lp.x)-.162,abs(lp.y)-.122);if(m<0.){D=vec3(.14,.055,.022)*(.6+.8*n);if(lp.x>.092&&lp.y<-.022){float s=abs(fract(lp.y*62.)-.5);D*=mix(.15,1.5,Sm(.14,.24,s));H-=.002*Sm(.24,.14,s);}}else if(m<.0055)D=vec3(.62,.38,.13);}
if(lp.z<-.125&&abs(lp.x)<.13&&abs(lp.y)<.09){float s=abs(fract(lp.y*48.)-.5);D*=mix(.12,1.,Sm(.16,.26,s));}
E=D*vec3(.30,.22,.17)+rm+D*vec3(1.,.55,.28)*.45*Sm(.1,.9,n0.x)*n;`,{roughness:.40}),
BS=X('float n=vn(lp.xy*160.+40.),q=vn(lp.xy*70.+lp.z*50.+90.);D=mix(vec3(.80,.53,.20),vec3(.24,.12,.05),.75*Sm(.42,.68,q))*(.8+.3*n);H=.0006*n;E=D*vec3(.34,.27,.20)+rm;',{metalness:.7,roughness:.30}),
DK=X('D=vec3(.14,.06,.028)*(.7+.6*vn(lp.xy*90.+30.));E=D*.15+.3*rm;',{roughness:.6}),
SC=X(`vec2 a=(w-.5)*2.;if(pow(abs(a.x),5.)+pow(abs(a.y),5.)>1.)discard;
vec3 R=reflect(-V,n0),k;vec2 q=vec2(R.z,R.y-.0988)/(1.06+max(R.x,-.6));float r=length(q),an=atan(q.y+.06,q.x);
vec3 K[4]=vec3[4](vec3(.95,.13,.06),vec3(1.05,.50,.34),vec3(.07,.62,.62),vec3(.72,.40,.13));
float t=clamp(an/3.1416,0.,1.)*4.+1.5*r+.5*(vn(q*5.+20.)-.5)-.35;t=mod(t+8.,4.);int i=int(t);vec3 b=mix(K[i],K[(i+1)%4],Sm(.55,1.,t-float(i)));b*=.72+.5*vn(vec2(t*13.+30.,r*4.+20.));
b=mix(b,vec3(.36,.55,.74),Sm(.55,1.05,r));
vec3 gd=vec3(.05,.045,.075)+vec3(1.,.60,.24)*.55*exp(-R.z*R.z*60.)*(.5+.6*vn(vec2(R.z*50.+90.,R.y*70.+50.)));
k=mix(gd,b,Sm(-.012,.012,R.y))*(.34+.45*pow(1.-fa,3.));
float sr=length(R-vec3(.9951,.0988,0.))*57.3;k+=vec3(1.,.60,.26)*(.34*exp(-sr/9.))+mix(vec3(1.6,.70,.34),vec3(2.1,1.65,.95),Sm(5.,3.,sr))*Sm(5.6,4.7,sr);
float px=fwidth(a.x)*.6+.004,s1=0.;for(int j=0;j<9;j++){float J=float(j),A=hs(vec2(J,3.))*3.14,o=(hs(vec2(J,7.))-.5)*1.3;vec2 u=vec2(cos(A),sin(A));float x=dot(a,u)-o+.05*sin(dot(a,vec2(-u.y,u.x))*3.+J),y=dot(a,vec2(-u.y,u.x))-(hs(vec2(J,11.))-.5);s1+=Sm(px*1.6,px*.2,abs(x))*Sm(.42,.2,abs(y))*(.35+.65*hs(vec2(J,17.)));}
float mc=Sm(.06,.0,abs(vn(vec2(length(a-vec2(.1,.05))*46.,atan(a.y,a.x)*3.+20.))-.5))*Sm(26.,4.,sr);
k+=vec3(1.,.80,.56)*(.17*min(s1,1.5)+.16*mc+.07*Sm(.56,.74,fb(a*3.4+40.)));
k*=1.-.45*Sm(.8,1.05,length(a*vec2(.86,.84)));D=vec3(.012);E=k;`,{roughness:.10}),
S=new T.SphereGeometry(1,56,40),Q=S.attributes.position;
for(let i=0;i<Q.count;i++){let x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),k=(abs(x)**7+abs(y)**7+abs(z)**7)**(-1/7);Q.setXYZ(i,x*k*.19,y*k*.15,z*k*.14)}S.computeVertexNormals();A(S,WD);
let G=new T.PlaneGeometry(.236,.202,26,22),P=G.attributes.position;for(let i=0;i<P.count;i++){let a=P.getX(i)/.118,b=P.getY(i)/.101;P.setXYZ(i,P.getX(i)-.045,P.getY(i),.141+.024*(1-a*a)*(1-b*b))}G.computeVertexNormals();A(G,SC);
let se=x=>sign(x)*abs(x)**.4,tube=(a,r,n,m,cl)=>A(new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v)),cl),n,r,8,cl),m);
tube([...Array(40)].map((_,i)=>[-.045+.119*se(sin(i*N/40)),.102*se(cos(i*N/40)),.141]),.0062,120,BS,true);
[[.078,.0225,.6],[.024,.0185,-.9]].forEach(([y,r,q])=>{let d=new T.Group;d.position.set(.127,y,.139);d.rotation.z=q;B.add(d);A(new T.CylinderGeometry(r*1.25,r*1.3,.004,28).rotateX(PI/2),DK,d);A(new T.CylinderGeometry(r*.86,r,.020,24).rotateX(PI/2).translate(0,0,.011),BS,d);A(new T.BoxGeometry(r*.28,r*1.7,.007).translate(0,0,.023),BS,d);for(let i=0;i<16;i++)A(new T.BoxGeometry(.002,.003,.015).translate(0,r*.97,.010).rotateZ(i*N/16),BS,d)});
A(new T.SphereGeometry(.022,18,8,0,N,0,PI/2),BS).position.set(.05,.146,-.03);
let an=new T.Group;an.position.set(.05,.155,-.03);B.add(an);
A(new T.TubeGeometry(new T.CatmullRomCurve3([[0,0,0],[.002,.055,0],[.013,.085,.004],[.014,.105,.004],[.004,.130,.001],[.003,.195,0]].map(v=>new T.Vector3(...v))),32,.0044,8,false),BS,an);A(new T.SphereGeometry(.0095,14,10),BS,an).position.set(.003,.197,0);
for(let x of[-1,1])for(let z of[-1,1])A(new T.CylinderGeometry(.019,.012,.050,14).rotateZ(x*.16).rotateX(-z*.14).translate(x*.140,-.167,z*.092),DK);
let hm=new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false,side:2});hm.onBeforeCompile=s=>{s.vertexShader='varying vec2 w;'+NL+s.vertexShader.replace('void main() {','$&w=uv;').replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(0.,0.,0.,1.);mvPosition.xy+=position.xy;mvPosition.z-=.30;gl_Position=projectionMatrix*mvPosition;');s.fragmentShader='varying vec2 w;'+NL+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{float R=length(w-.5)*2.;diffuseColor=vec4(vec3(1.,.474,.130)*1.25,.18*exp(-R*R*1.6)*smoothstep(1.,.45,R));}')};hm.customProgramCacheKey=_=>'firsttvhalo1';
let ho=new T.Mesh(new T.PlaneGeometry(1.1,1.1),hm);ho.frustumCulled=false;ho.renderOrder=1;B.add(ho);
let li=new T.PointLight('#ffc27a',1.1,1.5,1.6);li.position.set(0,-.30,.55);B.add(li);
g.u=t=>{e.value=t;an.rotation.z=.012*sin(t*1.1)};return g}export function update(o,t){o.u&&o.u(t)}