// TV Land set; params: part 1 dark wet glass plaza r 30 m with 34 cabinet houses (origin at centre, unrotated, reflects the film 28 m north, gold ember streak down the aisle to a stage at local (-1,7.5)), 2 torn movie screen 24x14 m showing the history of TV Land left, blank pearl with bright gold ember right (faces +Z) + light, 3 broadcast aurora and stars (origin at plaza centre)
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sign,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),C=a=>new T.Color('#'+a),f3=x=>sign(x)*abs(x)**.3,
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying vec3 iv;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 bd(float t){vec3 K[4]=vec3[4](vec3(.9,.16,.08),vec3(.06,.45,.2),vec3(.03,.45,.55),vec3(.27,.12,.75));t=fract(t)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.2,.9,t-float(i)));}
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
float fk(){return .8+.2*sin(e*9.+3.*sin(e*3.1));}
vec3 wood(float z){return z<.42?vec3(.17,.062,.022):z<.7?vec3(.5,.4,.26):vec3(.02,.15,.17);}
void tv(inout vec3 k,vec2 u,vec3 c,vec3 G){vec2 a=abs(u);if(sg(vec2(a.x,u.y),vec2(.08,.8),vec2(.6,1.6))<.04)k=vec3(.5,.56,.65);float d=pow(pow(a.x,6.)+pow(a.y/.82,6.),.1667);if(d<1.){k=c*(.5+.8*vn(vec2(u.x*3.+40.,u.y*22.+60.)))*(1.2-.55*d);vec2 s=abs(u-vec2(-.16,.05))/vec2(.66,.58);float q=pow(pow(s.x,5.)+pow(s.y,5.),.2);if(q<1.12)k=vec3(.42,.21,.05);if(q<1.)k=G*(1.2-.5*q*q)*(.92+.08*sin(u.y*60.));if(length(vec2(u.x-.76,abs(u.y-.1)-.2))<.1)k=vec3(.75,.42,.12);}}
vec3 film(vec2 q){float y=q.y,x=q.x-.5*(vn(vec2(y*1.1,2.))-.5)-.25*(vn(vec2(y*6.,7.))-.5),a=abs(x);vec3 k;
if(a<.3){k=vec3(.012,.008,.006);vec2 s=abs(vec2(x,fract(y/.62)*.62-.31));if(max(s.x,s.y)<.13)k=vec3(.5,.42,.32);k+=vec3(1.,.28,.03)*1.2*Sm(.08,0.,.3-a)*(.6+.6*vn(vec2(y*4.,e*.6)));}
else if(x>0.){k=vec3(.807,.776,.716)*.3*(.84+.24*fb(q*.35));k*=1.-.16*Sm(.93,1.,vn(vec2(q.x*9.,floor(e*3.))));k*=1.-.25*Sm(.7,1.3,length((q-vec2(6.,7.))/vec2(6.,7.)));k+=vec3(.5,.18,.03)*.4*exp(-(x-.3)*4.);
vec2 u=q-vec2(1.9,6.3);float fl=fk();u.x+=.09*sin(u.y*5.-e*5.)*(u.y+.5);float d=length(u*vec2(2.1+1.5*max(u.y,0.),u.y>0.?1.5:2.4));k=mix(k,vec3(1.,.434,.08),.7*exp(-d*.7)*fl);k=mix(k,vec3(2.2,.95,.14),Sm(1.,.7,d));k=mix(k,vec3(3.2,2.1,.8),Sm(.6,.15,d+.15*(1.-fl)));}
else{float X=q.x,ci=Sm(-8.,-3.,X);k=mix(vec3(.0012,.0018,.0066),mix(vec3(.38,.12,.19),vec3(.012,.03,.18),Sm(5.,12.,y)),ci);
vec2 st=q*3.+90.;k+=.9*ci*step(.88,hs(floor(st)))*Sm(.13,.03,length(fract(st)-.5))*step(8.,y);k+=bd(X*.17+y*.1+e*.01)*.3*ci*Sm(8.5,12.,y)*vn(vec2(X*4.+60.,e*.1));
for(int i=0;i<5;i++){float n0=float(i),j=4.-n0,W=1.05+.22*n0,cc=X/W+j*.37+50.,n=floor(cc),cx=(n+.5-50.-j*.37)*W;if(cx<-5.6+.3*j)continue;
float b=1.2+1.95*j*Sm(-8.5,-1.5,cx),H=(1.5+1.3*hs(vec2(n,j+3.)))*(.85+.12*n0),z=hs(vec2(n+9.,j)),o=X-cx,li=.55+.11*n0;
if(y<b)k=vec3(.05,.035,.08)*(.6+.6*step(.12,fract(y*4.+.5*floor(X*3.)))*vn(q*6.+50.))+vec3(1.,.42,.1)*.35*exp(-(b-y)*2.6);
if(sg(vec2(abs(o),y-b-H),vec2(.03,-.05),vec2(.24,.5))<.022)k=vec3(.55,.6,.7)*li;
vec2 u=vec2(o/(.45*W),(y-b)/H),v=abs(vec2(u.x,u.y*2.-1.));
if(pow(v.x,7.)+pow(v.y,7.)<1.&&u.y>0.){vec3 G=z<.35?vec3(1.,.5,.14):z<.75?vec3(.42,.66,1.):vec3(1.,.28,.38);k=wood(fract(z*7.))*li*(.7+.5*vn(vec2(o*4.+30.,y*18.)))*(1.1+.35*u.x)*(.6+.5*u.y);
vec2 s=abs(vec2(u.x,u.y-.7))/vec2(.74,.2);float d=pow(pow(s.x,5.)+pow(s.y,5.),.2);if(d<1.15)k=vec3(.4,.2,.05)*li;if(d<1.)k=1.3*G*(1.25-.5*d*d)*(.6+.6*hs(vec2(n,j+20.)))*(.95+.05*sin(e*4.+n*3.));
if(u.y>.14&&u.y<.44&&v.x<.8){vec2 m=vec2(u.x*2.5+.5,(u.y-.14)*6.667),f=abs(fract(m)-.5);if(max(f.x,f.y)<.29)k=vec3(1.3,.65,.18)*(hs(floor(m)+vec2(n*3.,j*5.))>.3?1.:.06)*(min(f.x,f.y)<.05?.3:1.);}
if(v.x<.16&&u.y<.13)k=vec3(.6,.3,.08);}
float ex=.5*W-abs(o);if(ex<.025&&y>b&&y<b+.6)k=vec3(.02);float d=length(vec2(ex,y-b-.65));k+=vec3(1.,.55,.18)*(1.5*Sm(.1,.05,d)+.4*exp(-d*5.));}
if(y<1.2){vec2 t=vec2(X*(1.6-.4*y)+60.,pow(1.4-y,.6)*5.);t.x+=.5*mod(floor(t.y),2.);k=vec3(.012,.016,.04)*mix(.6,1.,ci)+vec3(1.,.42,.14)*.2*ci*vn(vec2(X*5.+70.,1.));k*=.5+.7*hs(floor(t))*Sm(.5,.42,max(abs(fract(t.x)-.5),abs(fract(t.y)-.5)));}
vec2 S=q-vec2(-10.2,3.3);k+=vec3(.2,.38,.85)*(.5*exp(-length(S)*.95)+.3*exp(-length((q-vec2(-9.6,.7))*vec2(.55,2.2))))*(.95+.05*sin(e*6.));
if(abs(S.x)<1.05&&S.y<-.9&&S.y>-2.5&&(S.y>-1.1||abs(abs(S.x)-.8)<.08))k=vec3(.12,.045,.016)*(.7+.6*vn(vec2(X*4.+60.,y*20.)));
tv(k,S/1.12,vec3(.3,.11,.04),vec3(.75,1.05,1.6)*(.95+.05*sin(e*6.)));
for(int i=0;i<8;i++){float I=float(i),s=.72+.36*hs(vec2(I+20.,3.));vec2 u=(q-vec2(-8.35+mod(I*1.37,3.4),1.-.1*I))/s;float R=.5-.13*u.y;vec3 K=bd(I*.29+.1);
if(u.y>-.25&&u.y<.1&&abs(abs(u.x)-.17)<.11)k=vec3(.012,.01,.014);
if(u.y>0.&&u.y<2.&&abs(u.x)<R){float n=u.x/R;k=K*(.16+.07*sin(n*16.+I)+.05*step(.5,fract(u.y*9.))*step(.5,fract(u.x*9.+I*.3)))+vec3(.28,.48,.95)*(.75*Sm(-.25,-1.,n)+.12);if(abs(u.x+.08)<.035&&abs(fract(u.y*2.5)-.5)<.1)k=vec3(.9,.55,.2);}
if(sg(u,vec2(-.2,1.6),vec2(-.52,1.05+.4*hs(vec2(I,8.))))<.1)k=K*.2+vec3(.12,.22,.45);
tv(k,(u-vec2(-.04,2.36))/.46,wood(fract(I*.31))*.9,vec3(.42,.62,1.)*.85);}
k+=vec3(1.,.3,.04)*.6*exp((x+.3)*5.);}
return k*(.96+.08*hs(floor(q*24.)+390.+floor(e*12.)*7.))*(.98+.02*sin(e*9.+2.*sin(e*3.7)));}
`,
X=(f='',o,q='',m=c.pbr('#fff',{vertexColors:true,side:2,roughness:.85,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;iv=vec3(0);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;')};m.customProgramCacheKey=_=>'tvland22'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
mk=(a,b,f,G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,k=[],i=0)=>{for(;i<P.count;i++){let[x,y,z,q=[1,1,1],U]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(U)V.setXY(i,...U);k.push(...q)}G.setAttribute('color',new T.Float32BufferAttribute(k,3));G.computeVertexNormals();return G},
S=(a,b,f,m,o=new T.Mesh(mk(a,b,f),m))=>{o.castShadow=o.receiveShadow=!m.transparent;g.add(o);return o},
tb=(a,R,i,n,m,ref=[0,0,1],K=new T.CatmullRomCurve3(a.map(v=>V3(...v))))=>S(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),n=V3(...ref).cross(t).normalize();return[...o.addScaledVector(n,-cos(u*N)*R).addScaledVector(t.cross(n),sin(u*N)*R)]},m),
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D,i=0;for(;i<n;i++){d.rotation.set(0,0,0);let q=f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i,q)}o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o)};
[0,
_=>{
S(72,10,(u,v)=>[30*v*sin(u*N),0,30*v*cos(u*N)],X(`vec3 rd=normalize(lp+og-cameraPosition);float R0=length(lp.xz),ri=floor(R0/.4),nt=floor(6.2832*(ri+.5)),ta=(atan(lp.x,lp.z)/6.2832+.5)*nt,fw=length(fwidth(lp.xz)),fr=Sm(.12,.5,fw);vec2 id=vec2(ri,floor(ta)),f=abs(vec2(fract(R0/.4),fract(ta))-.5);
float hk=hs(id),jl=Sm(.005+fw,0.,(.5-max(f.x,f.y))*.4)*min(1.,.012/(fw+.001));
vec3 P=hk<.45?vec3(.159,.144,.202):hk<.72?vec3(.144,.042,.08):vec3(.014,.102,.098);P=mix(P*(.6+.6*hs(id+9.)),vec3(.09,.075,.11),fr)*.42;
vec2 tl=(vec2(hs(id+3.),hs(id+5.))-.5)*.02*(1.-fr)+(vec2(vn(lp.xz*vec2(3.,1.2)+40.),vn(lp.xz*vec2(3.,1.2)+79.))-.5)*.0125;
vec3 R=normalize(vec3(rd.x+tl.x,max(-rd.y+tl.y,.01),rd.z)),k=mix(vec3(.26,.075,.13),vec3(.008,.014,.07),Sm(0.,.6,R.y));
float b=dot(lp.xz,R.xz),A=dot(R.xz,R.xz)+1e-4,t=(-b+sqrt(max(0.,b*b-A*(R0*R0-1089.))))/A;vec3 H=lp+R*t;
if(H.y<24.){vec2 q=vec2(atan(H.x,H.z)*6.+40.,H.y/9.),o=floor(q);q=abs(fract(q)-.5);float z=hs(o+30.);k=mix(k,vec3(.02,.012,.016),.8*Sm(24.,12.,H.y));k+=(z<.45?vec3(1.,.434,.117):z<.78?vec3(.39,.6,1.):vec3(1.,.25,.35))*.7*Sm(.42,.12,q.x)*Sm(.5,.2,q.y)*step(.25,hs(o+7.))*Sm(24.,8.,H.y);}
if(R.z<-.01){t=(-27.-lp.z)/R.z;for(int i=0;i<3;i++){float x=clamp((lp.x+R.x*t)/12.,-1.,1.);t=(-28.+2.*x*x-lp.z)/R.z;}H=lp+R*t;if(t>0.&&abs(H.x)<12.7&&H.y>1.3&&H.y<16.7)k=abs(H.x)<12.&&H.y>2.&&H.y<16.?film(H.xy-vec2(0,2)):vec3(.2,.1,.03);}
D=P*(1.-.8*jl);E=k*min(.9,.16+.95*pow(1.-abs(rd.y),3.))*(1.-.8*jl)*mix(.7+.6*hs(id+1.),1.,fr);rg=mix(.82+.12*hs(id+2.),.92,fr);
float au=(lp.z+26.5)/32.3,as=(lp.x-mix(1.9,-.9,au))/.45;E+=vec3(1.,.434,.08)*.16*exp(-as*as)*Sm(0.,.06,au)*Sm(1.,.96,au)*(1.-.85*jl)*mix(.5+.9*hs(id+1.),1.,fr)*fk();
vec2 dq=lp.xz*34.,o=floor(dq);float s=hs(o+1500.);if(s>.985)E+=k*.35*Sm(.3,.05,length(fract(dq)-.5))*Sm(8.,3.,length(lp.xz-vec2(0,10)))*(.5+.5*sin(e*1.5+s*900.));`)).castShadow=false;
let P=[[29.8,-.05],[30.4,-.02],[30.4,.5],[36.4,.5],[36.4,3],[44.4,3],[44.4,6.5],[54,6.5],[54,8.5],[64,8],[80,-6]];
S(72,10,(u,v)=>{let a=.75+u*(N-1.5),[R,y]=P[round(v*10)];return[R*sin(a),y,R*cos(a)]},X('float n=fb(lp.xz*.8+90.),s=abs(fract(length(lp.xz)*1.2)-.5);D=mix(vec3(.022,.02,.04),vec3(.06,.05,.08),n)*(1.-.4*Sm(.44,.5,s));E=vec3(.012,.016,.045)*(.6+n);',{roughness:.8}));
let L=[];[[33.5,12],[40.5,12],[49.3,10]].forEach(([R,n],k)=>{for(let i=0;i<n;i++){let a=.95+(i+(k==1?1:.5))/(n+(k==1?1:0))*(N-1.9)+r(-.03,.03);L.push([R*sin(a),[.45,2.95,6.45][k],R*cos(a),a+PI,[r(7,9),r(8.5,11),r(10,13)][k],max(10,[r(10,13),r(13,19),r(20,30)][k]*(1-.32*max(0,-cos(a)))),5+k*.5])}});
I(L.length,c.lib.mergeGeometries([mk(28,4,(u,v)=>{let i=round(v*4),k=[0,.93,1,1,0][i],a=u*N;return[.5*k*f3(sin(a)),.5+.5*k*f3(cos(a)),[.5,.5,.46,-.5,-.5][i]]}),mk(28,3,(u,v)=>{let x=.36*v*f3(sin(u*N)),y=.205*v*f3(cos(u*N));return[x-.05,y+.7,.505+.045*(1-v*v),undefined,[3.5+x/.72,.5+y/.41]]})]),
X(`float z=iv.x,W=iv.y,H=iv.z,s1=hs(vec2(z,1.)),s2=hs(vec2(z,2.));vec2 m=vec2(lp.x*W,lp.y*H);vec3 G=s1<.45?vec3(1.,.434,.117):s1<.78?vec3(.392,.604,1.):vec3(1.,.254,.352);
if(w.x>2.5){vec2 q=w-vec2(3.5,.5);D=vec3(.02);E=G*(.35+.7*s2)*(.95+.05*sin(e*(3.+4.*s2)+z*9.))*(1.2-2.*dot(q,q))*(.5+.8*fb(q*vec2(2.5,4.)+z*7.+20.+vec2(e*.06,0)))*(.88+.12*sin(w.y*H*9.));rg=.15;}
else{D*=(.5+.6*vn(vec2(m.x*3.+z*9.+90.,m.y*.4)))*(.75+.25*Sm(0.,3.,m.y));E=D*.07;
if(lp.z>.495){vec2 a=abs((lp.xy-vec2(-.05,.7))/vec2(.37,.215));if(pow(pow(a.x,5.)+pow(a.y,5.),.2)<1.06){D=vec3(.45,.24,.07);E=D*.15;}
for(int i=0;i<2;i++){float b=length((lp.xy-vec2(.4,.8-.13*float(i)))*vec2(W,H))/(.05*W);if(b<1.){D=vec3(.75,.42,.12)*(1.2-.7*b);E=D*.2;}}
if(m.y>8.6&&m.y<.46*H&&abs(lp.x)<.38)D*=.4+.6*step(.5,fract(m.y*1.6));
float y=m.y-3.5;if(y>0.&&y<4.8&&m.y<.46*H&&abs(lp.x)<.42){vec2 o=vec2(m.x/1.35+.5,y/1.6),q=(fract(o)-vec2(.5,.45))*vec2(1.35,1.6);float b=max(abs(q.x)-.36,abs(q.y)-.48),l=hs(floor(o)+z*3.+20.);if(b<0.){D=vec3(.02);E=mix(G,vec3(1.,.5,.16),.6)*(l>.35?.3+.6*l:.03)*(min(abs(q.x),abs(q.y-.1))<.03?.2:1.);}else if(b<.09)D*=.4;}
vec2 d=abs(vec2(m.x,m.y-1.3));if(d.x<.95&&d.y<1.5){D=vec3(.4,.21,.06);E=D*.15;}if(d.x<.75&&d.y<1.32){D=vec3(.09,.03,.012)*(.6+.8*vn(m*vec2(14.,1.5)+50.));E=D*.1;vec2 q=vec2(m.x,m.y-1.5);if(length(q)<.5){D=vec3(.75,.42,.12)*(.65+.35*step(.5,fract(atan(q.x,q.y)*3.8197)));if(abs(q.x)<.05&&q.y>0.)D=vec3(.1,.04,.01);E=D*.3;}}}}`,{roughness:.4},'iv=vec3(float(gl_InstanceID),length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));'),(d,i)=>{let[x,y,z,a,W,H,Q]=L[i];d.position.set(x,y,z);d.rotation.y=a;d.scale.set(W,H,Q);return C(['6b4226','d8c8a8','2a6a70','6b4226','2a6a70'][(i*3+(i>>2))%5])});
I(68,mk(4,1,(u,v)=>[(.07-.04*v)*sin(u*N),v,(.07-.04*v)*cos(u*N)]),X('E=D*.25;if(w.y>.96)E=vec3(1.,.4,.2);',{metalness:.5,roughness:.3}),(d,i)=>{let[x,y,z,a,W,H]=L[i>>1],s=i%2?1:-1;d.position.set(x+s*.6*cos(a),y+H*.985,z-s*.6*sin(a));d.rotation.set(0,a,-s*r(.2,.6));d.scale.set(1,r(3,6),1);return C('dfe6f0')});
let M=BM('float n=fb(vec2(w.x*40.+e*.03,w.y*2.-e*.02)+9.);D=mix(vec3(.04,.06,.2),vec3(.16,.16,.36),n);diffuseColor.a=.5*pow(1.-w.y,1.5)*Sm(.2,.7,n)*Sm(0.,.04,w.x)*Sm(1.,.96,w.x);');
for(let[R,y,H]of[[31,.3,2.6],[37,2.6,5],[45,6,6],[53.5,7,9]])S(64,1,(u,v)=>{let a=.8+u*(N-1.6);return[R*sin(a),y+v*H,R*cos(a)]},M)},
_=>{let cz=x=>2*(x/12)**2;
S(48,1,(u,v)=>{let x=(u-.5)*24;return[x,2+14*v,cz(x)]},X('D=vec3(.01);E=film(vec2(lp.x,lp.y-2.));rg=1.;'));
S(24,1,(u,v)=>{let x=(u-.5)*24.6;return[x,1.6+14.8*v,cz(x)-.3]},X('D=vec3(.03,.018,.012)*(.6+.6*vn(lp.xy*vec2(3.,.5)+40.));'));
let BR=X('float s=lp.y>15.95||lp.y<2.05?lp.x:lp.y,a=sin(s*5.+w.x*12.566),n=vn(lp.xy*6.+90.);D=mix(vec3(.04,.04,.024),vec3(.479,.231,.045),Sm(-.6,.35,a))*(.7+.5*n);E=D*.22;',{metalness:.55,roughness:.35}),PB=X('float n=vn(lp.xy*7.+90.);D=vec3(.52,.26,.06)*(.55+.7*n);E=D*.24;',{metalness:.55,roughness:.3}),DK=X('D=vec3(.06,.045,.02)*(.6+.8*vn(lp.xy*9.+90.));E=D*.2;',{metalness:.4,roughness:.5});
for(let y of[1.65,16.35]){let l=(Y,o)=>[...Array(13)].map((_,i)=>{let x=-12.35+i*24.7/12;return[x,Y,cz(x)+o]});tb(l(y,0),.35,12,48,BR);tb(l(y+(y<9?.36:-.36),.16),.07,6,32,PB)}
for(let s of[-1,1]){tb([[s*12.35,1.65,2.12],[s*12.35,9,2.12],[s*12.35,16.35,2.12]],.35,12,16,BR);tb([[s*11.99,1.9,2.2],[s*11.99,16.1,2.2]],.07,6,2,PB);
for(let y of[1.65,16.35]){S(28,2,(u,v)=>[s*12.35+1.25*v*sin(u*N),y+1.25*v*cos(u*N),2.5+.06*(1-v)],DK);tb([...Array(76)].map((_,n)=>{let a=n/75*5*N,R=1.2-1.1*n/75;return[s*(12.35+R*sin(a)),y+R*cos(a),2.58+.12*n/75]}),.075,5,110,PB)}
let F=[[1.3,0],[1.3,.2],[.95,.32],[.52,.7],[.44,1.05],[.72,1.4],[.72,1.7]],z=cz(7);S(18,6,(u,v)=>{let[R,y]=F[round(v*6)];return[s*7+R*sin(u*N),y,z+R*cos(u*N)]},PB);
S(1,1,(u,v)=>[s*7+(u-.5)*5,.015,z+(v-.5)*5],BM('D=vec3(.002,.002,.006);diffuseColor.a=.7*Sm(.5,.2,length(w-.5));'))}
let bm=BM('float s=sin(w.x*3.1416);D=vec3(1.,.69,.39);diffuseColor.a=.035*s*s*Sm(0.,.1,w.y)*Sm(1.,.6,w.y)*(.7+.6*vn(vec2(w.x*7.+lp.x*.1+40.,w.y*3.-e*.12)));',{blending:2,fog:false});
for(let x of[-9,-4.5,4,9])S(1,2,(u,v)=>[x*(1+.4*v)+(u-.5)*(1.6+3*v),11-4.5*v+(u-.5)*1.5,1+24*v],bm);
let l=new T.PointLight('#ffd8a8',75,55,2);l.position.set(0,7,6);g.add(l)},
_=>{for(let i=0;i<5;i++){let o=r(0,6),b=r(10,20),H=r(34,44);S(70,4,(u,v)=>{let q=u-.5;return[q*r(139,141),b+20*cos(q*PI)+v*H,-62-9*i+9*sin(u*7+o)+4*sin(u*17+o)-v*6,undefined,[u+i*2,v]]},BM('float n=floor(w.x*.5),u=w.x-2.*n,a=vn(vec2(u*70.+n*30.+e*.12,1.)),b=vn(vec2(u*9.+n*13.-e*.05,4.));D=bd(u*1.3+n*.23+w.y*.35+e*.01)*1.3;diffuseColor.a=.3*Sm(0.,.12,u)*Sm(1.,.88,u)*Sm(0.,.1,w.y)*pow(1.-w.y,1.3)*(.35+.9*a*b+.25*b)*(.75+.25*sin(lp.y*5.2-e*.8));',{blending:2,fog:false},'transformed.z+=3.*sin(e*.15+position.x*.06);transformed.x+=2.*sin(e*.1+position.z);')).frustumCulled=false}
let k=[],G=new T.BufferGeometry;for(let n=250;n--;){let a=PI+r(-1.7,1.7),q=r(.16,1.15);k.push(230*cos(q)*sin(a),230*sin(q),230*cos(q)*cos(a))}G.setAttribute('position',new T.Float32BufferAttribute(k,3));
let o=new T.Points(G,X('D=mix(vec3(.6,.75,1.),vec3(1.,.8,.7),fract(lp.x*7.));diffuseColor.a=(.45+.4*sin(e*1.3+lp.x*9.))*Sm(.5,.15,length(gl_PointCoord-.5));',0,'',new T.PointsMaterial({size:2.4,sizeAttenuation:false,transparent:true,depthWrite:false,fog:false})));o.frustumCulled=false;g.add(o)}][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}