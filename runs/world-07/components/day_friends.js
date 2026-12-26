// people of the remembered afternoon, jointed, facing -Z, cool-shaded and thinly rimmed by a low southwest sun; folded wings run once from coral at the shoulder to violet at the hem, silver only on the longest tips; params: part 1 Wend (right hand held slack at about local (0.45,0.86,-0.24), head bowed to the hands, folded wings slim on the hand side, tail resting to -X +Z), 2 Tamsin braced with rose-wound reel at local (0,0.74,-0.28) + light, 3 statue man (left hand gripping at (-0.44,0.84,-0.26), television head tilted down + light, folded wings), 4 plain pale cream hooded figure; ghost 1 (parts 1 and 4) makes a gold-edged film figure without wings or tail, with a contact shadow, that walks 4 m along -Z to its origin and flickers back every 7 s; hold -1 or 1 chooses the held-hand side; optional pose
export function build(T,p,c){let g=new T.Group,I0=new T.Group,{sin,cos,max,min,abs,PI,sign,sqrt}=Math,N=2*PI,e={value:0},r=c.range,SM=p.part==3,GH=p.ghost,HS=p.hold||1,LG=[],AN=[],V3=(...a)=>new T.Vector3(...a),base={o:I0,A:[0,0,0],m:new Map},js=[base],cur=base;g.add(I0);
let C=a=>new T.Color('#'+a),B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.20,.21,.27);
vec3 bs(float t,float s){vec3 K[4]=vec3[4](vec3(.78,.13,.07),vec3(.04,.38,.16),vec3(.02,.38,.45),vec3(.2,.08,.58));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(s,1.,t-float(i)));}
vec3 rb(float t){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.88,.38,.03),vec3(.03,.42,.14),vec3(.02,.40,.52),vec3(.22,.07,.70));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(.6,1.,t-float(i)));}
`,
GF=`float ga=max(0.,1.-abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition)))),gk=fract(e/7.);D=mix(D,vec3(.95,.70,.40),.10);E=D*.20+vec3(1.,.456,.089)*(1.5*pow(ga,2.4)+.3*step(.93,vn(lp.xy*42.+vec2(60.,60.-e*.7))));diffuseColor.a=(.84+.16*ga)*Sm(0.,.03,gk)*Sm(1.,.985,gk)*(1.-.75*Sm(.90,.95,gk)*step(.45,fract(e*9.)));`,
X=(f='',o,m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o,...(GH?{transparent:true}:{})}))=>{if(GH)f+=GF;m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'dfr3'+f;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=new T.Group,q={o,W,A:a,m:new Map};o.userData.joint=n;if(R)W.rotation.set(...R);W.add(o);W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m,f=v=>v)=>S(i,n,(u,v)=>{let q=v*PI,X=a+x*f(sin(q))*f(sin(u*N)),Y=b+y*f(cos(q));return[X,Y,d+z*f(sin(q))*f(cos(u*N)),k.call?k(X,Y):C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,q.call?q(o.x,o.y):C(q)]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),f=x=>sign(x)*abs(x)**.6,
FA=`float fa=min(1.,abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition)))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 rm=vec3(1.,.515,.162)*(.6*pow(1.-fa,1.8)*Sm(-.2,.7,dot(wn,vec3(-.461,.2505,.852)))+1.5*pow(1.-fa,4.)*Sm(-.1,.5,dot(wn,vec3(-.88,.2,.43))))${p.part==2?'+vec3(.22,.60,.56)*.6*pow(1.-fa,1.5)*Sm(.1,.8,-wn.z)':''};`,
SK=X(FA+'D*=.92+.12*vn(w*9.+40.);E=D*AM+.8*rm;',{roughness:.55}),
LT=X(FA+'D*=.55+.65*fb(w*vec2(14.,18.)+30.);E=D*AM+.3*rm;',{roughness:.6}),
HR=X(FA+'D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*AM+.7*rm;',{roughness:.45}),
CT=X(FA+'D*=(.6+.65*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.82+.18*cos(w.x*56.5));if(w.y<.04*vn(vec2(w.x*110.,3.)))discard;E=D*AM+.6*rm;',{roughness:.92}),
M=X(FA+`vec3 v=D;float a=abs(w.x-.5),L=w.y*(v.y<.25?1.:v.y<.75?.65:.36),bb=abs(fract(w.y*90.-a*14.)-.5),fd=Sm(.6,.2,fwidth(w.y*90.)),tp=Sm(.90,.95,w.y)*step(v.y,.25),ov=v.y<.25?.64:v.y<.75?.54:.02;
if(a>.31&&abs(fract(w.y*5.+v.x*7.-a*.9)-.5)<.02)discard;
D=mix(vec3(.50,.46,.42),rb(clamp(${SM?'(L-.24)*1.42':'(L-.08)*1.05'}+v.x*.03,0.,.93)),${SM?'Sm(.18,.26,L)':'Sm(.03,.10,L)'});
D=mix(D,vec3(.46,.52,.60),tp);D*=1.-.2*fd*Sm(.2,.45,bb);D*=1.-.5*Sm(.38,.5,a);D*=1.-.5*Sm(ov+.15,ov,w.y);if(a<.009)D=mix(D,vec3(.72,.64,.50),.6*nr);E=D*AM*.45+(D*.7+.05)*1.1*Sm(.55,.4,fa)*rm;`,{roughness:.6}),
hand=(i,x,y,k,q,m,G=0,d=-1,cl)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4),t=cl&&!n,o=(a,b,s)=>[i*(x+d*a),y-b*k,z*s*k];L(t?[o(0,.035,1),o(.003,.07,1.1),o(.006,.1,1.18)]:[o(0,.035,1),o(.004+.01*G,.085,1.1),o(.015+.04*G,.133-l-.03*G,1.18),o(.02+.045*G,.136-l-.08*G,1.18)],v=>(.0118-.004*v**3)*k,q,7,6,m);
if(t)el(o(.008,.118,1.22),[.0125,.03,.0125],'ffffff',12,10,X(FA+'D=vec3(.75,.85,.95);E=vec3(1.,.8,.5)*(.2+1.2*pow(1.-fa,2.));diffuseColor.a=.25+.7*pow(1.-fa,1.5);',{transparent:true,depthWrite:false,roughness:.05}))}
L([[i*(x+d*.005),y+.02*k,-.035*k],[i*(x+d*.014),y-.03*k,-.072*k],[i*(x+d*(.02+.03*G)),y-.075*k,-.088*k]],v=>(.014-.004*v)*k,q,7,5,m)},
WG=(s,O,k,P,BO,sp)=>{let q=j(LR('wing',s),O,P),t=j(LR('tip',s),[O[0]+s*.15*k,O[1]+.08,O[2]+.05],q),nf=14,xs=.6+.4*sp,V=(x,y,z)=>[O[0]+s*x*k*xs,O[1]+y*k,O[2]+z*k];
for(let y=0;y<3;y++)for(let n=0;n<nf;n++){let d=(n+.5)/nf,F=s*(-.045+(.05+.24*sp)*d+.012*sin(n*4+y)),l=.92*k*([1.24-.26*d,.8-.16*d,.44-.08*d][y]+.02*sin(n*5)),W=k*[.115,.11,.1][y],X0=s*k*(.02+(.19+.15*sp)*d),Y0=k*(.14*sin(PI*min(1,d*1.1))-.08*d);cur=d>.5?t:q;
S(2,8,(u,v)=>{let x=(u-.5)*W*min(1,.5+2*v)*sqrt(max(.002,1-max(0,(v-.74)/.26)**2)),Q=l*v;return[O[0]+X0+x*cos(F)+Q*sin(F),O[1]+Y0+x*sin(F)-Q*cos(F),O[2]+.05-.1*d*d+y*.03+n*.004+k*.13*sin(v*2.3)+.014*(1-abs(2*u-1)),[d,y/2,0]]},M)}
cur=q;L([V(0,-.02,.04),V(.08,.12,.09),V(.18,.16,.1)],.036*k,BO,10,8,SK);cur=t;L([V(.18,.16,.1),V(.3,.09,.07),V(.35,-.1,.02),V(.36,-.4,.02)],v=>(.036-.022*v)*k,BO,10,12,SK);cur=P},
lat=(pr,i,n,q,m,bk=0,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A)+bk*b**1.4,C(q)]},m),
head=(y,s,skin,hair)=>{let F=X(FA+`vec3 d=vec3(sin(w.y*PI)*sin(w.x*6.28318),cos(w.y*PI),sin(w.y*PI)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.2,.76,.7),.3*Sm(.26,0.,length(vec2(abs(q.x)-.5,q.y+.24))));float y=length(U*vec2(5.6,6.3));D*=1.-.65*Sm(1.35,1.05,y);if(y<1.){D=vec3(.8,.79,.78);vec2 u=U-vec2(0.,-.02);if(length(u)<.085)D=vec3(.1,.045,.015);if(length(u)<.045)D=vec3(.008);if(length(u-vec2(.03,.035))<.024)D=vec3(1.1,.9,.6);if(U.y>.125)D=sk*.75;}
if(abs(U.y-.29+.5*U.x*U.x+.22*(abs(q.x)-.37))<.026&&abs(U.x)<.18)D=sk*.16;float o=length((q-vec2(0.,-.43))*vec2(7.5,12.));D=mix(D,sk*vec3(.85,.42,.4),Sm(1.1,.9,o));D=mix(D,vec3(.10,.02,.02),Sm(.62,.5,o));}
E=D*AM+.6*rm;`.replaceAll('PI','3.14159'),{roughness:.5});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)},HD,HA;
({1:_=>{let OC=GH?'dc8f2c':'cf7d1c',SN='dcb498',HC='24140d',P=j('spine',[0,.86,0]);
lat([[.36,.29],[.62,.255],[.88,.205],[1.08,.2],[1.28,.215],[1.4,.13],[1.46,.075]],48,20,OC,CT,.03,.12);
L([[-.19,.93,.02],[0,.92,-.165],[.19,.93,.02]],.016,'5a3416',6,12,LT);for(let n=0;n<4;n++)L([[-.04,1.32-.1*n,-.155],[.04,1.32-.1*n,-.155]],.011,'e0c89a',6,2,SK);
el([0,1.43,.09],[.17,.07,.11],OC,18,10,CT);
for(let i of[-1,1]){let H=i==HS,A=j(LR('arm',i),[i*.235,1.34,0],P,H?[.42,0,i*.36]:[.08,0,i*.12]);if(H)HA=A;el([i*.23,1.335,0],[.075,.075,.075],OC,12,8,CT);L([[i*.235,1.35,0],[i*.24,1.2,0],[i*.24,1.06,0]],v=>.068-.008*v,OC,12,6,CT);j(LR('fore',i),[i*.24,1.08,0],A,[H?.1:.25,0,0]);el([i*.24,1.08,0],[.06,.06,.06],OC,10,7,CT);L([[i*.24,.84,0],[i*.24,.96,.004],[i*.24,1.1,0]],v=>.072-.014*v,OC,12,6,CT);hand(i,.24,.8,1,SN,SK,H?.3:0,H?1:-1);
let G=j(LR('leg',i),[i*.1,.86,0]);L([[i*.1,.88,0],[i*.1,.66,0],[i*.1,.44,0]],v=>.088-.02*v,'4a3a34',12,5,LT);let s=j(LR('shin',i),[i*.1,.46,0],G);LG.push([G,s,i]);L([[i*.1,.48,0],[i*.1,.3,.006]],.064,'4a3a34',12,3,LT);L([[i*.1,.34,.006],[i*.1,.2,.01],[i*.1,.06,0]],v=>.076-.012*v,'6b3f20',12,5,LT);el([i*.1,.06,-.055],[.062,.058,.15],'74451f',14,8,LT,f);el([i*.1,.018,-.055],[.066,.018,.155],'2a1810',14,4,LT,f);for(let n=0;n<4;n++)L([[i*.1-.035,.13+.045*n,-.072],[i*.1+.035,.15+.045*n,-.072]],.005,'d8c090',4,1,SK)}
if(!GH){for(let s of[-1,1])WG(s,[s*.09,1.3,.16],1.07,P,'b89a78',s==HS?0:1);
let TM=X(FA+'float v=D.r+w.y;vec2 q=vec2(w.x*12.,v*22.);q.x+=.5*mod(floor(q.y),2.);vec2 s=fract(q)-vec2(.5,.1);float d=length(s*vec2(1.,.8));vec3 k=rb(v*1.5+.4);D=k*(.5+.75*Sm(.75,.2,d))*(1.-.55*Sm(.5,.62,d));E=k*.16*(1.-.6*Sm(.45,.62,d))+.4*rm;',{roughness:.35}),PL=X(FA+'E=D*(.2+.4*pow(1.-fa,2.));diffuseColor.a=.85;',{transparent:true,roughness:.25}),PC=['3f9a6a','7350b8','d9689a','2a9aa6','e0a83c'],UP=[0,1,.05],
a=j('tail',[0,.92,.12]),A1=[[0,.9,.06],[-.05,.6,.5],[-.22,.24,.82],[-.6,.13,1.05]],A2=[[-.6,.13,1.05],[-1.05,.11,1.2],[-1.5,.09,1.02],[-1.85,.08,.6],[-2.05,.07,.15]];L(A1,v=>.18-.07*v,'000000',16,18,TM,UP);
let pl=(A,s,n0,m)=>{let K=new T.CatmullRomCurve3(A.map(v=>V3(...v)));for(let n=0;n<m;n++){let o=K.getPoint((n+.5)/m),t=K.getTangent((n+.5)/m).normalize(),u=V3(0,1,0).addScaledVector(t,-t.y).normalize(),R=s(n/m),q=[],G=new T.ConeGeometry(R*.55,R*1.5,7).scale(1,1,.16).applyMatrix4(new T.Matrix4().makeBasis(t,u,t.clone().cross(u)).setPosition(o.addScaledVector(u,R*1.4))),k=C(PC[(n+n0)%5]);for(let i=G.attributes.position.count;i--;)q.push(k.r,k.g,k.b);G.setAttribute('color',new T.Float32BufferAttribute(q,3));put(G,PL)}};pl(A1,v=>.18-.07*v,0,7);j('tail2',A2[0],a);L(A2,v=>.11-.09*v,'ffffff',14,26,TM,UP);pl(A2,v=>.11-.075*v,2,11)}
HD=j('head',[0,1.44,0],P,GH?[-.04,-.2,0]:[-.42,-.55*HS,0]);head(1.6,1.05,SN,HC);
for(let n=0;n<44;n++){let A=r(-1.9,1.9),H=r(.25,1.7),x=.108*sin(H)*sin(A),y=1.6+.15*cos(H),z=.12*sin(H)*cos(A)+.01,l=r(.12,.24);L([[x,y,z],[x*1.25,y-l*.4,z+.03],[x*1.35+r(-.05,.05),y-l,z+r(.02,.07)]],v=>.018*(1-v)+.002,HC,5,5,HR)}},
2:_=>{let SN='7a4628',HC='140d0a',BL='3a78c2',P=j('spine',[0,.66,0],base,[.05,0,0]);
lat([[.36,.22],[.56,.195],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,16,BL,CT,0,.14);L([[0,1.055,0],[0,1.075,0]],.08,'c4d2de',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.8,.136*cos(n*N/24)]),.018,'c09a64',7,40,CT);
let AW='d8b684',ry=.74,rz=-.28,
SP=X('float R=length(w-.5)*2.,a=atan(w.y-.5,w.x-.5)/6.28318,s=abs(fract(R*5.6-a)-.5),gv=mix(.45,Sm(.30,.19,s),Sm(1.5,.7,fwidth(R)*5.6));if(R>1.)discard;D=mix(vec3(.74,.53,.29),vec3(.06,.025,.01),gv*step(.23,R)*step(R,.93));E=D*AM+vec3(1.,.17,.29)*(.12*R*R+.6*Sm(.2,.12,R));',{roughness:.45}),
TH=X('float s=abs(fract(w.y*17.+w.x)-.5)*2.;D=vec3(.85,.2,.28)*(.5+.5*s);E=vec3(1.,.15,.27)*(.4+1.1*s);',{roughness:.5});
L([[-.14,ry,rz],[0,ry,rz],[.14,ry,rz]],v=>.078+.008*sin(v*PI),'ffffff',20,10,TH,[0,1,0]);
for(let x of[-.15,.15]){L([[x-.009,ry,rz],[x+.009,ry,rz]],.1,AW,28,1,SK,[0,1,0]);for(let s of[-1,1])S(1,1,(u,v)=>[x+s*.0105,ry+(v-.5)*.2,rz+(u-.5)*.2],SP);L([...Array(25)].map((_,n)=>[x,ry+.1*sin(n*N/24),rz+.1*cos(n*N/24)]),.0095,AW,6,28,SK)}
let li=new T.PointLight('#ff5a78',1.2,2.6,2);li.position.set(0,ry+.2-.66,rz-.08);P.o.add(li);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.17,1.01,0],P,[.3,0,i*.06]);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A,[.75,0,-i*.12]);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.75,SN,SK,.9);
let G=j(LR('leg',i),[i*.08,.66,0],base,[-.1*i,0,i*.14]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.008],[i*.08,.04,.004]],v=>.043-.016*v,SN,10,5,SK);el([i*.08,.028,-.045],[.036,.028,.095],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),.016,-.138+.009*n],[.0085,.012,.015],SN,6,4,SK)}
j('head',[0,1.08,0],P,[-.03,.05,0]);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[-.03,1.08,.14],[-.05,.92,.17],[-.04,.74,.18],[-.06,.58,.2]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.06,.56,.2],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<16;n++){let s=n%2?1:-1;L([[s*.07,1.28,-.055],[s*.1,1.22,-.04],[s*(.1+.004*n),1.13-.008*n,-.02+.006*n]],v=>.007*(1-v)+.001,HC,4,4,HR)}},
3:_=>{let bc=(x,y)=>[y*1.7+abs(x)*.2+4,-1,0],
O=X(FA+'float t=fract(D.r*4.),ed=min(t,1.-t),gr=vn(vec2(lp.x*70.+lp.z*55.+90.,lp.y*9.+40.)),rg=abs(fract(lp.y*24.+.7*vn(lp.xz*14.+30.))-.5);D=bs(D.r,.96)*(.74+.4*gr)*(.84+.32*rg)*(1.-.6*Sm(.07,.01,ed));E=D*AM+.75*rm;',{roughness:.5}),
GM=X('D*=.75+.35*vn(w*20.);E=D*AM;',{metalness:.55,roughness:.3}),
CB=X(FA+`float y=lp.y-.26,n=fb(vec2(lp.y*34.+2.5*vn(lp.xz*6.+20.)+40.,lp.x*4.+lp.z*4.+20.));vec2 a=vec2(abs(lp.x),abs(y));D*=.6+.8*n;D*=1.-.5*Sm(.012,.004,abs(abs(y)-.178));vec3 gl=vec3(0.);
if(lp.z>.185){float m=max(a.x-.205,a.y-.15);if(m<0.){D=vec3(.03,.012,.005)*(.7+.6*n);float v=y/.05;if(a.x<.155&&a.y<.125){float s=abs(fract(v+.5)-.5);D*=mix(.35,1.,Sm(.28,.31,s));gl=vec3(1.,.5,.1)*.45*Sm(.25,.2,s)*Sm(.155,.15,a.x);}if(length(a-vec2(.185,.13))<.011)D=vec3(.6,.36,.1);}else if(m<.01)D=vec3(.5,.27,.07);}
E=D*AM+gl+.8*rm;`,{roughness:.32}),
MT=X('D*=.8+.25*vn(w*9.);E=D*AM;',{metalness:.5,roughness:.3}),b=(a,s,i=16,n=12)=>el(a,s,bc,i,n,O,f),P=j('spine',[0,.74,0],base,[-.03,0,0]);
b([0,1.05,.02],[.225,.27,.145],28,20);b([0,.86,.02],[.19,.19,.13],24,14);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.3,1.24,0],P,i>0?[.05,0,.13]:[0,0,0]);el([i*.3,1.24,0],[.085,.085,.085],bc,14,9,O);b([i*.3,1.09,0],[.068,.2,.07]);j(LR('fore',i),[i*.3,.92,0],A,i>0?[.18,0,0]:[1.29,0,-.4]);b([i*.3,.79,0],[.054,.16,.055]);L([[i*.3,.69,0],[i*.3,.665,0]],.05,'ffb850',12,2,GM);hand(i,.3,.625,1,bc,O,i>0?.15:1,i>0?-1:1,i>0);
let G=j(LR('leg',i),[i*.12,.72,0]);b([i*.12,.56,0],[.092,.21,.1]);j(LR('shin',i),[i*.12,.38,0],G);b([i*.12,.22,0],[.08,.2,.085]);b([i*.12,.05,-.05],[.085,.05,.16])}
cur=P;S(48,3,(u,v)=>{let a=u*N,x=.25*f(sin(a));return[x,1.03-.8*x+(v-.5)*.13,.02-.172*f(cos(a)),C('e4dcd8')]},CT);el([0,1.03,-.162],[.045,.045,.016],'ffb850',14,7,GM);
L([[0,1.24,.01],[0,1.34,.01]],v=>.105-.02*v,bc,14,2,O);L([[0,1.255,.01],[0,1.275,.01]],.108,'ffb850',14,1,GM);
for(let s of[-1,1])WG(s,[s*.09,1.2,.17],1.02,P,'a89a84',s<0?0:.8);
j('head',[0,1.27,0],P,[-.36,0,0]);let sn=x=>abs(x)<1e-6?0:sign(x),f4=x=>sign(x)*abs(x)**.25;S(32,16,(u,v)=>{let H=v*PI,x=sin(H)*sin(u*N),y=cos(H),z=sin(H)*cos(u*N);return[sn(x)*.22+x*.04,1.53+sn(y)*.18+y*.04,sn(z)*.16+z*.04,C('8a5230')]},CB);
S(20,16,(u,v,a=2*u-1,b=2*v-1)=>[a*.213,1.53+b*.167,-.207-.025*(1-a*a)*(1-b*b)],X(`vec2 u=(w-.5)*vec2(2.5,1.96);vec3 k=mix(vec3(.50,.36,.24),vec3(.10,.07,.12),Sm(.4,1.3,length(u)));
float F=length(u/vec2(.72,.9));if(F<1.){float t=u.y*.72+.1*u.x*u.x+.55,b=fract(t*4.);k=bs(t,.94)*(1.3-.6*F*F)*(.86+.26*vn(vec2(u.x*9.+30.,u.y*70.+90.)));k*=1.-.5*Sm(.07,.015,min(b,1.-b));
k*=1.-.4*Sm(.05,.0,abs(abs(u.x)-.075+.05*u.y))*Sm(.2,.0,abs(u.y+.04));
vec2 U=vec2(abs(u.x)-.3,u.y-.2);float y=length(U/vec2(.18,.13));k*=1.-.65*Sm(1.3,1.02,y);if(y<1.){k=vec3(.95,.93,.88);float z=length(U-vec2(0.,-.03));if(z<.1)k=mix(vec3(.02,.5,.42),vec3(.01,.14,.16),Sm(.05,.1,z));if(z<.048)k=vec3(.004);if(length(U-vec2(.035,.01))<.024)k=vec3(1.5,1.2,.8);if(U.y>.06)k=vec3(.03,.25,.12);}
k*=1.-.7*Sm(.035,.015,abs(u.y-.46+.9*U.x*U.x+.25*U.x))*Sm(.2,.16,abs(U.x));k*=1.-.85*Sm(.03,.012,abs(u.y+.42+.35*u.x*u.x))*Sm(.2,.16,abs(u.x));}
D=vec3(.01);E=k*1.05*(1.-.25*dot(w-.5,w-.5));`,{roughness:.12}));
let li=new T.PointLight('#ffb890',1.5,3.2,2);li.position.set(0,.2,-.45);cur.o.add(li);
L([...Array(33)].map((_,n)=>[.221*f4(sin(n*N/32)),1.53+.175*f4(cos(n*N/32)),-.205]),.01,'e0a848',8,64,GM,[.1,.1,1]);
el([0,1.755,.03],[.085,.028,.055],'8a5a24',14,6,MT);
for(let s of[-1,1]){L([[s*.03,1.76,.03],[s*.15,1.96,.05],[s*.27,2.15,.07]],.011,'dfe6f0',8,5,MT);el([s*.27,2.15,.07],[.022,.022,.022],'f4f7ff',10,6,MT);let y=1.53+.08*s;el([.268,y,.02],[.028,.045,.045],'e8ae4c',16,6,MT);el([-.262,1.47+.045*s,0],[.008,.012,.1],'1c0e08',8,4,MT)}},
4:_=>{let Q='e6d3ae',K='f2e4c6',P=j('spine',[0,.84,0]);
lat([[.34,.28],[.6,.245],[.88,.21],[1.1,.21],[1.3,.215],[1.4,.14],[1.46,.09]],36,16,Q,CT,.02,.08);
for(let i of[-1,1]){let H=i==HS,A=j(LR('arm',i),[i*.235,1.34,0],P,H?[.42,0,i*.36]:[.06,0,i*.12]);if(H)HA=A;el([i*.23,1.33,0],[.08,.08,.08],Q,12,8,CT);L([[i*.235,1.35,0],[i*.24,1.2,0],[i*.24,1.06,0]],.07,Q,12,5,CT);j(LR('fore',i),[i*.24,1.08,0],A,[H?.1:.2,0,0]);L([[i*.24,.85,0],[i*.24,.96,0],[i*.24,1.1,0]],v=>.074-.01*v,Q,12,5,CT);el([i*.24,.785,0],[.036,.075,.055],K,12,9,SK);el([i*.235,.80,-.055],[.018,.04,.02],K,8,6,SK);
let G=j(LR('leg',i),[i*.11,.84,0]);L([[i*.11,.86,0],[i*.11,.6,0],[i*.11,.42,0]],.085,Q,12,4,CT);let s=j(LR('shin',i),[i*.11,.44,0],G);LG.push([G,s,i]);L([[i*.11,.47,0],[i*.11,.25,0],[i*.11,.05,0]],.076,Q,12,4,CT);el([i*.11,.05,-.045],[.075,.05,.14],K,14,7,SK,f)}
HD=j('head',[0,1.42,0],P,[0,-.15,0]);S(26,16,(u,v)=>{let a=u*N,R=.165*sqrt(max(0,1-v**1.7))*(1-.12*v)+.004;return[R*sin(a),1.38+.52*v,R*cos(a)*1.02+.09*v*v,C(Q)]},CT);
el([0,1.57,-.075],[.098,.125,.10],K,20,14,SK);L([...Array(25)].map((_,n)=>[.112*sin(n*N/24),1.57+.142*cos(n*N/24),-.105-.018*cos(n*N/24)]),.017,Q,8,40,CT,[.1,.1,1])}})[p.part||1]();
if(GH){let q=[],G=new T.CircleGeometry(.36,24).rotateX(-PI/2);for(let i=0;i<G.attributes.position.count;i++)q.push(.03,.03,.055,i?0:.6);G.setAttribute('color',new T.Float32BufferAttribute(q,4));let sm=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),so=new T.Mesh(G,sm);so.position.y=.03;so.renderOrder=1;g.add(so);
let hz=HA.W.rotation.z,hy=HD.W.rotation.y;AN.push(t=>{let k=(t/7)%1,z=4*max(0,1-k/.72),a=min(1,z*3),ph=z*4.2;so.position.z=z;sm.opacity=B(0,.03,k)*B(1,.94,k);I0.position.set(0,.02*a*abs(sin(ph)),z);for(let[l,s,i]of LG){let o=ph+(i>0?PI:0);l.W.rotation.x=.42*a*sin(o);s.W.rotation.x=-.55*a*max(0,cos(o))}HA.W.rotation.z=hz-HS*.05*B(.84,.95,k);if(p.part==1)HD.W.rotation.y=hy-.65*B(.42,.62,k)})}
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.receiveShadow=!GH;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t;for(let a of AN)a(t)};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}