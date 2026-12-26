// the three friends listening on the last slab, jointed, facing -Z, in deep rain-soaked colour: thin gold sunrise rim from behind (+Z) on shoulders, wing tops and outer feathers, faint ember light and orange outline breathing on their fronts (5 s), matte five-arc rainbow wings beaded with rain; params: part 1 Wend (arms relaxed, granite dust on right fingers, rose line on right wrist, face lifted, folded wings, wet scaled tail with smoky plates curling to +X +Z and resting 6 cm lower than the feet beyond the slab edge), 2 Tamsin on tiptoe hugging her spiral reel, chin raised, bare feet, 3 statue man 1.8 m (arms relaxed, walnut television head raised with steady warm white screen + light, rose line on left wrist, clear right index fingertip), 4 deep scarlet woven kite 1.2 m with dark ash spars, slung across Tamsin's back, white ribbons loose (same position as part 2); optional pose
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),base={o:g,A:[0,p.part==2||p.part==4?-.055:0,0],m:new Map},js=[base],cur=base;
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.22,.22,.26);
float BD(vec2 q,float t){vec2 i=floor(q);float z=mix(.055,.16,hs(i+71.));return step(t,hs(i+40.))*Sm(z*1.3,z*.6,length(fract(q)-.5-.35*(vec2(hs(i+3.),hs(i+9.))-.5)));}
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.78,.13,.07),vec3(.04,.38,.16),vec3(.02,.38,.45),vec3(.2,.08,.58));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t,float s){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.88,.38,.03),vec3(.03,.42,.14),vec3(.02,.40,.52),vec3(.22,.07,.70));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(s,1.,t-float(i)));}
`,
FA='float EK=.3,fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition)))),nr=Sm(12.,4.,length(vViewPosition)),br=.95-.25*cos(e*1.25664);vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(.16,.19,.26)*pow(1.-fa,2.2)*Sm(-.2,.8,wn.y)+vec3(1.,.50,.18)*1.35*pow(1.-fa,1.9)*Sm(-.15,.7,wn.z*.8+wn.y*.35);',
X=(f='',o={},q='')=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'E+=(D+.012)*vec3(1.,.36,.10)*br*Sm(.0,.9,-wn.z)*(.45+.9*(1.-fa))+vec3(1.,.195,.042)*.45*EK*br*pow(1.-fa,2.)*Sm(-.35,.4,-wn.z);diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'sunfr3'+f+q;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;if(R)R.isQuaternion?W.quaternion.copy(R):W.rotation.set(...R);W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
QB=(d,t)=>{let Y=d.clone().negate(),Z=t.clone().addScaledVector(Y,-t.dot(Y)).normalize().negate();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))},
IK=(S,H,a,b,o,th)=>{let d=H.clone().sub(S),l=min(d.length(),a+b-.002);d.normalize();let x=(a*a-b*b+l*l)/2/l,E=S.clone().addScaledVector(d,x).addScaledVector(o.addScaledVector(d,-o.dot(d)).normalize(),sqrt(max(0,a*a-x*x))),q=QB(E.clone().sub(S).normalize(),V3(0,.8,-.6)),k=QB(H.clone().sub(E).normalize(),th);return[q,q.clone().invert().multiply(k)]},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
SK=X('D*=.92+.12*vn(w*9.+40.);E=D*AM+.6*rm;',{roughness:.55}),
BN=X('D*=.6;E=D*AM+.5*rm+vec3(1.,.434,.133)*.75*Sm(.86,.98,wn.y*.8+wn.z*.6);',{roughness:.6}),
LT=X('D*=.55+.65*fb(w*vec2(14.,18.)+30.);D=mix(D,vec3(.42,.34,.25),.35*Sm(.55,.8,vn(w*vec2(23.,9.)+60.)));E=D*AM+.35*rm;',{roughness:.65}),
HR=X('EK=1.;D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.6*rm;',{roughness:.45}),
CT=X('float cr=abs(vn(vec2(w.x*13.+w.y*9.+30.,w.y*11.+60.))-.5);D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.82+.18*cos(w.x*56.5))*(1.-.35*Sm(.05,.0,cr));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.55*rm;',{roughness:.92}),
RL=X('D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*1.5;'),
CL=X('D=vec3(.95,.78,.6);E=vec3(1.,.55,.2)*(.15+.9*pow(1.-fa,1.5));diffuseColor.a=.45+.5*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}),
ring=(x,y,R)=>L([...Array(25)].map((_,n)=>[x+R*sin(n*N/24),y+.006*sin(n*N/12),R*cos(n*N/24)]),.0046,'ffffff',6,40,RL,[0,1,0]),
M=X(`vec3 v=D;float V=length(vViewPosition),a=abs(w.x-.5),y=lp.y+(v.x>.5?.08:0.),q=clamp((.14-y)/1.22+.06*v.x,0.,.93),bb=abs(fract(w.y*90.-a*14.)-.5),fd=Sm(.6,.2,fwidth(w.y*90.))*Sm(7.5,5.,V),tp=Sm(.955,.975,w.y)*step(v.y,.25),ov=v.y<.25?.64:v.y<.75?.54:.02;
D=mix(vec3(.34,.30,.26),rb(q,.5)*.58,Sm(.02,.08,q));D=mix(D,vec3(.26,.23,.20),tp);D*=.84+.32*hs(vec2(floor(v.x*16.),floor(v.y*2.+.5))+3.);
D*=.9*(1.-.28*fd*Sm(.2,.45,bb))*(1.-.5*Sm(.36,.5,a))*(1.-.62*Sm(ov+.22,ov,w.y))*(1.-.25*Sm(.55,.75,q));if(a<.012)D=mix(D,vec3(.42,.36,.27),.6*fd);
float rl=max(max(Sm(.978,.995,w.y)*step(v.y,.25),Sm(.86,.95,v.x)*Sm(.36,.45,a)),.8*Sm(.10,.03,q)*Sm(.40,.48,a)),bd=BD(vec2(w.x*5.,w.y*38.+floor(v.x*16.)*11.),.82)*nr;
E=D*AM+(D*.8+.04)*Sm(.60,.35,fa)*rm+(vec3(1.,.434,.133)*.80*rl+D*.5*Sm(.43,.5,a))*Sm(-.2,.5,wn.z)+(D*.8+vec3(1.,.72,.46)*.30)*bd*(.35+.65*Sm(-.1,.6,wn.z));`,{roughness:.74}),
hand=(i,x,y,k,q,m,G=0,d=-1,cl,fq=q)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),t=cl&&!n,o=(a,b,s)=>[i*(x+d*a),y-b*k,z*s*k];L(t?[o(0,.035,1),o(.003,.07,1.1),o(.006,.1,1.18)]:[o(0,.035,1),o(.004+.01*G,.085,1.1),o(.015+.04*G,.133-l-.03*G,1.18),o(.02+.045*G,.136-l-.08*G,1.18)],v=>(.0118-.004*v**3)*k,fq,7,6,m);
if(t)el(o(.008,.118,1.22),[.0125*k,.03*k,.0125*k],'ffffff',12,10,CL)}
L([[i*(x+d*.005),y+.02*k,-.035*k],[i*(x+d*.014),y-.03*k,-.072*k],[i*(x+d*(.02+.03*G)),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,fq,7,5,m)},
WG=(s,O,P,BO,sp)=>{let q=j(LR('wing',s),O,P),t=j(LR('tip',s),[O[0]+s*.15,O[1]+.08,O[2]+.05],q),nf=16,xs=(.21+.3*sp)/.36,V=(x,y,z)=>[O[0]+s*x*xs,O[1]+y,O[2]+z];
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,F=s*(-.045+(.05+.36*sp)*d+.012*sin(n*4+y)),l=.92*([1.24-.2*d,.8-.12*d,.44-.06*d][y]+.02*sin(n*5)),W=[.125,.118,.11][y],X0=s*(.02+(.19+.3*sp)*d),Y0=.14*sin(PI*min(1,d*1.1))-.08*d;cur=d>.5?t:q;
S(2,9,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[O[0]+X0+x*cos(F)+Q*sin(F),O[1]+Y0+x*sin(F)-Q*cos(F),O[2]+.05-.1*d*d+y*.03+n*.004+.13*sin(v*2.3)+.014*(1-abs(2*u-1)),[d,y/2,0]]},M)}
cur=q;L([V(0,-.02,.04),V(.08,.12,.09),V(.18,.16,.1)],.036,BO,10,8,BN);cur=t;L([V(.18,.16,.1),V(.3,.09,.07),V(.35,-.1,.02),V(.38,-.4,.02)],v=>.036-.022*v,BO,10,12,BN);cur=P},
lat=(pr,i,n,q,m,bk=0,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A)+bk*b**1.4,C(q)]},m),
head=(y,s,skin,hair)=>{let F=X(`EK=1.;vec3 d=vec3(sin(w.y*3.14159)*sin(w.x*6.28318),cos(w.y*3.14159),sin(w.y*3.14159)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.25,.72,.64),.5*Sm(.26,0.,length(vec2(abs(q.x)-.45,q.y+.18))));float y=length(U*vec2(5.6,5.7));D=mix(D,sk*vec3(.66,.36,.31),Sm(1.4,1.05,y));if(y<1.){D=vec3(.82,.77,.74);if(length(U)<.095)D=vec3(.10,.042,.015);if(length(U)<.045)D=vec3(.008);if(length(U-vec2(.03,.035))<.028)D=vec3(1.3,.60,.24);if(U.y>.13)D=sk*.7;}
if(abs(U.y-.31+.5*U.x*U.x+.16*(abs(q.x)-.37))<.024&&abs(U.x)<.18)D=sk*.16;float m=q.y+.45-.3*q.x*q.x,W=Sm(.23,.15,abs(q.x));D=mix(D,sk*vec3(.85,.42,.4),Sm(.07,.045,abs(m))*W);D=mix(D,sk*.18,Sm(.024,.010,abs(m))*W);}
E=D*AM*vec3(1.25,1.1,.95)+.5*rm;`,{roughness:.42});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)};
({1:_=>{let OC='cf7d1c',SN='dcb498',HC='24140d',P=j('spine',[0,.86,0]);
lat([[.36,.29],[.62,.255],[.88,.205],[1.08,.2],[1.28,.215],[1.4,.13],[1.46,.075]],48,20,OC,CT,.05,.14);
L([[-.19,.93,.02],[0,.92,-.165],[.19,.93,.02]],.016,'5a3416',6,12,LT);for(let n=0;n<4;n++)L([[-.04,1.32-.1*n,-.155],[.04,1.32-.1*n,-.155]],.011,'e0c89a',6,2,SK,[0,1,0]);
el([0,1.43,.09],[.17,.07,.11],OC,18,10,CT);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.235,1.34,0],P,[i>0?.12:.04,0,i*.1]);el([i*.23,1.335,0],[.075,.075,.075],OC,12,8,CT);L([[i*.235,1.35,0],[i*.24,1.2,0],[i*.24,1.06,0]],v=>.068-.008*v,OC,12,6,CT);j(LR('fore',i),[i*.24,1.08,0],A,[i>0?.34:.2,0,0]);el([i*.24,1.08,0],[.06,.06,.06],OC,10,7,CT);L([[i*.24,.85,0],[i*.24,.96,.004],[i*.24,1.1,0]],v=>.066-.008*v,OC,12,6,CT);hand(i,.24,.8,1,SN,SK,.2,-1,0,i>0?'f0e8dc':SN);if(i>0)ring(.24,.846,.058);
let G=j(LR('leg',i),[i*.1,.86,0]);L([[i*.1,.88,0],[i*.1,.66,0],[i*.1,.44,0]],v=>.088-.02*v,'4a3a34',12,5,LT);j(LR('shin',i),[i*.1,.46,0],G);L([[i*.1,.48,0],[i*.1,.3,.006]],.064,'4a3a34',12,3,LT);L([[i*.1,.34,.006],[i*.1,.2,.01],[i*.1,.06,0]],v=>.076-.012*v,'6b3f20',12,5,LT);el([i*.1,.06,-.055],[.062,.058,.15],'74451f',14,8,LT,f);el([i*.1,.018,-.055],[.066,.018,.155],'2a1810',14,4,LT,f);for(let n=0;n<4;n++)L([[i*.1-.035,.13+.045*n,-.072],[i*.1+.035,.15+.045*n,-.072]],.005,'d8c090',4,1,SK,[0,1,0])}
for(let s of[-1,1])WG(s,[s*.09,1.16,.16],P,'b89a78',.12);
let TM=X('float v=D.r+w.y;vec2 q=vec2(w.x*18.,v*44.);q.x+=.5*mod(floor(q.y),2.);vec2 s=fract(q)-vec2(.5,.1);float d=length(s*vec2(1.,.8)),fd=Sm(.9,.35,max(fwidth(w.x*18.),fwidth(v*44.))),hl=Sm(.17,.05,length((s-vec2(0.,.18))*vec2(1.,1.6)));vec3 k=rb(v*1.5+.4,.1)*.50*(.9+.2*hs(floor(q)+40.));D=k*(.55+.4*mix(.5,Sm(.75,.2,d),fd))*(1.-.8*fd*Sm(.46,.62,d));E=D*AM+k*.015+.40*rm+vec3(.9,.72,.55)*.16*hl*fd*Sm(.2,.8,wn.y);',{roughness:.42}),PL=X('E=D*(.10+.35*pow(1.-fa,2.))+.3*rm;diffuseColor.a=.38+.35*pow(1.-fa,2.);',{transparent:true,roughness:.35}),PC=['46564f','4c465c','664e56','3f5359','675b45'],UP=[0,1,.05],
a=j('tail',[0,.92,.12]),A1=[[0,.9,.06],[.05,.6,.46],[.2,.24,.78],[.45,.10,1]],A2=[[.45,.10,1],[.78,.032,1.24],[.76,.008,1.6],[.36,-.015,1.76],[-.06,-.038,1.62]];L(A1,v=>.18-.07*v,'000000',16,18,TM,UP);
let pl=(A,s,n0,m)=>{let K=new T.CatmullRomCurve3(A.map(v=>V3(...v)));for(let n=0;n<m;n++){let o=K.getPoint((n+.5)/m),t=K.getTangent((n+.5)/m).normalize(),u=V3(0,1,0).addScaledVector(t,-t.y).normalize(),R=s(n/m),q=[],G=new T.ConeGeometry(R*.55,R*1.5,7).scale(1,1,.16).applyMatrix4(new T.Matrix4().makeBasis(t,u,t.clone().cross(u)).setPosition(o.addScaledVector(u,R*1.4))),k=C(PC[(n+n0)%5]);for(let i=G.attributes.position.count;i--;)q.push(k.r,k.g,k.b);G.setAttribute('color',new T.Float32BufferAttribute(q,3));put(G,PL)}};pl(A1,v=>.18-.07*v,0,7);j('tail2',A2[0],a);L(A2,v=>.11-.09*v,'ffffff',14,26,TM,UP);pl(A2,v=>.11-.075*v,2,11);
j('head',[0,1.44,0],P,[.17,.05,0]);head(1.6,1.05,SN,HC);
for(let n=0;n<56;n++){let A=r(-2,2),H=r(.1,1.7),x=.108*sin(H)*sin(A),y=1.6+.15*cos(H),z=.12*sin(H)*cos(A)+.01,l=r(.12,.26),q=r(-.07,.07);L([[x,y,z],[x*1.3+q*.4,y-l*.35,z+.03],[x*1.4+q,y-l,z+r(.02,.09)]],v=>.017*(1-v)+.002,HC,5,5,HR)}},
2:_=>{let SN='7a4628',HC='140d0a',BL='3a78c2',P=j('spine',[0,.66,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,0,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.74,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT,[0,1,0]);
let AW='dcc094',ry=.87,rz=-.225,SP=X('float R=length(w-.5)*2.,a=atan(w.y-.5,w.x-.5)/6.28318,s=abs(fract(R*5.6-a)-.5),gv=mix(.45,Sm(.30,.19,s),Sm(1.5,.7,fwidth(R)*5.6));if(R>1.)discard;D=mix(vec3(.72,.55,.34),vec3(.07,.03,.012),gv*step(.23,R)*step(R,.93));E=D*AM;',{roughness:.45}),TH=X('float s=abs(fract(w.y*17.+w.x)-.5)*2.;D=vec3(.74,.66,.50)*(.5+.5*s);E=D*AM;');
L([[-.14,ry,rz],[0,ry,rz],[.14,ry,rz]],v=>.066+.008*sin(v*PI),'ffffff',20,10,TH,[0,1,0]);
for(let x of[-.15,.15]){L([[x-.009,ry,rz],[x+.009,ry,rz]],.1,AW,28,1,SK,[0,1,0]);for(let s of[-1,1])S(1,1,(u,v)=>[x+s*.0105,ry+(v-.5)*.2,rz+(u-.5)*.2],SP);L([...Array(25)].map((_,n)=>[x,ry+.1*sin(n*N/24),rz+.1*cos(n*N/24)]),.0095,AW,6,28,SK)}
for(let i of[-1,1]){let K=IK(V3(i*.17,1.01,0),V3(i*.06,.86+i*.03,-.315),.19,.22,V3(i,-.6,.1),V3(0,1,0)),A=j(LR('arm',i),[i*.17,1.01,0],P,K[0]);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A,K[1]);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.75,SN,SK,.4);
let G=j(LR('leg',i),[i*.08,.66,0]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.010],[i*.08,.04,.006]],v=>.043-.016*v,SN,10,6,SK);
el([i*.08,.036,.016],[.029,.034,.032],SN,10,6,SK);L([[i*.08,.040,.012],[i*.08,.010,-.034],[i*.08,-.024,-.086],[i*.08,-.039,-.124]],v=>.030-.015*v,SN,10,6,SK);el([i*.08,-.031,-.090],[.034,.022,.036],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),-.043,-.134+.008*n],[.0085,.011,.016],SN,6,4,SK)}
j('head',[0,1.08,0],P,[.34,.04,0]);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[-.03,1.08,.14],[-.05,.92,.17],[-.04,.74,.18],[-.06,.58,.2]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.06,.56,.2],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<22;n++){let s=n%2?1:-1,q=r(-.02,.03);L([[s*.07,1.28,-.055+.005*n],[s*.1+q,1.22,-.04+.005*n],[s*(.1+.003*n)+q,1.13-.006*n,-.02+.007*n]],v=>.007*(1-v)+.001,HC,4,4,HR)}},
3:_=>{let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],
O=X('float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.96)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*AM*1.15+.6*rm;',{roughness:.45}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM;',{metalness:.55,roughness:.3}),
CB=X(`EK=1.;float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.74,.46)*.3*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*AM+gl+.7*rm;`,{roughness:.32}),
MT=X('D*=.8+.25*vn(w*9.);E=D*AM+.4*rm;',{metalness:.5,roughness:.3}),b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.24,0],P,[.06,0,i*.07]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,[.20,0,-i*.05]);b([i*.3,.79,0],[.054,.16,.055],16,16);if(i>0)L([[.3,.69,0],[.3,.665,0]],.05,'ffb850',12,2,GM);else ring(-.3,.69,.06);hand(i,.3,.615,1.08,bc,O,.2,-1,i>0);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('e4dcd8')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.09,1.16,.17],P,'a89a84',.32);
j('head',[0,1.27,0],P,[.20,0,0]);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.213,1.53+b*.167,-.207-.025*(1-a*a)*(1-b*b)],X('vec2 u=(w-.5)*vec2(2.5,1.96);vec3 k=mix(vec3(1.,.88,.70),vec3(.52,.40,.29),Sm(.4,1.45,length(u)));k*=.96+.06*vn(vec2(u.x*3.+20.,u.y*60.+90.))+.02*sin(e*.8);D=vec3(.01);E=k*.95;',{roughness:.1}));
let li=new T.PointLight('#ffe0b8',.9,3.2,1.8);li.position.set(0,.2,-.42);cur.o.add(li);
L([...Array(33)].map((_,n)=>[.221*f4(sin(n*N/32)),1.53+.175*f4(cos(n*N/32)),-.205]),.01,'e0a848',8,64,GM,[.1,.1,1]);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([-.262,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,MT)}},
4:_=>{j('spine',[0,.66,0]);let ct=cos(.95),st=sin(.95),kp=(a,b,o=0)=>[.43*a*ct-.6*b*st,.51+.43*a*st+.6*b*ct,.25+.04*b+o];
S(22,22,(u,v)=>[...kp(u-v,u+v-1,(.034+.012*sin(u*11+v*5))*sin(u*PI)*sin(v*PI)),[.46,.014,.008]],X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y)),bd=BD(w*26.,.90)*nr,wf=Sm(.55,.2,length(fwidth(w))*80.),sl=vn(w*vec2(150.,7.)+20.)+vn(w*vec2(7.,150.)+60.)-1.,fo=vn(vec2(w.x+w.y,w.x-w.y+2.)*vec2(2.5,8.)+30.);D*=(1.-.45*ed)*(.62+.62*fo)*(1.+.25*wf*sin(w.x*500.)*sin(w.y*500.)+.45*sl*nr)*(1.-.45*Sm(.030,.008,a));E=D*AM+D*vec3(1.,.55,.45)*.22*(.55+.7*vn(w*4.+20.))*(1.-.6*ed)+.15*rm+vec3(1.,.62,.44)*.45*bd;',{roughness:.7}));
L([kp(0,-1.03),kp(0,0,.045),kp(0,1.03)],.012,'33261a',7,6,SK,[.1,.1,1]);L([kp(-1.03,0),kp(0,0,.045),kp(1.03,0)],.012,'33261a',7,6,SK,[.1,.1,1]);
for(let s of[-1,1])L([[s*.09,.72,.25],[s*.13,1.02,.09],[s*.11,.98,-.11],[-s*.02,.78,-.15],[-s*.16,.66,-.02],[-s*.10,.52,.25]],.010,'b8a888',6,24,CT);
let RB=X('D*=.8+.25*vn(w*vec2(5.,30.));E=D*AM+.25*rm;',{roughness:.9},'transformed+=vec3(.025*sin(e*1.1-uv.y*5.),0.,.02*sin(e*.9-uv.y*4.))*uv.y;');
for(let s of[-1,0,1])S(1,24,(u,v)=>[.48-.22*v+s*(.01+.07*v)+.03*sin(v*8+s*2)*v+(u-.5)*.05,.16-.185*min(1,v*1.6)+.008*sin(v*20),.22+.02*v+(.26+.05*s)*max(0,v-.45),[.50,.47,.44]],RB)}
})[p.part||1]();
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=o.receiveShadow=!m.transparent;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}