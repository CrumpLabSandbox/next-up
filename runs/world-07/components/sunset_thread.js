// 80 cm golden thread holding a sunset, unrotated, origin at the statue man's feet; hangs from (0.34,1.24,0) to (0.91,1.24,0) with a shallow sag; orange, apricot, rose and violet bands travel along it, bright 40 cm soft halo, drifting glints, two strong colour-shifting lights; no params
export function build(T,p,c){let g=new T.Group,e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 SC(float t){vec3 K[4]=vec3[4](vec3(1.,.25,.03),vec3(1.,.50,.15),vec3(1.,.15,.20),vec3(.46,.15,.78));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.15,.85,t-float(i)));}
vec3 PT(float v){float s=2.*v-1.,o=max(0.,abs(s)-1.),k=max(0.,1.-s*s);return vec3(mix(.34,.91,v),1.24-.165*k-o*1.1,.018*k*sin(e*1.1)+o*.2);}
`,
BM=(f,q,o,m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);vec3 og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'sunthr2'+f+q;return m},
G=new T.PlaneGeometry(1,1,2,80),
RB=(a,b)=>`{float v=uv.y*1.12-.06;vec3 P=PT(v),t=PT(v+.004)-P,V=P+og-cameraPosition;transformed=P+normalize(cross(t,V)+1e-7)*position.x*max(${a},length(V)*${b});}`,
A=(m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q)};
A(BM('float x=abs(w.x-.5)*2.,k=pow(max(0.,1.-x),2.4);D=SC(w.y*.8-e*.055);diffuseColor.a=.6*k*Sm(0.,.24,w.y)*Sm(1.,.76,w.y)*(.92+.08*sin(e*1.3));',RB('.40','.0'),{blending:2}),3);
A(BM('float x=abs(w.x-.5)*2.;D=mix(SC(w.y*.8-e*.055),vec3(1.,.62,.22),.3);diffuseColor.a=.7*pow(max(0.,1.-x),2.)*Sm(0.,.08,w.y)*Sm(1.,.92,w.y);',RB('.06','.010'),{blending:2}),4);
A(BM('float b=pow(.5+.5*sin(w.y*21.-e*1.6),8.);D=mix(SC(w.y*.8-e*.055),vec3(1.,.70,.26),.38)*(2.4+.9*b);',RB('.003','.0036'),{}),5);
let q=new T.InstancedMesh(new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=SC(hs(vec2(floor(id+.5),8.))-e*.03)*1.3;diffuseColor.a=.8*Sm(1.,.1,R)*(.5+.5*sin(e*1.7+id*2.));','{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))+e*.035),v=hs(vec2(a,2.)),t=a*2.4+e*.25,R=.03+.22*k;transformed=PT(v)+vec3(R*cos(t)*.6,.30*k-.06,R*sin(t))+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*(.006+.010*hs(vec2(a,3.)))*Sm(0.,.15,k)*Sm(1.,.6,k);}',{blending:2}),36),M=new T.Matrix4;for(let i=0;i<36;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.renderOrder=4;g.add(q);
let K=[[1,.36,.10],[1,.55,.24],[1,.28,.30],[.66,.34,.85]].map(a=>new T.Color().setRGB(...a)),
L=[[.625,1.14,-.02,2.4,6],[.62,.62,-.3,1.7,6]].map(([x,y,z,I,d])=>{let l=new T.PointLight('#ff9a50',I,d,1.7);l.position.set(x,y,z);g.add(l);return[l,I]});
g.u=t=>{e.value=t;L.forEach(([l,I],i)=>{let x=(t*.22+i*.9)%4,a=x|0,f=x-a;l.color.copy(K[a]).lerp(K[(a+1)%4],f*f*(3-2*f));l.intensity=I*(.93+.07*Math.sin(t*1.7+i*2))})};
g.u(0);return g}export function update(o,t){o.u&&o.u(t)}