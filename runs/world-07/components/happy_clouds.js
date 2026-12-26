// twelve plump many-lobed springy cloud mounds that swell and chuckle, with misted feet, flanking an open north-south avenue (origin on the avenue at the hole), plus footprints, bounce dents and floating puffs; unrotated; no params
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,sqrt,PI,exp,log}=Math,N=2*PI,e={value:0},r=c.range,B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;vec3 nb=vec3(0);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 wy(vec2 p){vec2 i=floor(p),f=fract(p),s=vec2(0);float t=0.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(float(a),float(b)),v=o+.15+.7*vec2(hs(i+o),hs(i+o+71.))-f;float k=exp(-9.*dot(v,v));t+=k;s+=k*v;}return vec3(1.+log(t)/9.,2.*s/t);}
`,
X=(f,q='',m=c.pbr('#fff',{roughness:1}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <normal_fragment_maps>','$&\nnormal=normalize(normal+(viewMatrix*vec4(nb,0.)).xyz);')};m.customProgramCacheKey=_=>'happy2'+f+q;return m},
BM=(f,q)=>X(f,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2})),
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o};
let G=new T.SphereGeometry(1,46,26);G.deleteAttribute('normal');G.deleteAttribute('uv');G=c.lib.mergeVertices(G);
let P=G.attributes.position,n=new c.lib.ImprovedNoise,uv=[],L=[];
for(let i=0;i<22;i++){let y=.97-1.02*i/21+r(-.05,.05),q=sqrt(max(0,1-y*y)),A=i*2.4+r(-.2,.2);L.push([q*sin(A),y,q*cos(A),r(.66,.74),r(.23,.35)])}
for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),s=exp(24*.7);
for(let[a,b,d,R,q]of L){let t=x*a+y*b+z*d,k=q*q-R*R*(1-t*t);if(t>0&&k>0)s+=exp(24*(R*t+sqrt(k)))}
let R=log(s)/24;uv.push(min(1,max(0,(R-.71)/.28)),0);R+=.05*n.noise(x*5+3.3,y*5+7.1,z*5+1.7)+.02*n.noise(x*11+2.2,y*11+5.4,z*11+8.6);
let Y=max(-.12,y*R*.95),F=1+.15*(1-B(.02,.28,Y));P.setXYZ(i,x*R*.5*F,Y,z*R*.5*F)}G.computeVertexNormals();
G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
let M=[[-7.2,1,3.6,2.2],[7.2,2,3.4,2],[-7.6,-6,4.4,2.5],[10.5,-3.5,3.4,1.9],[-9.3,9,4.6,2.7],[9.3,10,4.8,3],[-6.6,14,2.7,1.5],[6.9,16,2.9,1.6],[-10,-14,5,3],[10,-13,4.8,2.9],[-5.8,-17,3,1.8],[5.8,-18,3,1.7]];
I(12,G,X(`vec3 vN=normalize(vNormal),W=(vec4(vN,0.)*viewMatrix).xyz;float fa=abs(dot(vN,normalize(vViewPosition))),I=floor(id+.5);
vec3 P=lp*2.+I*7.+40.,aw=pow(abs(W),vec3(3.));aw/=aw.x+aw.y+aw.z+1e-4;vec3 a=wy(P.xz),b=wy(P.xy),d=wy(P.zy);
nb=-.35*(aw.y*vec3(a.y,0.,a.z)+aw.z*vec3(b.y,b.z,0.)+aw.x*vec3(0.,d.z,d.y));
float H=a.x*aw.y+b.x*aw.z+d.x*aw.x,cr=(.25+.75*Sm(.02,.6,w.x))*(.65+.35*Sm(.55,.95,H)),l=Sm(-.45,.9,W.x*.6+W.y*.62+.25*(fb(lp.xy*1.6+lp.z+I*3.+40.)-.5)),t=l*(.3+.7*cr);
D=mix(vec3(.212,.275,.552),vec3(.56,.38,.44),Sm(.05,.45,t));D=mix(D,vec3(.92,.5,.23),Sm(.38,.85,t));D*=.78+.22*Sm(-.1,.6,lp.y);
E=D*.06+mix(vec3(.3,.26,.46),vec3(1.,.56,.28),l)*(.18+.22*l)*pow(1.-fa,2.5);`,
'lp=mat3(instanceMatrix)*position;{float s=sin(e*1.1+id*1.7),k=max(0.,sin(e*.55+id*2.3));k=.028*k*k*sin(e*11.+id);transformed.y*=1.+.06*s+k;transformed.xz*=1.-.035*s-.6*k;}'),(d,i)=>{let[x,z,W,H]=M[i];d.position.set(x,-.3,z);d.rotation.y=r(0,N);d.scale.set(W,H+.15,W*r(.85,1.05))});
let F=[];for(let i=0;i<16;i++){let s=i%2?1:-1;F.push([1.9-.12*i+s*.17,-13+i*.62,.34,.46])}
for(let i=0;i<12;i++){let s=i%2?1:-1;F.push([-1.6+.22*i+s*.15,4.6+i*.75,.34,.46])}
for(let[x,z,q]of[[3.4,-7.5,1.3],[-3,-8,1.5],[-3.6,-4.3,1.2],[2.4,6.5,1.5],[-2.6,8,1.3],[1.2,11,1.6],[-.4,-10.5,1.2],[3.7,-11,1.4]])F.push([x,z,q,q]);
let Q=new T.PlaneGeometry(1,1).rotateX(-PI/2);
I(F.length,Q,BM('vec2 q=(w-.5)*2.;float R=length(q)+.12*(vn(q*3.+id*5.+20.)-.5),l=Sm(-.6,.6,-q.x*.85+q.y*.5);float rim=Sm(.55,.72,R)*Sm(1.,.8,R);D=mix(mix(vec3(.12,.16,.36),vec3(.55,.42,.48),l),vec3(1.,.6,.32),rim*(1.-l*.7));diffuseColor.a=(.55*Sm(.8,.35,R)+.5*rim);'),(d,i)=>{let[x,z,a,b]=F[i];d.position.set(x,.075,z);d.scale.set(a*1.4,1,b*1.4)});
let PF=(al,am)=>BM('vec2 q=(w-.5)*2.;float n=fb(q*1.8+id*4.+30.),l=Sm(-.7,.7,-q.x*.5+q.y*.8+(n-.5));D=mix(vec3(.3,.35,.62),vec3(1.,.62,.36),l);diffuseColor.a='+al+'*Sm(.85,.3,length(q)+.8*(n-.5))*Sm(1.,.75,length(q));',
'transformed=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y;{float a=float(gl_InstanceID);transformed+='+am+'*vec3(.4*sin(e*.3+a),.7*sin(e*.45+a*1.9),.4*cos(e*.27+a));}');
I(26,new T.PlaneGeometry(1,1),PF('.85','1.'),(d,i)=>{let s=i%2?1:-1;d.position.set(s*r(3.2,8.5),r(.9,3.4),r(-6,15));d.scale.setScalar(r(.22,.6))});
I(60,new T.PlaneGeometry(1,1),PF('.5','.12'),(d,i)=>{let[x,z,W]=M[i/5|0],a=(i%5)/5*N+r(-.4,.4),R=W*.5+r(0,.25);d.position.set(x+R*sin(a),r(.16,.3),z+R*cos(a));d.scale.set(r(1,1.5),r(.8,1),1)});
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}