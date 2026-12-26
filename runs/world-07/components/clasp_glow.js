// focus set for the held hands, unrotated, origin at the hero's feet: one small warm light just behind and above the grip at (0.5,1.12,0.15), soft cool shade on the road behind the hands and behind the parting film hands, twelve slow gold motes in the gap at (-1.10,1.245,2.77); no params
export function build(T,p,c){let g=new T.Group,r=c.range,{sin,cos,hypot,max,min}=Math;
let l=new T.PointLight('#ffd9a0',.45,1.3,2);l.position.set(.49,1.31,-.07);g.add(l);
let m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
for(let[x,z,a,b,o]of[[1.05,3.2,1.15,2.3,.66],[-1.2,7.6,1.2,2.6,.46]]){let G=new T.PlaneGeometry(2*a,2*b,14,14).rotateX(-Math.PI/2),P=G.attributes.position,k=[];
for(let i=0;i<P.count;i++){let q=max(0,1-hypot(P.getX(i)/a,P.getZ(i)/b));q=min(1,q*1.5);k.push(.052,.066,.10,o*q*q*(3-2*q))}
G.setAttribute('color',new T.Float32BufferAttribute(k,4));let s=new T.Mesh(G,m);s.position.set(x,.022,z);g.add(s)}
let n=12,M=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:new T.Color(1.9,1.05,.32),fog:false}),n),d=new T.Object3D,S=[];
for(let i=0;i<n;i++)S.push([r(-.08,.08),r(0,1),r(-.07,.07),r(.0035,.0065),r(0,6.28),r(.03,.055)]);
M.frustumCulled=false;g.add(M);
g.u=t=>{for(let i=0;i<n;i++){let[x,y,z,s,a,v]=S[i],k=(y+t*v)%1;d.position.set(-1.1+x+.02*sin(t*.5+a),1.11+.28*k,2.77+z+.02*cos(t*.4+a));d.scale.setScalar(s*min(1,k*6,(1-k)*6)*(.85+.15*sin(t*2+a))+1e-5);d.updateMatrix();M.setMatrixAt(i,d.matrix)}M.instanceMatrix.needsUpdate=true};
g.u(0);return g}export function update(o,t){o.u&&o.u(t)}