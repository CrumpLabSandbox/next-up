// two dozen pinhead snails, about 5 mm, with glowing pearly spiral shells, slowly drawing hair-fine, very faint silver threads on the wet stone with short bright gleams sliding along them: each thread starts in a tiny dim five-turn spiral, then curves from star point to star point like a hand-drawn star chart; ring from 1.9 m to 5 m round the origin, longest threads out to 8.5 m toward -Z and +X; snails creep onward very slowly; unrotated, origin on the ground at the statue man; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,PI,max,min,exp,hypot}=Math,N=2*PI,r=c.range,e={value:0},n=24,M=220,TH=[],ND=[],
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying float ph;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`,
BM=(q,b,f)=>{let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:2,fog:false,side:2});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;ph=0.;').replace('#include <begin_vertex>','$&'+NL+q);if(b)s.vertexShader=s.vertexShader.replace('#include <project_vertex>',b);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k;'+f+'diffuseColor=vec4(k,1.);}')};m.customProgramCacheKey=_=>'threadsnail2'+f;return m},
PS=[],NR=[],UV=[],IX=[];
for(let i=0;i<n;i++){let az=i/n*N+r(-.1,.1),lg=(az<2.1||az>5.9)&&i%2==0,R=r(1.95,3.1),dir=i%3?1:-1,K=lg?6:4,Q=[],at=()=>[R*sin(az),-R*cos(az)];
let[cx,cz]=at(),R0=r(.025,.05),f0=r(0,N),raw=[];
for(let k=0;k<=110;k++){let a=k/110*5*N,q=R0*(.08+.92*k/110);raw.push([cx+q*cos(f0+a),cz+q*sin(f0+a)])}
let L=raw[110];Q.push(new T.Vector3(L[0],0,L[1]));
for(let k=0;k<K;k++){az+=dir*r(.10,.30);R=max(1.9,min(lg?8.5:4.8,R+(lg?r(.55,1.1):r(-.15,.50))));let[x,z]=at();Q.push(new T.Vector3(x,0,z));ND.push([x,z,r(.7,1.3)])}
for(let v of new T.CatmullRomCurve3(Q,false,'centripetal').getPoints(110).slice(1))raw.push([v.x,v.z]);
let S=[0];for(let k=1;k<raw.length;k++)S.push(S[k-1]+hypot(raw[k][0]-raw[k-1][0],raw[k][1]-raw[k-1][1]));
let pt=[],k=0,Z=S[S.length-1];for(let q=0;q<=M;q++){let s=q/M*Z;while(k<S.length-2&&S[k+1]<s)k++;let t=min(1,(s-S[k])/(S[k+1]-S[k]||1));pt.push([raw[k][0]+(raw[k+1][0]-raw[k][0])*t,raw[k][1]+(raw[k+1][1]-raw[k][1])*t])}
let H=r(.18,.42),b0=PS.length/3;TH.push([pt,H]);
pt.forEach(([x,z],q)=>{let a=pt[max(0,q-1)],b=pt[min(M,q+1)],tx=b[0]-a[0],tz=b[1]-a[1],l=hypot(tx,tz)||1;for(let s of[-1,1]){PS.push(x,.013,z);NR.push(tx/l,H,tz/l);UV.push(s,q/M)}if(q<M){let o=b0+q*2;IX.push(o,o+1,o+2,o+1,o+3,o+2)}})}
let G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(PS,3));G.setAttribute('normal',new T.Float32BufferAttribute(NR,3));G.setAttribute('uv',new T.Float32BufferAttribute(UV,2));G.setIndex(IX);
let th=new T.Mesh(G,BM('{float V=distance((modelMatrix*vec4(position,1.)).xyz,cameraPosition);ph=normal.y;transformed+=vec3(normal.z,0.,-normal.x)*uv.x*max(.0006,V*.00055);}',0,`float pr=1.-ph*exp(-e*.005);if(w.y>pr)discard;float gl=pow(.5+.5*sin(w.y*64.-e*.35+ph*90.),14.);
k=vec3(.62,.74,.94)*(.06+.12*vn(vec2(w.y*40.+ph*300.,4.))+.75*gl+.35*Sm(.08,0.,pr-w.y))*(1.-w.x*w.x*.8)*Sm(0.,.03,w.y)*mix(.4,1.,Sm(.04,.10,w.y));`));th.frustumCulled=false;th.renderOrder=3;g.add(th);
let mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
SH=mk(6,34,(u,v)=>{let A=v*2.6*N,q=exp(.17*(A-2.6*N)),R=.60*q,t=.42*q,a=u*N,C=R+t*cos(a);return[.45*(1-q)+t*sin(a),.98-C*cos(A),.10+C*sin(A)]}),
tu=a=>new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v))),3,.05,4,false),
FT=c.lib.mergeGeometries([new T.SphereGeometry(1,8,6).scale(.36,.22,1.25).translate(0,.2,-.25),new T.SphereGeometry(1,7,5).scale(.24,.26,.30).translate(0,.42,-1.3),...[-1,1].map(s=>tu([[s*.1,.6,-1.4],[s*.18,.85,-1.6],[s*.25,1.05,-1.75]]))]),
IN=(G,m,k)=>{let o=new T.InstancedMesh(G,m,k);o.frustumCulled=false;g.add(o);return o},
sh=IN(SH,c.pbr('#e9e2dc',{side:2,roughness:.18,metalness:.1,emissive:'#cfd9f2',emissiveIntensity:.75}),n),ft=IN(FT,c.pbr('#8b93a3',{roughness:.3,emissive:'#4a5670',emissiveIntensity:.35}),n),
BB=(a,b)=>`vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);ph=float(gl_InstanceID);mvPosition.xy+=position.xy*length(instanceMatrix[0].xyz)*(${a}+(-mvPosition.z)*${b});gl_Position=projectionMatrix*mvPosition;`,
bd=IN(new T.PlaneGeometry(1,1),BM('',BB('.022','.0110'),'float R=length(w-.5)*2.;k=vec3(.90,.94,1.)*(.95*exp(-R*R*60.)+.18*exp(-R*5.))*Sm(1.,.4,R)*(.88+.12*sin(e*.8+ph*2.));'),n);
bd.renderOrder=5;
let st=IN(new T.PlaneGeometry(1,1),BM('',BB('.030','.0115'),'vec2 a=abs(w-.5)*2.;float R=length(a);k=vec3(.70,.82,1.)*(.55*exp(-R*R*110.)+.16*exp(-a.x*30.)*exp(-a.y*6.)+.16*exp(-a.y*30.)*exp(-a.x*6.))*Sm(1.,.5,R)*(.70+.30*sin(e*.7+ph*1.9));'),ND.length),d=new T.Object3D;st.renderOrder=4;
ND.forEach(([x,z,s],i)=>{d.position.set(x,.016,z);d.scale.set(s,s,s);d.updateMatrix();st.setMatrixAt(i,d.matrix)});
g.u=t=>{e.value=t;TH.forEach(([P,H],i)=>{let s=(1-H*exp(-t*.005))*M,k=min(M-1,s|0),f=s-k,a=P[k],b=P[k+1],x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;d.position.set(x,.014,z);d.rotation.set(0,Math.atan2(-(b[0]-a[0]),-(b[1]-a[1])),0);d.scale.setScalar(.0026);d.updateMatrix();sh.setMatrixAt(i,d.matrix);ft.setMatrixAt(i,d.matrix);d.position.y=.018;d.rotation.y=0;d.scale.setScalar(1);d.updateMatrix();bd.setMatrixAt(i,d.matrix)});sh.instanceMatrix.needsUpdate=ft.instanceMatrix.needsUpdate=bd.instanceMatrix.needsUpdate=true};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}