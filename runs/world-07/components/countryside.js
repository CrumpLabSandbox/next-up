// extra life for the valley of first_realm, world coordinates (entity at the world origin, unrotated), follows the raised relief made by threshold_tune; params: part 0-3 = 325 hedgerow trees each, 3-7 m tall, along the field edges, denser by the river, each with a 3-to-1 blue-violet shadow streak to the west (tree positions differ per entity id); part 4 = nine thin peach mist sheets along the river and at the feet of the coiled mountains
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,PI,abs,max,min,floor,exp,hypot,atan2}=Math,N=2*PI,r=c.range,e={value:0},d=new T.Object3D,
ss=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),fr=x=>x-floor(x),
h1=(i,j)=>fr(sin(i*127.1+j*311.7)*43758.5453),
h2=(x,y)=>{let a=fr(x*.1031),b=fr(y*.1031),z=a,q=a*(b+33.33)+b*(z+33.33)+z*(a+33.33);return fr((a+b+2*q)*(z+q))},
VN=H=>(x,z)=>{let i=floor(x),j=floor(z),a=ss(0,1,x-i),b=ss(0,1,z-j),m=(p,q,t)=>p+(q-p)*t;return m(m(H(i,j),H(i+1,j),a),m(H(i,j+1),H(i+1,j+1),a),b)},vn=VN(h1),vg=VN(h2),
RV=z=>-60+70*sin(z*.0085)+35*sin(z*.019+1),CO=x=>1180+150*sin(x*.003)+25*sin(x*.021)-min(max(x,0),900)*.35,
H=(x,z)=>{let n=vn(x/190+50,z/190+50),v=30*max(0,n-.3)+6*vn(x/70+90,z/70+90)+70*n*ss(450,1500,abs(x))+22*ss(-120,-300,x)*ss(650,800,z),m=ss(8,75,abs(x-RV(z)))*ss(0,170,CO(x)-z);
return v*(1-.96*exp(-((x+30)**2+(z-545)**2)/19600))*(1-.9*exp(-((x-125)**2+(z-620)**2)/8100))*m+18*max(0,n-.3)*m*ss(110,210,hypot(x+30,z-545))*ss(75,170,hypot(x-125,z-620))-130},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 nw;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 SL=vec3(.93,.33,-.16);
vec3 hz(vec3 k,vec3 v){float D=length(v);vec3 d=v/D;return mix(mix(vec3(.42,.47,.61),vec3(.80,.42,.28),Sm(-.2,1.,d.x)),k,exp(-pow(D/2300.,1.5)));}
vec3 li(vec3 a,vec3 n){return a*(vec3(.30,.36,.50)+vec3(1.45,1.08,.68)*max(dot(n,SL),0.)+vec3(.16,.12,.08)*max(n.y,0.));}
`,
BM=(f,z,o={})=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;
s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);mat4 MM=modelMatrix*instanceMatrix;').replace('#include <begin_vertex>','$&'+NL+'wp=(MM*vec4(transformed,1.)).xyz;nw=mat3(MM)*normal;').replace('#include <project_vertex>','$&'+NL+'gl_Position=projectionMatrix*vec4(mvPosition.xyz*'+z+',1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);');
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k=vec3(0.),v=wp-cameraPosition,V=-normalize(v),n=normalize(nw+1e-6);if(dot(n,V)<0.)n=-n;float al=1.,fr=1.-max(dot(n,V),0.);'+f+'diffuseColor=vec4(max(k,0.),al);}')};m.customProgramCacheKey=_=>'countryside1'+f;return m},
IN=(G,m,n,f,o=0)=>{let I=new T.InstancedMesh(G,m,n);for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.set(1,1,1);f(i);d.updateMatrix();I.setMatrixAt(i,d.matrix)}I.frustumCulled=false;I.renderOrder=o;g.add(I)},
TR={transparent:true,depthWrite:false},FL=()=>new T.PlaneGeometry(1,1).rotateX(-PI/2);
if(p.part==4){let Z=[400,500,690,800,920,1040],F=[[400,1290],[560,1400],[760,1440]];
IN(FL(),BM('vec2 q=(w-.5)*2.;float a=fb(vec2(w.x*4.+id*7.+20.-e*.012,w.y*2.5+id*3.+9.));k=hz(vec3(.95,.53,.33),v);al=(.17+.07*hs(vec2(id,3.)))*Sm(1.,.15,length(q)+.5*(a-.5))*(.55+.8*a);','.995',TR),9,i=>{if(i<6){let z=Z[i];d.position.set(RV(z),-130+6+i%3*2.5,z);d.rotation.y=atan2(RV(z+20)-RV(z-20),40)+PI/2;d.scale.set(r(150,210),1,r(60,85))}else{let q=F[i-6];d.position.set(q[0],-121,q[1]);d.scale.set(r(260,340),1,r(90,120))}},4)}
else{let L=[],n=325;for(let t=0;t<80000&&L.length<n;t++){let z=r(300,1120),x=-20+r(-.72,.72)*z;
let qx=x*.0135+vg(x*.008+40,z*.008+40)*1.6+30,qz=z*.0135+vg(x*.008+90,z*.008+90)*1.6+30,a=fr(qx),b=fr(qz);if(min(a,1-a,b,1-b)>.028)continue;
let rv=abs(x-RV(z));if(rv<17||(rv>70&&vn(x*.03+20,z*.03+70)<.48))continue;
if(hypot((x+32)*1.3,z-545)<95||hypot(x+22,z-618)<45||hypot(x-125,z-620)<92||hypot(x+205,z-900)<85||hypot(x-60,z-820)<32||CO(x)-z<40)continue;
if((x>180&&x<465&&z>425&&z<845)||(z>440&&z<720&&abs(x+.036*z)<14))continue;
L.push([x,z,r(1.5,3.5)])}
let m=L.length,G=new T.IcosahedronGeometry(1,1),P=G.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.88+.16*sin(x*5+1)*cos(z*4+y*3)+.07*sin(y*9+x*7);P.setXYZ(i,x*k,y*k,z*k)}
IN(G,BM(`float a=fb(lp.xy*3.+lp.z*2.+id*2.+30.),b=vn(lp.zy*9.+lp.x*7.+id+60.),q=hs(vec2(id,3.));vec3 K=q<.55?vec3(.04,.115,.02):q<.9?vec3(.17,.23,.03):vec3(.40,.13,.022);n=normalize(n+vec3(a-.5,b-.5,.5-a)*.8);
k=li(K*(.6+.8*b),n)*mix(.4,1.,Sm(-.8,.4,lp.y));k+=K*vec3(1.4,.9,.3)*.5*fr*fr*Sm(-.2,.8,nw.x);k=hz(k,v);`,'1.'),m,i=>{let[x,z,k]=L[i];d.position.set(x,H(x,z)+k*.8,z);d.rotation.y=r(0,N);d.scale.set(k*r(.8,1.05),k,k*r(.8,1.05))});
IN(FL(),BM('vec2 q=(w-.5)*2.;k=hz(vec3(.05,.06,.13),v);al=.50*Sm(1.,.45,length(q));','.985',TR),m,i=>{let[x,z,k]=L[i],l=k*6,a=H(x,z),b=H(x-l,z);d.position.set(x-l/2,(a+b)/2+.4,z);d.rotation.z=atan2(a-b,l);d.scale.set(l,1,k*1.9)},1)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}