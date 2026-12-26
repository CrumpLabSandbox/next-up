// Tamsin humming the little set to sleep, 1.35 m standing, jointed, facing -Z, engine pose param (sit): blue linen smock, wind-tangled black braid, bare feet, hair-thin pearl rim on world-east faces; when seated she leans to her right, head tipped, eyes nearly closed, lips parted, right hand flat on a case top at local (0.467,0.68,-0.339) (solved in update), left arm round her knees; pair with hearth_pair part 4 (kite) at the same position, rotation and pose; no other params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sqrt}=Math,N=2*PI,e={value:0},J={},r=c.range,V3=(...a)=>new T.Vector3(...a),base={o:g,A:[0,0,0],m:new Map},js=[base],cur=base;
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.24,.24,.27),LM=vec3(1.,.68,.38);
`,
FL=b=>'{vec4 q4=modelMatrix*vec4(transformed,1.);float ex=max(.015-q4.y,0.);if(ex>0.){q4.y+=ex*1.06;q4.xz+=(modelMatrix*vec4(0.,0.,'+b+',0.)).xz*ex;transformed=(inverse(modelMatrix)*q4).xyz;}}',
FA='float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition)))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(.16,.19,.26)*pow(1.-fa,2.2)*Sm(-.2,.8,wn.y)+vec3(1.,.50,.18)*.47*pow(1.-fa,1.9)*Sm(-.15,.7,wn.z*.8+wn.y*.35),pe=vec3(.55,.59,.64)*.55*pow(1.-fa,2.6)*Sm(.1,.8,wn.x);',
X=(f='',o={},q=FL('0.'))=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'E+=pe+(D+.008)*LM*.42*Sm(.0,.9,wn.x)*(.6+.9*(1.-fa));diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'sleepyg2'+f+q;return m},
j=(n,a,P=base)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;J[n]=q;W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
S=(a,b,f,m)=>{let G=mk(a,b,f);G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},
el=([a,b,d],[x,y,z],k,i=6,n=4,m)=>S(i,n,(u,v)=>{let q=v*PI;return[a+x*sin(q)*sin(u*N),b+y*cos(q),d+z*sin(q)*cos(u*N),C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),
SK=X('D*=.92+.12*vn(w*9.+40.);E=D*AM+.6*rm;',{roughness:.55}),
HR=X('D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.6*rm;',{roughness:.45}),
CT=X('float cr=abs(vn(vec2(w.x*13.+w.y*9.+30.,w.y*11.+60.))-.5);D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.82+.18*cos(w.x*56.5))*(1.-.35*Sm(.05,.0,cr));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.55*rm;',{roughness:.92},FL('.4')),
hand=(i,x,y,k,q,m,G)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),o=(a,b,s)=>[i*(x-a),y-b*k,z*s*k];L([o(0,.035,1),o(.004+.01*G,.085,1.1),o(.010+.04*G,.133-l-.03*G,1.22),o(.012+.045*G,.140-l-.08*G,1.24)],v=>(.0118-.004*v**3)*k,q,7,6,m)}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.014),y-.03*k,-.072*k],[i*(x-.02-.03*G),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,q,7,5,m)},
lat=(pr,i,n,q,m,fo)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A),C(q)]},m),
SN='7a4628',HC='140d0a',BL='3a78c2',P=j('spine',[0,.66,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.74,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT,[0,1,0]);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.17,1.01,0],P);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.8,SN,SK,i<0?.4:0);
let G=j(LR('leg',i),[i*.08,.66,0]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.008],[i*.08,.04,.004]],v=>.043-.016*v,SN,10,6,SK);
el([i*.08,.028,-.045],[.036,.028,.095],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),.016,-.138+.009*n],[.0085,.012,.015],SN,6,4,SK)}
j('head',[0,1.08,0],P);let y=1.2,s=.86,F=X(`vec3 d=vec3(sin(w.y*3.14159)*sin(w.x*6.28318),cos(w.y*3.14159),sin(w.y*3.14159)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.25,.72,.64),.5*Sm(.26,0.,length(vec2(abs(q.x)-.45,q.y+.18))));float y=length(U*vec2(5.6,5.7));D=mix(D,sk*vec3(.70,.42,.36),Sm(1.4,1.05,y));
float li=-.075+1.1*U.x*U.x;if(y<1.){D=sk*.82;if(U.y<li+.035&&U.y>li-.01)D=vec3(.10,.05,.03);}D=mix(D,sk*.10,Sm(.026,.010,abs(U.y-li))*Sm(.20,.16,abs(U.x)));
if(abs(U.y-.30+.5*U.x*U.x+.10*(abs(q.x)-.37))<.024&&abs(U.x)<.18)D=sk*.16;
float o=.9+.1*sin(e*.785),m=length((q-vec2(0.,-.46))/vec2(.13,.075*o));D=mix(D,sk*vec3(.95,.44,.42),Sm(1.12,.95,m));D=mix(D,sk*.10,Sm(.62,.48,m));}
E=D*AM*vec3(1.25,1.1,.95)+.5*rm+sk*LM*.30*Sm(.0,.9,d.x*.5-d.z*.7-.3*d.y);`,{roughness:.42});
el([0,y,0],[.1*s,.135*s,.115*s],SN,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],SN,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],SN,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,SN,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(HC)]},HR);
L([[0,1.2,.095],[-.05,1.08,.14],[-.12,.94,.17],[-.15,.80,.17],[-.17,.68,.18]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.17,.66,.18],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<34;n++){let s=n%2?1:-1,q=r(-.03,.04);L([[s*.07,1.28,-.055+.004*n],[s*.1+q,1.22,-.04+.004*n],[s*(.1+.002*n)+q,1.13-.005*n,-.02+.006*n]],v=>.007*(1-v)+.001,HC,4,4,HR)}
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;
let gq=new T.Quaternion,QB=(d,t)=>{let Y=d.clone().negate(),Z=t.clone().addScaledVector(Y,-t.dot(Y)).normalize().negate();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))},
IK=(k,H,a,b,hint,th)=>{let A=J['arm'+k],F=J['fore'+k],s=A.W.getWorldPosition(V3()),q=A.W.parent.getWorldQuaternion(new T.Quaternion);g.getWorldQuaternion(gq);H=g.localToWorld(V3(...H));hint=V3(...hint).applyQuaternion(gq);th=V3(...th).applyQuaternion(gq);
let d=H.sub(s),l=min(d.length(),a+b-.004);d.normalize();let x=(a*a-b*b+l*l)/2/l,E=d.clone().multiplyScalar(x).addScaledVector(hint.addScaledVector(d,-hint.dot(d)).normalize(),sqrt(max(0,a*a-x*x))),U=QB(E.clone().normalize(),th),R=QB(d.multiplyScalar(l).sub(E).normalize(),th);
A.W.quaternion.copy(q.invert().multiply(U).multiply(A.o.quaternion.clone().invert()));F.W.quaternion.copy(U.invert().multiply(R).multiply(F.o.quaternion.clone().invert()))};
g.u=t=>{e.value=t;let R=n=>J[n].o.rotation.x,W=n=>J[n].W.rotation,s=min(1,max(abs(R('legL')+R('legR')),abs(R('shinL')+R('shinR')))*.45);
W('spine').set(-.22*s,0,-.26*s);W('head').set(-.14*s+.012*sin(t*.785),-.12*s,-.26*s);W('armL').set(.05+.6*s,0,-.08+.04*s);W('foreL').set(.15+.4*s,0,.75*s);
if(s>.5)IK('R',[.467,.68,-.339],.19,.175,[.1,1,.5],[-.7,0,-.7]);else{W('armR').set(.05,0,.08);W('foreR').set(.15,0,0)}};return g}export function update(o,t){o.u&&o.u(t)}