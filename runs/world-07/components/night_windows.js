// the night watch: seven rounded television windows 60 cm wide in dark walnut frames with little antennae, in a gently curving row 5.6 m long about 5 m above the origin, facing -Z; one honey-gold glow passes along the row every 3.6 s; made for the same position as open_zip part 1; no params
export function build(T,p,c){let g=new T.Group,{sin,cos,PI,abs,sign,max,min}=Math,N=2*PI,W=[],
rr=(P,w,h,r)=>{P.moveTo(-w+r,-h);P.lineTo(w-r,-h);P.quadraticCurveTo(w,-h,w,-h+r);P.lineTo(w,h-r);P.quadraticCurveTo(w,h,w-r,h);P.lineTo(-w+r,h);P.quadraticCurveTo(-w,h,-w,h-r);P.lineTo(-w,-h+r);P.quadraticCurveTo(-w,-h,-w+r,-h);return P},
S=rr(new T.Shape,.30,.25,.075);S.holes.push(rr(new T.Path,.235,.185,.07));
let FG=new T.ExtrudeGeometry(S,{depth:.16,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:8}),
gr=c.dataTexture(64,64,(u,v)=>{let n=c.noise2(u*5+3*c.noise2(u*2,v*3),v*46);return[70+60*n,34+32*n,16+16*n]}),
wd=c.pbr('#ffffff',{map:gr,roughness:.5}),dk=c.pbr('#140a05',{roughness:.8}),br=c.pbr('#a8742c',{metalness:.7,roughness:.35}),
em=c.dataTexture(64,64,(u,v)=>{let x=2*u-1,y=2*v-1,l=Math.hypot(x,y),k=(1-.55*min(1,l*l*.7))*(.93+.07*sin(v*150)),b=abs(x)<.045||abs(y+.05)<.05?.62:1;return[255*k*b,235*k*b,205*k*b]}),
SG=new T.PlaneGeometry(.48,.38,16,12),Q=SG.attributes.position;for(let i=0;i<Q.count;i++){let x=Q.getX(i)/.24,y=Q.getY(i)/.19;Q.setZ(i,.10+.05*(1-x*x)*(1-y*y))}SG.computeVertexNormals();
for(let i=0;i<7;i++){let b=new T.Group,q=i-3,k=q/3,add=(G,m)=>{let o=new T.Mesh(G,m);b.add(o);return o};b.position.set(q*.82,5-.22*k*k,-.85+.35*k*k);b.rotation.y=PI+k*.22;b.rotation.z=c.range(-.03,.03);
add(FG,wd);add(new T.PlaneGeometry(.56,.46),dk).position.z=.02;
let m=c.pbr('#1c1009',{roughness:.12,emissive:'#ffad42',emissiveMap:em,emissiveIntensity:.03});add(SG,m);
add(new T.BoxGeometry(.66,.035,.22),wd).position.set(0,-.285,.09);
for(let s of[-1,1]){let a=add(new T.CylinderGeometry(.006,.009,.24,6),br);a.position.set(s*.07,.36,.08);a.rotation.z=-s*.5;add(new T.SphereGeometry(.014,8,6),br).position.set(s*.128,.465,.08);add(new T.CylinderGeometry(.017,.017,.03,12).rotateX(PI/2),br).position.set(s*.035,-.219,.185)}
g.add(b);W.push(m)}
g.u=t=>{let a=t/3.6,n=Math.floor(a)%7,f=a%1,s=max(0,min(1,(f-.70)/.30));s=s*s*(3-2*s);W.forEach((m,i)=>{let k=i==n?1-s:i==(n+1)%7?s:0;m.emissiveIntensity=.03+1.75*k})};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}