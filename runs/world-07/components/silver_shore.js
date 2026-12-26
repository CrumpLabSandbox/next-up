// foot of the unwound coast in morning sun, unrotated, origin on the ledge at the hero's feet, sea at local y -0.5; params: part 1 wet agate ledge 12 m wide + nearest mountain 230 m of loose coils with raw groove, 2 waterfalls and peach haze, 3 five far coiled mountains, 4 silver sea with reflections, seabed and submerged rose ribbon, 5 crescent of 320 glowing leaping spiral fish, 6 dripping rose thread from hand (0.585,1.475,-0.6) to the sea at (7.6,-0.5,-1.6), 7 silver leaves, 8 fireworks overlay on the statue man's screen (head joints); loose 0..1 (1 sagging loops, 0 wound tight) for parts 1,2,3
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt,exp,sign,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),LO=p.loose??1,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
const vec3 EN=vec3(7.6,-.5,-1.6);
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;')};m.customProgramCacheKey=_=>'shore27'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,sh=!m.transparent,P=g)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;P.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=false;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
Q=new T.PlaneGeometry(1,1),TM=9.3,
MT=[[0,-97,1,1.2,PI/2],[330,-520,1.15,2.3,1],[600,-820,1.65,4.1,2.4],[-300,-560,1.25,5.2,.3],[-640,-800,1.7,3.3,1.9],[-520,-400,.9,.6,2.9]],
TB=[];for(let y=0;y<232;){let d=-.165-3.4*exp(-y/10),l=sqrt(1+d*d);TB.push([48-.165*y+34*exp(-y/10),y,d/l,1/l]);y+=.5/l}
let at=S=>{let i=max(0,min(TB.length-1,S*2|0)),q=TB[i],o=S-i/2;return[q[0]+q[2]*o,q[1]+q[3]*o,q[2],q[3]]},
hp=(t,x,z,sd,a0)=>{let a=a0-N*t,k=(1-.4*t/TM)*min(1,sqrt(max(0,t)*6)+.15,sqrt(max(0,TM-t)*3)+.1),am=4.5*LO*B(.7,2,t),s=am*(.5+.5*sin(a*3+sd+t*1.9)+.35*sin(t*11+sd*2)),[R,y,tr,ty]=at(3+26*t+x*k);R+=z*k*ty+s*.6;y-=z*k*tr+s;return[R*sin(a),y-1.5,R*cos(a),a]},
HX=([cx,cz,s,sd,a0],cs,n)=>mk(cs.length-1,n,(u,v)=>{let l=cs.length-1,i=round(u*l),[x,z]=cs[i],t=TM*v,q=hp(t,x,z,sd,a0);return[cx+q[0]*s,q[1]*s,cz+q[2]*s,i==l?28.5:z<0?19-x:x,t*260+sd*70]}),
ST=far=>X(`float x=w.x,ax=abs(x),V=length(vViewPosition),ns=fb(vec2(x*.35+90.,w.y*.06)),fr=Sm(1.2,.3,fwidth(x));
float ed=7.4+1.3*(vn(vec2(w.y*.35,x>0.?3.:9.))-.5)+.5*(vn(vec2(w.y*1.7,x>0.?13.:19.))-.5),gr=Sm(ed+.25,ed-.25,ax),st=.5+.5*sin(x*3.4+7.*vn(vec2(w.y*.035,x*.15+40.)));
vec3 k=mix(vec3(.15,.22,.33),vec3(.47,.17,.19),Sm(.42,.58,vn(vec2(w.y*.013+x*.02+7.,3.))));k*=.65+.35*fr+.55*(st-.5)*fr;k=mix(k,vec3(.74,.67,.62),.4*Sm(.88,1.,st)*fr);
vec3 raw=mix(vec3(.46,.29,.25),vec3(.68,.51,.43),ns)*(.7+.5*vn(vec2(w.y*1.4,x*.25+60.)));raw*=1.-.55*Sm(ed-1.8,ed,ax);
D=mix(k,raw,gr);D*=1.-.6*Sm(10.,14.,x);D*=.86+.28*mix(.5,vn(vec2(x*5.,w.y*2.5)),Sm(90.,25.,V));rg=mix(.26,.88,gr);
float hz=${far?'.72*exp(-max(0.,lp.y)/60.)':'.4*exp(-max(0.,lp.y)/14.)*Sm(30.,100.,V)'};E=D*.12+vec3(.8,.58,.43)*.8*hz;D*=1.-hz;`,{roughness:.4});
[0,
_=>{
let K=new T.CatmullRomCurve3([[6.2,-.3],[0,0],[-14,-1],[-34,-9],[-56,-26],[-78,-52],[-92,-84],[-95,-115]].map(([x,z])=>V3(x,0,z))),f=x=>sign(x)*abs(x)**.33;
A(mk(26,70,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v).normalize(),q=min(1,max(0,o.x/6.2)),cf=max(0,1-q**3)**(1/3),ch=max(0,1-q**8)**.125,a=u*N,W=6*f(sin(a))*cf,y=f(cos(a));return[o.x-t.z*W,-2+2*y*(y>0?ch:1)-3.5*B(.75,1,v),o.z+t.x*W,W,-o.x*1.1-o.z*.5]}),X(`float V=length(vViewPosition),q=w.x+1.8*(fb(vec2(w.y*.16,w.x*.25)+20.)-.5)+.25*sin(w.y*.5),b=vn(vec2(q*1.5+50.,1.)),l=abs(fract(q*1.9)-.5),fd=Sm(.6,.15,fwidth(q)*1.9),nr=Sm(14.,5.,V);
D=mix(vec3(.12,.19,.28),vec3(.43,.16,.18),Sm(.4,.6,b));D=mix(D,vec3(.64,.56,.5),.6*fd*Sm(.38,.5,l)*step(.35,hs(vec2(floor(q*1.9+.5),7.))));D*=.78+.4*vn(vec2(q*9.,w.y*.6));
float pu=Sm(.52,.6,fb(lp.xz*.5+30.))*step(-.4,lp.y);rg=mix(.32,.07,pu);D*=1.-.35*pu;D*=1.-.4*Sm(-.15,-.6,lp.y);E=D*.1+vec3(.3,.42,.55)*.1*pu;
vec2 u=lp.xz*8.,o=floor(u);u=fract(u)-.5-.4*(vec2(hs(o),hs(o+9.))-.5);float z=.12+.18*hs(o+5.),d=length(u)/z;if(hs(o+17.)>.5&&d<1.&&pu<.4){D*=mix(1.,.6+.5*d,nr);E+=nr*vec3(1.,.9,.75)*.6*Sm(.45,.1,length(u/z-vec2(.35,-.3)));}`));
A(HX(MT[0],[[-9.5,0],[-9.3,1.5],[-8.5,2.3],[-7.7,2.1],[-7,.5],[-4,.1],[0,0],[4,.1],[7,.5],[7.7,2.1],[8.5,2.3],[9.3,1.5],[9.5,0],[8.6,-1.5],[5,-2.4],[0,-2.6],[-5,-2.4],[-8.6,-1.5],[-9.5,0]],520),ST(0))},
_=>{
let F=[],Z=[];MT.forEach(([cx,cz,s,sd,a0],m)=>{for(let i=0;i<(m?4:11);i++){let k=1+(m?i*1.7|0:i%5),af=r(-1,1),t=(a0-af)/N;t-=Math.floor(t);t+=k;let q=hp(t,-9.4,.5,sd,a0),a=q[3],dr=k<2?r(7,9):min(q[1]-2,r(18,36)),th=k<2?11:r(6,9),W=r(1,2.6)*(m?1.5:1),n=F.length;
F.push(mk(2,12,(u,v)=>{let v1=1-v,o=.4+th*sqrt(v1)*.8,x=(u-.5)*W*(1+.9*v1);return[cx+s*(q[0]+x*cos(a)+o*sin(a)),s*(q[1]-dr*v1),cz+s*(q[2]-x*sin(a)+o*cos(a)),u+2*n,v1]}));
for(let j=0;j<2;j++)Z.push([cx+s*(q[0]+(th+j)*sin(a)),s*(q[1]-dr+2),cz+s*(q[2]+(th+j)*cos(a)),s*r(8,15),s*r(4,7)])}
if(m)for(let j=0;j<5;j++)Z.push([cx+r(-110,110)*s,r(4,16),cz+90*s+r(-20,20),r(120,220),r(26,50)])});
A(c.lib.mergeGeometries(F),BM('float n=floor(w.x*.5),u=clamp(w.x-2.*n,0.,1.),a=abs(u-.5)*2.,s=.6*vn(vec2(u*7.+n*9.,w.y*7.-e*1.5+90.))+.4*vn(vec2(u*19.+n*5.,w.y*15.-e*2.6+90.));D=mix(vec3(.62,.72,.82),vec3(1.,.96,.9),s);diffuseColor.a=(.3+.75*s)*Sm(1.,.35,a+.5*(s-.5))*Sm(0.,.03,w.y)*Sm(1.,.6,w.y);'));
Z.sort((a,b)=>a[2]-b[2]);
I(Z.length,Q,BM('vec2 q=(w-.5)*2.;float n=fb(q*1.6+id*3.+vec2(e*.05,20.));D=mix(vec3(.72,.62,.62),vec3(.98,.76,.58),Sm(-.6,.7,q.x+q.y+n-.5));diffuseColor.a=.42*Sm(.9,.15,length(q)+.7*(n-.5))*Sm(1.,.75,length(q));',0,`transformed=${BB.replace('position.x','position.x*instanceMatrix[0][0]').replace('position.y','position.y*instanceMatrix[1][1]')}/vec3(instanceMatrix[0][0],instanceMatrix[1][1],instanceMatrix[2][2]);`),(d,i)=>{let[x,y,z,a,b]=Z[i];d.position.set(x,y,z);d.scale.set(a,b,a)})},
_=>{let cs=[[-9.5,0],[-8.5,2.3],[-7,.5],[0,0],[7,.5],[8.5,2.3],[9.5,0],[5,-2.4],[-5,-2.4],[-9.5,0]];A(c.lib.mergeGeometries(MT.slice(1).map(m=>HX(m,cs,240))),ST(1),false)},
_=>{A(mk(1,1,(u,v)=>[(u-.5)*3000,-.5,(v-.5)*3000]),BM(`vec3 P=lp+og,rd=normalize(P-cameraPosition);float V=length(P-cameraPosition);vec2 q=lp.xz,eq=q-EN.xz;float rr=length(eq)+.001;
vec2 n=(vec2(vn(q*1.1+vec2(e*.5,9.)),vn(q*1.1+vec2(40.,-e*.45)))-.5)*.09*Sm(60.,8.,V)+(vec2(vn(q*.22+e*.12),vn(q*.22+vec2(70.,-e*.1)))-.5)*.10*Sm(420.,40.,V)+(vec2(vn(q*vec2(.03,.05)+e*.03),vn(q*vec2(.03,.05)+vec2(30.,-e*.03)))-.5)*.04;
n+=eq/rr*.16*sin(rr*7.-e*4.)*exp(-rr*.45);
vec3 No=normalize(vec3(n.x,1.,n.y)),RR=reflect(rd,No);RR.y=abs(RR.y)+.008;RR=normalize(RR);float fr=mix(.14,1.,pow(1.-clamp(dot(-rd,No),0.,1.),2.6));
vec3 k=mix(vec3(.86,.66,.5),vec3(.15,.35,.62),Sm(0.,.55,RR.y));k=mix(k,vec3(.68,.77,.84),.42);
vec3 C[6]=vec3[6](${MT.map(m=>`vec3(${m.slice(0,3).map(v=>v.toFixed(2))})`)});
for(int i=5;i>=0;i--){vec3 c=C[i];float a=dot(RR.xz,RR.xz)+1e-5,t=dot(c.xy-q,RR.xz)/a;if(t<=0.)continue;float y=RR.y*t/c.z,d=length(q+RR.xz*t-c.xy)/c.z,pr=48.-.165*y+34.*exp(-y/10.),m=Sm(pr+2.,pr-2.,d)*step(y,228.);if(m<=0.)continue;
float b=Sm(.5,.4,abs(fract(y/25.+.3)-.5)),hz=min(1.,1.-exp(-t*t*8e-7)+(i>0?.55:.15)*exp(-y/45.));vec3 s=mix(vec3(.16,.22,.32),vec3(.48,.24,.23),Sm(.35,.65,vn(vec2(y*.07+float(i)*9.,3.))));k=mix(k,mix(s,vec3(.88,.68,.52),hz),m*(.25+.65*b));}
vec2 ov=rd.xz/max(.35,-rd.y)*.75,s=q+ov*24.+n*22.;vec3 U=mix(vec3(.05,.27,.32),vec3(.17,.45,.45),fb(s*.08+40.));U+=vec3(.3,.5,.45)*.45*pow(1.-abs(2.*vn(s*.33+n*5.+e*.15)-1.),7.);
float dp=24.*Sm(0.,26.,eq.x);vec2 a=q+ov*dp+n*dp*.6;float x=a.x-EN.x;if(x>-.3){float z=(a.y-EN.z+26.*sin(x*.07)*Sm(0.,12.,x))/sqrt(1.+pow(1.82*cos(x*.07)*Sm(0.,12.,x),2.)),W=mix(.07,7.5,Sm(0.,30.,x)),m=Sm(W,W*.86,abs(z));
vec3 ro=mix(vec3(.46,.10,.14),vec3(.86,.28,.29),.5+.5*sin(z*2.6+3.*vn(vec2(x*.12,z*.2+30.))));U=mix(U,mix(ro,U,.22),m*Sm(-.3,.2,x));U+=vec3(1.,.13,.25)*.55*exp(-abs(z)/(W+.12)*1.6)*Sm(34.,0.,x)*Sm(-.3,.2,x);}
float cr=Sm(1.,2.2,rr)*Sm(7.6,4.6,rr);U+=(.5+.5*cos(6.28*(vn(q*1.3+e*.25)*1.7+vec3(0.,.33,.67))))*.42*cr*Sm(.35,.7,vn(q*2.1-e*.3));
D=mix(U,k,fr*(1.-.35*cr));D+=vec3(1.,.85,.62)*2.2*pow(max(0.,dot(RR,normalize(vec3(.82,.42,.25)))),260.);D+=vec3(.8,.85,.9)*.35*Sm(.75,1.,sin(rr*7.-e*4.))*exp(-rr*.7);
float dl=min(min(sg(q,vec2(.2,0.),vec2(-14.,-1.)),sg(q,vec2(-14.,-1.),vec2(-34.,-9.))),sg(q,vec2(-34.,-9.),vec2(-56.,-26.)))-6.,wv=.35+.25*sin(e*.7+vn(q*.4)*6.),dm=length(q-vec2(0.,-97.))-83.5;D*=1.-.4*Sm(1.4,0.,dl);
D=mix(D,vec3(.88,.92,.93),.65*(Sm(.3,.05,abs(dl-wv))+.7*Sm(1.4,.2,abs(dm-wv*3.)))*Sm(.3,.65,vn(q*2.6+e*.1)));
#ifdef USE_FOG
D=mix(D,fogColor,Sm(450.,1300.,V));
#endif
`,{transparent:false,depthWrite:true}),false)},
_=>{
let PR=[[.5,.004],[.36,.22],[.1,.35],[-.15,.32],[-.36,.13],[-.48,.05]],
G=c.lib.mergeGeometries([mk(8,5,(u,v)=>{let[z,y]=PR[round(v*5)],a=u*N;return[(y*.36+.006)*sin(a),y*cos(a),z]}),mk(3,1,(u,v)=>{let s=(u-.5)*2;return[0,s*(.04+.22*v),-.46-.38*v+.12*v*(1-s*s),u*.98+2.01,v]}),mk(2,1,(u,v)=>[0,.3+.04*sin(u*PI)+v*(.06+.11*sin(u*PI)),.2-.38*u-.12*v,u*.98+2.01,v])]);
I(320,G,X(`vec3 K[5]=vec3[5](vec3(.0137,.55,.144),vec3(1.,.102,.188),vec3(.016,.56,.68),vec3(.254,.074,1.),vec3(1.,.434,.03));vec3 k=K[int(mod(floor(id+.5),5.))];
if(w.x>1.5){float s=.5+.5*cos((w.x-2.)*38.);D=k*(.35+.6*s);E=k*(.12+.4*s);}else{vec2 q=lp.zy*vec2(1.,1.2);float R=length(q),s=abs(fract(R*5.6-atan(q.y,q.x)/6.28318)-.5)*2.,b=Sm(.95,.5,s),d=length(lp.zy-vec2(.31,.07));D=k*mix(.18,.9,b)+.05*b;E=k*.7*mix(.12,1.,b);if(d<.08){D=vec3(.9);E=vec3(1.,.9,.62)*.6;}if(d<.04){D=vec3(.01);E=vec3(0.);}}`,{roughness:.16},`{float a=float(gl_InstanceID),u=fract(hs(vec2(a,1.))+e*.018),ph=mix(-.3,2.3,u),R=1.3+(.6+5.2*sin(3.14*u))*hs(vec2(a,2.));vec3 F=vec3(cos(ph),0.,sin(ph)),P=EN+vec3(sin(ph)*R,.03+.05*sin(e*2.+a),-cos(ph)*R);
if(a<11.5){float n=a*.524+.15*sin(e+a);P=EN+vec3(sin(n)*.42,.1+.05*sin(e*3.+a),cos(n)*.42);F=normalize(vec3(-sin(n),.45,-cos(n)));}
else if(hs(vec2(a,8.))>.76){float k=fract(e*(.3+.15*hs(vec2(a,5.)))+hs(vec2(a,9.)))*2.,H=.5+.9*hs(vec2(a,7.));if(k<1.){P+=F*(k-.5)*1.5;P.y+=4.*k*(1.-k)*H-.15;F=normalize(F+vec3(0.,(1.-2.*k)*1.7*H,0.));}else P.y-=.8;}
vec3 S=normalize(cross(vec3(0.,1.,0.),F));mat3 M=mat3(S,cross(F,S),F);vec3 b=position;b.x+=.13*sin(e*8.+a+b.z*4.)*Sm(.2,-.8,b.z);transformed=P+M*b*(.14+.165*hs(vec2(a,6.)))*Sm(0.,.04,u)*Sm(1.,.95,u);vNormal=normalize(normalMatrix*(M*normal));}`));
I(150,Q,BM('vec2 q=(w-.5)*2.;float R=length(q);if(R>1.)discard;D=mix(vec3(.6,.75,.85),vec3(1.4,1.3,1.1),Sm(.5,.1,length(q-vec2(.25,.3))));diffuseColor.a=.35+.6*Sm(.6,.1,length(q-vec2(.25,.3)));',0,`{float a=float(gl_InstanceID),s=floor(a/6.),k=fract(e*.75+hs(vec2(s,3.))),ph=mix(-.25,2.1,hs(vec2(s,1.))),R=1.6+4.6*hs(vec2(s,2.)),d=a*2.4;transformed=${BB}*(.02+.035*hs(vec2(a,4.)))+EN+vec3(sin(ph)*R+cos(d)*.45*k,3.2*k*(1.-k)*(.4+.8*hs(vec2(a,6.))),-cos(ph)*R+sin(d)*.45*k);}`))},
_=>{
let K=new T.CatmullRomCurve3([[.585,1.475,-.6],[1.05,1.16,-.2],[1.9,.72,.3],[3.4,.3,.35],[5,.12,-.2],[6.1,.03,-.8],[6.9,-.22,-1.2],[7.6,-.56,-1.6]].map(a=>V3(...a))),SW='transformed.y+=.012*sin(e*2.3+position.x*3.)*Sm(.6,1.6,position.x)*Sm(7.4,5.,position.x);';
A(mk(8,90,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(0,1,0).cross(t).normalize(),k=.011+.014*v**3;o.addScaledVector(m,cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z]}),X('float pu=exp(-pow((w.y-1.2*fract(e*.35))/.05,2.));D=vec3(.8,.25,.32);E=vec3(1.,.17,.29)*1.7+vec3(1.,.63,.69)*1.6*pu;',0,SW),true);
for(let q of[0,1])A(mk(1,70,(u,v)=>{let o=K.getPoint(v),k=(u-.5)*.3;return[o.x,o.y+(q?k:0),o.z+(q?0:k)]}),BM('float a=max(0.,1.-abs(w.x-.5)*2.);D=vec3(1.,.14,.27);diffuseColor.a=.6*a*a*a;',{fog:false},SW));
I(64,Q,BM('vec2 q=(w-.5)*2.;float R=length(q);if(R>1.)discard;D=mix(vec3(1.,.42,.5),vec3(1.5,1.4,1.3),Sm(.55,.1,length(q-vec2(.25,.3))));diffuseColor.a=.5+.5*Sm(.6,.1,length(q-vec2(.25,.3)));',0,`{float a=float(gl_InstanceID),k=a<34.?0.:fract(e*.7+hs(vec2(a,3.)));transformed=${BB}*(.022+.02*hs(vec2(a,4.)))*vec3(1.,1.+k,1.)-vec3(0.,.018+k*k*instanceMatrix[3].y*Sm(0.,.2,instanceMatrix[3].y),0.);}`),(d,i)=>{let o=K.getPoint(.04+.9*((i*.618)%1));d.position.copy(o)})},
_=>{I(18,mk(2,6,(u,v)=>{let W=.07*max(0,sin(PI*min(1,v*1.04)))**.8,x=2*u-1;return[x*W,.025*abs(x)+.05*sin(v*PI),(v-.5)*.24]}),X('float a=abs(w.x-.5);D=mix(vec3(.62,.70,.74),vec3(.92,.95,.95),Sm(.0,.4,a))*(1.-.35*Sm(.3,.5,abs(fract(w.y*7.-a*2.)-.5)));if(a<.05)D=vec3(.5,.58,.56);E=D*.25;',{metalness:.35,roughness:.28},`{float a=float(gl_InstanceID),t=a*2.4+e*(.35+.04*mod(a,4.)),R=3.4+.32*a;vec3 F=normalize(vec3(cos(t),.5*sin(e*.9+a),-sin(t))),U=normalize(vec3(sin(e*1.3+a*2.),1.,cos(e*1.1+a))),S=normalize(cross(U,F));mat3 M=mat3(S,cross(F,S),F);transformed=M*position*1.15+vec3(sin(t)*R,2.6+.13*a+.8*sin(e*.5+a*1.7),cos(t)*R-2.);vNormal=normalize(normalMatrix*(M*normal));}`))},
_=>{let sp=new T.Group,hd=new T.Group,H=new T.Group;sp.userData.joint='spine';sp.position.y=.74;hd.userData.joint='head';hd.position.y=.53;H.scale.setScalar(1.15);H.position.y=.03;hd.add(H);sp.add(hd);g.add(sp);
for(let i of[-1,1]){let s=i<0?'L':'R',a=new T.Group,b=new T.Group,o=new T.Mesh(new T.BoxGeometry(.17,.1,.32),new T.MeshBasicMaterial);a.userData.joint='leg'+s;a.position.set(i*.12,.72,0);b.userData.joint='shin'+s;b.position.y=-.34;o.position.set(0,-.33,-.05);o.visible=false;b.add(o);a.add(b);g.add(a)}
A(mk(12,10,(u,v,a=2*u-1,b=2*v-1)=>[a*.17,.2+b*.132,-.186-.022*(1-a*a)*(1-b*b)]),BM(`vec2 q=(w-.5)*vec2(2.5,1.96);vec3 k=vec3(0.);for(int i=0;i<7;i++){float I=float(i),T=e*.45+I*.29,f=fract(T),s=floor(T)+I*7.;vec2 o=q-vec2((hs(vec2(s,1.))<.5?-1.:1.)*(.55+.45*hs(vec2(s,2.))),-.5+1.3*hs(vec2(s,3.)));float d=length(o),a=atan(o.y,o.x+1e-4);k+=(.55+.5*cos(6.28*(hs(vec2(s,4.))+vec3(0.,.33,.67))))*(Sm(.05,.01,abs(d-.36*sqrt(f)))*pow(.5+.5*cos(a*10.),5.)+.6*Sm(.05,0.,d)*Sm(.2,0.,f))*(1.-f);}D=k*2.;diffuseColor.a=min(1.,max(k.r,max(k.g,k.b))*1.5);`,{blending:2,fog:false}),false,H)}
][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}