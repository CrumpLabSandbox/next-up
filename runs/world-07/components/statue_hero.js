// jointed statue man facing -Z, both arms open wide in a built-in stance (carved coral, jade, turquoise, violet bands, compact barbed half-open wings rising behind the shoulders, clear right index fingertip, walnut television head with gold vents; pair with burnt_set for the face screen); params: part 1 only; optional pose; lean (rad, forward)
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},V3=(...a)=>new T.Vector3(...a),I0=new T.Group,base={o:I0,A:[0,0,0],m:new Map},js=[base],cur=base;I0.rotation.x=-(p.lean||0);g.add(I0);
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 bd(float t){vec3 K[4]=vec3[4](vec3(.72,.09,.045),vec3(.04,.34,.14),vec3(.018,.34,.4),vec3(.18,.07,.52));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.96,1.,t-float(i)));}
vec3 rb(float t){vec3 K[5]=vec3[5](vec3(.75,.12,.07),vec3(.8,.38,.05),vec3(.05,.4,.17),vec3(.03,.4,.47),vec3(.24,.08,.6));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(.7,1.,t-float(i)));}
`,
X=(f='',o,q='',m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'hero26'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
j=(n,a,P=base,R)=>{let o=new T.Group,W=o,q={o,A:a,m:new Map};o.userData.joint=n;if(R){W=new T.Group;W.rotation.set(...R);W.add(o)}W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(1,.1,.1).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
FA='float fa=abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition))),nr=Sm(12.,4.,length(vViewPosition));',
GM=X('D*=.75+.35*vn(w*20.);E=D*.14;',{metalness:.55,roughness:.35}),
SK=X(FA+'D*=.92+.12*vn(w*9.+40.);E=D*.1+D*vec3(1.,.5,.3)*.3*pow(1.-fa,3.);',{roughness:.6}),
M=X(FA+`vec3 v=D;float a=abs(w.x-.5),bb=abs(fract(w.y*30.-a*9.)-.5),fd=Sm(.6,.2,fwidth(w.y*30.));D=mix(vec3(.82,.81,.78),rb(v.x*.85+.02+v.y*.3),Sm(.5,.72,w.y+.05*sin(v.x*40.)));
D*=1.-.42*fd*Sm(.2,.45,bb);D*=1.-.45*Sm(.4,.5,a);D*=.74+.26*Sm(0.,.35,w.y);if(a<.035)D=mix(D,vec3(.9,.84,.72),.75);E=D*.13+(D*.6+.05)*vec3(1.,.578,.254)*.55*pow(1.-fa,2.5);`,{roughness:.65}),
hand=(i,x,y,k,q,m,cl)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),t=cl&&!n;L(t?[[i*x,y-.035*k,z*k],[i*(x-.001),y-.07*k,z*1.1*k],[i*(x-.003),y-.1*k,z*1.18*k]]:[[i*x,y-.035*k,z*k],[i*(x-.002),y-.085*k,z*1.12*k],[i*(x-.008),y-(.137-l)*k,z*1.25*k]],v=>(.0118-.004*v**3)*k,q,7,4,m);if(t)el([i*(x-.005),y-.118*k,z*1.22*k],[.0125,.03,.0125],'ffffff',12,10,X(FA+'D=vec3(.75,.85,.95);E=vec3(1.,.6,.2)*(.15+1.1*pow(1.-fa,2.));diffuseColor.a=.22+.7*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}))}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.015),y-.025*k,-.07*k],[i*(x-.028),y-.06*k,-.085*k]],v=>(.014-.004*v)*k,q,7,4,m)},
WG=(s,R,k,a,b,P,M,BO)=>{let V=(x,y,z)=>V3(s*x,y,z).multiplyScalar(k).applyAxisAngle(V3(0,0,1),s*b).applyAxisAngle(V3(0,1,0),-s*a).add(V3(...R)).toArray(),Z=[[0,0,0],[.16,.2,.06],[.34,.32,.12],[.62,.32,.16],[.87,.2,.18]],q=j(LR('wing',s),R,P),t=j(LR('tip',s),V(...Z[2]),q),K=new T.CatmullRomCurve3(Z.map(z=>V3(...z))),nf=15;
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,o=K.getPoint(d),F=.08+d**1.4+.03*sin(n*4+y),l=[.5+.24*d,.32+.12*d,.17+.06*d][y],W=[.105,.1,.085][y];cur=d>.5?t:q;S(2,6,(u,v)=>{let x=(u-.5)*W*min(1,.45+2*v)*sqrt(max(.002,1-max(0,(v-.65)/.35)**2)),Q=l*v;return[...V(o.x+x*cos(F)+Q*sin(F),o.y+x*sin(F)-Q*cos(F),o.z+.02+y*.022+n*.003-.06*v*v+.012*(1-abs(2*u-1))),[d,y/2,0]]},M)}
cur=q;L(Z.slice(0,3).map(z=>V(...z)),.03*k,BO,8,8,SK);cur=t;L(Z.slice(2).map(z=>V(...z)),v=>(.03*(1-v)+.006)*k,BO,8,8,SK);cur=P};
{
let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],
O=X(FA+'float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bd(D.r)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*.12+vec3(1.,.72,.42)*.13*pow(1.-fa,3.);',{roughness:.55}),
SA=X('D*=.86+.14*sin(w.y*24.)*sin(w.x*300.);E=D*.08;if(abs(w.y-.5)>.43){D=vec3(.6,.36,.12);E=D*.2;}',{roughness:.45}),
CB=X(FA+`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.)),l=vn(vec2(lp.y*170.+50.,lp.x*9.+lp.z*9.+40.));vec2 a=vec2(abs(lp.x),abs(y));D*=(.5+.85*n)*(.85+.3*l*nr);D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.5,.1)*1.25*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*.12+gl+vec3(1.,.7,.4)*.08*pow(1.-fa,3.);`,{roughness:.28}),
MT=X('D*=.8+.25*vn(w*9.);E=D*.2;',{metalness:.5,roughness:.25}),b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.24,0],P,[.5,0,i*1.15]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,[.35,0,0]);b([i*.3,.79,0],[.054,.16,.055]);L([[i*.3,.69,0],[i*.3,.665,0]],.05,'ffb850',12,2,GM);hand(i,.3,.625,1,bc,O,i>0);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('f4eef6')]},SA);S(3,6,(u,v)=>[.225+.03*sin(v*4),.86-.36*v,-.1+(u-.5)*.1,C('f4eef6')],SA);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.08,1.3,.17],.68,.18,.35,P,M,'e6ded6');
j('head',[0,1.27,0],P);let sn=x=>abs(x)<1e-6?0:sign(x);S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([.298,y,.02],[.006,.036,.008],'fff0c8',6,4,MT);for(let z of[-.11,.11])el([s*.17,1.315,z],[.025,.018,.025],'2a1810',8,4,MT)}}
g.add(new T.Mesh(mk(1,1,(u,v)=>[(u-.5)*1.7,.035,(.5-v)*1.7]),BM('D=vec3(.025,.042,.144);diffuseColor.a=.55*Sm(.48,.06,length(w-.5));')));
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.receiveShadow=true;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t;I0.position.y=-.055+.04*abs(sin(t*3.8))*0+.055};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}