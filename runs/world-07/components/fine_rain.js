// fine falling rain in a 24 x 8 x 24 m box centred on the origin (ground at y 0), unrotated: 900 thin faint leaning slate streaks, honey only within about 3 m of the origin (place it at the first television), plus 60 small ripple rings opening on the wet stone, coloured the same way; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying float al;varying float rd;varying vec2 R;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`,
add=(n,q,f,o)=>{let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;R=vec2(0.);vec3 og=modelMatrix[3].xyz;float a=float(gl_InstanceID);').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k=mix(vec3(.20,.25,.34),vec3(1.,.479,.162),rd);float A=al;'+f+'diffuseColor=vec4(k,A);}')};m.customProgramCacheKey=_=>'finerain2'+f.length;
let I=new T.InstancedMesh(new T.PlaneGeometry(1,1),m,n),M=new T.Matrix4;for(let i=0;i<n;i++)I.setMatrixAt(i,M);I.frustumCulled=false;I.renderOrder=o;g.add(I)};
add(900,`{float y=8.*fract(hs(vec2(a,1.))-e*(6.+hs(vec2(a,2.)))/8.);vec3 L=normalize(vec3(.10,-1.,.03)),P=vec3((hs(vec2(a,3.))-.5)*24.-.10*(y-4.),y,(hs(vec2(a,4.))-.5)*24.-.03*(y-4.)),V=P+og-cameraPosition;float D=length(V);
transformed=P+normalize(cross(L,V)+1e-6)*position.x*max(.0015+.0015*hs(vec2(a,5.)),D*.0009)+L*position.y*(.12+.13*hs(vec2(a,6.)));
al=(.05+.08*hs(vec2(a,7.)))*Sm(.8,2.,D)*Sm(8.,7.,y);rd=.8*Sm(3.2,1.,length(P));}`,'A*=Sm(0.,.35,w.y)*Sm(1.,.7,w.y);k*=1.25;',4);
add(60,`{float q=hs(vec2(a,1.))*7.+e*(.55+.45*hs(vec2(a,2.))),k=fract(q),n=floor(q),f=6.28318*hs(vec2(a,n+3.)),s=1.14+2.4*pow(hs(vec2(a+70.,n+9.)),1.5);vec3 P=vec3(1.7*s*cos(f),.012,1.5*s*sin(f));float D=length(P+og-cameraPosition);
transformed=P+vec3(position.x,0.,-position.y)*.22;R=vec2(.020+.055*k,max(.0045,D*.0011));al=.42*(1.-k)*Sm(0.,.08,k)*Sm(18.,9.,D);rd=.8*Sm(3.2,1.,length(P));}`,'float x=(length(w-.5)*.22-R.x)/R.y;A*=exp(-x*x);',2);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}