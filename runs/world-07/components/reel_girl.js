// Tamsin Reel, 1.35 m, dripping wet and sun-rimmed, jointed, facing -Z: deep blue smock, long black braid, holding out her bare ash-wood reel with a dark five-turn spiral in both hands at about local (0,0.95,-0.36), upturned golden straw hat held outside her left elbow (brim centre at local (-0.4,0.89,-0.14)); optional pose
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign}=Math,N=2*PI,e={value:0},V3=(...a)=>new T.Vector3(...a),base={o:g,A:[0,0,0],m:new Map},js=[base],cur=base;
let C=a=>new T.Color('#'+a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
X=(f='',o,q='',m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'reelg1'+f+q;return m},
j=(n,a,P=base,R)=>{let o=new T.Group,W=o,q={o,A:a,m:new Map};o.userData.joint=n;if(R){W=new T.Group;W.rotation.set(...R);W.add(o)}W.position.set(...a.map((v,i)=>v-P.A[i]));P.o.add(W);js.push(q);return cur=q},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0;for(;i<P.count;i++){let[x,y,z,q=[1,1,1]]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
put=(G,m)=>{G.translate(...cur.A.map(v=>-v));cur.m.has(m)?cur.m.get(m).push(G):cur.m.set(m,[G])},S=(a,b,f,m)=>put(mk(a,b,f),m),
el=([a,b,d],[x,y,z],k,i=6,n=4,m)=>S(i,n,(u,v)=>{let q=v*PI;return[a+x*sin(q)*sin(u*N),b+y*cos(q),d+z*sin(q)*cos(u*N),C(k)]},m),
L=(a,R,q,i=6,n=2,m,ref=[1,.1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v))),k0=C(q);S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize(),k=R.call?R(v,u):R;o.addScaledVector(n,-cos(u*N)*k).addScaledVector(t.cross(n),sin(u*N)*k);return[o.x,o.y,o.z,k0]},m)},
LR=(n,i)=>n+(i<0?'L':'R'),
FA='float fa=abs(dot(vNormal/(length(vNormal)+1e-5),normalize(vViewPosition))),nr=Sm(12.,4.,length(vViewPosition));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;float rm=pow(1.-fa,1.5)*Sm(.05,.75,dot(wn,vec3(.883,.321,-.341)));',RM='vec3(1.,.63,.32)',
SK=X(FA+`D*=.92+.12*vn(w*9.+40.);E=D*.17+${RM}*.65*rm;`,{roughness:.38}),
HR=X(FA+`D*=.55+.8*vn(vec2(w.x*60.+20.,w.y*3.));E=D*.15+${RM}*.6*rm;`,{roughness:.25}),
CT=X(FA+`D*=(.62+.6*fb(w*vec2(34.,24.)+50.))*(1.+.22*nr*sin(w.x*380.)*sin(w.y*300.))*(.84+.16*cos(w.x*56.5));if(w.y<.07*vn(vec2(w.x*110.,3.)))discard;D*=.75+.25*Sm(0.,.5,w.y);E=D*.2+${RM}*.5*rm;`,{roughness:.55}),
hand=(i,x,y,k,q,m)=>{el([i*x,y,0],[.026*k,.058*k,.046*k],q,10,7,m);for(let n=4;n--;){let z=-.036+.024*n,l=.01*abs(n-1.4);L([[i*x,y-.035*k,z*k],[i*(x-.004),y-.085*k,z*1.12*k],[i*(x-.015),y-(.133-l)*k,z*1.2*k]],v=>(.0118-.004*v**3)*k,q,7,4,m)}
L([[i*(x-.005),y+.02*k,-.035*k],[i*(x-.015),y-.025*k,-.07*k],[i*(x-.028),y-.06*k,-.085*k]],v=>(.014-.004*v)*k,q,7,4,m)},
lat=(pr,i,n,q,m,fo=0)=>S(i,n,(u,v)=>{let d=v*(pr.length-1),a=min(pr.length-2,d|0),t=d-a,A=u*N,b=max(0,1-2*v),R=(pr[a][1]+(pr[a+1][1]-pr[a][1])*t)*(1+fo*cos(9*A)*b);return[R*sin(A),pr[a][0]+(pr[a+1][0]-pr[a][0])*t+.012*b*sin(A*4+1),R*.74*cos(A),C(q)]},m),
head=(y,s,skin,hair)=>{let F=X(FA+`vec3 d=vec3(sin(w.y*PI)*sin(w.x*6.28318),cos(w.y*PI),sin(w.y*PI)*cos(w.x*6.28318)),sk=D;if(d.z<0.){vec2 q=d.xy,U=vec2(abs(q.x)-.37,q.y-.08);
D=mix(D,D*vec3(1.3,.72,.64),.5*Sm(.26,0.,length(vec2(abs(q.x)-.5,q.y+.24))));float y=length(U*vec2(5.6,7.6));D*=1.-.65*Sm(1.35,1.05,y);if(y<1.){D=vec3(.8,.81,.84);vec2 u=U-vec2(0.,.015);if(length(u)<.09)D=vec3(.1,.045,.015);if(length(u)<.05)D=vec3(.008);if(length(u-vec2(.03,.035))<.024)D=vec3(1.1);if(U.y>.095)D=sk*.75;}
if(abs(U.y-.27+.5*U.x*U.x-.12*(abs(q.x)-.37))<.026&&abs(U.x)<.18)D=sk*.16;float m=q.y+.4-.5*q.x*q.x,W=Sm(.29,.22,abs(q.x));D=mix(D,sk*vec3(.85,.4,.38),Sm(.115,.08,abs(m+.02))*W);float o=abs(m+.02)/(.075*sqrt(max(.01,1.-q.x*q.x*14.)));if(o<1.)D=m>.015?vec3(.82,.8,.76):vec3(.13,.02,.02);}
E=D*.2+${RM}*.5*rm;`.replaceAll('PI','3.14159'),{roughness:.34});
el([0,y,0],[.1*s,.135*s,.115*s],skin,30,20,F);el([0,y-.012*s,-.114*s],[.014*s,.024*s,.02*s],skin,8,6,SK);for(let i of[-1,1])el([i*.1*s,y,.005],[.014*s,.03*s,.02*s],skin,7,5,SK);
L([[0,y-.2*s,.012],[0,y-.09*s,.012]],.046*s,skin,10,2,SK);
S(28,12,(u,v)=>{let A=u*N,H=v*PI*(.27+.43*(.5+.5*cos(A))**.7),k=1.1+.025*sin(A*9);return[.1*s*k*sin(H)*sin(A),y+.135*s*k*cos(H),.115*s*k*sin(H)*cos(A)+.004,C(hair)]},HR)};
{let SN='7a4628',HC='140d0a',BL='2f5f96',P=j('spine',[0,.66,0],base,[.05,0,0]);
lat([[.36,.21],[.56,.19],[.74,.165],[.88,.155],[1,.155],[1.07,.09]],36,14,BL,CT,.14);L([[0,1.055,0],[0,1.075,0]],.08,'b8c6d4',12,1,CT);
L([...Array(25)].map((_,n)=>[.178*sin(n*N/24),.735,.136*cos(n*N/24)]),.02,'b8925c',7,40,CT);L([[-.1,.73,-.13],[-.12,.62,-.17],[-.11,.5,-.19]],.016,'b8925c',6,6,CT);
let AW='d9b27a',ry=.95,rz=-.36,
SP=X('float R=length(w-.5)*2.,a=atan(w.y-.5,w.x-.5)/6.28318,s=abs(fract(R*5.6-a)-.5),gv=mix(.45,Sm(.30,.19,s),Sm(1.5,.7,fwidth(R)*5.6));if(R>1.)discard;D=mix(vec3(.72,.47,.21),vec3(.05,.02,.008),gv*step(.23,R)*step(R,.93))*(.9+.2*vn(w*vec2(8.,60.)));if(R<.23)D=mix(vec3(.010,.004,.002),vec3(.85,.46,.12),Sm(.15,.18,R));E=D*.24;',{roughness:.45}),
BR=X('D*=.72+.4*vn(vec2(w.x*40.,w.y*3.));D*=1.-.3*Sm(.42,.5,abs(w.y-.5));E=D*.16;',{roughness:.45});
L([[-.15,ry,rz],[0,ry,rz],[.15,ry,rz]],.036,AW,16,8,BR,[0,1,0]);
for(let x of[-.15,.15]){L([[x-.009,ry,rz],[x+.009,ry,rz]],.1,AW,28,1,BR,[0,1,0]);S(1,1,(u,v)=>[x-sign(x)*.0095,ry+(v-.5)*.2,rz+(u-.5)*.2],SP);S(1,1,(u,v)=>[x+sign(x)*.0105,ry+(v-.5)*.2,rz+(u-.5)*.2],SP);L([...Array(25)].map((_,n)=>[x,ry+.1*sin(n*N/24),rz+.1*cos(n*N/24)]),.0095,AW,6,28,BR)}
let hx=-.4,hy=.89,hz=-.14,ST=X('float a=abs(fract(w.x*46.+floor(w.y*12.)*.5)-.5);D*=.55+.6*a+.35*abs(sin(w.y*37.));E=D*.18+vec3(.16,.48,.87)*.1*Sm(.6,.1,w.y);',{roughness:.7});
S(40,4,(u,v)=>{let R=.09+.12*v,A=u*N;return[R*sin(A)+hx,hy+.022*v+.008*sin(A*3),R*cos(A)+hz,C('dba23e')]},ST);S(28,8,(u,v)=>{let A=u*N,H=v*PI/2;return[.095*sin(H)**.6*sin(A)+hx,hy-.095*max(0,cos(H))**.7,.095*sin(H)**.6*cos(A)+hz,C('dba23e')]},ST);L([...Array(25)].map((_,n)=>[.099*sin(n*N/24)+hx,hy-.012,.099*cos(n*N/24)+hz]),.01,'a83a28',5,30,CT);
for(let i of[-1,1]){let A=j(LR('arm',i),[i*.17,1.01,0],P,[.6,0,-i*.03]);el([i*.165,1.01,0],[.058,.055,.055],BL,10,7,CT);L([[i*.165,1.03,0],[i*.175,.92,0],[i*.175,.82,0]],v=>.056-.004*v,BL,10,5,CT);j(LR('fore',i),[i*.175,.82,0],A,[1.05,0,-i*.4]);el([i*.175,.82,0],[.053,.053,.053],BL,10,7,CT);L([[i*.175,.75,0],[i*.175,.84,0]],.056,BL,10,2,CT);L([[i*.175,.83,0],[i*.175,.63,0]],v=>.034-.008*v,SN,9,4,SK);hand(i,.175,.6,.75,SN,SK);
let G=j(LR('leg',i),[i*.08,.66,0]);L([[i*.08,.68,0],[i*.08,.5,0],[i*.08,.34,0]],v=>.062-.018*v,SN,10,5,SK);j(LR('shin',i),[i*.08,.35,0],G);L([[i*.08,.37,0],[i*.08,.24,.008],[i*.08,.04,.004]],v=>.043-.016*v,SN,10,5,SK);el([i*.08,.028,-.045],[.036,.028,.095],SN,10,6,SK);for(let n=0;n<5;n++)el([i*(.054+.0135*n),.016,-.138+.009*n],[.0085,.012,.015],SN,6,4,SK)}
j('head',[0,1.08,0],P,[.22,0,0]);head(1.2,.86,SN,HC);
L([[0,1.2,.095],[-.03,1.08,.14],[-.05,.92,.16],[-.04,.74,.18],[-.05,.6,.19]],v=>(.034-.014*v)*(1+.22*abs(sin(v*30))),HC,9,30,HR);el([-.05,.58,.19],[.022,.04,.022],'a83a28',7,5,CT);
for(let n=0;n<10;n++){let s=n%2?1:-1;L([[s*.07,1.27,-.055],[s*.092,1.21,-.055],[s*(.096+.004*n),1.12-.008*n,-.045]],v=>.007*(1-v)+.001,HC,4,4,HR)}}
g.add(new T.Mesh(mk(1,1,(u,v)=>[(u-.5)*1.6,.02,(.5-v)*1.6]),X('D=vec3(.02,.03,.05);diffuseColor.a=.55*Sm(.48,.06,length(w-.5));',0,'',new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2}))));
let dr=new T.InstancedMesh(new T.PlaneGeometry(1,1),X('float R=length(w-.5)*2.;if(R>1.)discard;D=mix(vec3(.4,.52,.6),vec3(.9,.8,.65),Sm(.7,.1,R));diffuseColor.a=.3+.4*Sm(.7,.1,R);',0,`{float a=float(gl_InstanceID),k=fract(e*(.8+.3*hs(vec2(a,1.)))+hs(vec2(a,4.))),t=a*2.4,R=.16+.12*hs(vec2(a,2.));transformed=(transpose(mat3(modelViewMatrix))*position)*vec3(.011,.026,.011)+vec3(R*sin(t),(.2+.4*hs(vec2(a,3.)))*(1.-k*k)+.02,R*cos(t));}`,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2})),20),I4=new T.Matrix4;for(let i=0;i<20;i++)dr.setMatrixAt(i,I4);dr.frustumCulled=false;g.add(dr);
for(let q of js)for(let[m,l]of q.m){let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.receiveShadow=true;q.o.add(o)}
if(p.pose)g.userData.pose=p.pose;g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}