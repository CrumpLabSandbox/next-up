// soft cloud ground kit, origin at forecourt centre (palace origin is at local (8,-119)); part 2 billowed cloud forecourt (r 21 m) whose texture continues tv_palace's bed, with faint rim mist that spares the hole at local (-0.2,-18.2); 5 about sixty sunken cloud mounds on the forecourt rim, gate pillar feet and palace bed edges; shadow lookups are biased toward the sun to avoid banding
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI}=Math,N=2*PI,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec3 lp;vec3 nb=vec3(0);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 wy(vec2 p){vec2 i=floor(p),f=fract(p),s=vec2(0);float t=0.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(float(a),float(b)),v=o+.15+.7*vec2(hs(i+o),hs(i+o+71.))-f;float k=exp(-9.*dot(v,v));t+=k;s+=k*v;}return vec3(1.+log(t)/9.,2.*s/t);}
vec3 cl(vec2 q,float b){q+=1.2*(vec2(vn(q*.6),vn(q*.6+9.))-.5);vec3 j=wy(q*.5),k=wy(q*1.3+5.),l=wy(q*.17+3.);return vec3(.45*j.x+.25*mix(.8,k.x,b)+.3*l.x,.38*j.yz+.28*b*k.yz+.2*l.yz);}
`,
X=(f,q='',m=c.pbr('#fff',{side:2,roughness:1,metalness:0}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&lp=position;').replace('#include <begin_vertex>','$&\n'+q).replace('#include <shadowmap_vertex>','#ifdef USE_SHADOWMAP\nworldPosition.xyz+=vec3(.28,.16,.18);\n#endif\n$&');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <normal_fragment_maps>','$&\nnormal=normalize(normal+(viewMatrix*vec4(nb,0.)).xyz);')};m.customProgramCacheKey=_=>'cloudkit26'+f+q;return m},
clean=G=>{G.deleteAttribute('uv');G.deleteAttribute('normal');G=c.lib.mergeVertices(G);G.computeVertexNormals();return G},
disc=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let A=V.getX(i)*N,R=21.5*V.getY(i)**.8,x=R*sin(A),z=R*cos(A);P.setXYZ(i,x,f(x,z,R),z)}return clean(G)},
bed=(x,z)=>{let a=abs(x-8);return -5*B(15,45,a)*B(80,104,z+119)-6*B(34,45,a)},
fore=(x,z,R)=>{let d=abs(x)+max(0,z-3)*.7,am=B(5,12,d)*B(-15,-7,z);return -.04+bed(x,z)-.5*B(-13.5,-17,z)-4*B(16,21.5,R)+am*(1.15*c.noise2(x*.2+40,z*.2+40)+.35*c.noise2(x*.5+90,z*.5+90)-.35)};
if(p.part==5){
let L=[],add=(x,z,w)=>{let R=Math.hypot(x,z);L.push([x,z,w,z>-15&&R<21.5?fore(x,z,R):-.06+bed(x,z)])};
for(let i=0;i<30;i++){let a=i/30*N+r(-.08,.08),R=r(17,19.8),x=R*sin(a),z=R*cos(a),w=r(2.2,4.6);if(z<-9&&abs(x)<9)continue;add(x,z,w)}
for(let s of[-1,1]){for(let i=0;i<6;i++)add(s*r(6.9,9),-14+r(-2.3,2.3),r(1.5,2.2));for(let i=0;i<11;i++)add(8+s*r(36.5,41.5),-117+i*9.6+r(-2,2),r(3.6,5))}
let G=new T.SphereGeometry(.5,16,10),n=new c.lib.ImprovedNoise;G.deleteAttribute('uv');G.deleteAttribute('normal');G=c.lib.mergeVertices(G);
let P=G.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.86+.34*(1-2.2*abs(n.noise(x*4+7.3,y*4+3.1,z*4+5.7)))+.1*n.noise(x*9+2.2,y*9+8.4,z*9+1.6);P.setXYZ(i,x*k,y*k,z*k)}G.computeVertexNormals();
let o=new T.InstancedMesh(G,X('vec3 vN=normalize(vNormal),W=(vec4(vN,0.)*viewMatrix).xyz;float fa=abs(dot(vN,normalize(vViewPosition))),l=Sm(-.6,.95,W.x*.75+W.y*.5+.3*(fb(lp.xy*5.+lp.z*3.+40.)-.5));D=mix(vec3(.212,.275,.552),vec3(1.,.62,.33),l);E=D*.05+mix(vec3(.2,.26,.55),vec3(1.,.6,.3),l)*.14*pow(1.-fa,2.5);'),L.length),d=new T.Object3D;
L.forEach(([x,z,w,y],i)=>{let H=w*r(.55,.72);d.position.set(x,y+.1*H,z);d.rotation.set(r(-.15,.15),r(0,N),r(-.15,.15));d.scale.set(w,H,w*r(.8,1.1));d.updateMatrix();o.setMatrixAt(i,d.matrix)});
o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o)
}else{
let o=new T.Mesh(disc(120,36,fore),X('vec2 q=lp.xz+vec2(-8.,119.);float V=length(vViewPosition),b=Sm(70.,25.,V),n=fb(q*.18+3.);vec3 k=cl(q*.45,b);float H=k.x+.12*(n-.5);nb=-vec3(k.y,0.,k.z)*.5;D=mix(mix(vec3(.13,.18,.38),vec3(.275,.366,.624),Sm(.5,.8,H)),vec3(.95,.56,.3),.85*Sm(.74,.98,H-.15*k.y));E=vec3(.2,.24,.6)*.07*(1.6-H);'));
o.receiveShadow=true;g.add(o);
g.add(new T.Mesh(disc(40,6,(x,z,R)=>.3+bed(x,z)-2*B(16,21.5,R)),X('float R=length(lp.xz),n=fb(lp.xz*vec2(.22,.4)+vec2(e*.06,20.));D=mix(vec3(.28,.34,.6),vec3(.85,.6,.42),n);diffuseColor.a=.22*Sm(.45,.75,n)*Sm(7.,12.,R)*Sm(21.,16.,R)*Sm(3.4,5.,length(lp.xz-vec2(-.2,-18.2)));','',new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2}))))}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}