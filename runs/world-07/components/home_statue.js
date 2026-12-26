// the statue man come home, 1.8 m, jointed, facing -Z, arms relaxed at his sides, walnut television head raised to the far light with a soft steady warm white screen + light, folded rainbow wings in five smooth arcs rimmed by sunrise from behind (+Z), rose line on left wrist, clear right index fingertip; optional pose
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},V3=(...a)=>new T.Vector3(...a),base={o:g,A:[0,0,0],m:new Map},js=[base],cur=base;
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.22,.22,.26);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.78,.13,.07),vec3(.04,.38,.16),vec3(.02,.38,.45),vec3(.2,.08,.58));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t,float s){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.88,.38,.03),vec3(.03,.42,.14),vec3(.02,.40,.52),vec3(.22,.07,.70));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(s,1.,t-float(i)));}
`,
FA='float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition))));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(.16,.19,.26)*pow(1.-fa,2.2)*Sm(-.2,.8,wn.y)+vec3(1.,.55,.22)*1.35*pow(1.-fa,1.9)*Sm(-.15,.7,wn.z*.8+wn.y*.35);',
X=(f='',o={})=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'homest1'+f;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;if(R)W.rotation.set(...R);W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
S=(a,b,f,m)=>{let G=mk(a,b,f);G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
BN=X('E=D*AM+.6*rm;',{roughness:.55}),RL=X('D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*1.5;'),CT=X('D*=.6+.65*fb(w*vec2(34.,24.)+50.);E=D*AM+.45*rm;',{roughness:.92}),
M=X(`vec3 v=D;float V=length(vViewPosition),a=abs(w.x-.5),y=lp.y+(v.x>.5?.08:0.),q=clamp((.14-y)/1.22+.06*v.x,0.,.93),bb=abs(fract(w.y*90.-a*14.)-.5),fd=Sm(.6,.2,fwidth(w.y*90.))*Sm(7.5,5.,V),tp=Sm(.93,.95,w.y)*step(v.y,.25),ov=v.y<.25?.64:v.y<.75?.54:.02;
if(V<4.&&a>.31&&abs(fract(w.y*5.+v.x*7.-a*.9)-.5)<.02)discard;
D=mix(vec3(.50,.46,.42),rb(q,.5),Sm(.02,.08,q));D=mix(D,vec3(.52,.52,.54),tp);D*=.90+.20*hs(vec2(floor(v.x*16.),floor(v.y*2.+.5))+3.);
D*=.9*(1.-.28*fd*Sm(.2,.45,bb))*(1.-.5*Sm(.36,.5,a))*(1.-.48*Sm(ov+.22,ov,w.y));if(a<.012)D=mix(D,vec3(.72,.64,.50),.6*fd);
E=D*AM+(D*.8+.06)*Sm(.60,.35,fa)*rm+vec3(1.,.55,.22)*.22*Sm(.40,.49,a)*Sm(6.,3.,V)*Sm(0.,.6,wn.z);`,{roughness:.6}),
O=X('float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.96)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*AM*1.15+.6*rm;',{roughness:.45}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM;',{metalness:.55,roughness:.3}),
CL=X('D=vec3(.95,.78,.6);E=vec3(1.,.55,.2)*(.15+.9*pow(1.-fa,1.5));diffuseColor.a=.45+.5*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}),
CB=X(`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.74,.46)*.3*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*AM+gl+.7*rm;`,{roughness:.32}),
MT=X('D*=.8+.25*vn(w*9.);E=D*AM+.4*rm;',{metalness:.5,roughness:.3}),
bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),
hand=(i,x,y,cl)=>{el([i*x,y,0],[.028,.062,.05],bc,10,7,O);for(let n=4;n--;){let z=-.039+.026*n,l=.01*abs(n-1.4),t=cl&&!n,o=(a,b,s)=>[i*(x-a),y-b,z*s];L(t?[o(0,.035,1),o(.003,.075,1.1),o(.006,.105,1.16)]:[o(0,.035,1),o(.006,.09,1.1),o(.022,.135-l,1.12),o(.036,.150-l,1.1)],v=>.0125-.004*v**3,bc,8,7,O);if(t)el(o(.008,.124,1.2),[.013,.031,.013],'ffffff',12,10,CL)}
L([[i*(x-.005),y+.02,-.037],[i*(x-.014),y-.03,-.076],[i*(x-.026),y-.078,-.090]],v=>.0145-.004*v,bc,8,6,O)},
WG=(s,O,P,sp)=>{let q=j(LR('wing',s),O,P),t=j(LR('tip',s),[O[0]+s*.15,O[1]+.08,O[2]+.05],q),nf=16,xs=(.21+.3*sp)/.36,V=(x,y,z)=>[O[0]+s*x*xs,O[1]+y,O[2]+z];
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,F=s*(-.045+(.05+.36*sp)*d+.012*sin(n*4+y)),l=.92*([1.24-.2*d,.8-.12*d,.44-.06*d][y]+.02*sin(n*5)),W=[.125,.118,.11][y],X0=s*(.02+(.19+.3*sp)*d),Y0=.14*sin(PI*min(1,d*1.1))-.08*d;cur=d>.5?t:q;
S(2,9,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[O[0]+X0+x*cos(F)+Q*sin(F),O[1]+Y0+x*sin(F)-Q*cos(F),O[2]+.05-.1*d*d+y*.03+n*.004+.13*sin(v*2.3)+.014*(1-abs(2*u-1)),[d,y/2,0]]},M)}
cur=q;L([V(0,-.02,.04),V(.08,.12,.09),V(.18,.16,.1)],.036,'a89a84',10,8,BN);cur=t;L([V(.18,.16,.1),V(.3,.09,.07),V(.35,-.1,.02),V(.38,-.4,.02)],v=>.036-.022*v,'a89a84',10,12,BN);cur=P},
P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.24,0],P,[.06,0,i*.07]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,[.20,0,-i*.05]);b([i*.3,.79,0],[.054,.16,.055],16,16);if(i>0)L([[.3,.69,0],[.3,.665,0]],.05,'ffb850',12,2,GM);else L([...Array(25)].map((_,n)=>[-.3+.06*sin(n*N/24),.69+.005*sin(n*N/12),.06*cos(n*N/24)]),.0046,'ffffff',6,40,RL,[0,1,0]);hand(i,.3,.615,i>0);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('e4dcd8')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.09,1.16,.17],P,.32);
j('head',[0,1.27,0],P,[.17,0,0]);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.213,1.53+b*.167,-.207-.025*(1-a*a)*(1-b*b)],X('vec2 u=(w-.5)*vec2(2.5,1.96);vec3 k=mix(vec3(1.,.88,.70),vec3(.52,.40,.29),Sm(.4,1.45,length(u)));k*=.96+.06*vn(vec2(u.x*3.+20.,u.y*60.+90.))+.02*sin(e*.8);D=vec3(.01);E=k*.95;',{roughness:.1}));
let li=new T.PointLight('#ffe0b8',.9,3.2,1.8);li.position.set(0,.2,-.42);cur.o.add(li);
L([...Array(33)].map((_,n)=>[.221*f4(sin(n*N/32)),1.53+.175*f4(cos(n*N/32)),-.205]),.01,'e0a848',8,64,GM,[.1,.1,1]);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([-.262,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,MT)}
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=o.receiveShadow=!m.transparent;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}