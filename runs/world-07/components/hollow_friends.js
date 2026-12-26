// the three friends standing on the moss, jointed, facing -Z, rimmed green-white from the front and soft gold from above; params: part 1 Wend, ochre coat, right hand held out to a hand at local (0.45,0.87,-0.27), folded floor-length rainbow wings, tail resting on the ground curling to -X +Z; 2 Tamsin, bare feet, reel wound with rose thread held at her hip at local (0,0.74,-0.28) + light; 3 statue man, walnut television head + light, folded rainbow wings, right arm reaching forward to about (0.47,1.4,-0.72) with clear index fingertip, left hand held out at (-0.45,0.84,-0.33); optional pose
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},r=c.range,SM=p.part==3,V3=(...a)=>new T.Vector3(...a),base={o:g,A:[0,0,0],m:new Map},js=[base],cur=base;
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.24,.29,.36);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.78,.11,.055),vec3(.04,.38,.16),vec3(.02,.38,.45),vec3(.2,.08,.58));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.88,.38,.03),vec3(.03,.42,.14),vec3(.02,.40,.52),vec3(.22,.07,.70));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(.7,1.,t-float(i)));}
`,
X=(f='',o,m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'hfr1'+f;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=o,q={o,A:a,m:new Map};o.userData.joint=n;if(R){W=new T.Group;W.rotation.set(...R);W.add(o)}W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
FA='float fa=abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(.45,1.,.70)*pow(1.-fa,1.4)*Sm(-.25,.6,wn.z)+vec3(1.,.66,.28)*.5*pow(1.-fa,1.5)*Sm(.1,.8,wn.y);',
SK=X(FA+'D*=.92+.12*vn(w*9.+40.);E=D*AM+.5*rm;',{roughness:.55}),
LT=X(FA+'D*=.55+.65*fb(w*vec2(14.,18.)+30.);E=D*AM+.25*rm;',{roughness:.6}),
HR=X(FA+'D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.45*rm;',{roughness:.45}),
CT=X(FA+'D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.82+.18*cos(w.x*56.5));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.4*rm;',{roughness:.92}),
M=X(FA+`vec3 v=D;float a=abs(w.x-.5),bb=abs(fract(w.y*40.-a*11.)-.5),fd=Sm(.6,.2,fwidth(w.y*40.)),tp=Sm(.90,.95,w.y);${SM?'D=mix(vec3(.64,.60,.53),rb(clamp((w.y-.26)*1.5+v.x*.05,0.,.95)),Sm(.2,.28,w.y));':'D=mix(vec3(.62,.56,.52),rb(w.y*1.12+v.x*.25+v.y*.3),Sm(.05,.14,w.y));'}
D=mix(D,vec3(.68,.74,.82),tp);D*=1.-.32*fd*Sm(.2,.45,bb);D*=1.-.62*Sm(.36,.5,a);D*=.62+.38*Sm(0.,.3,w.y);if(a<.02)D=mix(D,vec3(.82,.75,.6),.6);E=D*AM*(1.+.8*tp)+(D*.7+.06)*.9*rm;`,{roughness:.55}),
hand=(i,x,y,k,q,m,cl)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),t=cl&&!n;L([[i*x,y-.035*k,z*k],[i*(x-.002),y-(t?.07:.085)*k,z*1.12*k],[i*(x-(t?.003:.015)),y-(t?.1:.133-l)*k,z*1.2*k]],v=>(.0118-.004*v**3)*k,q,7,4,m);
if(t)el([i*(x-.005),y-.118*k,z*1.22*k],[.0125,.03,.0125],'ffffff',12,10,X(FA+'D=vec3(.75,.85,.95);E=vec3(.7,1.,.86)*(.25+1.4*pow(1.-fa,2.));diffuseColor.a=.25+.7*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}))}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.012),y-.03*k,-.075*k],[i*(x-.018),y-.075*k,-.095*k]],v=>(.014-.004*v)*k,q,7,5,m)},
WG=(s,O,k,P,BO)=>{let q=j(LR('wing',s),O,P),t=j(LR('tip',s),[O[0]+s*.2*k,O[1]+.08,O[2]+.05],q),nf=14,V=(x,y,z)=>[O[0]+s*x*k,O[1]+y*k,O[2]+z*k];
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,F=s*(-.03+.17*d+.012*sin(n*4+y)),l=k*([1.24-.26*d,.8-.16*d,.44-.08*d][y]+.02*sin(n*5)),W=k*[.115,.11,.1][y],X0=s*k*(.02+.31*d),Y0=k*(.14*sin(PI*min(1,d*1.1))-.08*d);cur=d>.5?t:q;
S(2,8,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[O[0]+X0+x*cos(F)+Q*sin(F),O[1]+Y0+x*sin(F)-Q*cos(F),O[2]+.05-.1*d*d+y*.03+n*.004+k*.13*sin(v*2.3)+.014*(1-abs(2*u-1)),[d,y/2,0]]},M)}
cur=q;L([V(0,-.02,.04),V(.08,.12,.09),V(.18,.16,.1)],.036*k,BO,10,8,SK);cur=t;L([V(.18,.16,.1),V(.3,.09,.07),V(.35,-.1,.02),V(.36,-.4,.02)],v=>(.036-.022*v)*k,BO,10,12,SK);cur=P},
lat=(pr,i,n,q,m,bk=0,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A)+bk*b**1.4,C(q)]},m),
head=(y,s,skin,hair)=>{let F=X(FA+`vec3 d=vec3(sin(w.y*PI)*sin(w.x*6.28318),cos(w.y*PI),sin(w.y*PI)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.2,.76,.7),.4*Sm(.26,0.,length(vec2(abs(q.x)-.5,q.y+.24))));float y=length(U*vec2(5.6,7.));D*=1.-.65*Sm(1.35,1.05,y);if(y<1.){D=vec3(.8,.81,.84);vec2 u=U-vec2(0.,.01);if(length(u)<.085)D=vec3(.1,.045,.015);if(length(u)<.045)D=vec3(.008);if(length(u-vec2(.03,.035))<.024)D=vec3(.8,1.2,1.);if(U.y>.115)D=sk*.75;}
if(abs(U.y-.27+.5*U.x*U.x+.14*(abs(q.x)-.37))<.026&&abs(U.x)<.18)D=sk*.16;float m=q.y+.44-.1*q.x*q.x,W=Sm(.25,.18,abs(q.x));D=mix(D,sk*vec3(.85,.42,.4),Sm(.075,.05,abs(m))*W);D=mix(D,sk*.2,Sm(.02,.007,abs(m))*W);}
E=D*AM+.45*rm;`.replaceAll('PI','3.14159'),{roughness:.5});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)};
({1:_=>{let OC='cf7d1c',SN='dcb498',HC='24140d',P=j('spine',[0,.86,0]);
lat([[.36,.29],[.62,.255],[.88,.205],[1.08,.2],[1.28,.215],[1.4,.13],[1.46,.075]],48,20,OC,CT,.03,.12);
L([[-.19,.93,.02],[0,.92,-.165],[.19,.93,.02]],.016,'5a3416',6,12,LT);for(let n=0;n<4;n++)L([[-.04,1.32-.1*n,-.155],[.04,1.32-.1*n,-.155]],.011,'e0c89a',6,2,SK);
el([0,1.43,.09],[.17,.07,.11],OC,18,10,CT);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.235,1.34,0],P,i>0?[.42,0,.42]:[.08,0,-.12]);el([i*.23,1.335,0],[.075,.075,.075],OC,12,8,CT);L([[i*.235,1.35,0],[i*.24,1.2,0],[i*.24,1.06,0]],v=>.068-.008*v,OC,12,6,CT);j(LR('fore',i),[i*.24,1.08,0],A,[i>0?.1:.25,0,0]);el([i*.24,1.08,0],[.06,.06,.06],OC,10,7,CT);L([[i*.24,.84,0],[i*.24,.96,.004],[i*.24,1.1,0]],v=>.072-.014*v,OC,12,6,CT);hand(i,.24,.8,1,SN,SK);
let G=j(LR('leg',i),[i*.1,.86,0]);L([[i*.1,.88,0],[i*.1,.66,0],[i*.1,.44,0]],v=>.088-.02*v,'4a3a34',12,5,LT);j(LR('shin',i),[i*.1,.46,0],G);L([[i*.1,.48,0],[i*.1,.3,.006]],.064,'4a3a34',12,3,LT);L([[i*.1,.34,.006],[i*.1,.2,.01],[i*.1,.06,0]],v=>.076-.012*v,'6b3f20',12,5,LT);el([i*.1,.06,-.055],[.062,.058,.15],'74451f',14,8,LT,f);el([i*.1,.018,-.055],[.066,.018,.155],'2a1810',14,4,LT,f);for(let n=0;n<4;n++)L([[i*.1-.035,.13+.045*n,-.072],[i*.1+.035,.15+.045*n,-.072]],.005,'d8c090',4,1,SK)}
for(let s of[-1,1])WG(s,[s*.07,1.3,.16],1.07,P,'d8c0a0');
let TM=X(FA+'float v=D.r+w.y;vec2 q=vec2(w.x*12.,v*22.);q.x+=.5*mod(floor(q.y),2.);vec2 s=fract(q)-vec2(.5,.1);float d=length(s*vec2(1.,.8));vec3 k=rb(v*1.5+.4);D=k*(.5+.75*Sm(.75,.2,d))*(1.-.55*Sm(.5,.62,d));E=k*(.24+.08*sin(e*1.2-v*7.))*(1.-.6*Sm(.45,.62,d))+.3*rm;',{roughness:.35}),PL=X(FA+'E=D*(.3+.5*pow(1.-fa,2.));diffuseColor.a=.85;',{transparent:true,roughness:.25}),PC=['3f9a6a','7350b8','d9689a','2a9aa6','e0a83c'],UP=[0,1,.05],
a=j('tail',[0,.92,.12]),A1=[[0,.9,.06],[-.05,.6,.5],[-.22,.24,.82],[-.6,.13,1.05]],A2=[[-.6,.13,1.05],[-1.1,.11,1.15],[-1.55,.09,.88],[-1.72,.08,.42],[-1.45,.07,.12]];L(A1,v=>.18-.07*v,'000000',16,18,TM,UP);
let pl=(A,s,n0,m)=>{let K=new T.CatmullRomCurve3(A.map(v=>V3(...v)));for(let n=0;n<m;n++){let o=K.getPoint((n+.5)/m),t=K.getTangent((n+.5)/m).normalize(),u=V3(0,1,0).addScaledVector(t,-t.y).normalize(),R=s(n/m),q=[],G=new T.ConeGeometry(R*.55,R*1.5,7).scale(1,1,.16).applyMatrix4(new T.Matrix4().makeBasis(t,u,t.clone().cross(u)).setPosition(o.addScaledVector(u,R*1.4))),k=C(PC[(n+n0)%5]);for(let i=G.attributes.position.count;i--;)q.push(k.r,k.g,k.b);G.setAttribute('color',new T.Float32BufferAttribute(q,3));put(G,PL)}};pl(A1,v=>.18-.07*v,0,7);j('tail2',A2[0],a);L(A2,v=>.11-.09*v,'ffffff',14,26,TM,UP);pl(A2,v=>.11-.075*v,2,11);
j('head',[0,1.44,0],P,[.04,-.4,0]);head(1.6,1.05,SN,HC);
for(let n=0;n<44;n++){let A=r(-1.9,1.9),H=r(.25,1.7),x=.108*sin(H)*sin(A),y=1.6+.15*cos(H),z=.12*sin(H)*cos(A)+.01,l=r(.12,.24);L([[x,y,z],[x*1.25,y-l*.4,z+.03],[x*1.35+r(-.05,.05),y-l,z+r(.02,.07)]],v=>.018*(1-v)+.002,HC,5,5,HR)}},
2:_=>{let SN='7a4628',HC='140d0a',BL='3a78c2',P=j('spine',[0,.66,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,0,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.8,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT);
let AW='e6c696',ry=.74,rz=-.28,
SP=X('float R=length(w-.5)*2.,a=atan(w.y-.5,w.x-.5)/6.28318,s=abs(fract(R*5.6-a)-.5),gv=mix(.45,Sm(.30,.19,s),Sm(1.5,.7,fwidth(R)*5.6));if(R>1.)discard;D=mix(vec3(.74,.53,.29),vec3(.06,.025,.01),gv*step(.23,R)*step(R,.93));E=D*AM+vec3(1.,.17,.29)*(.12*R*R+.9*Sm(.2,.12,R));',{roughness:.45}),
TH=X('float s=abs(fract(w.y*17.+w.x)-.5)*2.;D=vec3(.85,.2,.28)*(.5+.5*s);E=vec3(1.,.15,.27)*(.45+1.4*s);',{roughness:.5});
L([[-.14,ry,rz],[0,ry,rz],[.14,ry,rz]],v=>.078+.008*sin(v*PI),'ffffff',20,10,TH,[0,1,0]);
for(let x of[-.15,.15]){L([[x-.009,ry,rz],[x+.009,ry,rz]],.1,AW,28,1,SK,[0,1,0]);for(let s of[-1,1])S(1,1,(u,v)=>[x+s*.0105,ry+(v-.5)*.2,rz+(u-.5)*.2],SP);L([...Array(25)].map((_,n)=>[x,ry+.1*sin(n*N/24),rz+.1*cos(n*N/24)]),.0095,AW,6,28,SK)}
let li=new T.PointLight('#ff5a78',1.5,3,2);li.position.set(0,ry+.2-.66,rz-.08);P.o.add(li);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.17,1.01,0],P,[.3,0,i*.06]);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A,[.75,0,-i*.12]);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.75,SN,SK);
let G=j(LR('leg',i),[i*.08,.66,0],base,[0,0,i*.05]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.008],[i*.08,.04,.004]],v=>.043-.016*v,SN,10,5,SK);el([i*.08,.028,-.045],[.036,.028,.095],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),.016,-.138+.009*n],[.0085,.012,.015],SN,6,4,SK)}
j('head',[0,1.08,0],P,[.06,.3,0]);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[-.03,1.08,.14],[-.05,.92,.17],[-.04,.74,.18],[-.06,.58,.2]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.06,.56,.2],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<16;n++){let s=n%2?1:-1;L([[s*.07,1.28,-.055],[s*.1,1.22,-.04],[s*(.1+.004*n),1.13-.008*n,-.02+.006*n]],v=>.007*(1-v)+.001,HC,4,4,HR)}},
3:_=>{let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],
O=X(FA+'float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.96)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*AM+.45*rm;',{roughness:.5}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM;',{metalness:.55,roughness:.3}),
CB=X(FA+`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.5,.1)*.7*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*AM+gl+.45*rm;`,{roughness:.32}),
MT=X('D*=.8+.25*vn(w*9.);E=D*AM;',{metalness:.5,roughness:.3}),b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),P=j('spine',[0,.74,0],base,[-.14,0,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.24,0],P,i>0?[1.75,0,.25]:[0,0,-.37]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,[i>0?.35:1.45,0,0]);b([i*.3,.79,0],[.054,.16,.055]);L([[i*.3,.69,0],[i*.3,.665,0]],.05,'ffb850',12,2,GM);hand(i,.3,.625,1,bc,O,i>0);
let G=j(LR('leg',i),[i*.12,.72,0],base,[.03-.06*i,0,i*.03]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('e4dcd8')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.07,1.2,.17],1.02,P,'c8b8a0');
j('head',[0,1.27,0],P,[.1,0,0]);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.213,1.53+b*.167,-.207-.025*(1-a*a)*(1-b*b)],X(`vec2 u=(w-.5)*vec2(2.5,1.96);vec3 k=mix(vec3(.45,.36,.30),vec3(.08,.07,.14),Sm(.4,1.3,length(u)));
float F=length(u/vec2(.72,.9));if(F<1.){float t=u.y*.72+.1*u.x*u.x+.55,b=fract(t*4.);k=bs(t,.94)*(1.3-.6*F*F)*(.86+.26*vn(vec2(u.x*9.+30.,u.y*70.+90.)));k*=1.-.5*Sm(.07,.015,min(b,1.-b));
k*=1.-.4*Sm(.05,.0,abs(abs(u.x)-.075+.05*u.y))*Sm(.2,.0,abs(u.y+.04));
vec2 U=vec2(abs(u.x)-.3,u.y-.22);float y=length(U/vec2(.18,.13));k*=1.-.65*Sm(1.3,1.02,y);if(y<1.){k=vec3(.95,.93,.88);float z=length(U-vec2(0.,.01));if(z<.1)k=mix(vec3(.02,.5,.42),vec3(.01,.14,.16),Sm(.05,.1,z));if(z<.048)k=vec3(.004);if(length(U-vec2(.035,.045))<.024)k=vec3(1.1,1.6,1.3);}
k*=1.-.7*Sm(.035,.015,abs(u.y-.46+.9*U.x*U.x))*Sm(.2,.16,abs(U.x));k*=1.-.85*Sm(.03,.012,abs(u.y+.42-.25*u.x*u.x))*Sm(.22,.18,abs(u.x));}
D=vec3(.01);E=k*1.15*(1.-.25*dot(w-.5,w-.5));`,{roughness:.08}));
let li=new T.PointLight('#ffb0a0',1.6,3.5,2);li.position.set(0,.26,-.45);cur.o.add(li);
L([...Array(33)].map((_,n)=>[.221*f4(sin(n*N/32)),1.53+.175*f4(cos(n*N/32)),-.205]),.01,'e0a848',8,64,GM,[.1,.1,1]);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([-.262,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,MT)}}})[p.part||1]();
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.receiveShadow=true;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}