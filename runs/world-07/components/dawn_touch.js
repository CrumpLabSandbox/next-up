// what the rose-apricot dawn does to the hearth scene, entity at the world origin, unrotated: soft additive rose sheen crossing the wet stone from the east to the friends at (0,-102); warm halo and light at Pip's screen; soft amber light behind Tamsin. Also tunes the friends at run time: turns the pearl rims of hearth_statue, hearth_pair and sleepy_girl rose-apricot and lights their feather edges, brightens sleepy_girl and first_tv's screen, and lifts hearth_statue's left wing so Tamsin shows beneath it; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 wp;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`,
add=(G,q,z,f,ro)=>{let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:2,fog:false,side:2});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;').replace('#include <begin_vertex>','$&'+NL+q+'wp=(modelMatrix*vec4(transformed,1.)).xyz;').replace('#include <project_vertex>','$&'+NL+z);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k;'+f+'diffuseColor=vec4(max(k,0.),1.);}')};m.customProgramCacheKey=_=>'dawntouch1'+f;let o=new T.Mesh(G,m);o.frustumCulled=false;o.renderOrder=ro;g.add(o)};
add(new T.PlaneGeometry(5000,5000,50,50).rotateX(-Math.PI/2).translate(0,.008,-102),'','gl_Position.z-=gl_Position.w*.00004;',`vec3 v=wp-cameraPosition;float D=length(v.xz),dp=atan(max(-v.y,0.),D)*57.3,of=acos(clamp(v.x/max(D,.001),-1.,1.))*57.3,F=Sm(82.,42.,of);
vec2 P=wp.xz-vec2(0.,-102.);float al=dot(P,vec2(.906,-.42)),ac=dot(P,vec2(.42,.906)),W=2.2+.28*max(al,0.),n=mix(.5,vn(vec2(al*.35+60.,ac*1.6+90.)),Sm(60.,12.,D));
k=vec3(1.,.42,.26)*((.15*exp(-dp/2.4)+.060*exp(-dp/12.)*(.5+n))*F+.060*exp(-ac*ac/(W*W))*Sm(-1.8,4.5,al)*Sm(90.,12.,al)*(.45+1.1*n));`,1);
add(new T.PlaneGeometry(1,1),'transformed=vec3(.47,.52,-102.38)+normalize(cameraPosition-vec3(.47,.52,-102.38))*.22+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*1.5;','','float R=length(w-.5)*2.;k=vec3(1.,.42,.12)*(.30*exp(-R*R*22.)+.12*exp(-R*4.))*Sm(1.,.4,R)*(.95+.05*sin(e*.785));',5);
let l=(q,i,D,a)=>{let o=new T.PointLight(q,i,D,1.6);o.position.set(...a);g.add(o)};
l('#ff8c3c',1.3,2.6,[.66,.55,-102.25]);l('#ffc890',1.2,2.2,[-1,1.05,-101.75]);
let done=new WeakSet,tick=0,ED='vec3(1.,.42,.25)*.34*max(Sm(.41,.5,abs(w.x-.5)),Sm(.93,1.,w.y))*Sm(-.3,.6,wn.x)+',
scan=()=>{let R=g,up=new Set;while(R.parent)R=R.parent;if(R===g)return;R.traverse(o=>{let m=o.material;if(!o.isMesh||!m||!m.customProgramCacheKey||done.has(m)&&o.parent.userData.joint!='wingL')return;let k=String(m.customProgramCacheKey()),t=/^(hearthst5|hearthpr4|sleepyg2|firsttv5)/.exec(k);if(!t)return;t=t[1];
if(t=='hearthst5'&&o.parent.userData.joint=='wingL'&&!o.parent.userData.lifted)up.add(o.parent);
if(done.has(m))return;done.add(m);let f=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f(s,r);let F=s.fragmentShader.replace('pe=vec3(.55,.59,.64)*.55*pow(1.-fa,2.6)*Sm(.1,.8,wn.x)','pe=vec3(1.,.42,.25)*1.25*pow(1.-fa,2.)*Sm(.0,.75,wn.x)');
if(F.includes('ov=v.y'))F=F.replace('E+=pe+','E+=pe+'+ED);
if(t=='sleepyg2')F=F.replace('AM=vec3(.24,.24,.27)','AM=vec3(.46,.43,.42)').replace('*.47*pow(1.-fa,1.9)','*1.3*pow(1.-fa,1.9)');
if(t=='firsttv5')F=F.replace('E=k+vec3(1.,.50,.34)','E=k*1.35+vec3(1.,.50,.34)');
s.fragmentShader=F};m.customProgramCacheKey=_=>k+'rosedawn1';m.needsUpdate=true});
for(let o of up){let W=o.parent;if(!W||!W.parent)continue;o.userData.lifted=true;let K=new T.Group;K.position.copy(W.position);W.position.set(0,0,0);W.parent.add(K);K.add(W);K.rotation.set(0,-.22,-.32)}};
g.u=t=>{e.value=t;if(tick++%60==0)scan()};return g}export function update(o,t){o.u&&o.u(t)}