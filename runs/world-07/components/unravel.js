// the afternoon unravelling, unrotated, origin at the hero's feet (same frame as golden_day), 7 s skip cycle; params: part 1 ragged tear 30 m wide with five long rips on the hill crest at about (4,11,58), wet black stone in its lower part under storm cloud with rain veils, 2 1200 fine loose strands that start in sky or grass colours and end in gold (seed varies them), 3 taut golden thread from young Wend's hand (-0.22,1.24,3.85) in one sweeping curve to the east road edge and over the hill into the tear, with a narrow gilded strip and springing loops
export function build(T,p,c){let g=new T.Group,e={value:0},SD=((p.seed||0)*1400).toFixed(1),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 wp;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float RX(float z){return -6.*Sm(10.,38.,z)+10.*Sm(34.,70.,z);}
float GY(float x,float z){float u=x-4.,v=z-66.;return 12.*exp(-(u*u*.8+v*v)/650.)*Sm(8.,32.,z)+Sm(2.,14.,abs(x-RX(z)))*Sm(8.,30.,length(vec2(x,z)))*(.35*sin(x*.13+1.)*cos(z*.11)+.25*sin(x*.05+z*.07));}
float CY(){float k=fract(e/7.);return Sm(0.,.92,k)*(1.-Sm(.935,.945,k))+.35*step(.955,k)*step(.5,fract(e*8.));}
float DR(){float k=fract(e/7.);return Sm(.08,.9,k)*(1.-Sm(.93,.945,k));}
float RP(float a,float c,float q,float d){float x=abs(mod(a-c+3.14159,6.28318)-3.14159)/q;return d*pow(max(0.,1.-x),1.5);}
float RA(float a){vec2 u=vec2(sin(a),cos(a));float b=1./length(u/vec2(13.,u.y>0.?10.:9.));
float rp=RP(a,-1.18,.10,5.)+RP(a,-.66,.12,4.)+RP(a,-.14,.10,6.)+RP(a,.40,.13,4.2)+RP(a,.93,.10,5.6);
return b*(.67+.42*vn(u*2.3+40.)+.16*vn(u*6.+70.)+.9*pow(vn(u*17.+90.),4.))*(.95+.09*CY())+rp*(.85+.15*CY());}
vec3 SH(vec2 q){float x=4.+q.x,z=58.+min(q.y,0.);return vec3(x,GY(x,z)+.35+max(q.y,0.),z);}
vec3 TH(float a,float A,float L,float s){float ln=step(hs(vec2(a,5.)),.7),m=hs(vec2(a,9.)),tu=hs(vec2(a,4.))-.5,h3=hs(vec2(a,3.)),h7=hs(vec2(a,7.));
vec2 o=vec2(0.,2.)+vec2(sin(A),cos(A))*(RA(A)+mix(1.4*(h3-.35),.3+2.2*h3,ln)),q;
if(ln>.5){float b=(m<.16?A+3.14159+tu*1.2:m<.58?A+sign(tu)*(1.2+.8*abs(tu)):tu*1.4)+.12*sin(e*.3+a)*s;vec2 d=vec2(sin(b),cos(b)),n=vec2(d.y,-d.x);q=o+L*(d*s+n*((h7-.5)*.9*s*s+.03*sin(s*7.+a+e*.5)*s));}
else{float b=A+tu*2.4+3.14159*step(.6,m)+.25*sin(e*.4+a),ph=s*(4.+8.*hs(vec2(a,6.)))+a+e*.35;q=o+vec2(sin(b),cos(b))*L*s*(1.-.35*s)+.12*L*h7*s*vec2(cos(ph),sin(ph));}
vec3 P=SH(q);float up=Sm(-2.,2.,q.y);P.z-=s*(.5+3.*hs(vec2(a,8.)))*up;P.y+=s*1.6*(1.-up);return P;}
vec3 PT(float v){float z=3.5+53.5*v,k=Sm(3.85,18.,z);vec3 P;P.x=mix(-.22,RX(z)+2.1,k);P.y=mix(1.24,GY(P.x,z)+.62+.9*Sm(52.,57.,z),k)-max(0.,3.85-z)*1.3;P.z=z;P+=vec3(.94,0.,.342)*.28*DR()*Sm(12.,4.,z);P.y+=(.012*sin(e*31.+z*2.1)+.01*sin(e*17.+z*.7))*Sm(3.9,7.,z);return P;}
vec3 ST(vec2 v){vec2 z=vec2(v.x*9.+e*.012,v.y*22.)+30.;z+=.8*vec2(vn(z),vn(z+9.));return mix(vec3(.009,.012,.018),vec3(.155,.19,.23),Sm(.33,.70,fb(z)))+vec3(.13,.155,.175)*exp(-max(v.y,0.)*36.);}
`,
BM=(f,q,o,m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);vec3 og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q+'\nwp=transformed+og;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'unravel2'+f+q;return m},
A=(G,m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q)},
I=(n,G,m,o)=>{let q=new T.InstancedMesh(G,m,n),M=new T.Matrix4;for(let i=0;i<n;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.renderOrder=o;g.add(q)};
if(p.part==2){
I(1200,new T.PlaneGeometry(1,1,1,12),BM(`float J=floor(id+.5),h1=hs(vec2(J,11.)),h2=hs(vec2(J,12.)),s=w.y;
vec3 k=w.x>0.?mix(vec3(.716,.323,.102),vec3(.275,.456,.604),Sm(1.,8.,w.x+4.*(h1-.5))):mix(vec3(.392,.174,.025),vec3(.107,.127,.030),Sm(.35,.65,h1));
vec3 go=mix(vec3(1.,.44,.05),vec3(1.,.62,.15),h2)*1.3*(.6+.8*pow(.5+.5*sin(s*9.-e*1.3+J*2.),4.));
D=mix(k,go,Sm(.5,.88,s));diffuseColor.a=.88*Sm(0.,.14,s)*Sm(1.,.84,s);`,`{float a=float(gl_InstanceID)+${SD},A=hs(vec2(a,1.))*6.28318,s=uv.y,h2=hs(vec2(a,2.));A+=.22*sin(A*5.+1.)+.09*sin(A*13.);float L=hs(vec2(a,5.))<=.7?5.+7.*h2*h2:1.2+2.*h2;vec3 P=TH(a,A,L,s),t=TH(a,A,L,s+.03)-P,V=P+og-cameraPosition;transformed=P+normalize(cross(t,V)+1e-6)*position.x*max(.008,length(V)*.0008)*(1.-.4*s);id=a;w.x=2.+cos(A)*(RA(A)+1.);}`),-4)
}else if(p.part==3){
let G=new T.PlaneGeometry(1,1,1,260),RB=(a,b)=>`{vec3 P=PT(uv.y),t=PT(uv.y+.002)-P,V=P+og-cameraPosition;transformed=P+normalize(cross(t,V)+1e-6)*position.x*max(${a},length(V)*${b});}`;
A(G,BM('float x=abs(w.x-.5)*2.,z=w.y*53.5;D=vec3(1.,.58,.14);diffuseColor.a=.22*pow(Sm(1.,0.,x),1.6)*Sm(7.,15.,z)*(.85+.15*sin(z*.8-e*3.));','{vec3 P=PT(uv.y);float x=P.x+position.x*1.8;transformed=vec3(x,GY(x,P.z)+.26,P.z);}',{blending:2}),1);
A(G,BM('float x=abs(w.x-.5)*2.;D=vec3(1.,.56,.12);diffuseColor.a=.34*pow(1.-x,2.);',RB('.12','.012'),{blending:2}),2);
A(G,BM('float z=w.y*53.5;D=vec3(1.,.70,.24)*(1.6+1.1*pow(.5+.5*sin(z*1.2-e*4.),8.));diffuseColor.a=Sm(0.,.004,w.y);',RB('.011','.0022')),3);
I(80,new T.TorusGeometry(.1,.009,5,18,5.2),BM('D=vec3(1.,.66,.20)*1.4;diffuseColor.a=.95;','{float a=float(gl_InstanceID),z=8.+31.*pow(hs(vec2(a,1.)),1.5),x=PT((z-3.5)/53.5).x+(hs(vec2(a,2.))-.5)*1.2,k=fract(e*.12+hs(vec2(a,3.))),t=a*2.4+e*.7,C=cos(t),S=sin(t);vec3 b=position*(.6+.8*hs(vec2(a,4.)))*(1.+z*.03)*Sm(0.,.15,k)*Sm(1.,.7,k);b.xz=vec2(C*b.x-S*b.z,S*b.x+C*b.z);transformed=b+vec3(x+.1*sin(e+a),GY(x,z)+.15+.8*k,z);}'),3)
}else{
A(new T.PlaneGeometry(1,1,70,60),BM(`vec2 q=w-vec2(0.,2.);float a=atan(q.x,q.y),L=length(q),d=L-RA(a+.03*sin(L*.9));if(d>6.)discard;
float s=vn(vec2(a*46.+300.,L*.35+e*.06)),s2=vn(vec2(a*110.+700.,L*.6+9.)),f=d+2.2*(s-.5)+1.1*(s2-.5);
vec3 r=normalize(wp-cameraPosition);float lh=length(r.xz)+1e-4,el=r.y/lh-.205,az=atan(r.x,r.z);vec3 k;
if(el>0.){k=ST(vec2(az,el));for(int i=0;i<3;i++){float I=float(i),x=az-(-.07+.13*I)-.42*el+.01*sin(e*.1+I);float ve=Sm(.034+.01*I,.004,abs(x))*(.55+.45*vn(vec2(x*420.+90.,el*14.+e*2.2+50.)))*Sm(.17,.05,el);k=mix(k,vec3(.15,.185,.215),.55*ve);}}
else{vec2 P=r.xz/lh*(1.7/(.004-el));float n=vn(P*vec2(1.3,.6)+90.),m=vn(vec2(az*60.+90.,el*190.+90.));
k=vec3(.008,.010,.014)+ST(vec2(az+.012*(n-.5),-el*1.2+.012*n))*mix(.10,.60,exp(el*30.))*(.55+.7*m);
k+=vec3(.29,.33,.37)*.34*Sm(.55,.88,vn(vec2(az*30.+50.+.6*n,el*8.+60.)))*(.45+.55*m)*exp(el*8.);
k+=vec3(.42,.47,.52)*.16*Sm(.74,.9,vn(vec2(az*34.+50.,el*120.+n*2.+60.)));
k+=vec3(1.,.46,.10)*.12*exp(min(f,0.)/1.6)*(.4+m)*Sm(-.05,-.10,el);}
k*=1.-.5*exp(min(f,0.)/.7);
float gl=exp(-abs(f)*6.),in1=Sm(.10,-.10,f);vec3 go=mix(vec3(1.,.44,.08),vec3(1.,.66,.22),s2)*1.1;
float oa=.35*Sm(2.6,0.,d)*Sm(.48,.72,s)+.07*exp(-max(d,0.)/2.)+.45*gl;
D=mix(go,k+go*.5*gl,in1);diffuseColor.a=mix(min(1.,oa)*Sm(6.,4.,d),1.,in1);`,'{vec2 q=vec2((uv.x-.5)*46.,-14.4+36.*uv.y);w=q;transformed=SH(q);}'),-5)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}