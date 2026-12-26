// foot of the unwound coast under a low northeast sun, unrotated, origin on the ledge at the hero's feet, sea at local y -0.5; params: part 1 wet agate ledge 12 m wide with mirror puddles + nearest mountain 230 m of open dark coils (34 m apart, 19 m bands, 15 m raw groove), 2 waterfalls and peach haze, 3 five far coiled mountains, 4 deep teal sea with dark coil reflections, gold sun path and submerged rose ribbon, 5 crescent of 300 leaping spiral fish; loose 0..1 (1 see-through loops, 0 wound tight) for parts 1,2,3
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,sqrt,exp,sign,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),LO=p.loose??1,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;varying float id;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
const vec3 EN=vec3(7.6,-.5,-1.6);
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.6,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;')};m.customProgramCacheKey=_=>'loose2'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,sh=!m.transparent,P=g)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;P.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=false;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
Q=new T.PlaneGeometry(1,1),TM=9.3-2.6*LO,
MT=[[0,-97,1,1.2,PI/2],[330,-520,1.15,2.3,1],[600,-820,1.65,4.1,2.4],[-300,-560,1.25,5.2,.3],[-640,-800,1.7,3.3,1.9],[-520,-400,.9,.6,2.9]],
TB=[];for(let y=0;y<232;){let d=-.165-3.4*exp(-y/10),l=sqrt(1+d*d);TB.push([48-.165*y+34*exp(-y/10),y,d/l,1/l]);y+=.5/l}
let at=S=>{let i=max(0,min(TB.length-1,S*2|0)),q=TB[i],o=S-i/2;return[q[0]+q[2]*o,q[1]+q[3]*o,q[2],q[3]]},
hp=(t,x,z,sd,a0)=>{let a=a0-N*t,k=(1-.4*t/TM)*min(1,sqrt(max(0,t)*6)+.15,sqrt(max(0,TM-t)*3)+.1),am=LO*(4.5*B(.7,2,t)+1.5*B(1,1.6,t)),s=am*(.5+.5*sin(a*3+sd+t*1.9)+.35*sin(t*11+sd*2)),[R,y,tr,ty]=at(3+(26+8*LO)*t+x*k);R+=z*k*ty+s*.6;y-=z*k*tr+s;return[R*sin(a),y-1.5,R*cos(a),a]},
HX=([cx,cz,s,sd,a0],cs,n)=>mk(cs.length-1,n,(u,v)=>{let l=cs.length-1,i=round(u*l),[x,z]=cs[i],t=TM*v,q=hp(t,x,z,sd,a0);return[cx+q[0]*s,q[1]*s,cz+q[2]*s,i==l?28.5:z<0?19-x:x,t*260+sd*70]}),
ST=far=>X(`float x=w.x,ax=abs(x),V=length(vViewPosition),fw=fwidth(x),ns=fb(vec2(x*.35+90.,w.y*.06)),fr=Sm(1.2,.3,fw);
float ed=7.4+1.1*(vn(vec2(w.y*.35,x>0.?3.:9.))-.5)+.6*(vn(vec2(w.y*1.7,x>0.?13.:19.))-.5),gr=Sm(ed+.12+fw,ed-.12-fw,ax),st=.5+.5*sin(x*7.+7.*vn(vec2(w.y*.035,x*.15+40.)));
vec3 k=mix(vec3(.10,.16,.26),vec3(.42,.11,.14),Sm(.42,.58,vn(vec2(w.y*.013+x*.02+7.,3.))));k*=.8+.4*(st-.5)*fr+.2;k=mix(k,vec3(.46,.38,.35),.45*Sm(.93,1.,st)*Sm(.5,.12,fw));
float s1=mix(.5,vn(vec2(x*7.+20.,w.y*.045)),Sm(.16,.05,fw)),s2=vn(vec2(x*2.3+30.,w.y*.02));
vec3 raw=mix(vec3(.17,.12,.13),vec3(.34,.21,.19),ns)*(.45+.55*s1+.55*s2)*(.8+.4*vn(vec2(w.y*1.4,x*.25+60.)));raw*=1.-.6*Sm(.62,.75,s2)*Sm(.88,.75,s2);
D=mix(k,raw,gr);D*=1.-.8*Sm(.6+fw,.15,abs(ax-ed+.3));D*=1.-.5*Sm(2.,9.,x)-.15*Sm(10.,13.,x);D*=.86+.28*mix(.5,vn(vec2(x*5.,w.y*2.5)),Sm(90.,25.,V));rg=mix(.22,.9,gr);
float hz=${far?'.72*exp(-max(0.,lp.y)/60.)':'.12*exp(-max(0.,lp.y)/14.)*Sm(30.,100.,V)'};E=D*.2+vec3(.78,.58,.48)*.7*hz;D*=1.-hz;`,{roughness:.4});
[0,
_=>{
let K=new T.CatmullRomCurve3([[6.2,-.3],[0,0],[-14,-1],[-34,-9],[-56,-26],[-78,-52],[-92,-84],[-95,-115]].map(([x,z])=>V3(x,0,z))),f=x=>sign(x)*abs(x)**.33;
A(mk(26,70,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v).normalize(),q=min(1,max(0,o.x/6.2)),cf=max(0,1-q**3)**(1/3),ch=max(0,1-q**8)**.125,a=u*N,W=6*f(sin(a))*cf,y=f(cos(a));return[o.x-t.z*W,-2+2*y*(y>0?ch:1)-3.5*B(.75,1,v),o.z+t.x*W,W,-o.x*1.1-o.z*.5]}),X(`float V=length(vViewPosition),q=w.x+2.4*(fb(vec2(w.y*.2,w.x*.28)+20.)-.5)+.7*(vn(vec2(w.y*.7,w.x*.5+60.))-.5)+.2*sin(w.y*.5),q6=q*6.+1.6*vn(vec2(q*1.7+50.,w.y*.05+3.))+60.,i=floor(q6),f=q6-i,fw=fwidth(q6),fd=Sm(1.,.3,fw),nr=Sm(14.,5.,V);
vec3 c=hs(vec2(i,7.))>.75?vec3(.32,.09,.11):vec3(.07,.12,.19)*(.7+.8*hs(vec2(i,3.)));D=mix(vec3(.12,.11,.17),c,max(fd,.25));
D=mix(D,vec3(.50,.43,.38),.65*fd*Sm(.1+fw,.03,min(f,1.-f))*step(.5,hs(vec2(i+step(.5,f),5.))));D*=.78+.4*vn(vec2(q*14.,w.y*.9));
float pu=Sm(.5,.56,fb(lp.xz*.45+30.))*step(-.4,lp.y);rg=mix(.3,.06,pu);D*=1.-.5*pu;D*=1.-.4*Sm(-.15,-.6,lp.y);E=D*.12+vec3(.16,.26,.42)*.07*pu;
vec3 rd=normalize(lp+og-cameraPosition),R=normalize(vec3(rd.x+.05*(vn(lp.xz*5.+e*.3+40.)-.5),abs(rd.y)+.01,rd.z));
if(R.z<-.05&&lp.y>-.3){vec3 F[3]=vec3[3](vec3(-1.5,0.,1.7),vec3(0.,0.,1.75),vec3(1.8,-1.,1.3));for(int j=0;j<3;j++){float t=(F[j].y-lp.z)/R.z;if(t<=0.)continue;float y=R.y*t,xx=abs(lp.x+R.x*t-F[j].x),bo=Sm(.32,.1,xx)*Sm(F[j].z,F[j].z-.35,y),wi=j<2?Sm(1.,.35,xx)*Sm(.7,1.,y)*Sm(1.6,1.3,y):0.;
vec3 rc=j==0?vec3(.5,.26,.06):j==1?.1+.4*(.5+.5*cos(6.28*(y*1.4+vec3(0.,.33,.67)))):vec3(.05,.17,.4);E+=(rc*bo+(.5+.5*cos(6.28*(xx*1.6+vec3(0.,.33,.67))))*.35*wi*(1.-bo))*(.05+.35*pu)*Sm(5.,.5,t);}}
vec2 u=lp.xz*8.,o=floor(u);u=fract(u)-.5-.4*(vec2(hs(o),hs(o+9.))-.5);float z=.12+.18*hs(o+5.),d=length(u)/z;if(hs(o+17.)>.5&&d<1.&&pu<.4){D*=mix(1.,.6+.5*d,nr);E+=nr*vec3(1.,.85,.65)*.2*Sm(.45,.1,length(u/z-vec2(.35,-.3)));}`));
A(HX(MT[0],[[-9.5,0],[-9.3,1.5],[-8.5,2.3],[-7.7,2.1],[-7,.5],[-4,.1],[0,0],[4,.1],[7,.5],[7.7,2.1],[8.5,2.3],[9.3,1.5],[9.5,0],[8.6,-1.5],[5,-2.4],[0,-2.6],[-5,-2.4],[-8.6,-1.5],[-9.5,0]],520),ST(0))},
_=>{
let F=[],Z=[];MT.forEach(([cx,cz,s,sd,a0],m)=>{for(let i=0;i<(m?4:11);i++){let k=1+(m?i*1.5|0:i%5),af=r(-1,1),t=(a0-af)/N;t-=Math.floor(t);t+=k;let q=hp(t,-9.4,.5,sd,a0),a=q[3],dr=k<2?r(14,18):min(q[1]-2,r(18,36)),th=k<2?11:r(6,9),W=r(1,2.6)*(m?1.5:1),n=F.length;
F.push(mk(2,12,(u,v)=>{let v1=1-v,o=.4+th*sqrt(v1)*.8,x=(u-.5)*W*(1+.9*v1);return[cx+s*(q[0]+x*cos(a)+o*sin(a)),s*(q[1]-dr*v1),cz+s*(q[2]-x*sin(a)+o*cos(a)),u+2*n,v1]}));
for(let j=0;j<2;j++)Z.push([cx+s*(q[0]+(th+j)*sin(a)),s*(q[1]-dr+2),cz+s*(q[2]+(th+j)*cos(a)),s*r(8,15),s*r(4,7)])}
if(m)for(let j=0;j<5;j++)Z.push([cx+r(-110,110)*s,r(4,16),cz+90*s+r(-20,20),r(120,220),r(26,50)])});
A(c.lib.mergeGeometries(F),BM('float n=floor(w.x*.5),u=clamp(w.x-2.*n,0.,1.),a=abs(u-.5)*2.,s=.6*vn(vec2(u*7.+n*9.,w.y*7.-e*1.5+90.))+.4*vn(vec2(u*19.+n*5.,w.y*15.-e*2.6+90.));D=mix(vec3(.5,.62,.74),vec3(.95,.9,.84),s);diffuseColor.a=(.25+.75*s)*Sm(1.,.35,a+.5*(s-.5))*Sm(0.,.03,w.y)*Sm(1.,.6,w.y);'));
Z.sort((a,b)=>a[2]-b[2]);
I(Z.length,Q,BM('vec2 q=(w-.5)*2.;float n=fb(q*1.6+id*3.+vec2(e*.05,20.));D=mix(vec3(.60,.54,.62),vec3(.95,.72,.56),Sm(-.6,.7,q.x+q.y+n-.5));diffuseColor.a=.3*Sm(.9,.15,length(q)+.7*(n-.5))*Sm(1.,.75,length(q));',0,`transformed=${BB.replace('position.x','position.x*instanceMatrix[0][0]').replace('position.y','position.y*instanceMatrix[1][1]')}/vec3(instanceMatrix[0][0],instanceMatrix[1][1],instanceMatrix[2][2]);`),(d,i)=>{let[x,y,z,a,b]=Z[i];d.position.set(x,y,z);d.scale.set(a,b,a)})},
_=>{let cs=[[-9.5,0],[-8.5,2.3],[-7,.5],[0,0],[7,.5],[8.5,2.3],[9.5,0],[5,-2.4],[-5,-2.4],[-9.5,0]];A(c.lib.mergeGeometries(MT.slice(1).map(m=>HX(m,cs,240))),ST(1),false)},
_=>{A(mk(1,1,(u,v)=>[(u-.5)*3000,-.5,(v-.5)*3000]),BM(`vec3 P=lp+og,rd=normalize(P-cameraPosition);float V=length(P-cameraPosition);vec2 q=lp.xz,eq=q-EN.xz;float rr=length(eq)+.001;
vec2 n=(vec2(vn(q*1.1+vec2(e*.5,9.)),vn(q*1.1+vec2(40.,-e*.45)))-.5)*.09*Sm(60.,8.,V)+(vec2(vn(q*vec2(.1,.35)+e*.12),vn(q*vec2(.1,.35)+vec2(70.,-e*.1)))-.5)*.10*Sm(420.,40.,V)+(vec2(vn(q*vec2(.03,.05)+e*.03),vn(q*vec2(.03,.05)+vec2(30.,-e*.03)))-.5)*.04;
n+=eq/rr*.16*sin(rr*7.-e*4.)*exp(-rr*.45);
vec3 No=normalize(vec3(n.x,1.,n.y)),RR=reflect(rd,No);RR.y=abs(RR.y)+.008;RR=normalize(RR);float fr=mix(.14,1.,pow(1.-clamp(dot(-rd,No),0.,1.),2.6)),mr=0.;
vec3 k=mix(vec3(.74,.58,.50),vec3(.10,.28,.54),Sm(0.,.5,RR.y));k=mix(k,vec3(.68,.77,.84),.15);
vec3 C[6]=vec3[6](${MT.map(m=>`vec3(${m.slice(0,3).map(v=>v.toFixed(2))})`)});
for(int i=5;i>=0;i--){vec3 c=C[i];float a=dot(RR.xz,RR.xz)+1e-5,t=dot(c.xy-q,RR.xz)/a;if(t<=0.)continue;float y=RR.y*t/c.z,d=length(q+RR.xz*t-c.xy)/c.z,pr=48.-.165*y+34.*exp(-y/10.),m=Sm(pr+2.,pr-2.,d)*step(y,228.);if(m<=0.)continue;
float bw=abs(fract(y/34.+.2)-.5),b=Sm(.33,.26,bw),hz=min(1.,1.-exp(-t*t*8e-7)+(i>0?.5:.1)*exp(-y/45.));vec3 s=mix(vec3(.05,.08,.14),vec3(.24,.07,.09),Sm(.35,.65,vn(vec2(y*.07+float(i)*9.,3.))));s=mix(s,vec3(.13,.085,.085),Sm(.23,.19,bw));k=mix(k,mix(s,vec3(.74,.58,.52),hz),m*(.1+.85*b));}
vec2 ov=rd.xz/max(.35,-rd.y)*.75,s=q+ov*24.+n*22.;vec3 U=mix(vec3(.015,.13,.19),vec3(.05,.33,.37),fb(s*.08+40.));U+=vec3(.3,.5,.45)*.15*pow(1.-abs(2.*vn(s*.33+n*5.+e*.15)-1.),7.);
float dp=24.*Sm(0.,26.,eq.x);vec2 a=q+ov*dp+n*dp*.6;float x=a.x-EN.x;if(x>-.3){float z=(a.y-EN.z+26.*sin(x*.07)*Sm(0.,12.,x))/sqrt(1.+pow(1.82*cos(x*.07)*Sm(0.,12.,x),2.)),W=mix(.07,7.5,Sm(0.,30.,x)),m=Sm(W,W*.86,abs(z));
vec3 ro=mix(vec3(.50,.06,.11),vec3(.90,.24,.28),.5+.5*sin(z*2.6+3.*vn(vec2(x*.12,z*.2+30.))));mr=m*Sm(-.3,.2,x);U=mix(U,mix(ro,U,.05),mr);U+=vec3(1.,.13,.25)*.4*exp(-abs(z)/(W+.12)*1.6)*Sm(34.,0.,x)*Sm(-.3,.2,x);}
float cr=Sm(1.,2.2,rr)*Sm(7.6,4.6,rr);U+=(.5+.5*cos(6.28*(vn(q*1.3+e*.25)*1.7+vec3(0.,.33,.67))))*.1*cr*Sm(.35,.7,vn(q*2.1-e*.3));
D=mix(U,k,fr*(1.-.35*cr)*(1.-.55*mr*Sm(160.,40.,V)));
float sd=max(0.,dot(RR,normalize(vec3(.88,.32,-.34))));D+=vec3(1.,.63,.32)*(2.*pow(sd,260.)+.75*pow(sd,18.)*Sm(.55,.78,vn(q*vec2(.8,1.9)+vec2(e*.3,-e*.2)))*Sm(.3,.6,vn(q*vec2(.12,.3)+20.)));D+=vec3(.7,.75,.8)*.2*Sm(.75,1.,sin(rr*7.-e*4.))*exp(-rr*.7);
float dl=min(min(sg(q,vec2(.2,0.),vec2(-14.,-1.)),sg(q,vec2(-14.,-1.),vec2(-34.,-9.))),sg(q,vec2(-34.,-9.),vec2(-56.,-26.)))-6.,wv=.35+.25*sin(e*.7+vn(q*.4)*6.),dm=length(q-vec2(0.,-97.))-83.5;D*=1.-.4*Sm(1.4,0.,dl);
D=mix(D,vec3(.70,.76,.80),.5*(Sm(.3,.05,abs(dl-wv))+.7*Sm(1.4,.2,abs(dm-wv*3.)))*Sm(.3,.65,vn(q*2.6+e*.1)));
#ifdef USE_FOG
D=mix(D,fogColor,Sm(450.,1300.,V));
#endif
`,{transparent:false,depthWrite:true}),false)},
_=>{
let PR=[[.5,.01],[.38,.16],[.12,.26],[-.15,.22],[-.36,.09],[-.48,.03]],
G=c.lib.mergeGeometries([mk(8,5,(u,v)=>{let[z,y]=PR[round(v*5)],a=u*N;return[(y*.42+.004)*sin(a),y*cos(a),z]}),mk(4,1,(u,v)=>{let s=(u-.5)*2;return[0,s*(.025+.115*v),-.46-.3*v+.21*v*(1-s*s),u*.98+2.01,v]}),mk(2,1,(u,v)=>[0,.2+.03*sin(u*PI)+v*(.03+.08*sin(u*PI)),.2-.38*u-.12*v,u*.98+2.01,v])]);
I(300,G,X(`vec3 K[5]=vec3[5](vec3(.0137,.55,.144),vec3(1.,.102,.188),vec3(.016,.56,.68),vec3(.254,.074,1.),vec3(1.,.434,.03));vec3 k=K[int(mod(floor(id+.5),5.))];
if(w.x>1.5){float s=.5+.5*cos((w.x-2.)*38.);D=k*(.25+.5*s);E=k*(.08+.25*s);}else{vec2 q=lp.zy*vec2(1.,1.2);float R=length(q),s=abs(fract(R*5.6-atan(q.y,q.x)/6.28318)-.5)*2.,b=Sm(.95,.5,s),d=length(lp.zy-vec2(.33,.05));D=k*mix(.1,.85,b)*(.75+.25*Sm(-.2,.15,lp.y))+.02*b;E=k*.5*mix(.1,1.,b);if(d<.06){D=vec3(.9);E=vec3(1.,.9,.62)*.7;}if(d<.028){D=vec3(.01);E=vec3(0.);}}`,{roughness:.16},`{float a=float(gl_InstanceID),u=fract(hs(vec2(a,1.))+e*.018),ph=mix(-.3,2.3,u),R=1.3+(.6+5.2*sin(3.14*u))*hs(vec2(a,2.));vec3 F=vec3(cos(ph),0.,sin(ph)),P=EN+vec3(sin(ph)*R,.03+.05*sin(e*2.+a),-cos(ph)*R);
if(a<11.5){float n=a*.524+.15*sin(e+a);P=EN+vec3(sin(n)*.42,.1+.05*sin(e*3.+a),cos(n)*.42);F=normalize(vec3(-sin(n),.45,-cos(n)));}
else if(hs(vec2(a,8.))>.76){float k=fract(e*(.3+.15*hs(vec2(a,5.)))+hs(vec2(a,9.)))*2.,H=.5+.9*hs(vec2(a,7.));if(k<1.){P+=F*(k-.5)*1.5;P.y+=4.*k*(1.-k)*H-.15;F=normalize(F+vec3(0.,(1.-2.*k)*1.7*H,0.));}else P.y-=.8;}
vec3 S=normalize(cross(vec3(0.,1.,0.),F));mat3 M=mat3(S,cross(F,S),F);vec3 b=position;b.x+=.13*sin(e*8.+a+b.z*4.)*Sm(.2,-.8,b.z);transformed=P+M*b*(.16+.18*hs(vec2(a,6.)))*Sm(0.,.04,u)*Sm(1.,.95,u);vNormal=normalize(normalMatrix*(M*normal));}`));
I(150,Q,BM('vec2 q=(w-.5)*2.;float R=length(q);if(R>1.)discard;D=mix(vec3(.4,.58,.7),vec3(1.1,.95,.75),Sm(.5,.1,length(q-vec2(.25,.3))));diffuseColor.a=.3+.6*Sm(.6,.1,length(q-vec2(.25,.3)));',0,`{float a=float(gl_InstanceID),s=floor(a/6.),k=fract(e*.75+hs(vec2(s,3.))),ph=mix(-.25,2.1,hs(vec2(s,1.))),R=1.6+4.6*hs(vec2(s,2.)),d=a*2.4;transformed=${BB}*(.02+.035*hs(vec2(a,4.)))+EN+vec3(sin(ph)*R+cos(d)*.45*k,3.2*k*(1.-k)*(.4+.8*hs(vec2(a,6.))),-cos(ph)*R+sin(d)*.45*k);}`))}
][p.part]();
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}