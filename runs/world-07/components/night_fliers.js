// the three friends hovering at night, jointed, facing -Z, legs dangling, shared slow bob; made for statue man at P, Wend at P+(1,0,0), Tamsin and her kite at P+(0.5,-0.35,0.1), all rot 0; wings 6 m to each side in five smooth rainbow arcs sunk into indigo shadow, vivid only within about 1.3 m of the thread, thin starlight rim on wing bones and tips; params: part 1 Wend (left hand pinching the thread at local (-0.415,1.18,-0.4), rose line on right wrist, streaming hair, eyes lifted, tail trailing below), 2 Tamsin clinging with both raised arms, face tilted up, 3 statue man (right hand pinching the thread at (0.4,1.185,-0.385), rose line on left wrist, glowing walnut television with wide-eyed face + light), 4 deep scarlet kite 1.2 m strapped to Tamsin's back with fluttering white ribbons (same position as part 2); optional pose
export function build(T,p,c){let g=new T.Group,I0=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),tp={value:V3(0,0,0)},base={o:I0,A:[0,0,0],m:new Map},js=[base],cur=base,FL=[];g.add(I0);
let C=a=>new T.Color('#'+a),
h='#define Sm smoothstep'+NL+`uniform float e;uniform vec3 tp;varying vec2 w;varying vec3 lp;varying vec3 wq;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.17,.20,.31);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.78,.13,.07),vec3(.04,.38,.16),vec3(.02,.38,.45),vec3(.2,.08,.58));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t,float s){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.88,.38,.03),vec3(.03,.42,.14),vec3(.02,.40,.52),vec3(.22,.07,.70));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(s,1.,t-float(i)));}
`,
FA='float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition)))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(.22,.38,.88)*pow(1.-fa,2.2)*Sm(-.4,.8,wn.y+.2);',
X=(f='',o={},q='')=>{let m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.uniforms.tp=tp;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;wq=(modelMatrix*vec4(position,1.)).xyz;').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}')};m.customProgramCacheKey=_=>'nfly2'+f+q;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;if(R)R.isQuaternion?W.quaternion.copy(R):W.rotation.set(...R);W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
QB=(d,t)=>{let Y=d.clone().negate(),Z=t.clone().addScaledVector(Y,-t.dot(Y)).normalize().negate();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))},
IK=(S,H,a,b,o,th)=>{let d=H.clone().sub(S),l=min(d.length(),a+b-.002);d.normalize();let x=(a*a-b*b+l*l)/2/l,E=S.clone().addScaledVector(d,x).addScaledVector(o.addScaledVector(d,-o.dot(d)).normalize(),sqrt(max(0,a*a-x*x))),q=QB(E.clone().sub(S).normalize(),V3(0,.8,-.6)),k=QB(H.clone().sub(E).normalize(),th);return[q,q.clone().invert().multiply(k)]},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
SK=X('D*=.92+.12*vn(w*9.+40.);E=D*AM+.6*rm;',{roughness:.55}),
BN=X('float nt=Sm(1.9,1.,length(wq-tp));D*=mix(.38,1.,nt);E=D*AM*.7+vec3(.159,.332,1.)*.75*Sm(.80,.96,wn.y)*(1.-.7*nt);',{roughness:.6}),
LT=X('D*=.55+.65*fb(w*vec2(14.,18.)+30.);D=mix(D,vec3(.42,.34,.25),.35*Sm(.55,.8,vn(w*vec2(23.,9.)+60.)));E=D*AM+.3*rm;',{roughness:.65}),
HR=X('D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.6*rm;',{roughness:.45}),
CT=X('float cr=abs(vn(vec2(w.x*13.+w.y*9.+30.,w.y*11.+60.))-.5);D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.82+.18*cos(w.x*56.5))*(1.-.35*Sm(.05,.0,cr));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.45*rm;',{roughness:.92}),
RL=X('D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*(1.5+.35*sin(e*1.6+w.y*6.283));'),
RG=X('D=vec3(0.);E=vec3(1.,.13,.26);diffuseColor.a=.4*fa*fa*fa;',{transparent:true,depthWrite:false,side:0,blending:2,roughness:1,envMapIntensity:0}),
ring=(x,y,R)=>{let P=[...Array(25)].map((_,n)=>[x+R*sin(n*N/24),y+.006*sin(n*N/12),R*cos(n*N/24)]);L(P,.0036,'ffffff',6,40,RL,[0,1,0]);L(P,.017,'ffffff',8,40,RG,[0,1,0])},
M=X(`vec3 v=D;float V=length(vViewPosition),a=abs(w.x-.5),q=clamp(w.y*v.z*1.04-.05,0.,.95),bb=abs(fract(w.y*70.-a*14.)-.5),fd=Sm(.6,.2,fwidth(w.y*70.))*Sm(6.5,4.5,V),ov=v.y<.25?.60:v.y<.75?.50:.02,nt=Sm(1.9,1.,length(wq-tp)),px=fwidth(w.x);
D=mix(vec3(.52,.48,.44),rb(q,.5),Sm(.0,.05,q));D*=.91+.18*hs(vec2(floor(v.x*22.),floor(v.y*2.+.5))+3.);
D*=(1.-.22*fd*Sm(.15,.45,bb))*(1.-.38*Sm(.36,.5,a))*(1.-.52*Sm(ov+.22,ov,w.y))*(1.-.25*Sm(.07,.012,a));D=mix(D,vec3(.62,.56,.46),.55*Sm(.009+px,.004,a)*Sm(.10,.03,px)*Sm(.98,.7,w.y));
D=mix(mix(D*.42,vec3(.035,.045,.13),.3),D*vec3(1.05,.92,.90),nt);
E=D*AM*.7+D*vec3(1.,.22,.22)*.45*nt+(D*.7+.02)*Sm(.6,.3,fa)*rm*.7+vec3(.159,.332,1.)*.5*Sm(.976,.990,w.y)*step(v.y,.25)*(1.-nt);`,{roughness:.75}),
hand=(i,x,y,k,q,m,G=0,d=-1,cl)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),t=cl&&!n,o=(a,b,s)=>[i*(x+d*a),y-b*k,z*s*k];L(t?[o(0,.035,1),o(.003,.07,1.1),o(.006,.1,1.18)]:[o(0,.035,1),o(.004+.01*G,.085,1.1),o(.015+.04*G,.133-l-.03*G,1.18),o(.02+.045*G,.136-l-.08*G,1.18)],v=>(.0118-.004*v**3)*k,q,7,6,m);
if(t)el(o(.008,.118,1.22),[.0125,.03,.0125],'ffffff',12,10,X('D=vec3(.95,.6,.55);E=vec3(1.,.24,.22)*(.5+1.1*pow(1.-fa,2.));diffuseColor.a=.45+.5*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}))}
L([[i*(x+d*.005),y+.02*k,-.035*k],[i*(x+d*.014),y-.03*k,-.072*k],[i*(x+d*(.02+.03*G)),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,q,7,5,m)},
WG=(s,O,k,P,BO,inn)=>{let a=inn?.1:.4,K=new T.CatmullRomCurve3((inn?[[0,0,0],[.7,-.02,.13],[1.6,-.2,.2],[2.8,-.35,.24],[3.95,-.55,.28]]:[[0,0,0],[.7,.3,.08],[1.6,.66,.14],[2.8,.9,.2],[3.95,.82,.25]]).map(([x,y,z])=>V3(O[0]+s*x*k,O[1]+y*k,O[2]+z*k))),q=j(LR('wing',s),O,P),t=j(LR('tip',s),K.getPoint(.42).toArray(),q),nf=22;FL.push([q,s,inn]);
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,o=K.getPoint(d),X0=abs(o.x-O[0]);if(inn&&X0>.1&&X0<.8)continue;let F=s*(.06+1.3*d**1.7+.02*sin(n*4+y)),l0=1+1.15*d,l1=[l0,.68+.62*d,.38+.3*d][y]+.03*sin(n*5),l=k*l1,W=k*[.36,.32,.28][y];cur=d>.42?t:q;
S(2,7,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[o.x+x*cos(F)+Q*sin(F),o.y+x*sin(F)-Q*cos(F)*cos(a),o.z+Q*cos(F)*sin(a)+y*.035+n*.005+.13*sin(v*2.3)*v+.02*(1-abs(2*u-1)),[d,y/2,l1/l0]]},M)}
let pt=l=>l.map(x=>K.getPoint(x).toArray());cur=q;L(pt([0,.14,.28,.42]),v=>(.055-.01*v)*k,BO,10,12,BN,[0,.1,1]);cur=t;L(pt([.42,.6,.8,1]),v=>(.045-.03*v)*k,BO,10,12,BN,[0,.1,1]);cur=P},
lat=(pr,i,n,q,m,bk=0,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A)+bk*b**1.4,C(q)]},m),
head=(y,s,skin,hair)=>{let F=X(`vec3 d=vec3(sin(w.y*3.14159)*sin(w.x*6.28318),cos(w.y*3.14159),sin(w.y*3.14159)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.25,.72,.64),.45*Sm(.26,0.,length(vec2(abs(q.x)-.45,q.y+.18))));float y=length(U*vec2(5.6,5.5));D=mix(D,sk*vec3(.66,.36,.31),Sm(1.4,1.05,y));if(y<1.){D=vec3(.82,.78,.77);vec2 u=U-vec2(0.,.025);if(length(u)<.095)D=vec3(.10,.042,.015);if(length(u)<.045)D=vec3(.008);if(length(u-vec2(.03,.035))<.028)D=vec3(1.5,.55,.5);if(length(u+vec2(.03,.04))<.016)D=vec3(.7,.85,1.2);if(U.y>.15)D=sk*.7;}
if(abs(U.y-.32+.5*U.x*U.x+.16*(abs(q.x)-.37))<.022&&abs(U.x)<.18)D=sk*.16;float o=length((q-vec2(0.,-.46))*vec2(7.5,12.));D=mix(D,sk*vec3(.85,.42,.4),Sm(1.1,.9,o));D=mix(D,vec3(.10,.02,.02),Sm(.62,.5,o));}
E=D*AM+.4*rm;`,{roughness:.42});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)};
({1:_=>{let OC='cf7d1c',SN='dcb498',HC='24140d',P=j('spine',[0,.86,0],base,[.04,0,0]);
lat([[.36,.29],[.62,.255],[.88,.205],[1.08,.2],[1.28,.215],[1.4,.13],[1.46,.075]],48,20,OC,CT,.09,.14);
L([[-.19,.93,.02],[0,.92,-.165],[.19,.93,.02]],.016,'5a3416',6,12,LT);for(let n=0;n<4;n++)L([[-.04,1.32-.1*n,-.155],[.04,1.32-.1*n,-.155]],.011,'e0c89a',6,2,SK,[0,1,0]);
el([0,1.43,.09],[.17,.07,.11],OC,18,10,CT);
for(let i of[-1,1]){let K=i>0?[[.2,0,.42],[.3,0,0]]:IK(V3(-.235,1.34,0),V3(-.38,1.16,-.275),.26,.28,V3(-.2,-1,.1),V3(0,1,0)),A=j(LR('arm',i),[i*.235,1.34,0],P,K[0]);el([i*.23,1.335,0],[.075,.075,.075],OC,12,8,CT);L([[i*.235,1.35,0],[i*.24,1.2,0],[i*.24,1.06,0]],v=>.068-.008*v,OC,12,6,CT);j(LR('fore',i),[i*.24,1.08,0],A,K[1]);el([i*.24,1.08,0],[.06,.06,.06],OC,10,7,CT);L([[i*.24,.85,0],[i*.24,.96,.004],[i*.24,1.1,0]],v=>.066-.008*v,OC,12,6,CT);hand(i,.24,.8,1,SN,SK,i>0?.15:.3);if(i>0)ring(.24,.846,.058);
let G=j(LR('leg',i),[i*.1,.86,0],base,[i>0?.16:.02,0,i*.03]);L([[i*.1,.88,0],[i*.1,.66,0],[i*.1,.44,0]],v=>.088-.02*v,'4a3a34',12,5,LT);j(LR('shin',i),[i*.1,.46,0],G,[i>0?-.42:-.22,0,0]);L([[i*.1,.48,0],[i*.1,.3,.006]],.064,'4a3a34',12,3,LT);L([[i*.1,.34,.006],[i*.1,.2,.01],[i*.1,.06,0]],v=>.076-.012*v,'6b3f20',12,5,LT);el([i*.1,.06,-.055],[.062,.058,.15],'74451f',14,8,LT,f);el([i*.1,.018,-.055],[.066,.018,.155],'2a1810',14,4,LT,f);for(let n=0;n<4;n++)L([[i*.1-.035,.13+.045*n,-.072],[i*.1+.035,.15+.045*n,-.072]],.005,'d8c090',4,1,SK,[0,1,0])}
for(let s of[-1,1])WG(s,[s*.09,1.3,.16],1.03,P,'b89a78',s<0);
let TM=X('float v=D.r+w.y;vec2 q=vec2(w.x*18.,v*44.);q.x+=.5*mod(floor(q.y),2.);vec2 s=fract(q)-vec2(.5,.1);float d=length(s*vec2(1.,.8)),fd=Sm(.9,.35,max(fwidth(w.x*18.),fwidth(v*44.)));vec3 k=rb(v*1.5+.4,.1)*(.9+.2*hs(floor(q)+40.))*.6;D=k*(.55+.4*mix(.5,Sm(.75,.2,d),fd))*(1.-.5*fd*Sm(.5,.62,d));E=D*AM*1.2+k*.05+.35*rm;',{roughness:.5}),PL=X('E=D*(.12+.35*pow(1.-fa,2.));diffuseColor.a=.85;',{transparent:true,roughness:.35}),PC=['3f9a6a','7350b8','d9689a','2a9aa6','e0a83c'],UP=[1,.1,.1],
A1=[[0,.9,.06],[.05,.55,.42],[.18,.02,.6],[.3,-.5,.55]],A2=[[.3,-.5,.55],[.4,-.95,.5],[.7,-1.3,.62],[1.15,-1.38,.8]],a=j('tail',[0,.92,.12]);L(A1,v=>.18-.07*v,'000000',16,18,TM,UP);
let pl=(A,s,n0,m)=>{let K=new T.CatmullRomCurve3(A.map(v=>V3(...v)));for(let n=0;n<m;n++){let o=K.getPoint((n+.5)/m),t=K.getTangent((n+.5)/m).normalize(),u=V3(0,0,1).addScaledVector(t,-t.z).normalize(),R=s(n/m),q=[],G=new T.ConeGeometry(R*.55,R*1.5,7).scale(1,1,.16).applyMatrix4(new T.Matrix4().makeBasis(t,u,t.clone().cross(u)).setPosition(o.addScaledVector(u,R*1.4))),k=C(PC[(n+n0)%5]);for(let i=G.attributes.position.count;i--;)q.push(k.r,k.g,k.b);G.setAttribute('color',new T.Float32BufferAttribute(q,3));put(G,PL)}};pl(A1,v=>.18-.07*v,0,7);j('tail2',A2[0],a);L(A2,v=>.11-.09*v,'ffffff',14,26,TM,UP);pl(A2,v=>.11-.075*v,2,11);
j('head',[0,1.44,0],P,[.2,.1,0]);head(1.6,1.05,SN,HC);
for(let n=0;n<64;n++){let A=r(-2,2),H=r(.1,1.7),x=.108*sin(H)*sin(A),y=1.6+.15*cos(H),z=.12*sin(H)*cos(A)+.01,l=r(.16,.36),q=r(-.05,.07);L([[x,y,z],[x*1.2+.06+q*.4,y+.01+q*.3,z+l*.45],[x*1.1+.10+.5*l,y-.05+q,z+l*.8],[x+.12+.8*l,y-.10+q*1.8,z+l]],v=>.017*(1-v)+.002,HC,5,7,HR,[.1,1,.1])}},
2:_=>{let SN='7a4628',HC='140d0a',BL='3a78c2',P=j('spine',[0,.66,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,.05,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.74,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT,[0,1,0]);
for(let i of[-1,1]){let K=IK(V3(i*.17,1.01,0),i<0?V3(-.21,1.37,.02):V3(.28,1.32,.02),.19,.22,V3(i,-.3,.1),V3(0,0,-1)),A=j(LR('arm',i),[i*.17,1.01,0],P,K[0]);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A,K[1]);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.75,SN,SK,.8,1);
let G=j(LR('leg',i),[i*.08,.66,0],base,[i>0?.3:.1,0,i*.04]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G,[i>0?-.55:-.25,0,0]);L([[i*.08,.37,0],[i*.08,.24,.008],[i*.08,.04,.004]],v=>.043-.016*v,SN,10,5,SK);el([i*.08,.028,-.045],[.036,.028,.095],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),.016,-.138+.009*n],[.0085,.012,.015],SN,6,4,SK)}
j('head',[0,1.08,0],P,[.34,.05,0]);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[.06,1.12,.17],[.17,1.05,.26],[.27,1.03,.38],[.40,.98,.46]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR,[.1,1,.1]);el([.41,.975,.47],[.03,.022,.022],'a83a28',7,5,CT);
for(let n=0;n<26;n++){let s=n%2?1:-1,q=r(-.03,.04);L([[s*.07,1.28,-.055+.005*n],[s*.09+.04,1.25+q,.02+.006*n],[s*.08+.12,1.21+q*2,.10+.008*n]],v=>.007*(1-v)+.001,HC,4,4,HR,[.1,1,.1])}},
3:_=>{let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],
O=X('float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.96)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*AM*1.15+.5*rm;',{roughness:.5}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM;',{metalness:.55,roughness:.3}),
CB=X(`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.5,.1)*.13*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*AM+gl+.6*rm;`,{roughness:.32}),
MT=X('D*=.8+.25*vn(w*9.);E=D*AM;',{metalness:.5,roughness:.3}),b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),P=j('spine',[0,.74,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let K=i<0?[[.12,0,-.32],[.3,0,0]]:IK(V3(.3,1.24,0),V3(.39,1.1,-.27),.32,.295,V3(.2,-1,.1),V3(0,1,0)),A=j(LR('arm',i),[i*.3,1.24,0],P,K[0]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,K[1]);b([i*.3,.79,0],[.054,.16,.055],16,16);if(i>0)L([[.3,.69,0],[.3,.665,0]],.05,'ffb850',12,2,GM);else ring(-.3,.69,.06);hand(i,.3,.625,1,bc,O,.25,-1,i>0);
let G=j(LR('leg',i),[i*.12,.72,0],base,[i>0?.05:.16,0,i*.03]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G,[i>0?-.2:-.4,0,0]);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('e4dcd8')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.09,1.2,.17],1.03,P,'a89a84',s>0);
j('head',[0,1.27,0],P,[.12,-.05,0]);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.213,1.53+b*.167,-.207-.025*(1-a*a)*(1-b*b)],X(`vec2 u=(w-.5)*vec2(2.5,1.96);vec3 k=mix(vec3(.46,.30,.26),vec3(.10,.08,.16),Sm(.4,1.3,length(u)));
float F=length(u/vec2(.72,.9));if(F<1.){float t=u.y*.72+.1*u.x*u.x+.55,b=fract(t*4.);k=bs(t,.94)*(1.35-.6*F*F)*(.86+.26*vn(vec2(u.x*9.+30.,u.y*70.+90.)));k*=1.-.5*Sm(.07,.015,min(b,1.-b));
k*=1.-.4*Sm(.05,.0,abs(abs(u.x)-.075+.05*u.y))*Sm(.2,.0,abs(u.y+.04));
vec2 U=vec2(abs(u.x)-.3,u.y-.2);float y=length(U/vec2(.19,.18));k*=1.-.65*Sm(1.3,1.02,y);if(y<1.){k=vec3(.95,.92,.88);float z=length(U-vec2(0.,.02));if(z<.105)k=mix(vec3(.02,.5,.42),vec3(.01,.14,.16),Sm(.05,.105,z));if(z<.05)k=vec3(.004);if(length(U-vec2(.035,.06))<.026)k=vec3(1.5,.6,.55);}
k*=1.-.7*Sm(.035,.015,abs(u.y-.52+.9*U.x*U.x))*Sm(.2,.16,abs(U.x));k*=1.-.88*Sm(1.1,.9,length((u-vec2(0.,-.45))/vec2(.085,.06)));}
D=vec3(.01);E=k*.75*(1.-.25*dot(w-.5,w-.5));`,{roughness:.1}));
let li=new T.PointLight('#ffb8a0',.8,2.6,2);li.position.set(0,.2,-.45);cur.o.add(li);
L([...Array(33)].map((_,n)=>[.221*f4(sin(n*N/32)),1.53+.175*f4(cos(n*N/32)),-.205]),.01,'e0a848',8,64,GM,[.1,.1,1]);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([-.262,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,MT)}},
4:_=>{j('spine',[0,.66,0]);let kp=(a,b,o=0)=>[.43*a,.68+.6*b,.205+.05*b+o];
S(14,14,(u,v)=>[...kp(u-v,u+v-1,.03*sin(u*PI)*sin(v*PI)),[.42,.0156,.0108]],X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y));D*=(1.-.45*ed)*(.8+.35*vn(w*30.))*(1.-.35*Sm(.024,.008,a));E=D*AM*1.5+.2*rm;',{roughness:.85}));
L([kp(0,-1.03),kp(0,0,.035),kp(0,1.03)],.012,'8a7456',7,6,SK,[1,0,0]);L([kp(-1.03,0),kp(0,0,.035),kp(1.03,0)],.012,'8a7456',7,6,SK,[0,1,0]);
for(let s of[-1,1])L([[s*.09,.92,.2],[s*.12,1.05,.06],[s*.11,.98,-.11],[-s*.02,.78,-.15],[-s*.16,.70,-.02],[-s*.08,.66,.2]],.010,'d8c8a8',6,24,CT);
let RB=X('D*=.55+.2*vn(w*vec2(5.,30.));E=D*AM*1.2+.3*rm;',{roughness:.9},'transformed+=vec3(.10*sin(e*3.1-uv.y*8.),.08*sin(e*2.4-uv.y*6.),.05*sin(e*2.-uv.y*7.))*uv.y;');
for(let s of[-1,0,1])S(1,30,(u,v)=>[s*.03+(.40+.14*s)*v,.08-(.16+.10*s)*v-.35*v*v+(u-.5)*.055*(1-.3*v),.21+(.62-.12*s)*v+.03*sin(v*9+s),[.66,.67,.72]],RB)}
})[p.part||1]();
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.receiveShadow=!m.transparent;q.o.add(o)}
let tx=p.part==3?.4925:p.part==1?-.5075:0;
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t;I0.position.y=.05*sin(t*.9)+.015*sin(t*1.7);g.updateWorldMatrix(true,false);tp.value.set(tx,1.18+I0.position.y,-.39).applyMatrix4(g.matrixWorld);for(let[q,s,i]of FL)q.W.rotation.z=s*(i?.02:.07)*sin(t*.9+2.4)};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}