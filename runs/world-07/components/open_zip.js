// the colossal amber zip standing open, unrotated, origin at the middle of its foot, front toward -Z; params: part 1 pointed opening 8 m wide and 14 m tall filled with softly glowing sunrise and peach cloud, two rows of 2 m amber teeth with dark gaps, thread windings and five-turn spirals, a short closed run above, torn woven tape, soft halo, low warm rays (34 m, faded before they touch the ground) and low glowing mist streaming to -Z (rays and mist vanish when seen from steep angles), warm light; 2 brass slider with pull-tab 45 cm long hanging from it (origin at the hinge, front toward -Z)
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sign,atan2}=Math,N=2*PI,e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying float id;float H=0.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float WD(float y){return 4.*(1.-pow(clamp(y/14.,0.,1.),1.9));}
`,
X=(f,o={})=>{let m=c.pbr('#fff',{side:2,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=vec3(1.),E=vec3(0.);float fa=min(1.,abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition))));'+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}').replace('#include <normal_fragment_maps>','$&'+NL+'{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'openzip3'+f;return m},
BM=(f,q,o)=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);vec3 og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&'+NL+q+'wp=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k,v=wp-cameraPosition,d=normalize(v);float al=1.;'+f+'diffuseColor=vec4(k,al);}')};m.customProgramCacheKey=_=>'openzipb4'+f;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
A=(G,m,o=0)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q);return q},
IN=(G,m,n,o)=>{let q=new T.InstancedMesh(G,m,n),M=new T.Matrix4;for(let i=0;i<n;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.renderOrder=o;g.add(q)};
if(p.part==2){
let BR=X('float n=vn(lp.xy*vec2(60.,17.)+40.),s=vn(vec2(lp.x*240.+40.,lp.y*14.+20.)),gp=Sm(.17,.05,abs(lp.y+.27)),pt=Sm(.45,.75,vn(lp.xy*19.+70.)*.6+.4*(1.-gp));D=mix(vec3(.80,.50,.17),vec3(.17,.085,.035),pt*.8)*(.75+.3*s);H=.0015*s+.001*n;E=D*vec3(.26,.22,.18)+vec3(1.,.6,.25)*.5*pow(1.-fa,2.5);',{metalness:.75,roughness:.28}),
rr=(P,W,L,r,y0)=>{P.moveTo(-W+r,y0-L);P.lineTo(W-r,y0-L);P.quadraticCurveTo(W,y0-L,W,y0-L+r);P.lineTo(W,y0-r);P.quadraticCurveTo(W,y0,W-r,y0);P.lineTo(-W+r,y0);P.quadraticCurveTo(-W,y0,-W,y0-r);P.lineTo(-W,y0-L+r);P.quadraticCurveTo(-W,y0-L,-W+r,y0-L);return P},
ex=(s,d,b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:14}),
S=rr(new T.Shape,.082,.434,.07,.03);S.holes.push(rr(new T.Path,.048,.20,.045,-.16));
let hole=rr(new T.Path,.024,.034,.012,.016);S.holes.push(hole);
let tb=new T.Group;tb.add(new T.Mesh(ex(S,.016,.007),BR));tb.position.set(0,0,-.06);tb.rotation.x=.10;g.add(tb);
let W=new T.Shape;W.moveTo(-.16,-.16);W.lineTo(.16,-.16);W.quadraticCurveTo(.20,.12,.34,.42);W.quadraticCurveTo(0,.52,-.34,.42);W.quadraticCurveTo(-.20,.12,-.16,-.16);
let sl=new T.Mesh(ex(W,.08,.03),BR);sl.position.z=.04;g.add(sl);
let br=new T.Mesh(new T.TorusGeometry(.062,.014,10,28,PI),BR);br.rotation.set(0,PI/2,0);br.rotation.order='YXZ';br.rotation.z=PI/2;g.add(br);
for(let o of[tb.children[0],sl,br])o.castShadow=o.receiveShadow=true;
g.u=t=>{e.value=t;tb.rotation.z=.006*sin(t*.8)};return g}
let wd=y=>4*(1-(max(0,min(1,y/14)))**1.9);
A(mk(2,28,(u,v)=>[(2*u-1)*(wd(v*14)+.12),v*14.1,.04]),BM(`float el=asin(clamp(d.y,-1.,1.))*57.3,az=atan(d.x,abs(d.z))*57.3,a=length(vec2(az,el-7.));
vec3 K=mix(vec3(1.25,.62,.27),vec3(1.05,.48,.33),Sm(2.,16.,el));K=mix(K,vec3(.62,.46,.48),Sm(14.,42.,el));
vec2 P=d.xz/(max(d.y,0.)+.12);float n=fb(P*vec2(.8,1.4)+vec2(e*.008,60.)),n2=fb((P+vec2(0.,-.3))*vec2(.8,1.4)+vec2(e*.008,60.));
K=mix(K,mix(vec3(.62,.29,.28),vec3(1.6,.95,.50),clamp(.5+3.*(n-n2),0.,1.)),.80*Sm(.46,.68,n)*Sm(2.,8.,el));
K+=vec3(1.,.52,.17)*(.9*exp(-a/5.)+.35*exp(-a/18.));K=mix(K,vec3(1.3,.80,.36),Sm(3.2,2.9,a));
float c1=fb(vec2(lp.x*.42+30.+e*.012,lp.y*.62+20.)),c2=fb(vec2(lp.x*.42+30.+e*.012,lp.y*.62+20.3));
K*=mix(1.,.62+.76*clamp(.5+4.*(c1-c2),0.,1.),.7*Sm(.42,.62,c1));
K=mix(K,vec3(1.10,.58,.31)*(.8+.4*fb(vec2(az*.3+40.,el*1.6+90.+e*.05))),.7*Sm(.5,-2.,el));
float ed=WD(lp.y)-abs(lp.x);k=K*.36+vec3(1.,.55,.18)*.15*exp(-max(ed,0.)*2.4);`,'',{}));
let S=new T.SphereGeometry(1,30,18),Q=S.attributes.position;for(let i=0;i<Q.count;i++){let x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),k=(abs(x)**5+abs(y)**5+abs(z)**5)**-.2;Q.setXYZ(i,x*k*.5*(1-.10*y*k),y*k*.93,z*k*.27)}S.computeVertexNormals();
let TM=X(`vec2 q=lp.xy;float R=length(q),fl=length(fwidth(lp)),s=abs(fract(R/.42*5.-atan(q.y,q.x+1e-5)/6.28318)-.5)*2.,f=Sm(.8,.3,fl*12.),sp=mix(.5,Sm(.30,.50,s),f)*Sm(.44,.42,R),in1=Sm(.44,.42,R),yy=lp.y*24.+1.6*vn(vec2(lp.x*3.+id*7.+20.,lp.y*2.+9.)),th=mix(.5,abs(fract(yy)-.5)*2.,Sm(.8,.3,fl*24.)),t2=vn(vec2(floor(yy),lp.x*14.+id*3.+40.));
float n=fb(lp.xy*2.4+id*5.+30.);H=(1.-in1)*.012*th+in1*.030*sp;
D=mix(vec3(.55,.21,.035),vec3(.92,.50,.12),clamp(.2+.5*n+.3*th*(1.-in1)+.35*sp,0.,1.))*(.8+.35*t2);D*=1.-.55*in1*(1.-sp);D*=1.-.5*Sm(.80,.93,abs(lp.y));
float tr=pow(1.-fa,1.6);E=vec3(1.,.38,.05)*(.11+.20*n+.12*in1*sp)+vec3(1.,.56,.17)*(.45*tr+.20*Sm(.25,.50,abs(lp.x)))*(.9+.1*sin(e*.7+id));`,{roughness:.22}),L=[];
let s=0,y=0,nx=1;while(y<14&&nx<14.8){let d=.01,a=wd(y),b=wd(y+d);s+=Math.hypot(d,b-a);y+=d;if(s>=nx){let t=atan2(b-a,d);for(let k of[-1,1])L.push([k*(b+.56*cos(t)),y-.56*sin(t),k*t]);nx+=2.12}}
for(let i=0;i<3;i++)for(let k of[-1,1])L.push([k*.40,15.4+2.12*i+(k>0?.95:0),0]);
let o=new T.InstancedMesh(S,TM,L.length),d=new T.Object3D;L.forEach(([x,y,r],i)=>{d.position.set(x,y+.02,0);d.rotation.set(0,0,-r);let q=i>=L.length-6?.92-.12*((i-L.length+6)>>1):1;d.scale.set(q,q,q);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.receiveShadow=true;o.frustumCulled=false;g.add(o);
A(c.lib.mergeGeometries([-1,1].map(k=>mk(6,60,(u,v)=>[k*(wd(v*14)+.7+1.35*u),v*14.3-.05,.16+.10*sin(u*5+v*21)*u]))),X('float j=w.x+.32*(fb(vec2(lp.y*1.7+30.,4.))-.5)+.10*(vn(vec2(lp.y*13.+9.,7.))-.5);if(j>.88)discard;float a=sin(lp.x*95.)*sin(lp.y*95.);D=mix(vec3(.05,.055,.085),vec3(.16,.13,.16),fb(lp.xy*2.+40.))*(1.+.25*a*Sm(.03,.01,length(fwidth(lp))));E=D*.25+vec3(1.,.42,.10)*(.12*exp(-w.x*5.)+.16*Sm(.80,.88,j));',{roughness:.9}));
A(new T.PlaneGeometry(26,27,1,1).translate(0,13.5,.5),BM('float y=lp.y,a=max(abs(lp.x)-WD(y),0.);if(y>14.)a=length(vec2(lp.x,(y-14.)*.45));k=vec3(1.,.46,.16)*(.11*exp(-a*.75)+.04*exp(-a*.28))*(.75+.5*fb(vec2(lp.x*.25+30.,y*.25+9.-e*.05)))*Sm(13.,7.,abs(lp.x))*Sm(27.,16.,y);','',{transparent:true,depthWrite:false,blending:2}),1);
let BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x*S.x+vec3(0.,1.,0.)*position.y*S.y)';
IN(new T.PlaneGeometry(1,1,2,16),BM('float x=abs(w.x-.5)*2.,n=vn(vec2(w.y*6.-e*.15+id*9.,w.x*2.+id*3.+20.));k=vec3(1.,.60,.30)*(.045+.055*n)*(1.-x)*(1.-x)*Sm(0.,.08,w.y)*Sm(.70,.12,w.y)*(.75+.25*sin(e*.3+id*2.1))*Sm(3.5,14.,length(v))*Sm(.05,1.8,wp.y)*Sm(6.5,3.2,wp.y)*Sm(.45,.12,abs(d.y));','{float a=float(gl_InstanceID);vec3 R=normalize(vec3((a-5.)*.045,-.10,-1.)),P=vec3((a-5.)*.62,2.+4.*hs(vec2(a,5.))*(1.-abs(a-5.)*.10),-.3)+R*34.*uv.y,V=P+og-cameraPosition;transformed=P+normalize(cross(R,V)+1e-6)*position.x*(1.+2.2*hs(vec2(a,7.)))*(.6+1.2*uv.y);}',{transparent:true,depthWrite:false,blending:2}),11,4);
IN(new T.PlaneGeometry(1,1,6,1),BM('float n=fb(vec2(w.x*4.+id*9.+20.-e*.03,w.y*1.3+id*5.+9.)),n2=fb(vec2(w.x*13.+id*7.+40.-e*.05,w.y*2.6+20.)),z=exp((wp.z-8.)/26.);k=mix(vec3(.07,.08,.11),vec3(.85,.44,.23),z)*(.7+.4*n2);al=(.07+.14*z)*Sm(0.,.32,w.y)*Sm(1.,.25,w.y+.6*(n-.5)+.3*(n2-.5))*Sm(0.,.4,w.x)*Sm(1.,.6,w.x)*Sm(.2,.65,n)*Sm(5.,15.,length(v))*Sm(.45,.12,abs(d.y));','{float a=float(gl_InstanceID),z=-1.-58.*pow(hs(vec2(a,1.)),1.3);vec2 S=vec2(9.+9.*hs(vec2(a,2.)),1.1+1.5*hs(vec2(a,3.)));transformed=vec3((hs(vec2(a,4.))-.5)*(11.-z*.45)+.8*sin(e*.06+a),.48*S.y,z)+'+BB+';}',{transparent:true,depthWrite:false}),22,3);
let l=new T.PointLight('#ffa860',18,48,1.5);l.position.set(0,5,-.9);g.add(l);
g.u=t=>{e.value=t;l.intensity=18+.8*sin(t*.7)};return g}export function update(o,t){o.u&&o.u(t)}