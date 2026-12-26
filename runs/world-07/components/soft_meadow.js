// fine soft backlit meadow grass for the remembered evening, unrotated, same frame as golden_day; smooth curved blades with feathery seed heads leaning in gusts, blending into the ground colour beyond 30 m; bent and thinned round the cloth at (-4,5), clear of the friends at (-0.9,3.3); params: zone 0 near field (740 tufts, 29,600 triangles per entity), 1 mid field and hill slope south, 2 north round the door (800 tufts), 3 open west and southwest field 11-50 m from the road
export function build(T,p,c){let g=new T.Group,Z=p.zone||0,{sin,cos,max,min,abs,PI,exp,hypot}=Math,N=2*PI,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
RX=z=>-6*B(10,38,z)+10*B(34,70,z),
HT=(x,z)=>{let R=hypot(x,z);return 12*exp(-((x-4)**2*.8+(z-66)**2)/650)*B(8,32,z)+B(2,14,abs(x-RX(z)))*B(8,30,R)*(.35*sin(x*.13+1)*cos(z*.11)+.25*sin(x*.05+z*.07))+B(110,400,R)*(6+7*sin(x*.013+1)*cos(z*.011+2))},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 wp;varying vec3 og;varying float id;
const vec3 SU=vec3(-.7123,.1392,.6879);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float OL(vec2 p){return Sm(.46,.74,fb(p*.19+60.));}
float RU(vec2 p){return Sm(.52,.80,fb(p*.21+130.));}
`,
m=c.pbr('#fff',{side:2,roughness:.85}),P=[],U=[],Q=[];
m.onBeforeCompile=s=>{s.uniforms.e=e;
s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>',`$&
{float k=uv.y*uv.y;mat3 M=mat3(instanceMatrix);vec2 b=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);float gu=vn(b*.17+vec2(-e*.20,-e*.09)+80.),t=.5+1.1*(vn(b*.06+50.)-.5);
vec2 d=vec2(cos(t),sin(t))*(.03+.20*gu)+vec2(.018*sin(e*2.1+b.x*2.+b.y),.013*sin(e*1.8+b.y*2.));
transformed+=transpose(M)*vec3(d.x,0.,d.y)*k/dot(M[0],M[0]);transformed.y*=1.-.10*k*gu;}
wp=(instanceMatrix*vec4(transformed,1.)).xyz;`);
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
{float sd=step(1.5,w.x),x=abs(fract(w.x*.5)*2.-.5)*2.,z=hs(vec2(floor(id+.5),3.)),y=clamp(w.y,0.,1.),V=length(wp+og-cameraPosition),hl=Sm(1.2,3.5,wp.y),hd=sd*Sm(.72,.86,y);
if(hd>.3&&x>.4&&V<9.&&fract(y*46.-x*1.2)>.62)discard;
vec2 q=wp.xz;float li=Sm(.15,.95,y),ol=OL(q),ru=RU(q);li=mix(li,1.,.85*Sm(8.,30.,V));vec3 k=mix(vec3(.055,.042,.016),mix(vec3(.25,.14,.035),vec3(.45,.27,.075),z),li);
k=mix(k,vec3(.15,.19,.05)*(.25+.85*li),.9*max(ol,.85*hl*Sm(.30,.62,vn(q*.16+30.))));
k=mix(k,vec3(.30,.16,.05)*(.25+.85*li),.35*ru*(1.-hl));
k=mix(k,vec3(.48,.28,.12),.7*hd);
float n2=fb(q*.23+70.),hg=Sm(.10,.38,exp(-((q.x-4.)*(q.x-4.)*.8+(q.y-66.)*(q.y-66.))/650.));
vec3 gc=mix(vec3(.17,.10,.025),vec3(.46,.28,.08),.6*n2+.2);gc=mix(gc,vec3(.17,.20,.055),.8*ol);gc=mix(gc,vec3(.30,.16,.05),.35*ru);gc=mix(gc,mix(vec3(.075,.12,.025),vec3(.21,.26,.06),.7*n2+.15),hg);k=mix(k,gc,.6*Sm(20.,38.,V));
float vs=Sm(.35,.95,dot(normalize(wp+og-cameraPosition),SU));
diffuseColor.rgb=k;
totalEmissiveRadiance=k*(.06+.12*y*y)+vec3(1.,.50,.16)*(.36*pow(y,6.)+.11*hd)*vs*(1.-.35*hl)*Sm(110.,18.,V);}`).replace('#include <normal_fragment_maps>','$&\nnormal=normalize(mat3(viewMatrix)*normalize(vec3(0.,1.,0.)+SU));')};
m.customProgramCacheKey=_=>'softmeadow3';
for(let i=0;i<(Z?6:8);i++){let sd=i%4==3,t=i*(Z?1.05:.785)+r(-.4,.4),R=r(.02,.17),x=R*cos(t*2.3),z=R*sin(t*2.3),H=r(.6,1)*(sd?1.1:1),l=r(.08,.36),W=Z?r(.007,.012):r(.005,.009),s=sin(t),k=cos(t),
vs=Z?[0,.55,1]:sd?[0,.6,.85,1]:[0,.4,.75,1],ws=Z?[1,.9,0]:sd?[.75,.5,1.7,0]:[1,.85,.5,0],n=vs.length,
pt=(j,o)=>{let v=vs[j],d=l*v*v,a=o*ws[j]*W;P.push(x+s*d+k*a,H*v*(1-.12*v),z+k*d-s*a);U.push(o*.5+.5+(sd?2:0),v);Q.push(0,1,0)};
for(let j=0;j<n-2;j++){pt(j,-1);pt(j,1);pt(j+1,1);pt(j,-1);pt(j+1,1);pt(j+1,-1)}
pt(n-2,-1);pt(n-2,1);pt(n-1,0)}
let G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(Q,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));
let[z0,z1,w1]=[[-8,16,12],[16,54,34],[-32,-8,14],[-16,50,38]][Z],n=Z==2?800:Z?1600:740,o=new T.InstancedMesh(G,m,n),d=new T.Object3D;
for(let i=0;i<n;i++){let x=0,z=0,a=0,hf=1,be=0,dx=1,dz=0;
for(let q=0;q<30;q++){z=r(z0,z1);let s=Z==3||c.rng()<.5?-1:1;if(Z==3){a=10.5+w1*c.rng()**1.15;hf=1}else if(i%14==0){a=r(0,.24);hf=.24}else{a=1.42+r(0,.25)+w1*c.rng()**1.25;hf=.5+.5*B(1.4,3,a)}
x=RX(z)+s*a;dx=x+4;dz=z-5;let f=hypot(dx,dz),cl=max(abs(.978*dx+.208*dz),abs(.978*dz-.208*dx))-1.03;if(cl<.12||(cl<.55&&c.rng()<.6)||hypot(x+.9,z-3.3)<.95||hypot(x,z+20)<2.3||HT(x,z)>(Z==1?10:4))continue;be=B(.7,.12,cl);hf*=(.26+.74*B(1.5,4.5,f))*(1-.3*be);break}
let k=Z%2?r(1.7,2.6):r(.85,1.35);d.position.set(x,HT(x,z)-.02,z);d.rotation.set(0,r(0,N),0);if(be>0)d.rotateOnWorldAxis(new T.Vector3(dz,0,-dx).normalize(),.75*be);d.scale.set(k,hf*r(.42,.68)*(Z%2?1.15:1),k);d.updateMatrix();o.setMatrixAt(i,d.matrix)}
o.receiveShadow=true;o.frustumCulled=false;g.add(o);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}