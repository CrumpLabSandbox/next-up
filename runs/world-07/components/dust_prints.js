// old and fresh footprints in the dust of the remembered road, unrotated, origin at the hero's feet, Wend at +0.9 x; dark crisp hollows, thin glowing gold edges on the fresh prints only; no params
export function build(T,p,c){let g=new T.Group,{sin,min,max,PI}=Math,e={value:0},r=c.range,L=[],F=[],n=0,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),RX=z=>-6*B(10,38,z)+10*B(34,70,z);
for(let s of[-1,1]){n=0;for(let z=12;z>1.75;z-=.37){let zz=z+(s>0?.16:0),cx=RX(zz)+.45-1.37*B(1.2,3.2,zz),hf=.32+.3*B(3.2,1.7,zz);L.push([cx+s*hf+(n++%2?.075:-.075),zz,0,1])}}
for(let[x,o]of[[0,.12],[.9,.1]]){for(let k of[-1,1])F.push([x+k*o,.055,PI,1.32]);for(let i=1;i<5;i++)F.push([x+(i%2?1:-1)*.09,-.52*i,PI,1.1])}
let n0=L.length;L.push(...F);
let h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying float id;
`,m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
{float J=floor(id+.5),fr=step(${n0-.5},J);vec2 q=(w-.5)*vec2(.18,.38);q.x+=.012*sin(q.y*9.);
float a=length((q-vec2(0.,.052))/vec2(.052,.098)),b=length((q-vec2(0.,-.105))/vec2(.040,.045)),d=min(a,b),m=Sm(1.03,.92,d),rm=Sm(1.42,1.1,d)*(1.-m),tr=.80+.20*sin(q.y*190.);
float lt=Sm(-.5,.6,dot(normalize(q+1e-4),vec2(.45,-.85)));
vec3 k=mix(vec3(.10,.06,.035)*(.8+.4*lt),vec3(.60,.45,.28),rm);float al=m*.85*tr+rm*(.12+.30*lt);
float gd=fr*Sm(.12,.03,abs(d-1.04));k=mix(k,vec3(1.25,.68,.17)*(.9+.1*sin(e*2.)),gd);diffuseColor=vec4(k,max(al,gd*.9));}`)};m.customProgramCacheKey=_=>'dprint1'+n0;
let o=new T.InstancedMesh(new T.PlaneGeometry(.18,.38).rotateX(-PI/2),m,L.length),d=new T.Object3D;
L.forEach(([x,z,a,s],i)=>{d.position.set(x,.014,z);d.rotation.y=a+(i<n0?r(-.09,.09):0);d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});
o.frustumCulled=false;o.renderOrder=1;g.add(o);g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}