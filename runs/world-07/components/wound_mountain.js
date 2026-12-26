// the greatest mountain fully wound, 420 m tall, unrotated, origin on the axis at sea level: tight solid coils (14 turns, 30 m pitch) of ancient stone in crisp grey, ochre and green layers with moss, dark cracks and faint inner veins; level wet summit r 30 m at local y 420 with sky-reflecting puddles, moss patches and a mossy five-turn groove. Ledge at turn n (0-12.6): angle 2 pi n (x=r sin, z=-r cos), height 30(n+1), outer radius 132-102 min(1,n/13); params: part 1 stone, 2 ferns, crystals, rim rocks and staggered stranded waterfalls
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,round}=Math,N=2*PI,e={value:0},r=c.range,NT=14,P=30,HT=420,R=n=>132-102*min(1,n/13),
h='#define Sm smoothstep'+NL+`uniform float e;varying vec2 w;varying vec3 lp;varying float id;float H=0.;float rg=-1.;
const vec3 SD=vec3(.86,.26,-.44);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float T3(vec3 q,vec3 n){n*=n;q+=200.;return vn(q.zy)*n.x+vn(q.xz)*n.y+vn(q.xy)*n.z;}
float F3(vec3 q,vec3 n){n*=n;q+=200.;return fb(q.zy)*n.x+fb(q.xz)*n.y+fb(q.xy)*n.z;}
vec3 CO(float t){vec3 K[5]=vec3[5](vec3(1.,.22,.03),vec3(.02,.55,.52),vec3(.50,.66,.95),vec3(1.,.10,.24),vec3(.34,.10,.95));t=fract(t)*5.;int i=min(int(t),4);return mix(K[i],K[(i+1)%5],Sm(.6,1.,t-float(i)));}
`,
FA='float fa=min(1.,abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition))));vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;vec3 AM=vec3(.30,.35,.40)*(.55+.45*wn.y),rm=vec3(1.,.58,.30)*pow(1.-fa,3.)*Sm(-.2,.8,dot(wn,SD));',
X=(f,o={},q='',m=c.pbr('#fff',{side:2,roughness:.8,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 D=diffuseColor.rgb,E=vec3(0.);'+FA+f+'diffuseColor.rgb=D;totalEmissiveRadiance=E;}').replace('#include <roughnessmap_fragment>','$&'+NL+'if(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&'+NL+'{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'woundm3'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:Q,uv:V}=G.attributes;for(let i=0;i<Q.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));Q.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;o.receiveShadow=!m.transparent;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;g.add(o);return o},
MG=l=>c.lib.mergeGeometries(l);
if(p.part==2){
let at=(d,i,lo)=>{let k,f,y;if(i%4==0){do{f=r(0,N);k=r(25.5,29)}while(-k*cos(f)>14);y=HT}else{let n=r(lo,12.6);f=N*n;k=max(R(n+1)+r(2.6,3.8),0);y=(n+1)*P}d.position.set(k*sin(f),y-.12,-k*cos(f));d.rotation.y=-f+r(-1,1);return i%4==0},l=[];
for(let i=0;i<8;i++){let t=i*N/8,q=1+.2*sin(i*3);l.push(mk(1,5,(u,v)=>{let o=(u-.5)*.42*sin(PI*min(1,v*.86+.14)),k=.05+1.2*q*v;return[k*sin(t)+o*cos(t),1.5*v*(1.5-v),k*cos(t)-o*sin(t)]}))}
I(130,MG(l),X('float a=abs(w.x-.5)*2.;if(fwidth(w.y)<.08&&a>.2&&abs(fract(w.y*11.-a*1.3)-.5)>.38)discard;D=mix(vec3(.05,.11,.05),vec3(.40,.50,.30),w.y);rg=.5;E=D*AM*1.2+rm*.5+D*vec3(1.,.7,.3)*.18*w.y;',{metalness:.1}),(d,i)=>d.scale.setScalar(at(d,i,2)?r(.4,.9):r(1.2,3)));
I(150,new T.ConeGeometry(.4,1,6,1,true).translate(0,.5,0),X('vec3 k=CO(hs(vec2(id,2.)));D=mix(k,vec3(.8),.35)*.55;rg=.08;E=k*(.06+.26*lp.y*lp.y)*(.85+.15*sin(e*.8+id))+rm*.9;'),(d,i)=>{let s=at(d,i,2)?r(.35,1.1):r(1.2,4);d.rotation.x=r(-.35,.35);d.rotation.z=r(-.35,.35);d.scale.set(s*.4,s,s*.4)});
I(64,new T.DodecahedronGeometry(1,0),X('float n=T3(lp*4.+id,wn);D=mix(vec3(.06,.066,.074),vec3(.27,.24,.20),.5*hs(vec2(id,4.))+.45*n);D=mix(D,vec3(.10,.17,.035),Sm(.55,.75,n+.35*max(0.,wn.y)));H=.12*n;E=D*AM+rm*.3;',{roughness:.88}),(d,i)=>{let s=.12+.5*c.rng()**2;if(i<34){let f,x;do{f=r(0,N);x=28.6*sin(f)}while(cos(f)<0&&abs(x)<3.6);d.position.set(x,HT+.2*s,-28.6*cos(f))}else{at(d,1,3);s*=3}d.rotation.set(r(0,6),r(0,6),r(0,6));d.scale.set(s,s*.7,s*.85)});
let W=[];for(let a=0;a<6;a++)for(let i=1;i<13;i++){let n=i+(([.42,.56,.71,.9,.1,.27][a]+.137*i)%1);if(n>13)continue;let f=N*n,k=R(n),b=(n+1)*P,wd=r(.6,2.2),ns=wd>1.3?3:2;
for(let s=0;s<ns;s++){let o0=(s-(ns-1)/2)*wd/ns*1.15,sw=wd/ns*r(.55,.9),dr=r(.8,1),J=a+6*(i*3+s);W.push(mk(2,6,(u,v)=>{let q=1-v,x=o0*(1+.6*q*q)+(u-.5)*sw*(1+1.8*q**4),rr=k+(q<.1?-1.6:2.9+.5*q),y=b+.12-(q<.1?0:.4+(q-.15)/.85*(P-.4)*dr);return[rr*sin(f)+x*cos(f),y,-rr*cos(f)+x*sin(f),u*.98+J+.01,v]}))}}
A(MG(W),X('float I=floor(w.x),u=fract(w.x),s=vn(vec2(u*5.+I*20.+10.,lp.y*.22+e*1.5)),s2=vn(vec2(u*11.+I*9.+10.,lp.y*.6+e*3.));vec3 k=mix(vec3(1.,.74,.52),vec3(.70,.90,.92),.5+.4*sin(I));D=k*.4;E=k*(.14+.55*s*s2+.22*Sm(.15,0.,w.y));diffuseColor.a=Sm(0.,.3,u)*Sm(1.,.7,u)*(.3+.6*s)*Sm(-.05,.32,w.y+.45*(s2-.5));',{transparent:true,depthWrite:false,roughness:.3}))
}else{
let ks=[0,.06,.24,.26,.48,.5,.72,.74,.93,1],SI=[0,0,0,1,1,2,2,3,3,3],BO=[-.9,.2,.5,-.4,.3,-.5,.4,-.3,.5,-.4],O=(n,j)=>1.6*(2*c.noise2(n*17+60+SI[j]*31,SI[j]*7.7+5)-1)+.9*(c.noise2(n*60+90,j*1.7+9)-.5)+BO[j];
A(mk(840,12,(u,v)=>{let n=15*u**.75-1,f=N*n,j=round(v*12),a=n*P,b=min(HT,a+P),k=R(n),y=b;if(j<10){k+=O(n,j);y=a+(b-a)*ks[j]}else{let ri=n>NT-1?0:R(n+1)-3,q=(j-9)/3;k=(k+O(n,9))*(1-q)+ri*q}return[k*sin(f),y,-k*cos(f),n,v]}),X(`float fl=length(fwidth(lp)),b=F3(lp*.04,wn),g6=T3(lp/6.,wn),g1=mix(.5,T3(lp/1.5,wn),Sm(.75,.25,fl)),g4=mix(.5,T3(lp/.3,wn),Sm(.15,.05,fl)),g5=mix(.5,T3(lp/.05,wn),Sm(.026,.008,fl)),sd=1.-abs(wn.y);
float top=Sm(419.4,419.9,lp.y)*step(.5,wn.y),nt=1.-top;
float yl=lp.y+5.*b+.6*g1,q1=yl/2.6,f1=fract(q1),t1=hs(vec2(floor(q1),3.)),t2=mix(.5,hs(vec2(floor(yl/.42),8.)),Sm(.3,.08,fl)),pf=mix(1.,clamp(min(f1*9.,(1.-f1)*4.),0.,1.),Sm(1.4,.4,fl)*nt),cr=1.-pf;
float fr=Sm(.030,.006,abs(T3(lp*vec3(.35,.09,.35)+20.,wn)-.5))*Sm(.8,.3,fl)*(.3+.7*sd),dn=Sm(.52,.8,vn(vec2(atan(lp.x,lp.z)*46.+300.,lp.y*.06+b*2.+9.)))*sd;
D=mix(vec3(.052,.060,.070),vec3(.27,.255,.235),clamp(-.15+.4*g6+.3*g1+.25*g4+.2*(g5-.5)+.3*b+.28*(t2-.5)*nt+.1*wn.y,0.,1.));
D=mix(D,vec3(.33,.215,.12)*(.55+.7*g1),.55*step(.70,t1)*nt);D=mix(D,vec3(.10,.175,.165)*(.7+.5*g1),.5*step(t1,.25)*nt);D=mix(D,vec3(.20,.145,.095)*(.6+.7*g4),.40*top*Sm(.45,.65,vn(lp.xz*.31+140.)));
D*=(1.-.65*fr)*(1.-.4*dn)*(1.-.6*cr)*mix(1.,.62,top);
float mo=Sm(.555,.65,.6*F3(lp*.12+15.,wn)+.3*T3(lp*.9,wn)+.10*max(wn.y,0.)+.13*(g4-.5)+.10*cr);
D=mix(D,mix(vec3(.025,.058,.014),vec3(.17,.24,.05),.35*g1+.4*g4+.25*g5),mo);
float tw=Sm(.35,.7,T3(lp*.05+70.,wn)),v1=abs(F3(lp*vec3(.02,.09,.02)+20.,wn)-.5),pu=.5+.5*sin(e*.5-lp.y*.06+b*9.);
float ve=Sm(.0045*tw+.001+fl*.010,0.,v1)*tw;vec3 co=CO(T3(lp*.02+30.,wn)*1.5+lp.y*.003-e*.008);
float ed=Sm(.68,.75,w.y)*Sm(mix(.80,.775,top),.75,w.y);
E=D*AM+rm*.30*(1.-.9*top)+D*vec3(1.,.60,.32)*.35*Sm(.0,.8,dot(wn,SD))*nt+co*(1.-mo)*(ve*(.10+.18*pu)+.10*exp(-v1*13.)*tw*(.4+.6*pu))*nt;
rg=mix(mix(mix(.86,.35,dn),.35,.6*ed),.96,mo);H=(1.3*g6*(1.-.7*top)+.45*g1*(1.-.6*top)+.07*g4+.010*g5-.25*fr+.40*pf*nt)*Sm(4.,1.2,fl)+mo*.05*g4;
if(top>0.){vec2 q=lp.xz;float nr=Sm(.5,.15,fl),pd=Sm(.57,.62,vn(q/3.1+240.)+.12*(g4-.5)+.06*(g1-.5))*(1.-mo),ck=Sm(.016+min(fl,.05)*.4,.002,abs(fb(q*.55+260.)-.5))*nr*(1.-pd);
float Rr=length(q),qq=fract(Rr/5.4-atan(lp.x,-lp.z)/6.28318)-.5,s=abs(qq)*5.4,rs=Rr-qq*5.4,gm=Sm(27.6,26.8,Rr)*top,gv=Sm(.20+min(fl,.10),.06,s)*gm,al=abs(3.14159*rs*rs/5.4-281.);
D=mix(D,vec3(.05,.085,.022)*(.5+g4),.8*gv);D*=1.-.6*ck*top;D*=1.-.5*pd*top;
H*=1.-.85*pd*top;H-=top*(.035*ck+.06*gv);H+=top*pd*.0025*(vn(q*7.+vec2(e*.5,e*.3)+300.));rg=mix(rg,mix(mix(.55,.95,mo),.06,pd),top);
E+=CO(al/70.-e*.02)*gv*.10*(.6+.6*pow(.5+.5*sin(al*.12-e*.7),3.));
vec3 vd=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);float fs=.04+.96*pow(1.-max(vd.y,0.),4.),su=pow(max(dot(normalize(-vd.xz+1e-5),vec2(.5,-.866)),0.),6.);
vec3 sk=mix(mix(vec3(.85,.46,.38),vec3(.26,.50,.54),Sm(.08,.45,vd.y)),vec3(1.2,.72,.32),.7*su);E+=sk*fs*(.10*(.4+1.2*g4)*(1.-.85*mo)+.62*pd)*top;
vec2 pz=q-vd.xz/max(vd.y,.25)*.5;float dw=length(q-vec2(.5,22.)),a=abs(fb(pz*.17+260.+e*.004)-.5);
E+=CO(vn(pz*.11+230.)*1.7-e*.012)*exp(-a*24.)*(.008+.07*Sm(13.,2.,dw))*Sm(30.,25.,Rr)*(1.-.5*ck)*(1.-mo)*top;}`,{roughness:.9}))}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}