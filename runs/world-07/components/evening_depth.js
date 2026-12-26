// depth layers for the evening plain, unrotated, same frame as golden_day; params: part 1 four long feathered mist sheets at 70, 130, 210 and 320 m south and southwest, peach near the sun to violet away from it, 2 forty-five ragged camera-facing distant trees 5-13 m tall with uneven lobes, sky gaps and forked trunks
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,exp,hypot}=Math,e={value:0},r=c.range,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
RX=z=>-6*B(10,38,z)+10*B(34,70,z),
HT=(x,z)=>{let R=hypot(x,z);return 12*exp(-((x-4)**2*.8+(z-66)**2)/650)*B(8,32,z)+B(2,14,abs(x-RX(z)))*B(8,30,R)*(.35*sin(x*.13+1)*cos(z*.11)+.25*sin(x*.05+z*.07))+B(110,400,R)*(6+7*sin(x*.013+1)*cos(z*.011+2))},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 wp;varying float id;varying float sl;
const vec3 SU=vec3(-.7123,.1392,.6879);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
vec3 HZ(vec3 d){float s=max(0.,dot(normalize(d.xz+1e-5),normalize(SU.xz)));return mix(vec3(.254,.181,.314),vec3(.807,.352,.162),pow(s,3.));}
`,
BM=(f,q,o)=>{let m=new T.MeshBasicMaterial({transparent:true,side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);sl=0.;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'evdepth1'+f;return m};
if(p.part==2){
let CZ=[-73,-57,-42,-31,-21,20,32,45,62],L=[];
for(let i=0;i<45;i++){let j=i%9,a=(CZ[j]+r(-5,5))/57.3,R=175+(j*.382%1)*170+r(-5,30);L.push([-R*sin(a),R*cos(a),5+8*c.rng()**1.3,R])}
L.sort((a,b)=>b[3]-a[3]);
let o=new T.InstancedMesh(new T.PlaneGeometry(1,1).translate(0,.5,0),BM(`vec2 q=vec2((w.x-.5)*1.3,w.y);float J=floor(id+.5);vec2 z=q+.06*(vec2(vn(q*9.+J*3.+20.),vn(q*9.+J*5.+50.))-.5),N=vec2(0.);float d=9.;
for(int i=0;i<6;i++){float I=float(i),a=hs(vec2(J,I+1.)),b=hs(vec2(J+31.,I+2.)),R=i==0?.20+.05*a:.10+.09*b,x=i==0?.06*(a-.5):(I-3.)*.165+.10*(a-.5);vec2 k=(z-vec2(x,i==0?.68:.62+.22*(b-.5)-.9*x*x))*vec2(.85,1.);float l=length(k)-R;if(l<d){d=l;N=k/R;}}
d+=.075*(vn(q*24.+J*7.+30.)-.5)+.05*(vn(q*55.+J+60.)-.5)+.11*Sm(.70,.88,vn(q*13.+J*11.+40.));
float tr=min(sg(q,vec2(0.,-.05),vec2(.01,.32))-.022,min(sg(q,vec2(.01,.30),vec2(-.15,.58))-.013,sg(q,vec2(.01,.26),vec2(.17,.56))-.012));
float px=fwidth(q.y)+.002,al=max(Sm(px,-px,d),Sm(px,-px,tr));if(al<.25)discard;
vec3 v=wp-cameraPosition;float V=length(v),li=Sm(.1,1.,dot(N,normalize(vec2(sl,.45)))),cr=Sm(.01,-.01,d);
D=vec3(.085,.060,.035)*(.6+.8*vn(q*18.+J+20.))+cr*(vec3(.60,.25,.07)*.45*li+vec3(.90,.34,.09)*.22*Sm(-.05,0.,d));
D=mix(D,HZ(v),min(.82,.28+.42*Sm(130.,420.,V)+.28*Sm(.35,0.,w.y)));diffuseColor.a=al;`,'{vec3 C=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz,R=normalize(vec3(cameraPosition.z-C.z,0.,C.x-cameraPosition.x)+1e-6);sl=dot(R,SU);transformed=R*position.x*1.3+vec3(0.,position.y,0.);wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;}',{depthWrite:true}),45),d=new T.Object3D;
L.forEach(([x,z,s],i)=>{d.position.set(x,HT(x,z)-.5,z);d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});
o.frustumCulled=false;o.renderOrder=-3;g.add(o)
}else{
let l=[[320,44,300,6],[210,40,240,5],[130,52,180,4],[70,64,120,3]].map(([R,az,W,H],n)=>{let G=new T.PlaneGeometry(1,1,30,2),{position:P,uv:V}=G.attributes;
for(let i=0;i<P.count;i++){let u=V.getX(i),v=V.getY(i),a=az/57.3+(u-.5)*W/R,x=-R*sin(a),z=R*cos(a);P.setXYZ(i,x,min(HT(x,z),R<100?1.5:99)-1+(H+1)*v,z);V.setX(i,u+2*n)}return G}),
o=new T.Mesh(c.lib.mergeGeometries(l),BM(`float I=floor(w.x*.5+1e-4),u=clamp(w.x-2.*I,0.,1.),y=w.y,n=fb(vec2(u*9.+I*7.+20.-e*.012,y*1.6+I*3.+9.)),n2=fb(vec2(u*26.+I*5.+40.-e*.02,y*2.4+20.));
D=HZ(wp-cameraPosition)*(.92+.2*n);diffuseColor.a=min(.35,(.35-.05*I)*Sm(.04,.42,y)*Sm(1.,.32,y+.55*(n-.5)+.25*(n2-.5))*Sm(0.,.2,u)*Sm(1.,.8,u)*(.35+1.3*n));`,'wp=(modelMatrix*vec4(transformed,1.)).xyz;',{depthWrite:false}));
o.frustumCulled=false;o.renderOrder=-2;g.add(o)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}