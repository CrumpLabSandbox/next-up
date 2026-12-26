// the statue man in the first sunrise, 1.8 m, jointed, facing -Z (made for world (0,0,-102) rot 90), both arms straight up holding a set whose base centre is at world (0.06,2.04,-102), arms solved in update; walnut television head tilted up with pale half-glow; enormous rainbow wings swept low, back and open so the friends beside him show above the leading edge: deep shaded feather bases, silk tips glowing with sun from world east, fine barbs, smooth bone with small covert feathers and a thin gold rim; gold-rimmed hands; also hides the engine's default blocky Wanderer body (any mesh within 0.9 m whose material was not made by our components); optional pose
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sign,sqrt,hypot}=Math,N=2*PI,e={value:0},J={},V3=(...a)=>new T.Vector3(...a),R0=new T.Group,base={o:R0,A:[0,0,0],m:new Map},js=[base],cur=base;g.add(R0);
let C=a=>new T.Color('#'+a),CC=(q,x,y)=>q.call?q(x,y):C(q),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.11,.11,.14),GO=vec3(1.,.54,.195);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.82,.28,.18),vec3(.09,.45,.25),vec3(.05,.46,.50),vec3(.29,.15,.60));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t,float s){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.92,.42,.05),vec3(.06,.46,.18),vec3(.03,.45,.58),vec3(.30,.12,.72));t=clamp(t,0.,.999)*5.;int i=min(int(t),4);return mix(K[i],K[min(i+1,4)],Sm(s,1.,t-float(i)));}
`,
FL='{vec4 q4=modelMatrix*vec4(transformed,1.);float ex=max(.012-q4.y,0.);if(ex>0.){q4.y+=ex*1.04;transformed=(inverse(modelMatrix)*q4).xyz;}}',
FA='float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition))));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(1.,.62,.28)*.85*pow(1.-fa,2.4)*Sm(-.35,.6,wn.x)+vec3(.45,.55,.75)*.09*pow(1.-fa,3.);',
X=(f='',o={})=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&'+NL+FL);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'dawnstatue1'+f;return m},
j=(n,a,P=base)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;J[n]=q;W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));q.y0=W.position.y;P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i,n,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),CC(k,X,Y)]},m),
L=(a,R,q,i,n,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,CC(q,o.x,o.y)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,ss=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
BN=X('D*=.55+.2*vn(w*vec2(9.,40.));E=D*AM+.6*rm;',{roughness:.6}),
GR=X('D=GO*.6;E=GO*.80;',{roughness:.4}),
CT=X('D*=.6+.65*fb(w*vec2(34.,24.)+50.);E=D*AM+.55*rm;',{roughness:.92}),
RL=X('D=vec3(.8,.2,.28);E=vec3(1.,.20,.30)*.7;'),
M=X(`vec3 v=D;float a=abs(w.x-.5),cv=step(1.2,v.y),q=clamp(w.y*(v.y<.25?1.:v.y<.75?.72:v.y<1.2?.42:.20)+.03*sin(v.x*9.),0.,.999),bb=abs(fract(w.y*60.-a*14.)-.5),b2=abs(fract(w.y*150.-a*34.)-.5),fd=Sm(.6,.2,fwidth(w.y*60.)),f2=Sm(.6,.2,fwidth(w.y*150.)),ov=v.y<.25?.62:v.y<.75?.52:.02;
vec3 R0=rb(q,.15);float sh=(.90+.20*hs(floor(v.xy*vec2(25.,2.)+vec2(0.,.5))+3.))*(1.-.18*fd*Sm(.2,.45,bb))*(1.-.22*f2*Sm(.15,.45,b2))*(1.-.4*Sm(.36,.5,a));
D=R0*.42*sh*(1.-.45*Sm(ov+.22,ov,w.y))*mix(.62,1.,Sm(.1,.6,w.y));D=mix(D,vec3(.70,.50,.30),.20*Sm(.955,.99,w.y)*step(v.y,.25));if(a<.014)D=mix(D,vec3(.45,.32,.20),.6*fd);
float th=Sm(-.1,.8,-wn.x)*Sm(.48,.74,w.y)*mix(1.,.55,cv);
E=D*AM+R0*sh*vec3(1.2,.92,.60)*.85*th+rm*.35+GO*.14*Sm(.43,.5,a)*Sm(.5,1.,w.y)*Sm(-.5,.4,-wn.x);`,{roughness:.75}),
OS='float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.80)*(.80+.30*gr)*(.90+.20*rg)*(1.-.30*Sm(.07,.01,ed));E=D*AM+.75*rm;',
O=X(OS,{roughness:.5}),HN=X(OS+'E+=.8*rm+GO*.50*pow(1.-fa,1.6)*Sm(-.5,.4,wn.x);',{roughness:.45}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM*2.+.6*rm;',{metalness:.55,roughness:.3}),
CB=X(`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.170));
if(lp.z>.175){float m=max(a.x-.195,a.y-.145);if(m<0.){D=vec3(.10,.045,.02)*(.7+.6*n);if(a.x<.15&&a.y<.12)D*=mix(.3,1.2,Sm(.26,.32,abs(fract(y/.05+.5)-.5)));if(length(a-vec2(.178,.128))<.011)D=vec3(.7,.44,.14);}else if(m<.01)D=vec3(.62,.36,.11);}E=D*AM+.9*rm;`,{roughness:.34}),
hand=(i,x,y,k,q,m)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),o=(a,b,s)=>[i*(x-a),y-b*k,z*s*k];L([o(0,.035,1),o(.002,.085,1.08),o(.006,.140-l,1.12),o(.007,.146-l,1.12)],v=>(.0120-.004*v**3)*k,q,7,6,m)}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.010),y-.03*k,-.072*k],[i*(x-.012),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,q,7,5,m)},
ring=(x,y,R)=>L([...Array(25)].map((_,n)=>[x+R*sin(n*N/24),y+.006*sin(n*N/12),R*cos(n*N/24)]),.0046,'ffffff',6,32,RL,[0,1,0]),
bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),
P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,18);b([0,.86,.02],[.19,.19,.13],24,12);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.26,0],P);el([i*.3,1.26,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.07,0],[.066,.23,.068],16,14);j(LR('fore',i),[i*.3,.875,0],A);b([i*.3,.69,0],[.052,.215,.053],16,14);if(i>0)L([[.3,.535,0],[.3,.51,0]],.047,'ffb850',12,2,GM);else ring(-.3,.525,.050);hand(i,.3,.44,1.08,bc,HN);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(40,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('b08a5c')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'c08a3c',14,1,GM);
let BK=new T.CatmullRomCurve3([[.09,1.20,.16],[.35,1.24,.45],[.75,1.18,.85],[1.2,1.04,1.25],[1.6,.88,1.6],[1.95,.70,1.9]].map(a=>V3(...a)));
for(let s of[-1,1]){let md=BK.getPoint(.5),q=j(LR('wing',s),[s*.09,1.20,.16],P),t=j(LR('tip',s),[s*md.x,md.y,md.z],q),dn=V3(0,-1,0);
for(let y=0;y<4;y++){let nf=y>2?36:25;for(let n=0;n<nf;n++){let d=(n+.5)/nf,o=BK.getPoint(d),k=BK.getTangent(d).normalize(),D=V3(.12,-1,.22).normalize().lerp(k,ss(.30,1.05,d)).normalize(),nv=k.clone().cross(dn).normalize(),wv=nv.clone().cross(D).normalize(),len=(.74+.30*ss(.4,.8,d))*[1,.66,.38,.20][y]*(1+.04*sin(n*5)),W=y>2?.105:.175;cur=d>.5?t:q;
S(2,y>2?6:10,(u,v)=>{let x=(u-.5)*W*min(1,.28+2.2*v)*sqrt(max(.002,1-max(0,(v-.62)/.38)**2)),Q=len*v+(y>2?.004:.015),R=-(.012+y*.017+n%2*.005+.07*len*sin(v*2.2)+.010*(1-abs(2*u-1)));return[s*(o.x+wv.x*x+D.x*Q+nv.x*R),o.y+wv.y*x+D.y*Q,o.z+wv.z*x+D.z*Q+nv.z*R,[d,y/2,0]]},M)}}
for(let H of[0,1]){cur=H?t:q;let r=v=>.044-.013*(v+H),pt=l=>[...Array(8)].map((_,i)=>{let a=i/7,v=BK.getPoint((a+H)*.5);return[s*v.x,v.y+l*(r(a)-.002),v.z]});L(pt(0),r,'a88a5e',12,18,BN,[.1,1,.1]);L(pt(1),v=>.0085-.002*(v+H),'ffffff',6,24,GR,[.1,1,.1])}}
j('head',[0,1.27,0],P);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.21+x*.035,1.53+sn(y)*.172+y*.04,sn(z)*.15+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.203,1.53+b*.160,-.196-.025*(1-a*a)*(1-b*b)],X('vec2 u=(w-.5)*vec2(2.5,1.96);float l=length(u);vec3 k=mix(vec3(1.,.82,.58),vec3(.62,.42,.24),Sm(.2,1.4,l));vec2 U=vec2(abs(u.x)-.36,u.y-.14);k*=1.-.62*Sm(.085,.05,length(U*vec2(1.,.8)));k*=1.-.35*Sm(.08,.0,abs(U.y-.26+.6*U.x*U.x))*Sm(.26,.12,abs(U.x));k*=1.-.16*Sm(.10,.0,abs(u.x))*Sm(.26,.0,abs(u.y+.06));k*=1.-.55*Sm(.08,.0,abs(u.y+.48-.7*u.x*u.x))*Sm(.40,.20,abs(u.x));k*=.97+.04*vn(vec2(u.x*3.+20.,u.y*30.+90.));D=vec3(.02);E=k*.46+vec3(1.,.6,.3)*.12*pow(1.-fa,2.);',{roughness:.1}));
L([...Array(33)].map((_,n)=>[.211*f4(sin(n*N/32)),1.53+.168*f4(cos(n*N/32)),-.194]),.01,'e0a848',8,56,GM,[.1,.1,1]);el([0,1.745,.05],[.085,.026,.055],'6a4019',14,6,GM);
for(let s of[-1,1]){L([[s*.03,1.75,.05],[s*.10,1.84,.18],[s*.17,1.92,.33]],.010,'c4beb2',8,5,GM);el([s*.17,1.92,.33],[.020,.020,.020],'d8d0c0',10,6,GM);el([.256,1.53+.08*s,.02],[.024,.042,.042],'e8ae4c',16,6,GM);el([-.25,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,GM)}
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;
let gq=new T.Quaternion,QB=(d,t)=>{let Y=d.clone().negate(),Z=t.clone().addScaledVector(Y,-t.dot(Y)).normalize().negate();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))},
IK=(k,H,a,b,hint,th)=>{let A=J['arm'+k],F=J['fore'+k];g.getWorldQuaternion(gq);let sc=g.getWorldScale(V3()).y,s=A.W.getWorldPosition(V3()),q=A.W.parent.getWorldQuaternion(new T.Quaternion);a*=sc;b*=sc;H=g.localToWorld(V3(...H));hint=V3(...hint).applyQuaternion(gq);th=V3(...th).applyQuaternion(gq);
let d=H.sub(s),l=min(d.length(),a+b-.004);d.normalize();let x=(a*a-b*b+l*l)/2/l,E=d.clone().multiplyScalar(x).addScaledVector(hint.addScaledVector(d,-hint.dot(d)).normalize(),sqrt(max(0,a*a-x*x))),U=QB(E.clone().normalize(),th),R=QB(d.multiplyScalar(l).sub(E).normalize(),th);
A.W.quaternion.copy(q.invert().multiply(U).multiply(A.o.quaternion.clone().invert()));F.W.quaternion.copy(U.invert().multiply(R).multiply(F.o.quaternion.clone().invert()))},
hid=[],tick=0,hide=()=>{if(tick++%90==0){let R=g;while(R.parent)R=R.parent;if(R===g)return;let me=g.getWorldPosition(V3()),v=V3();R.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||hid.includes(o))return;let m=[].concat(o.material)[0];if(!m||Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey'))return;o.getWorldPosition(v);if(hypot(v.x-me.x,v.z-me.z)>.9||v.y>2.8||v.y<-.1||!o.geometry)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius<1)hid.push(o)})}for(let o of hid)o.visible=false},
W=n=>J[n].W.rotation;
g.u=t=>{e.value=t;let br=sin(t*.785);hide();W('head').set(.40+.012*br,0,0);
for(let i of[-1,1]){let A=J[LR('arm',i)];A.W.position.y=A.y0+.06;W(LR('wing',i)).set(0,i*.02*sin(t*.6),i*.018*br);W(LR('tip',i)).set(0,i*.03*sin(t*.6-.6),i*.02*sin(t*.785-.6));IK(i<0?'L':'R',[i*.222,2.09,-.06],.385,.435,[i,-.05,.1],[0,0,1])}};return g}export function update(o,t){o.u&&o.u(t)}