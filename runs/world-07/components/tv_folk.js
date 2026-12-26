// TV Land people and chair; params: part 1 crowd of forty TV-head people in two groups around the origin (hero seat), aisle along -Z clear, half on benches, nearest face the origin and the rest face a screen 35 m along -Z; 2 Perpetua Dial, rosewood elder in plum velvet, stooped, jointed, both hands clasped forward at about 0.8 m height, faces -Z, optional pose; 3 low-seated walnut and turquoise velvet wing-notched armchair facing -Z with gold pool + light, on a round two-step walnut stage that reaches 0.45 m BELOW its origin (place at ground + 0.45). Part 2 and the chair share statue_hero's 0.45 m depth bias
export function build(T,p,c){let g=new T.Group,{sin,cos,max,abs,PI,sign,round,exp}=Math,N=2*PI,e={value:0},r=c.range,EL=p.part==2,V3=(...a)=>new T.Vector3(...a),C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 bd(float t){vec3 K[4]=vec3[4](vec3(.9,.16,.08),vec3(.06,.45,.2),vec3(.03,.45,.55),vec3(.27,.12,.75));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.2,.9,t-float(i)));}
vec3 hd(float i){vec3 K[5]=vec3[5](vec3(.16,.06,.022),vec3(.15,.02,.016),vec3(.686,.578,.392),vec3(.023,.144,.162),vec3(.479,.231,.045));return K[int(mod(i*2.+2.1,5.))];}
`,
BZ=p.part>1?'{vec4 bq=projectionMatrix*vec4(mvPosition.xyz*(1.-.45/max(length(mvPosition.xyz),.9)),1.);gl_Position.z=bq.z/bq.w*gl_Position.w;}':'',
X=(f='',o,q='',m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o}),bz=BZ)=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=2.;').replace('#include <begin_vertex>','$&\n'+q).replace('#include <project_vertex>','$&\n'+bz);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'tvfolk22'+bz+f+q;return m},
BM=(f,o,q,bz)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o}),bz),
FR='pow(clamp(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.5)',WE=`vec3(.89,.91,1.)*.35*Sm(.05,-.12,lp.z)*${FR}`,
CL=EL?`float nap=vn(q*vec2(60.,40.)+70.);D*=(.5+.7*fb(q*vec2(26.,14.)+50.))*(1.+.35*nr*(nap-.5))*(.74+.26*cos(q.x*43.98));D*=1.-.45*Sm(.05,.02,q.y);if(abs(q.x-.5)<.004)D*=.3;float bt=length(vec2((q.x-.53)*1.3,(fract(q.y*7.)-.5)*.143));if(bt<.014&&q.y>.12&&q.y<.86)D=vec3(.5,.52,.56)*(1.2-40.*bt);E=D*.09+vec3(.5,.14,.42)*1.3*${FR}+${WE};`
:`float a=abs(fract(q.x*60.)-.5),ty=hs(vec2(id+5.,3.)),t=ty<.3?sin(q.x*300.+12.*abs(fract(q.y*20.)-.5)):ty<.6?2.*abs(fract(q.y*44.+a)-.5)-a:ty<.8?vn(q*90.)-.5:.3*sin(q.y*200.);D*=(.55+.75*fb(q*vec2(40.,28.)+id*3.+50.))*(1.+.35*nr*t)*(.78+.22*cos(q.x*43.98));if(ty>.8){vec2 o=fract(q*vec2(14.,9.))-.5;float m=length(o)-.2-.09*cos(5.*atan(o.y,o.x+.001));D=mix(D,vec3(.62,.36,.12),.8*Sm(.03,-.02,abs(m)-.03));}D*=1.-.45*Sm(.06,.02,q.y);if(abs(q.x-.5)<.006)D*=.3;if(length(vec2((q.x-.53)*1.3,(fract(q.y*6.)-.5)*.16))<.015&&q.y>.2&&q.y<.85)D=vec3(.6,.35,.1);E=D*.07+D*(ty>.6?1.1:.6)*${FR}+vec3(.3,.46,.8)*.07*Sm(.6,.95,q.y);`,
FC=EL?`vec3 k=bd(u.y*.42+u.x*.05+.36-e*.03)*.7*(1.1-.35*dot(u,u));vec2 U=vec2(abs(u.x)-.36,(u.y-.18)/bl);float y=Sm(.18,.12,length(U*vec2(1.25,1.))),m=Sm(.06,.03,abs(u.y+.44-.6*u.x*u.x))*Sm(.36,.28,abs(u.x)),br=Sm(.05,.02,abs(u.y-.5+.35*abs(u.x)))*Sm(.16,.1,abs(abs(u.x)-.36));k=mix(k,vec3(1.,.95,.85),max(max(y,m),br*.7));`
:`vec3 k=vec3(.33,.5,.82)*(.5-.17*dot(u,u));vec2 U=vec2(abs(u.x)-.4,(u.y-.42)/bl);k=mix(k,vec3(.75,.85,1.),.6*Sm(.14,.08,length(U)));vec2 m=(u-vec2(.02,-.22))/vec2(.55,.32);if(max(abs(m.x),abs(m.y))<1.){float z=m.x-.08*sin(m.y*9.);k=z<-.05?mix(vec3(.02,.03,.1),vec3(1.,.5,.16),step(.55,hs(floor(m*9.)+40.))*Sm(-.8,-.1,m.x))+vec3(.5,.7,1.)*Sm(.2,.08,length(m+vec2(.8,.3))):z<.05?vec3(.05,.02,.01):vec3(.8,.77,.7);k+=vec3(.9,.35,0.)*Sm(.16,.05,length(m-vec2(.18,.05)));}`,
FK=`float K=floor(w.x*.5);vec2 q=vec2(w.x-2.*K,w.y);float nr=Sm(10.,3.,length(vViewPosition));
if(K<.5){${CL}}
else if(K<1.5){D=vec3(.03,.022,.022)*(.7+.6*vn(q*20.+60.));E=D*.1;}
else if(K<2.5){D=vec3(.62,.46,.35)*(.8+.3*vn(q*20.+60.));E=D*.1;}
else if(K<3.5){D=hd(id)*(.5+.8*fb(vec2(lp.y*50.+90.,lp.x*6.+30.)));if(lp.z>.1&&abs(lp.x)<.13&&fract(lp.y*45.)>.55)D*=.3;E=D*.1+D*.8*${FR}${EL?'+'+WE:''};}
else if(K<4.5){vec2 u=q*2.-1.;float bl=1.-.9*step(.97,fract(e*.21+id*.37));${FC}D=vec3(.01);E=k*.9*(.96+.04*sin(e*(6.+fract(id*.37)*5.)+id*5.))*(.93+.07*sin(u.y*60.));}
else{D=${EL?'K>5.5?vec3(.42,.21,.05)*(.6+.7*vn(q*30.+60.)):vec3(.5,.52,.56)*(.7+.5*vn(q*20.+60.))':'vec3(.6,.5,.35)'};E=D*.18;}`,
mk=(a,b,f,K=0,U,k=[1,1,1],G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,q=[],i=0)=>{for(;i<P.count;i++){let u=V.getX(i),v=V.getY(i),[x,y,z]=f(u,v);P.setXYZ(i,x,y,z);let[s,t]=U?U(u,v,x,y):[u,v];V.setXY(i,s*.98+.01+2*K,t);q.push(...k)}G.setAttribute('color',new T.Float32BufferAttribute(q,3));G.computeVertexNormals();return G},
se=(a,s,K,i,n,k,pw=1,f=x=>sign(x)*abs(x)**pw)=>mk(i,n,(u,v,H=v*PI)=>[a[0]+s[0]*f(sin(H))*f(sin(u*N)),a[1]+s[1]*f(cos(H)),a[2]+s[2]*f(sin(H))*f(cos(u*N))],K,0,k),
tb=(a,R,i,n,K,U,k,ref=[1,.1,.1],Q=new T.CatmullRomCurve3(a.map(v=>V3(...v))))=>mk(i,n,(u,v)=>{let o=Q.getPoint(v),t=Q.getTangent(v),n=V3(...ref).cross(t).normalize(),q=R.call?R(v,u):R;return[...o.addScaledVector(n,-cos(u*N)*q).addScaledVector(t.cross(n),sin(u*N)*q)]},K,U,k),
AD=(l,m,P=g,o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m))=>{o.castShadow=o.receiveShadow=!m.transparent;P.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D,i=0;for(;i<n;i++){d.rotation.set(0,0,0);let q=f(d,i)||C('ffffff');d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i,q)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o)},
CP=[[.42,.27],[.66,.235],[.9,.19],[1.14,.215],[1.28,.17],[1.36,.07]],
coat=(i,n,d,k,lo=.42)=>mk(i,n,(u,v)=>{let q=v*5,j=Math.min(4,q|0),t=q-j,A=CP[j],B=CP[j+1],y=max(.42,A[0]+(B[0]-A[0])*t+d),a=u*N,R=(A[1]+(B[1]-A[1])*t)*(1+.09*cos(7*a)*(1-v));if(lo<.42&&v<.4)y-=(.42-lo)*(1-v/.4);return[R*sin(a),y,R*.72*cos(a)]},0,0,k),
collar=(i,d,k)=>mk(i,1,(u,v)=>[(.1+.09*v)*sin(u*N),1.39-.09*v+d+.02*cos(u*N),(.09+.065*v)*cos(u*N)],0,(u,v)=>[u*.4,.7+.1*v],k),
face=(i,n,d)=>mk(i,n,(u,v)=>{let f=x=>sign(x)*abs(x)**.45;return[.152*v*f(sin(u*N)),1.53+d+.125*v*f(cos(u*N)),-.163-.024*(1-v*v)]},4,(u,v,x,y)=>[.5+x/.304,.5+(y-1.53-d)/.25]),
SL=(u,v)=>[u*.4,1-.65*v];
[0,
_=>{let fig=(s,d=s?-.4:0)=>c.lib.mergeGeometries([coat(14,5,d),collar(12,d),se([0,1.53+d,0],[.2,.17,.16],3,12,6,undefined,.3),face(10,2,d),...[-1,1].flatMap(i=>[
tb(s?[[i*.19,.85,0],[i*.28,.66,-.05],[i*.17,.59,-.28]]:[[i*.19,1.25,0],[i*.28,1.02,.02],[i*.27,.8,-.04]],v=>.062-.012*v,6,3,0,SL),se(s?[i*.16,.585,-.32]:[i*.27,.76,-.05],[.034,.045,.038],2,5,3),
s?tb([[i*.09,.5,0],[i*.1,.5,-.38],[i*.1,.44,-.42],[i*.1,.06,-.41]],v=>.075-.02*v,6,4,1):tb([[i*.09,.48,0],[i*.09,.06,0]],.055,6,1,1),se([i*.1,.045,s?-.47:-.05],[.056,.045,.12],1,6,3),
tb([[i*.02,1.69+d,0],[i*.08,1.8+d,.02],[i*.17,1.85+d+.03*i,.03],[i*.2,1.93+d,.02]],.007,3,3,5)])]),
A=[[],[]],K=['5a2448','4a5a34','a87830','24305a','7a3a2c'];
for(let s of[-1,1]){let n=0;[[6,3],[8.4,5],[10.8,6],[13.2,6]].forEach(([R,m],k)=>{for(let i=0;i<m;i++){let t=-.15+(Math.acos(4.9/R)+.15)*i/(m-1)+r(-.03,.03),x=s*R*cos(t),z=-R*sin(t),q=n++<10?0:1;A[q].push([x,z,Math.atan2(x,k<2?z:z+35)+r(-.15,.15),q?r(.72,1.15):r(.85,1.1)])}})}
let [sit,st]=A,pl=l=>(d,i)=>{let[x,z,a,s]=l[i];d.position.set(x,0,z);d.rotation.y=a;d.scale.setScalar(s);return C(K[(i*3+(i>>2))%5])},
VT=(o,y,q='')=>`id=float(gl_InstanceID)+${o};if(uv.x>=6.){float a=.052*sin(e*.8+id*2.4);vec2 q=transformed.xy-vec2(0.,${y});transformed.xy=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))+vec2(0.,${y});}`+q;
I(20,fig(0),X(FK,0,VT('0.','1.34')),pl(st));I(20,fig(1),X(FK,0,VT('20.','.94','transformed.z-=(.04+.3*step(.45,fract(id*.37)))*max(0.,position.y-.6);')),pl(sit));
let bx=(s,a,G=new T.BoxGeometry(...s).translate(...a))=>{G.setAttribute('color',new T.Float32BufferAttribute(Array(72).fill(1),3));return G},bp=pl(sit);
I(20,c.lib.mergeGeometries([bx([1,.06,.38],[0,.39,.03]),bx([.07,.36,.32],[-.4,.18,.03]),bx([.07,.36,.32],[.4,.18,.03])]),X('D=vec3(.147,.054,.019)*(.5+.9*fb(vec2(lp.x*5.+30.,(lp.z+lp.y)*50.+60.)));E=D*.08;',{roughness:.4}),(d,i)=>{bp(d,i)});
let all=[...st,...sit],fp=pl(all),Q=(s,y,z)=>mk(1,1,(u,v)=>[(u-.5)*s,y,z+(v-.5)*s]);
I(40,Q(1.5,.012,-.05),BM('D=vec3(.002,.002,.006);diffuseColor.a=.65*Sm(.5,.1,length(w-.5));'),(d,i)=>{fp(d,i)});
I(40,Q(2.6,.018,-1),BM('float q=length(w-.5)*2.;D=vec3(.3,.48,.9);diffuseColor.a=.13*pow(Sm(1.,0.,q),1.3)*(.7+.5*vn(w*14.+id*3.));',{blending:2},'id=float(gl_InstanceID);'),(d,i)=>{fp(d,i)})},
_=>{let k=C('5c1f48').toArray(),js=[],base={o:g,A:[0,0,0],l:[]},cur=base,j=(n,a,P=base,R)=>{let o=new T.Group,W=o;o.userData.joint=n;if(R){W=new T.Group;W.rotation.set(...R);W.add(o)}W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(cur={o,A:a,l:[]});return cur},put=(...G)=>G.forEach(q=>cur.l.push(q.translate(...cur.A.map(v=>-v)))),P=j('spine',[0,.8,0],base,[-.14,0,0]);
put(coat(56,20,0,k,.24),collar(28,0,k),collar(28,.015,k),tb([[0,1.3,0],[0,1.42,0]],.05,10,1,5));
let L=[-.085,1.17,-.168],ring=(R,q)=>tb([...Array(17)].map((_,n)=>[L[0]+R*sin(n*N/16),L[1]+R*cos(n*N/16),L[2]]),q,5,24,5,0,undefined,[0,0,1]);
put(ring(.036,.005),ring(.012,.005),se([L[0],L[1],L[2]+.008],[.034,.034,.005],1,16,4));for(let n=0;n<5;n++){let a=n*N/5;put(tb([[L[0]+.01*sin(a),L[1]+.01*cos(a),L[2]],[L[0]+.035*sin(a),L[1]+.035*cos(a),L[2]]],.0045,5,1,5,0,undefined,[0,0,1]))}
for(let i of[-1,1]){let s=i<0?'L':'R',A=j('arm'+s,[i*.2,1.25,0],P,[.54,0,-i*.3]);put(se([i*.195,1.245,0],[.07,.065,.065],0,12,8,k),tb([[i*.2,1.26,0],[i*.25,1,0]],v=>.066-.008*v+.003*sin(v*22),14,10,0,SL,k));j('fore'+s,[i*.25,1.02,0],A,[.45,0,-i*.16]);put(tb([[i*.25,1.04,0],[i*.26,.92,0],[i*.26,.8,0]],v=>.058+(v>.8?.008:0),14,10,0,SL,k),se([i*.26,.745,0],[.02,.05,.036],2,10,7));
for(let n=0;n<4;n++){let z=-.027+.018*n;put(tb([[i*.26,.71,z],[i*.252,.67,z*1.1],[i*.232,.64+.008*abs(n-1.4),z*1.15]],v=>.0095-.003*v,6,5,2))}put(tb([[i*.255,.76,-.028],[i*.245,.72,-.052],[i*.235,.69,-.056]],v=>.011-.003*v,6,5,2));
let G=j('leg'+s,[i*.09,.8,0]);put(tb([[i*.09,.8,0],[i*.09,.42,0]],.065,8,2,1));j('shin'+s,[i*.09,.42,0],G);put(tb([[i*.09,.44,0],[i*.09,.06,0]],.056,8,2,1),se([i*.095,.045,-.05],[.056,.045,.125],1,12,8))}
j('head',[0,1.36,0],P,[-.1,0,0]);put(se([0,1.53,0],[.2,.17,.16],3,32,16,undefined,.3),face(24,6,0),tb([...Array(25)].map((_,n)=>{let f=x=>sign(x)*abs(x)**.45;return[.157*f(sin(n*N/24)),1.53+.13*f(cos(n*N/24)),-.16]}),.006,5,48,6));
for(let i of[-1,1])put(tb(i<0?[[-.02,1.69,0],[-.09,1.82,.02],[-.2,1.84,.03],[-.25,1.77,.02]]:[[.02,1.69,0],[.07,1.84,.02],[.17,1.87,.03],[.19,1.97,.02]],.006,6,14,5),se(i<0?[-.25,1.77,.02]:[.19,1.97,.02],[.012,.012,.012],5,8,5),se([.205,1.53+.05*i,-.04],[.016,.026,.026],6,12,6),se([.222,1.53+.05*i,-.04],[.005,.018,.005],6,5,4));
let M=X(FK,{roughness:.62});for(let q of js)if(q.l.length)AD(q.l,M,q.o);
AD([mk(1,1,(u,v)=>[(u-.5)*1.6,.014,(v-.5)*1.6])],BM('D=vec3(.002,.002,.006);diffuseColor.a=.65*Sm(.5,.1,length(w-.5));'));
if(p.pose)g.userData.pose=p.pose},
_=>{let H=x=>1.17-.36*exp(-(((abs(x)-.2)/.1)**4)),bz=y=>.36+.13*(y-.4),f=x=>sign(x)*abs(x)**.5,
VL=X(`float n=fb(lp.xz*9.+lp.y*7.+40.),wr=Sm(.56,.64,lp.y)*step(.36,abs(lp.x))*step(lp.z,.3),nr=Sm(9.,3.,length(vViewPosition));D=mix(vec3(.007,.14,.17),vec3(.12,.33,.36),wr*(.4+.7*n))*(.5+.8*n)*(1.+(.08+.16*nr)*sin(lp.x*700.)*sin((lp.y+lp.z)*700.));E=vec3(.05,.34,.4)*${FR}*.5+D*.12;`),
WD=X('D=vec3(.147,.054,.019)*(.45+1.1*fb(vec2((lp.x+lp.z)*45.+90.,lp.y*7.+30.)));E=D*.12;',{roughness:.35}),BR=X('D=vec3(.6,.34,.09);E=D*.25;',{metalness:.55,roughness:.3}),v=[],d=[],b=[];
v.push(mk(56,16,(u,v)=>{let q=2*u-1,x=q*.41,a=v*PI,y=.2+(H(x)-.2)*max(0,sin(a))**.4;return[x,y,bz(y)-(.085*max(0,1-q**8)**.5+.002)*f(cos(a))]}),se([0,.3,.05],[.37,.075,.31],0,26,12,undefined,.45));
d.push(tb([...Array(45)].map((_,n)=>{let x=-.42+.84*n/44,y=H(x)+.012;return[x,y,bz(y)]}),.02,6,60,0,0,undefined,[0,0,1]),se([0,.2,-.235],[.45,.06,.03],0,14,6,undefined,.35),se([0,.2,.4],[.45,.06,.03],0,14,6,undefined,.35));
for(let i of[-1,1]){v.push(tb([[i*.45,.54,.4],[i*.46,.56,0],[i*.46,.55,-.43]],.085,14,12,0),se([i*.46,.36,-.02],[.06,.2,.4],0,16,10,undefined,.3));
d.push(tb([[i*.46,.14,-.44],[i*.46,.32,-.45],[i*.46,.48,-.45]],v=>.045+.01*sin(v*25),10,14,0),se([i*.46,.55,-.435],[.108,.108,.022],0,20,8,undefined,.8),tb([...Array(56)].map((_,n)=>{let a=n/55*5*N,R=.098-.092*n/55;return[i*(.46+R*sin(a)),.55+R*cos(a),-.462]}),.0065,4,80,0,0,undefined,[0,0,1]));
for(let z of[-.42,.38])d.push(tb([[i*.42,.2,z],[i*.42,.1,z],[i*.43,0,z]],v=>.046-.02*v+.009*sin(v*18),8,9,0));
for(let n=0;n<10;n++)b.push(se([i*.522,.2,-.36+.075*n],[.007,.011,.011],0,6,4));
for(let n=0;n<9;n++)b.push(se([i*.385,.3+.095*n,bz(.3+.095*n)+.075],[.011,.011,.008],0,6,4))}
for(let n=0;n<11;n++)b.push(se([-.35+.07*n,.23,-.268],[.011,.011,.007],0,6,4),se([-.35+.07*n,.25,.432],[.011,.011,.007],0,6,4));
AD(v,VL);AD(d,WD);AD(b,BR);
let Z=[[1.75,-.45],[1.75,-.27],[1.77,-.27],[1.77,-.23],[1.45,-.23],[1.45,-.04],[1.47,-.04],[1.47,0],[0,0]];
AD([mk(40,8,(u,v)=>{let[R,y]=Z[round(v*8)];return[R*sin(u*N),y,R*cos(u*N)]})],X(`float R=length(lp.xz),a=atan(lp.x,lp.z)/6.2832,tp=step(-.004,lp.y),wr=vn(lp.xz*14.+60.);bool br=(lp.y>-.041&&R>1.42)||(lp.y>-.271&&lp.y<-.229&&R>1.72);
float s=(R-.06)/.26-a,il=tp*Sm(.075,.045,abs(fract(s)-.5))*step(.08,R)*step(R,1.36);
float pl=tp>.5?lp.x*5.:a*40.,gr=tp>.5?fb(vec2(lp.x*34.+90.,lp.z*3.+30.)):fb(vec2(a*60.+90.,lp.y*50.+60.));
D=vec3(.147,.054,.019)*(.5+.95*gr)*(.8+.35*hs(vec2(floor(pl)+60.,3.)))*(1.-.6*Sm(.46,.5,abs(fract(pl)-.5)));E=D*.08;
if(br||il>.5){D=vec3(.479,.231,.045)*(.6+.7*wr);E=D*.22;}`,{roughness:.55,metalness:.15,flatShading:true},'',undefined,''));
AD([mk(1,1,(u,v)=>[(u-.5)*4.6,-.436,(v-.5)*4.6])],BM('D=vec3(.002,.002,.006);diffuseColor.a=.75*Sm(.5,.34,length(w-.5));',0,'',''));
AD([mk(1,1,(u,v)=>[(u-.5)*1.7,.012,(v-.5)*1.7])],BM('D=vec3(.002,.002,.004);diffuseColor.a=.7*Sm(.5,.22,length(w-.5));'));
AD([mk(1,1,(u,v)=>[(u-.5)*2.9,.02,(v-.5)*2.9])],BM('D=vec3(1.,.434,.08);diffuseColor.a=.45*Sm(1.,.25,length(w-.5)*2.)*(.85+.2*vn(lp.xz*6.+40.));',{blending:2}));
let l=new T.PointLight('#ffb050',9,6,2);l.position.set(.1,2.75,.55);g.add(l)}][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}