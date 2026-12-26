// run-time tuning for the threshold scene, draws nothing itself. FRIENDS: poses dawn_statue (right arm round the set, head tilted) and rebuilds its wings as a compact folded arch with feathers hanging straight down; morning_friends: Wend relaxed with tail mirrored to world +X, Tamsin on tiptoe, kite lowered, shifted to world -X, tilted and sun-glowing; gold east rims. STONE AND SKY (black_stone_plain): stone ends at world z 8, friends' reflections at (0,6), (1,6), (-1.2,6), dark opal with few veins, narrow sun path, rippled shadows; deeper blue sky, feathered scarlet plume with turquoise and gold in the south. WORLD (first_realm): smoke width and colours, village colours, evenly spaced crumb road curve, higher rolling relief (forest and canyon lifted to match), broken hedges, long painted shadows, teal sea with gold glitter, haze matched to the sky, darker varied amber teeth, finely frayed tape. Also smooth brass (open_zip part 2) and first_tv's valley reflection. Works by text replacement on those components' shaders, so keep their strings or update this. To undo, remove it and update those entities; no params
export function build(T,p,c){let g=new T.Group,S=[],tick=0,jw=0,dn=new WeakSet,{sin,cos,floor,abs,min,max,exp,hypot,sqrt,PI}=Math,V=(...a)=>new T.Vector3(...a),
dq=(a,b)=>new T.Quaternion().setFromUnitVectors(V(0,-1,0),V(...b).sub(V(...a)).normalize()),
UR=dq([.3,1.26,0],[.655,1.12,-.12]),FR=dq([.66,1.11,-.11],[.60,.70,.03]),UF=UR.clone().invert().multiply(FR),
PO={d:{spine:[0,0,0],head:[-.26,-.34,-.08],armL:[.05,0,-.08],foreL:[.22,0,0],armR:0,foreR:0,wingL:[0,0,0],wingR:[0,0,0],tipL:[0,0,0],tipR:[0,0,0]},
w:{spine:[-.04,0,0],head:[-.12,-.10,0],armL:[.08,0,-.10],foreL:[.25,0,.05],armR:[.35,0,.14],foreR:[.55,0,-.15],tail:[0,0,0]},
t:{spine:[-.26,0,0],head:[.10,0,-.06],armL:[.35,0,-.35],foreL:[.35,0,0],armR:[-.35,0,.45],foreR:[.2,0,0]},
k:{spine:[-.26,0,.35]}},AY={d:.52,w:.48,t:.37},
SK=[['vec3(.56,.68,.77)','vec3(.34,.52,.70)'],['Sm(-5.,58.,el)','Sm(-5.,38.,el)'],
['G=exp(-u*u*.9)*(.35+.9*sk)*(.72+.5*s2);','G=exp(-u*u*.9)*(.35+.9*sk)*(.72+.5*s2);if(i==0)G*=mix(.30,1.,Sm(-1.3,.2,u+.8*(sk-.5)));'],
['return vec4(k,clamp(t*1.15','k=mix(k,mix(vec3(.04,.51,.54),vec3(.64,.31,.075),Sm(.40,.60,fb(vec2(a*5.+30.,r*2.+70.)))),.65*Sm(.80,.25,a)*Sm(.35,.60,vn(vec2(a*7.+80.,r*2.5+20.))));return vec4(k,clamp(t*1.15']],
ST=[['vec2 Q=vec2(q.y+102.,y);','vec2 Q=vec2(q.y+102.+(vn(q*vec2(1.1,2.6)+400.)-.5)*.05*min(t,8.),y);'],['s=.03+.018*t','s=.07+.04*t'],['vec3(.42,.38,.56)','vec3(.55,.50,.70)'],
['*.86;vec4 o=OB','*.50;vec4 o=OB'],['(.26+2.1*pth)','(.20+.85*pth)'],['(.08+.6*pth)','(.04+.18*pth)'],['W=2.2+.10*max(al1,0.)','W=1.1+.06*max(al1,0.)'],['mix(.35,1.,Sm(.36,.60,fb(q*.021+200.)))','mix(.25,1.,Sm(.42,.62,fb(q*.021+200.)))'],
['vec2(0.,-102.),vec2(0.,-102.58),vec2(0.,-101.46)','vec2(0.,6.),vec2(1.,6.),vec2(-1.2,6.)'],['q.y+102.','q.y-6.'],['vec2 q=wp.xz;float fp','if(wp.z>8.)discard;vec2 q=wp.xz;float fp'],['o=vec4(vec3(1.05,.60,.30),Sm(s,-s,x-W));',''],['abs(x-W-.55)-.45','abs(x-W-.27)-.26'],['fract(y/2.12)','fract(y/.315)']],
TV=[['float px=fwidth(a.x)*.6+.004',`{vec2 b=a;float hy=.22+.03*sin(b.x*5.);
k=b.y>hy?mix(vec3(.66,.52,.42),vec3(.13,.27,.50),Sm(hy,1.,b.y)):mix(vec3(.34,.40,.38),mix(vec3(.06,.15,.04),vec3(.46,.32,.07),Sm(.45,.6,vn(b*vec2(5.,11.)+40.))),Sm(hy,-.2,b.y));
float rx=.52+.25*b.y-.55*b.y*b.y,rw=.02+.09*max(.2-b.y,0.);k=mix(k,vec3(1.35,.82,.26),Sm(rw,rw*.5,abs(b.x-rx))*step(.3,fract(b.y*9.))*Sm(.22,.15,b.y));
k=mix(k,vec3(.90,.91,.95),.9*Sm(.026,.008,abs(b.x+.12+.4*pow(max(b.y-.2,0.),1.5)))*Sm(-.32,-.28,b.y)*Sm(.62,.3,b.y));
k+=vec3(1.,.42,.08)*.9*exp(-dot(b-vec2(-.12,-.35),b-vec2(-.12,-.35))*900.);k*=.8;}
float px=fwidth(a.x)*.6+.004`],['vec3(1.,.62,.28)*1.6*pow(1.-fa,2.4)*Sm(-.35,.6,n0.x)','vec3(1.,.56,.21)*2.3*pow(1.-fa,2.)*Sm(-.1,.6,n0.x)']],
PP=[['vec3(1.,.62,.28)*.85*pow(1.-fa,2.4)*Sm(-.35,.6,wn.x)','vec3(1.,.56,.21)*1.6*pow(1.-fa,2.)*Sm(.0,.6,wn.x)'],['D=R0*.42*sh','D=R0*.62*sh'],
['(.62+.6*fo)','(.35+.95*fo)'],['k*vec3(1.,.6,.35)*.30*Sm(-.2,.7,-wn.x)*(1.-.6*ed)','vec3(.807,.032,.012)*(.12+.55*fo)*(1.-.6*ed)*(1.-.6*Sm(.030,.008,a))']],
BR=[['pt*.8)','pt*.35)'],['H=.0015*s+.001*n;','H=.0004*s+.0003*n;']],
FM=[['vec3(.58,.61,.68),vec3(.84,.54,.38),Sm(.15,1.,d.x)','vec3(.42,.47,.61),vec3(.80,.42,.28),Sm(-.2,1.,d.x)'],
['vec3(.80,.82,.88),vec3(1.15,.82,.45),Sm(48.,82.,Y)','vec3(.50,.55,.64),vec3(1.25,.74,.30),Sm(40.,75.,Y)'],['mix(.95,.55,Sm(50.,90.,Y))','mix(1.,.55,Sm(50.,90.,Y))'],['(.78+.35*m)','(.90+.20*m)'],['(2.5+.035*Y+.10*q)','(4.2+.05*Y+.12*q)'],
['vec3(.44,.36,.20)*(.7+.5*n2),Sm(85.,60.,vd)*.75','vec3(.56,.44,.22)*(.7+.5*n2),Sm(85.,60.,vd)*.30'],['mix(vec3(.60,.38,.17),vec3(.86,.64,.36),a)','mix(vec3(.78,.52,.25),vec3(1.,.76,.44),a)'],
['>.5)K=vec3(.86,.80,.66);}','>.5)K=vec3(.86,.80,.66);}if(w.x<1.5)K+=vec3(.42,.26,.10)*Sm(.3,.9,n.x);else if(w.x<2.5)K+=vec3(.62,.38,.16)*Sm(10.5,11.1,lp.y);'],
['Sm(.075,.03,ed)*.85','Sm(.030,.008,ed)*.55*Sm(.30,.42,vn(P*.045+300.))'],['1.+.18*sin(dot(P','1.+.08*sin(dot(P'],
['float cz=P.y-CO(P.x)','{float S=0.,t=125.-P.x,y=abs(P.y-620.);S=Sm(8.,-8.,y-75.*(1.-.0068*t))*Sm(110.,88.,t)*step(0.,t);t=185.-P.x+26.*vn(vec2(P.y*.05+40.,3.));S=max(S,Sm(45.,22.,t)*Sm(420.,445.,P.y)*Sm(855.,830.,P.y)*Sm(-300.,-250.,t));t=60.-P.x;y=P.y-820.;S=max(S,max(Sm(14.,8.,abs(y))*Sm(0.,20.,t)*Sm(210.,190.,t),Sm(1.,.86,length(vec2((t-195.)/65.,y/68.))+.10*vn(P*.08+60.))));k*=mix(vec3(1.),vec3(.52,.55,.78),S);}float cz=P.y-CO(P.x)'],
['vec3(.28,.41,.52),vec3(.74,.77,.80)','vec3(.07,.24,.34),vec3(.38,.56,.62)'],['vec3(1.,.72,.44)*.55*pow(g2,5.)','vec3(1.,.552,.144)*(.25*pow(g2,5.)+Sm(.10,.50,normalize(v.xz).x)*(.10+1.3*pow(g2,3.)))'],
['k=mix(vec3(.42,.13,.015),vec3(.98,.55,.13),clamp(.15+.9*a,0.,1.))*(.30+.95*su);','k=mix(vec3(.25,.05,.004),vec3(.69,.254,.024),clamp(1.5*a-.25,0.,1.))*(.35+.95*su);k=mix(k,vec3(.55,.30,.12)*(.3+.8*su),.35*Sm(.55,.75,fb(lp.xy*3.+lp.z*2.+id*9.+60.)));'],
['(.16+.34*pow(fr,1.6)+.30*th*Sm(-.6,.6,nw.x))','(.03+.75*pow(fr,1.8)*Sm(-.5,.7,nw.x)*(.5+.6*th))'],['k+=vec3(1.,.85,.6)*.9*pow(max(dot(n,normalize(V+SL)),0.),50.);','k+=vec3(1.,.90,.72)*1.2*pow(max(dot(n,normalize(V+SL)),0.),160.);'],
['.32*(fb(vec2(lp.y*1.7+30.,4.))-.5)+.10*(vn(vec2(lp.y*13.+9.,7.))-.5)','.07*(fb(vec2(lp.y*1.7+30.,4.))-.5)+.09*(vn(vec2(lp.y*60.+9.,7.))-.5)+.05*(hs(vec2(floor(lp.y*140.),3.))-.5)'],['sin(lp.x*95.)*sin(lp.y*95.)','sin(lp.x*60.)*sin(lp.y*60.)'],['(1.+.3*a*Sm(.03,.01,','(1.+.55*a*Sm(.06,.02,']],
TB=[[/^firstmorning3/,SK],[/^firstmorning31/,ST],[/^firsttvday2/,TV],[/^(mornfr1|dawnstatue1)/,PP],[/^openzip3/,BR],[/^firstrealm1/,FM]],
ss=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),hs=(i,j)=>{let s=sin(i*127.1+j*311.7)*43758.5453;return s-floor(s)},
vn=(x,z)=>{let i=floor(x),j=floor(z),a=ss(0,1,x-i),b=ss(0,1,z-j),m=(p,q,t)=>p+(q-p)*t;return m(m(hs(i,j),hs(i+1,j),a),m(hs(i,j+1),hs(i+1,j+1),a),b)},
RV=z=>-60+70*sin(z*.0085)+35*sin(z*.019+1),CO=x=>1180+150*sin(x*.003)+25*sin(x*.021)-min(max(x,0),900)*.35,
UP=(x,z)=>18*max(0,vn(x/190+50,z/190+50)-.3)*ss(8,75,abs(x-RV(z)))*ss(0,170,CO(x)-z)*ss(110,210,hypot(x+30,z-545))*ss(75,170,hypot(x-125,z-620)),
CR=new T.CatmullRomCurve3([[-5.4,-3.6,20],[-20,-12,55],[-43,-24,115],[-74,-36,210],[-95,-42,340],[-70,-40,500],[-12,-28,660],[44,-20,775]].map(q=>V(...q))),
key=m=>m&&m.customProgramCacheKey?String(m.customProgramCacheKey()):'',
GEO=(o,k)=>{if(o.userData.tuned)return;o.userData.tuned=1;let I=o.instanceMatrix,M=I&&I.array,P=o.geometry.attributes.position,U=o.geometry.attributes.uv;
if(k.includes('gv=exp(')){for(let i=0;i<P.count;i++)P.setY(i,P.getY(i)+UP(P.getX(i),P.getZ(i)));P.needsUpdate=true;o.geometry.computeVertexNormals()}
else if(I&&(k.includes('F=step(id,249.5)')||k.includes('fl=.5+.5*cos(a*9.)'))){for(let i=0;i<o.count;i++)M[i*16+13]+=UP(M[i*16+12],M[i*16+14]);I.needsUpdate=true}
else if(I&&k.includes('tp=Sm(.27,.33,lp.y)')){for(let i=0;i<o.count;i++){let q=CR.getPointAt(i/(o.count-1));M[i*16+12]=q.x;M[i*16+13]=q.y;M[i*16+14]=q.z}I.needsUpdate=true}
else if(k.includes('.34*pow(1.-abs(w.x-.5)*2.,1.5)')){let j=jw++%3;for(let i=0;i<P.count;i++){let u=U.getX(i),v=U.getY(i),q=CR.getPointAt(min(1,v*v*.6+v*.4)),a=v*22+j*2.1,R=2.6+4*v,W=(u-.5)*(1.1+3*v);P.setXYZ(i,q.x+R*cos(a)+W*sin(a),q.y+R*.7*sin(a)+W,q.z)}P.needsUpdate=true}
else if(I&&k.includes('th=Sm(.2,.95,')){let m=new T.Matrix4,a=V(),q=new T.Quaternion,s=V(),z=new T.Quaternion;for(let i=0;i<o.count;i++){m.fromArray(M,i*16);m.decompose(a,q,s);q.multiply(z.setFromAxisAngle(V(0,0,1),c.range(-.087,.087)));s.multiplyScalar(c.range(.92,1.08));m.compose(a,q,s);m.toArray(M,i*16)}I.needsUpdate=true}},
WA=[.09,1.20,.16],BK=new T.CatmullRomCurve3([[.09,1.22,.15],[.22,1.36,.22],[.34,1.30,.24],[.40,1.10,.22],[.42,.85,.19],[.40,.62,.16]].map(a=>V(...a))),md=BK.getPoint(.5),
wing=(o,s,tip)=>{let F,Bn,Gr,A=tip?[s*md.x,md.y,md.z]:[s*WA[0],WA[1],WA[2]],G=[],put=(q,m)=>{if(!m)return;let e=new T.Mesh(q,m);e.castShadow=e.receiveShadow=true;e.frustumCulled=false;o.add(e)};
for(let q of o.children.filter(q=>q.isMesh)){let k=key(q.material);if(k.includes('cv=step'))F=q.material;else if(k.includes('vec2(9.,40.)'))Bn=q.material;else if(k.includes('GO*.6'))Gr=q.material;o.remove(q)}
for(let y=0;y<4;y++){let nf=y>2?20:14;for(let n=0;n<nf;n++){let d=.10+.90*(n+.5)/nf;if((d>.5)!=tip)continue;let b=BK.getPoint(d),l=(.75-.35*d)*[1,.70,.44,.22][y]*(1+.03*sin(n*5)),W=y>2?.085:.13,H=new T.PlaneGeometry(1,1,4,10),{position:P,uv:U}=H.attributes,C=[];
for(let i=0;i<P.count;i++){let u=U.getX(i),v=U.getY(i),x=(u-.5)*W*min(1,.35+2.2*v)*sqrt(max(.002,1-max(0,(v-.66)/.34)**2)),Q=l*v;P.setXYZ(i,s*(b.x+x+.10*Q*(d-.3))-A[0],b.y+.015-Q-A[1],b.z+.012+y*.014+n%2*.004+n*.0015+.06*l*sin(v*2.4)+.012*(1-abs(2*u-1))-A[2]);C.push(d,y/2,0)}
H.setAttribute('color',new T.Float32BufferAttribute(C,3));H.computeVertexNormals();G.push(H)}}
if(G.length)put(c.lib.mergeGeometries(G),F);
let tube=(r,up,q)=>{let H=new T.TubeGeometry(new T.CatmullRomCurve3([...Array(8)].map((_,i)=>{let v=BK.getPoint((i/7+(tip?1:0))*.5);return V(s*v.x-A[0],v.y+up-A[1],v.z-A[2])})),16,r,10,false),C=[];for(let i=H.attributes.position.count;i--;)C.push(q.r,q.g,q.b);H.setAttribute('color',new T.Float32BufferAttribute(C,3));return H};
put(tube(.034,0,new T.Color('#a88a5e')),Bn);put(tube(.007,.032,new T.Color('#fff')),Gr)},
scan=()=>{let R=g;while(R.parent)R=R.parent;if(R===g)return false;let L=[];
R.traverse(o=>{let m=o.material,j=o.userData.joint;
if(m&&!dn.has(m)){let k=key(m),A=TB.filter(q=>q[0].test(k)).flatMap(q=>q[1]);
if(A.length&&!/thr\d$/.test(k)){let f=m.onBeforeCompile,fx=s=>A.reduce((F,[a,b])=>F.split(a).join(b),s);m.onBeforeCompile=(s,r)=>{f(s,r);s.fragmentShader=fx(s.fragmentShader);s.vertexShader=fx(s.vertexShader)};m.customProgramCacheKey=_=>k+'thr2';m.needsUpdate=true}
if(A.length)dn.add(m);if(o.isMesh&&/^firstrealm1/.test(k))GEO(o,k)}
if(j&&!dn.has(o)&&o.parent&&o.parent.children.length==1){let K='';o.traverse(q=>{if(!K&&q.material){let k=key(q.material);if(/^(dawnstatue1|mornfr1)/.test(k))K=k}});if(K){K=K[0]=='d'?'d':K.includes('w.x*500.')?'k':o.getWorldScale(V()).y>1.04?'t':'w';L.push([o,K,j])}}});
for(let[o,k,j]of L){dn.add(o);if(!(j in PO[k]))continue;let W=o.parent,K=new T.Group,s=/L$/.test(j)?-1:1;K.position.copy(W.position);if(/^arm/.test(j))K.position.y=AY[k];
if(k=='d'&&/^(wing|tip)/.test(j)){let tp=j[0]=='t';wing(o,s,tp);if(tp)K.position.set(s*(md.x-WA[0]),md.y-WA[1],md.z-WA[2])}
if(j=='tail')K.scale.x=-1;if(k=='k'){K.position.x+=.165;K.position.y-=.18}
if(k=='d'&&j=='foreR')K.scale.set(1,.86,1);W.parent.add(K);K.add(o);S.push([o,K,k,j])}
return true},iq=new T.Quaternion;
g.u=t=>{if(tick%30==0){if(scan())tick++}else tick++;
for(let[o,K,k,j]of S){let a=PO[k][j];if(!a){K.quaternion.copy(j=='armR'?UR:UF).multiply(iq.copy(o.quaternion).invert());continue}
let b=sin(t*.785+(k=='t'||k=='k'?1:k=='w'?2:0)),q=/^(wing|tip)/.test(j)?.012:/^(head|spine)$/.test(j)?.010:.006;K.rotation.set(a[0]+q*b,a[1],a[2])}};
return g}export function update(o,t){o.u&&o.u(t)}