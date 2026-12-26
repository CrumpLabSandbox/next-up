// first morning: wet stone plain and sky sharing one sky shader, unrotated, entity at the world origin; params: part 1 (default) black opal stone r 5000 m with a few broad soft rivers of violet, bottle green, midnight blue and garnet under a water film, blazing only on the gold sun path from the east to (0,-102), broken vertical sun ribbon, long soft violet shadows westward, reflections of the friends at (0,-102), (0,-102.58), (0,-101.46), the gateway and the zip, dissolving into the sky at the horizon; 2 blue morning sky dome with four last faint stars low in the west; 3 sunrise overlay dome: four silk plumes (scarlet, rose-apricot, turquoise, crust-gold) fanning from the sun and crossing in coral, jade and lilac, plus thin violet cloud banks lit from below; 4 the sun: pale gold disc with rose-apricot rim due east, centre 5.7 degrees up, and its small halo
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},{sin,cos,PI}=Math,PT=p.part||1,
h=`#define Sm smoothstep
uniform float e;varying vec3 wp;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
S0=`const vec3 SD=vec3(.9951,.0988,0.);
float DK(vec3 d){return 1.-.8*Sm(2.2,1.7,length(d-SD)*57.3);}
vec3 B0(vec3 d){float el=asin(clamp(d.y,0.,1.))*57.3,E=normalize(d.xz+1e-6).x*.5+.5;
vec3 k=mix(mix(vec3(.56,.68,.77),vec3(.78,.42,.27),Sm(.40,1.,E)),vec3(.12,.28,.54),Sm(-5.,58.,el));
return k*(.97+.06*fb(d.xz*2.+20.))*DK(d);}
vec4 PL(vec3 d){vec2 q=vec2(d.z,max(d.y,0.))/(1.06+d.x);q.y+=.015;float r=length(q),a=atan(q.y,q.x),f=1.-exp(-r*3.),w1=fb(q*3.2+20.)-.5,w2=fb(q*9.+50.)-.5;
a+=.34*w1+.10*w2;
float C[4]=float[4](.42+.28*f,1.12+.80*f,2.02-.80*f,2.74-.28*f);
vec3 K[4]=vec3[4](vec3(.92,.11,.05),vec3(1.06,.42,.25),vec3(.04,.51,.54),vec3(.64,.31,.075));
vec3 s=vec3(0.);float t=0.,z=0.,m=0.,W=.25+.24*r;
for(int i=0;i<4;i++){float I=float(i),u=(a-C[i])/W,sk=fb(vec2(u*4.6+I*17.+40.,r*3.5+I*9.)),s2=mix(.5,vn(vec2(u*24.+130.+I*31.,r*5.+w2*3.+20.)),Sm(.03,.15,r)),G=exp(-u*u*.9)*(.35+.9*sk)*(.72+.5*s2);s+=K[i]*G*G*(.8+.4*s2);z+=G*G;t+=G;m=max(m,G);}
vec3 k=s/max(z,1e-4);float x=Sm(.25,.5,1.-m/max(t,1e-3)),cn=fb(vec2(a*6.+60.,r*3.+30.));
vec3 X=mix(mix(vec3(.09,.55,.35),vec3(1.,.34,.24),Sm(.42,.50,cn)),vec3(.52,.33,.80),Sm(.54,.62,cn));
k=mix(k,X,.6*x);k*=1.+.18*cos(6.283*(vec3(0.,.33,.67)+fb(vec2(a*7.+30.,r*2.6+10.))*2.4));
return vec4(k,clamp(t*1.15,0.,1.)*.97*Sm(1.75,.85,r)*Sm(-.03,.12,r));}
vec4 CL(vec3 d){float el=asin(clamp(d.y,0.,1.))*57.3;vec2 n=normalize(d.xz+1e-6);float b=fb(n*4.+30.),x=fb(n*9.+vec2(el*.10,el*.55)+70.),y=fb(n*9.+vec2(el*.10,el*.55-.42)+70.),E=Sm(-.2,.9,n.x),lt=clamp(.42+3.2*(x-y),0.,1.);
vec3 k=mix(mix(vec3(.60,.62,.70),vec3(.30,.22,.36),E),mix(vec3(.98,.74,.66),vec3(1.15,.50,.27),E),lt);
return vec4(k,Sm(.47,.68,x+.5*(b-.5))*Sm(.3,1.6,el)*Sm(10.,4.,el)*.92);}
vec3 SN(vec3 d){float a=length(d-SD)*57.3;return vec3(1.,.60,.30)*(.26*exp(-a/3.2)+.09*exp(-a/13.))+mix(vec3(1.35,.46,.26),vec3(1.55,1.08,.52),Sm(2.0,1.15,a))*Sm(2.2,1.7,a);}
vec4 UP(vec3 d){vec4 P=PL(d),C=CL(d);C.rgb=mix(C.rgb,C.rgb*.55+P.rgb*.55,P.a*.7);float al=1.-(1.-P.a)*(1.-C.a);return vec4(mix(P.rgb*P.a,C.rgb,C.a)/max(al,1e-3)*DK(d),al);}
vec3 SKY(vec3 d){vec4 U=UP(d);return mix(B0(d),U.rgb,U.a)+SN(d);}
`,
G0=`vec3 CO(float t){vec3 K[4]=vec3[4](vec3(.27,.08,.58),vec3(.03,.40,.19),vec3(.05,.17,.72),vec3(.58,.03,.10));t=fract(t*.25)*4.;int i=min(int(t),3);return mix(K[i],K[(i+1)%4],Sm(.45,1.,t-float(i)));}
vec3 RB(float t){vec3 K[5]=vec3[5](vec3(.80,.10,.05),vec3(.92,.42,.05),vec3(.06,.46,.18),vec3(.03,.45,.58),vec3(.30,.12,.72));t=clamp(t,0.,.99)*5.;int i=min(int(t),4);return mix(K[i],K[min(i+1,4)],Sm(.5,1.,t-float(i)));}
vec3 BS(float y){vec3 K[4]=vec3[4](vec3(.80,.27,.18),vec3(.09,.42,.24),vec3(.05,.44,.48),vec3(.28,.15,.58));return K[int(mod(y*6.8,4.))];}
float bx(vec2 p,vec2 o,vec2 b,float s){vec2 a=abs(p-o)-b;return Sm(s,-s,max(a.x,a.y));}
const vec2 FR[3]=vec2[3](vec2(0.,-102.),vec2(0.,-102.58),vec2(0.,-101.46));
float GT(float x,float y,float s){return max(bx(vec2(abs(x),y),vec2(1.4,1.5),vec2(.46-.03*y,2.1),s),bx(vec2(x,y),vec2(0.,4.),vec2(2.05,.5),s));}
vec4 OB(vec3 P,vec3 r){vec4 o=vec4(0.);vec3 k;float a,t,x,y,s;
if(r.z>.01&&P.z<8.){t=(8.-P.z)/r.z;y=r.y*t;x=abs(P.x+r.x*t);s=.04+t*.01;if(y<14.5){float W=4.*(1.-pow(clamp(y/14.,0.,1.),1.9));o=vec4(vec3(1.05,.60,.30),Sm(s,-s,x-W));o=mix(o,vec4(.70,.32,.055,1.),Sm(s,-s,abs(x-W-.55)-.45)*step(.08,fract(y/2.12)));}}
float gz=-25.-P.z;if(gz*r.z>0.&&abs(r.z)>.01){t=gz/r.z;y=r.y*t;x=P.x+r.x*t+3.-.07*y;s=.03+t*.006;o=mix(o,vec4(vec3(.27,.24,.23)*(.6+.6*vn(vec2(x,y)*5.+40.)),1.),GT(x,y,s));}
for(int i=0;i<3;i++){vec2 F=FR[i],m=normalize(cameraPosition.xz-F+1e-4);float dn=dot(r.xz,m);t=dot(F-P.xz,m)/(abs(dn)<1e-3?1e-3:dn);if(t<=0.)continue;y=r.y*t;if(y>2.5)continue;x=dot(P.xz+r.xz*t-F,vec2(m.y,-m.x));s=.025+t*.018;vec2 q=vec2(x,y);float bk=Sm(.3,-.3,m.x);
if(i==0){a=max(bx(q,vec2(0.,.70),vec2(.21,.72),s),bx(q,vec2(0.,1.53),vec2(.23,.18),s));a=max(a,bx(vec2(abs(x),y),vec2(.28,1.70),vec2(.055,.36),s));a=max(a,bx(q,vec2(0.,2.23),vec2(.19,.15),s));k=y>2.06?vec3(.46,.18,.06):y>1.35&&abs(x)<.23?vec3(.24,.10,.04):BS(y);
float wx=abs(x),wg=Sm(.12,.35,wx)*Sm(1.95,1.5,wx)*Sm(.25,.6,y)*Sm(1.36,1.18,y+.18*wx)*(.6+.4*vn(vec2(x*9.+60.,y*2.+20.)));k=mix(k,RB((1.30-y)/.95)*.9,wg*(1.-.7*a));a=max(a,wg*.75);}
else if(i==1){a=max(bx(q,vec2(0.,.70),vec2(.21,.72),s),bx(q,vec2(0.,1.56),vec2(.11,.14),s));k=y>1.42?vec3(.12,.07,.05):vec3(.46,.24,.05);}
else{a=max(bx(q,vec2(0.,.62),vec2(.17,.58),s),bx(q,vec2(0.,1.36),vec2(.09,.13),s));k=y>1.24?vec3(.14,.08,.06):vec3(.07,.18,.38);float kt=bk*Sm(s,-s,(abs(x)+abs(y-.92)-.42)*.7);k=mix(k,vec3(.60,.04,.02),kt);a=max(a,kt);}
o=mix(o,vec4(k*mix(1.15,.60,bk),1.),a*.92);}
return o;}
vec2 SHD(vec2 q){float t=-q.x;if(t<=0.)return vec2(0.);float y=t*.0993,s=.03+.018*t;vec2 Q=vec2(q.y+102.,y);float a=max(bx(Q,vec2(0.,.86),vec2(.23,.88),s),bx(Q,vec2(0.,2.06),vec2(.25,.36),s));a=max(a,max(bx(Q,vec2(-.55,.84),vec2(.21,.86),s),bx(Q,vec2(.52,.74),vec2(.18,.76),s)));float w=abs(Q.x);return vec2(a*Sm(26.,14.,t),Sm(.2,.5,w)*Sm(2.1,1.5,w)*Sm(.30,.6,y)*Sm(1.36,1.08,y));}
`,
BM=(H,f,z,o)=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('#include <begin_vertex>','$&'+NL+'wp=(modelMatrix*vec4(transformed,1.)).xyz;').replace('#include <project_vertex>','$&'+NL+z);s.fragmentShader=h+S0+H+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k,v=wp-cameraPosition;float V=length(v),al=1.;vec3 d=v/V;'+f+'diffuseColor=vec4(max(k+(hs(gl_FragCoord.xy)-.5)*.004,0.),al);}')};m.customProgramCacheKey=_=>'firstmorning3'+PT+f.length;return m},
A=(G,m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q)},
DM=(f,o,x={})=>A(new T.SphereGeometry(5600,40,20),BM('',f,'gl_Position.z=gl_Position.w*.9999999;',{transparent:true,depthWrite:false,...x}),o);
if(PT==2)DM(`k=B0(d);vec3 Z[4]=vec3[4](vec3(-.95,.20,.24),vec3(-.93,.27,-.26),vec3(-.90,.42,.08),vec3(-.76,.33,.56));for(int i=0;i<4;i++){float D=length(d-normalize(Z[i]));k+=vec3(1.,.98,.92)*(.75*exp(-D*D/4e-6)+.12*exp(-D/.004))*(.85+.15*sin(e*.9+float(i)*2.));}`,-10);
else if(PT==3)DM('vec4 U=UP(d);k=U.rgb;al=U.a;',-9);
else if(PT==4)DM('if(d.x<.2)discard;k=SN(d);',-8,{blending:2});
else{let G=new T.PlaneGeometry(1,1,72,20),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let a=V.getX(i)*2*PI,R=5000*V.getY(i)**2.4;P.setXYZ(i,R*sin(a),0,R*cos(a))}
A(G,BM(G0,`vec2 q=wp.xz;float fp=length(fwidth(q)),ff=Sm(1.6,.3,fp),n=mix(.5,fb(q*.23+300.),ff),g2=mix(.5,vn(q*41.+900.),Sm(.035,.012,fp)),n2=mix(.5,fb(q*1.3+150.),Sm(.5,.12,fp));
vec3 r=vec3(d.x,max(-d.y,.002),d.z);float fs=.07+.93*pow(1.-r.y,4.),dp=asin(r.y)*57.3,fr=Sm(10.,25.,V);
vec2 rw=(vec2(vn(q*vec2(1.7,2.3)+vec2(e*.05,60.)),vn(q*vec2(2.1,1.5)+vec2(90.,e*.04)))-.5)*mix(.022,.045,fr)*ff;
float rv=(mix(.5,vn(vec2(q.x*1.2-e*.18,q.y*.5+40.)),ff)-.5)*.13*fr;
vec3 rf=SKY(normalize(vec3(r.x+rw.x,max(r.y+rv,.003),r.z+rw.y)))*.86;vec4 o=OB(wp,normalize(r+vec3(rw.x,0.,rw.y)*.6));rf=mix(rf,o.rgb,o.a);
vec2 sh=SHD(q);float al1=q.x,ac=q.y+102.,W=2.2+.10*max(al1,0.),pth=exp(-ac*ac/(W*W))*Sm(-1.5,2.5,al1);
vec2 u=q*.040+vec2(fb(q*.035+30.),fb(q*.035+80.))*2.6;float a=fb(u+9.),b=fb(u*1.9+60.),v1=Sm(.065,.0,abs(a-.5)),v2=Sm(.045,.0,abs(b-.5))*.45,fe=mix(.35,Sm(.16,.0,abs(vn(q*3.+n2*1.5)-.5)),Sm(.30,.08,fp)),gl=max(v1,v2)*(.75+.5*fe)*mix(.35,1.,Sm(.36,.60,fb(q*.021+200.))),far=mix(.30,1.,Sm(140.,25.,V));
vec3 cc=CO(fb(q*.012+90.)*6.+a*.5+.15*n)*far;
k=vec3(.012,.014,.021)*(.6+.8*g2)+cc*gl*(.45+.85*n2)*(.26+2.1*pth)*mix(.4,1.,ff)*(1.-.6*fs)*(.85+.3*g2);
k+=cc*vec3(1.2,.9,.7)*gl*Sm(.62,.80,n2)*(.08+.6*pth);
k*=mix(vec3(1.),vec3(.42,.38,.56),sh.x);
rf*=mix(vec3(1.),vec3(.66,.60,.84),sh.x*.65);
k+=RB((1.35-(-q.x*.0993))/1.1)*sh.y*(1.-sh.x)*.10;
k+=rf*fs*(.92+.16*(n-.5));
float az=atan(d.z,d.x),Pv=exp(-az*az/.013)*Sm(36.,3.,dp)*Sm(-.5,2.5,al1),Q=max(Pv,pth*.6*(.4+.6*Sm(-.3,.5,d.x))),gx=vn(vec2(az*190.+200.,dp*7.+e*.25)),gy=mix(.5,vn(vec2(q.y*13.+3.*n,q.x*3.2-e*.2)+400.),Sm(.25,.05,fp));
k+=vec3(1.,.552,.144)*Q*(.06+.14*n+.75*pow(gx,5.)+.9*pow(gy,7.))*mix(.45,1.,fs)*(1.-.7*sh.x);
k+=vec3(1.,.55,.20)*.10*exp(-q.x*q.x/7.)*Sm(-94.,-60.,q.y)*Sm(9.,4.,q.y)*(.5+n);
float ct=0.;{vec2 f=(q-vec2(0.,-65.))/vec2(1.80,1.60);ct+=.5*exp(-pow(dot(f,f),3.));}for(int i=0;i<2;i++){vec2 f=q-vec2(i==0?-4.4:-1.6,-25.);ct+=exp(-dot(f,f)/.55);}
for(int i=0;i<3;i++){vec2 f=(q-FR[i])/vec2(.27,.24);ct+=.75*exp(-dot(f,f));}
k*=1.-.80*min(ct,1.);
vec2 hd=normalize(d.xz+1e-6);vec3 H=SKY(normalize(vec3(hd.x,.010,hd.y)));k=mix(k,H,.995*Sm(110.,1300.,V));`,'gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);',{}),0)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}