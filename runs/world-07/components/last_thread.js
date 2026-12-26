// the last 18 cm of the sunset thread, unrotated, origin at the statue man's feet: from (0.4,1.185,-0.385) to (0.585,1.18,-0.4), deep rose with a gold ember at the centre, bright 50 cm halo, rose light reaching 3.2 m, and a hair-fine taut strand to the torn lip of the half-wound mountain at local (-9,1.5,-65) with one glint travelling along it every 4 s; bobs in step with night_fliers; no params
export function build(T,p,c){let g=new T.Group,G0=new T.Group,NL=String.fromCharCode(10),e={value:0};g.add(G0);let
h='#define Sm smoothstep'+NL+`uniform float e;varying vec2 w;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 PT(float v){return mix(vec3(.40,1.185,-.385),vec3(.585,1.18,-.40),v)+vec3(0.,.006*sin(3.14159*v)+.0015*sin(e*9.)*sin(3.14159*v),-.012*sin(3.14159*v));}
vec3 ST(float v){return mix(PT(.5),vec3(-9.,1.5,-65.),v)+vec3(.03,.02,0.)*sin(v*40.-e*7.)*sin(3.14159*v);}
`,
BM=(f,q,o={})=>{let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);vec3 og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D;float a=1.;'+f+'diffuseColor=vec4(D,a);}')};m.customProgramCacheKey=_=>'lastthr2'+f+q;return m},
A=(G,m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;G0.add(q)},
RB=(F,a,b)=>`{vec3 P=${F}(uv.y),t=${F}(uv.y+.004)-P,V=P+og-cameraPosition;transformed=P+normalize(cross(t,V)+1e-8)*position.x*max(${a},length(V)*${b});}`,
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
G=new T.PlaneGeometry(1,1,2,60),em='float x=abs(w.x-.5)*2.,c=(w.y-.5)*7.,k=exp(-c*c)*(.88+.12*sin(e*1.3));';
A(new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=mix(vec3(1.,.08,.13),vec3(1.,.36,.13),exp(-R*6.));a=(.55*pow(max(0.,1.-R),2.2)+.5*exp(-R*R*60.))*(.94+.06*sin(e*1.3));','transformed=PT(.5)+'+BB+'*.52;',{blending:2}),3);
A(G,BM(em+'D=mix(vec3(1.,.09,.14),vec3(1.,.55,.14),k);a=.7*pow(1.-x,2.)*Sm(0.,.1,w.y)*Sm(1.,.9,w.y);',RB('PT','.022','.0065'),{blending:2}),4);
A(G,BM(em+'D=mix(vec3(1.,.12,.17)*2.,vec3(1.,.62,.18)*3.6,k);',RB('PT','.0025','.0034')),5);
A(G,BM('float x=abs(w.x-.5)*2.,q=fract(e/4.),z=(w.y-1.08*q*(.55+.45*q))*22.;D=mix(vec3(1.,.16,.24),vec3(1.,.55,.45),exp(-z*z));a=(.34+.95*exp(-z*z)*Sm(0.,.06,q)*Sm(1.,.94,q))*(1.-.6*x)*Sm(1.,.985,w.y);',RB('ST','.002','.0016'),{blending:2}),3);
let q=new T.InstancedMesh(new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=mix(vec3(1.,.16,.24),vec3(1.,.58,.18),hs(vec2(id,8.)));a=.7*Sm(1.,.1,R)*(.5+.5*sin(e*1.5+id*2.));','{float a=id,k=fract(hs(vec2(a,1.))+e*.03),t=a*2.4+e*.2;transformed=PT(hs(vec2(a,2.)))+vec3(.10*k*cos(t),.16*k-.02,.10*k*sin(t))+'+BB+'*(.006+.007*hs(vec2(a,3.)))*Sm(0.,.2,k)*Sm(1.,.6,k);}',{blending:2}),12),M=new T.Matrix4;for(let i=0;i<12;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.renderOrder=4;G0.add(q);
let l=new T.PointLight('#ff5560',5,3.2,1.7);l.position.set(.5,1.27,-.47);G0.add(l);
g.u=t=>{e.value=t;G0.position.y=.05*Math.sin(t*.9)+.015*Math.sin(t*1.7);l.intensity=5+.3*Math.sin(t*1.3)};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}