// twenty standing TV-head people in clean HD fabrics (tweed, velvet, cable knit, gold-embroidered silk; weave fades with distance), polished single-colour heads, two loose rows east and west of the origin at 3-6 m, heads bowed to the origin, centre clear along -Z; screens reflect two gold pictures; no params
export function build(T,p,c){let g=new T.Group,{sin,cos,max,abs,PI,sign}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
h=`#define Sm smoothstep
#define TH(a,b) Sm(.667,.333,max(fx*(a),fy*(b)))
uniform float e;varying vec2 w;varying vec3 lp;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.7,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'hdfolk23'+f+q;return m},
mk=(a,b,f,K=0,U)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let u=V.getX(i),v=V.getY(i),[x,y,z]=f(u,v),[s,t]=U?U(u,v,x,y):[u,v];P.setXYZ(i,x,y,z);V.setXY(i,s*.98+.01+2*K,t)}G.computeVertexNormals();return G},
se=(a,s,K,i,n,pw=1,f=x=>sign(x)*abs(x)**pw)=>mk(i,n,(u,v,H=v*PI)=>[a[0]+s[0]*f(sin(H))*f(sin(u*N)),a[1]+s[1]*f(cos(H)),a[2]+s[2]*f(sin(H))*f(cos(u*N))],K),
tb=(a,R,i,n,K,U,ref=[1,.1,.1],Q=new T.CatmullRomCurve3(a.map(v=>V3(...v))))=>mk(i,n,(u,v)=>{let o=Q.getPoint(v),t=Q.getTangent(v),m=V3(...ref).cross(t).normalize(),q=R.call?R(v):R;return[...o.addScaledVector(m,-cos(u*N)*q).addScaledVector(t.cross(m),sin(u*N)*q)]},K,U),
CP=[[.42,.27],[.66,.235],[.9,.19],[1.14,.215],[1.28,.17],[1.36,.07]],f4=x=>sign(x)*abs(x)**.45,
G=c.lib.mergeGeometries([mk(20,8,(u,v)=>{let q=v*5,j=Math.min(4,q|0),t=q-j,A=CP[j],B=CP[j+1],a=u*N,R=(A[1]+(B[1]-A[1])*t)*(1+.09*cos(7*a)*(1-v));return[R*sin(a),A[0]+(B[0]-A[0])*t,R*.72*cos(a)]}),
mk(12,1,(u,v)=>[(.1+.09*v)*sin(u*N),1.39-.09*v+.02*cos(u*N),(.09+.065*v)*cos(u*N)],0,(u,v)=>[u*.4,.7+.1*v]),
se([0,1.53,0],[.2,.17,.16],3,16,8,.3),mk(14,3,(u,v)=>[.152*v*f4(sin(u*N)),1.53+.125*v*f4(cos(u*N)),-.163-.024*(1-v*v)],4,(u,v,x,y)=>[.5+x/.304,.5+(y-1.53)/.25]),
tb([...Array(17)].map((_,n)=>[.158*f4(sin(n*N/16)),1.53+.131*f4(cos(n*N/16)),-.161]),.007,4,16,5,(u,v)=>[u*.4,v],[0,0,1]),
...[-1,1].flatMap(i=>[tb([[i*.19,1.26,0],[i*.28,1.02,.02],[i*.25,.8,-.07]],v=>.064-.012*v,8,4,0,(u,v)=>[u*.4,1-.65*v]),se([i*.245,.76,-.08],[.03,.05,.036],2,6,4),tb([[i*.09,.48,0],[i*.09,.06,0]],.055,6,1,1),se([i*.1,.045,-.05],[.056,.045,.12],1,8,3),
tb([[i*.02,1.69,0],[i*.08,1.8,.02],[i*.17,1.85+.03*i,.03],[i*.2,1.93,.02]],.007,4,3,5,(u,v)=>[.6+u*.4,v]),mk(8,2,(u,v)=>[.198+.016*Math.min(1,2-2*v),1.53+.05*i+.026*(v<.6?1:0)*cos(u*N),-.05+.026*(v<.6?1:0)*sin(u*N)],5,(u,v)=>[u*.4,v])])]),
L=[];for(let s of[-1,1])for(let i=0;i<5;i++)L.push([s*(3.15+r(0,.35)),1.2-1.15*i+r(-.12,.12),r(.72,1.02)],[s*(4.45+r(-.1,.2)),.6-1.1*i+r(-.12,.12),r(1,1.16)]);
let pl=(d,i)=>{let[x,z,s]=L[i];d.position.set(x,0,z);d.rotation.y=Math.atan2(x,z+.6)+r(-.08,.08);d.scale.setScalar(s)},
I=(G,m,f)=>{let o=new T.InstancedMesh(G,m,20),d=new T.Object3D;for(let i=0;i<20;i++){f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o)};
I(G,X(`float I=floor(id+.5),fx=fwidth(w.x),fy=fwidth(w.y),K=floor(w.x*.5),nv=clamp(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),fr=pow(nv,2.5);vec2 q=vec2(w.x-2.*K,w.y);
if(K<.5){float ty=mod(I+floor(I/4.),4.)+.1,cv=hs(vec2(I+3.,6.)),ax=abs(lp.x);vec3 b=ty<.5?mix(vec3(.2,.12,.055),vec3(.07,.1,.06),cv):ty<1.5?mix(vec3(.16,.015,.09),vec3(.01,.12,.14),step(.5,cv)):ty<2.5?mix(vec3(.45,.21,.045),vec3(.24,.05,.04),step(.5,cv)):mix(vec3(.035,.05,.2),vec3(.13,.05,.22),step(.5,cv));
D=b*(.85+.3*fb(q*vec2(7.,5.)+I*3.+50.))*1.25*(.62+.38*cos(q.x*43.98));
if(ty<.5){float a=abs(fract(q.x*22.)-.5),s=sin((q.y*70.+a*9.)*6.2832);D*=1.+.35*TH(40.,75.)*s;float f=hs(floor(q*vec2(230.,170.)));if(f>.93)D=mix(D,f>.97?vec3(.6,.4,.18):vec3(.35,.4,.45),.35*TH(230.,170.));D*=1.-.22*TH(9.,7.)*max(Sm(.46,.49,abs(fract(q.x*9.)-.5)),Sm(.46,.49,abs(fract(q.y*7.)-.5)));E+=D*fr*.9;}
else if(ty<1.5){D*=1.+.3*TH(120.,70.)*(vn(q*vec2(120.,70.))-.5);E+=b*pow(nv,1.4)*1.5;}
else if(ty<2.5){float a=abs(fract(q.x*60.)-.5),s=fract(q.y*40.-a*1.2);D*=mix(.85,.45+.85*Sm(0.,.4,s)*Sm(1.,.6,s)*Sm(.5,.36,a),TH(60.,45.));D*=.86+.18*sin(q.x*70.);E+=D*fr*.8;}
else{D*=1.+.08*TH(0.,111.)*sin(q.y*700.);vec2 o=q*vec2(9.,6.);o.x+=.5*mod(floor(o.y),2.);o=(fract(o)-.5)*vec2(.145,.157);float m=length(o),z=abs(fract(m*50.-atan(o.y,o.x+.0001)*.15915)-.5);D=mix(D,vec3(.5,.29,.08),Sm(.043,.036,m)*mix(.45,Sm(.3,.2,z),TH(66.,50.)));E+=D*fr*1.2+b*.45*pow(.5+.5*sin(q.x*30.+q.y*5.),6.);}
D*=1.-.5*exp(-pow((lp.y-1.25)/.05,2.));D*=1.-.5*Sm(.12,.18,ax)*Sm(.22,.2,ax)*Sm(.72,.82,lp.y)*Sm(1.25,1.12,lp.y);
D*=1.-.45*Sm(.06,.02,q.y);if(abs(q.x-.5)<.006)D*=.3;if(length(vec2((q.x-.53)*1.3,(fract(q.y*6.)-.5)*.16))<.015&&q.y>.2&&q.y<.85)D=vec3(.5,.29,.08);E+=D*.13+vec3(.392,.604,1.)*.16*Sm(.0,-.13,lp.z)*exp(-pow((lp.y-1.24)/.12,2.));}
else if(K<1.5){D=vec3(.04,.025,.02)*(.8+.4*vn(q*8.+60.));E=D*.15;}
else if(K<2.5){D=vec3(.5,.33,.23)*(.9+.15*vn(q*8.+60.));E=D*.1;}
else if(K<3.5){float z=mod(I*2.,5.)+.1;vec3 b=z<1.?vec3(.147,.054,.019):z<2.?vec3(.479,.371,.202):z<3.?vec3(.102,.013,.0091):z<4.?vec3(.0137,.102,.117):vec3(.392,.188,.03);float s=TH(0.,16.),n=fb(vec2(lp.y*26.+1.5*vn(lp.xz*4.+30.)+90.,lp.x*2.5+30.+I*3.));D=b*mix(1.,.72+.56*n,.4+.6*s);if(lp.z>.1&&abs(lp.x)<.13&&abs(lp.y-1.5)<.08)D*=mix(.7,fract(lp.y*45.)>.55?.3:1.,s);E=D*.14+D*fr*.8+(b+.12)*.55*exp(-pow((lp.y-1.68)/.013,2.));}
else if(K<4.5){vec2 u=q*2.-1.,a=abs(vec2(abs(u.x)-.27,u.y-.12))/vec2(.23,.33);vec3 k=vec3(.33,.5,.84)*(.62-.2*dot(u,u));k+=(u.x<0.?vec3(.8,.42,.12):vec3(.85,.62,.36))*.5*Sm(1.12,.85,max(a.x,a.y));k+=vec3(1.,.6,.2)*.5*Sm(.05,.0,abs(u.x))*step(abs(u.y-.12),.33);D=vec3(.01);E=k*1.25*(.97+.03*sin(u.y*70.));}
else{D=(q.x>.55?vec3(.5,.55,.62):vec3(.5,.28,.07))*(.85+.25*vn(q*8.+60.));E=D*.22;}`,0,
'if(uv.x>=6.){float a=.3+.03*sin(e*.6+id*2.4),b=.04*sin(id*5.);vec3 q=transformed-vec3(0.,1.36,0.);q=vec3(q.x,q.y*cos(a)+q.z*sin(a),q.z*cos(a)-q.y*sin(a));q.xy=vec2(q.x*cos(b)-q.y*sin(b),q.x*sin(b)+q.y*cos(b));transformed=q+vec3(0.,1.36,0.);}'),pl);
I(new T.PlaneGeometry(1.4,1.4).rotateX(-PI/2).translate(0,.012,0),X('D=vec3(.002,.002,.006);diffuseColor.a=.7*Sm(.5,.1,length(w-.5));',0,'',new T.MeshBasicMaterial({transparent:true,depthWrite:false})),pl);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}