// first sunrise around the unwound coast, unrotated, entity at the world origin; params: part 1 turquoise and gold sea r 5200 m at y 0 with sun path at compass 30, 2 sky dome r 5900 m (huge gold sun at compass 30 just breaking the sea horizon, peach, rose, soft turquoise overhead, lit clouds, long rays; also paints the sea beyond the mesh up to the true horizon), 3 fourteen glowing mist sheets between the mountains and below the summit rim, 4 nine long warm light rays slanting over the summit at y 420
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},{sin,cos,PI}=Math,
h='#define Sm smoothstep'+NL+`uniform float e;varying vec3 wp;varying vec2 w;varying float id;
const vec3 SU=vec3(.4996,.0384,-.8654);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
HS=`vec3 HZ(vec3 d){float s=max(0.,dot(normalize(d.xz+1e-5),vec2(.5,-.866)));return mix(vec3(.62,.36,.40),vec3(1.02,.60,.30),pow(s,5.));}
vec3 SEA(vec3 d){float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(d.x,-d.z)*57.2958,L=min(max(cameraPosition.y,1.)/max(-d.y,1e-4),60000.);vec2 q=cameraPosition.xz+d.xz*L;float fp=length(fwidth(q)),fr=pow(1.-max(0.,-d.y),4.),D=max(-el,0.);
float r=fb(vec2(d.x*22.+d.z*9.+60.+e*.01,el*7.+90.)),r1=mix(.5,vn(q*vec2(.10,.36)+vec2(e*.12,-e*.2)+500.),Sm(3.5,1.,fp)),r2=mix(.5,vn(q*vec2(.30,1.1)+vec2(-e*.2,e*.35)+900.),Sm(1.2,.35,fp)),b=mix(.5,fb(q*.012+vec2(e*.02,-e*.014)+90.),Sm(40.,12.,fp)),s=.4*r+.35*r1+.25*r2;
vec3 hz=HZ(d),k=mix(vec3(.018,.13,.155),hz*.62,.10+.62*fr)*(.62+.45*b+.35*s);
vec3 M[5]=vec3[5](vec3(0.,-250.,152.),vec3(-181.,-200.,84.),vec3(181.,-200.,84.),vec3(340.,-60.,94.),vec3(10.,450.,124.));
for(int i=0;i<5;i++){float a=max(length(q-M[i].xy)-M[i].z,0.);k*=1.-.35*exp(-a/50.);k=mix(k,hz*.85,.6*exp(-a/24.)*Sm(.28,.62,fb((q-M[i].xy)*.03+vec2(e*.02)+200.)));}
float x=az-30.,ga=x/(3.+.22*D);k+=vec3(1.25,.78,.36)*exp(-ga*ga)*exp(-D/26.)*(.16+.95*Sm(.44,.60,s))+vec3(.50,.27,.11)*.45*exp(-x*x/500.)*exp(-D/14.);
return mix(k,hz*1.03,.85*Sm(-2.0,0.,el));}
`,
BM=(f,z,o,q='',H=HS)=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&'+NL+q+'wp=(modelMatrix*vec4(transformed,1.)).xyz;').replace('#include <project_vertex>','$&'+NL+z);s.fragmentShader=h+H+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k,v=wp-cameraPosition,d=normalize(v);float al=1.;'+f+'diffuseColor=vec4(max(k+(hs(gl_FragCoord.xy)-.5)*.006,0.),al);}')};m.customProgramCacheKey=_=>'sunair1'+f;return m},
A=(G,m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q)},
IN=(G,m,n,o)=>{let q=new T.InstancedMesh(G,m,n),M=new T.Matrix4;for(let i=0;i<n;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.renderOrder=o;g.add(q)};
if(p.part==2)A(new T.SphereGeometry(5900,48,24),BM(`float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(d.x,-d.z)*57.2958,a=acos(clamp(dot(d,SU),-1.,1.))*57.2958;vec3 hz=HZ(d);
k=mix(hz*1.05,vec3(.82,.42,.37),Sm(1.,6.5,el));k=mix(k,vec3(.64,.51,.49),Sm(5.5,10.,el));k=mix(k,vec3(.24,.50,.54),Sm(8.5,15.5,el));k=mix(k,vec3(.10,.33,.44),Sm(15.,45.,el));k=mix(k,vec3(.05,.20,.34),Sm(45.,90.,el));
k+=vec3(1.,.52,.18)*(.50*exp(-a/5.)+.24*exp(-a/16.));
k+=vec3(.7,.8,.9)*.3*step(.9975,hs(floor(vec2(az,el)*3.)+400.))*Sm(.3,.05,length(fract(vec2(az,el)*3.)-.5))*Sm(13.,24.,el);
vec2 P=d.xz/(max(d.y,0.)+.09)+vec2(e*.004,0.),S=vec2(.55,.9);float n=fb(P*S+60.),n2=fb((P+vec2(.175,-.303))*S+60.),fi=fb(P*3.1+20.),cv=Sm(.49,.72,n+.24*(fi-.5))*Sm(1.2,5.,el)*Sm(80.,35.,el),li=clamp(.45+3.4*(n-n2)+.5*(fi-.5),0.,1.),pr=exp(-a/28.);
vec3 cc=mix(vec3(.42,.30,.39),mix(vec3(.96,.52,.44),vec3(1.28,.80,.42),pr),li)+vec3(1.,.55,.24)*.45*pr*(1.-cv);k=mix(k,cc,.82*cv);
vec2 u=vec2(az-30.,el-2.2);u/=max(length(u),.01);k+=vec3(1.,.60,.26)*.30*Sm(.40,.70,fb(u*3.2+vec2(e*.02,30.)))*exp(-a/17.)*Sm(3.,7.,a);
k=mix(k,mix(vec3(1.5,.68,.20),vec3(1.9,1.22,.58),Sm(.2,4.8,el)),Sm(3.1,2.95,a));
k=mix(k,hz*1.12,.55*exp(-el*el/1.1)*Sm(.3,.65,fb(vec2(d.x*16.+d.z*7.+30.+e*.01,el*2.+20.))));
k=mix(SEA(d),k,Sm(-.05,.05,el));`,'gl_Position.z=gl_Position.w*.9999999;',{transparent:true,depthWrite:false}),-10);
else if(p.part==3){let L=[[-90,60,-225,220],[95,70,-225,220],[260,60,-130,240],[180,110,180,320],[-120,70,150,300],[0,40,-60,260],[-220,40,-60,240],[330,120,60,220],[20,160,-120,160],[-60,408,-335,190],[50,405,-345,220],[140,396,-330,200],[-130,380,-320,200],[0,250,-390,300]];
IN(new T.PlaneGeometry(1,1,6,1),BM(`float n=fb(vec2(w.x*5.+id*9.+20.-e*.012,w.y*1.3+id*5.+9.)),n2=fb(vec2(w.x*15.+id*7.+40.-e*.02,w.y*2.6+20.));k=HZ(d)*(.86+.35*n2)+vec3(.12,.07,.03)*w.y;
al=.46*Sm(0.,.38,w.y+.3*(n2-.5))*Sm(1.,.40,w.y+.6*(n-.5)+.3*(n2-.5))*Sm(0.,.28,w.x)*Sm(1.,.72,w.x)*clamp(.15+1.4*n,0.,1.)*Sm(15.,70.,length(v));`,'',{transparent:true,depthWrite:false},'{vec4 S[14]=vec4[14]('+L.map(a=>'vec4('+a.map(x=>x.toFixed(1)).join()+')').join()+');vec4 s=S[gl_InstanceID];transformed=s.xyz+vec3(14.*sin(e*.03+id*2.),1.5*sin(e*.05+id),0.)+vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x*s.w+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y*s.w*.16;}'),14,2)}
else if(p.part==4)IN(new T.PlaneGeometry(1,1,2,14),BM(`float x=abs(w.x-.5)*2.,n=vn(vec2(w.y*7.-e*.12+id*9.,w.x*2.+id*3.+20.));k=vec3(1.,.64,.30);al=(.055+.06*n)*(1.-x)*(1.-x)*Sm(0.,.3,w.y)*Sm(1.,.45,w.y)*(.75+.25*sin(e*.3+id*2.1))*Sm(3.,10.,length(v));`,'',{transparent:true,depthWrite:false,blending:2},'{float a=float(gl_InstanceID);vec3 R=normalize(vec3(.5,.13,-.866)),P=vec3(-10.+3.*a+2.*hs(vec2(a,2.)),420.,-229.-7.*hs(vec2(a,5.)))+R*80.*uv.y,V=P-cameraPosition;transformed=P+normalize(cross(R,V)+1e-6)*position.x*(1.4+3.4*hs(vec2(a,7.)))*(.5+.8*uv.y);}'),9,4);
else{let G=new T.PlaneGeometry(1,1,72,30),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let a=V.getX(i)*2*PI,R=5200*V.getY(i)**2.2;P.setXYZ(i,R*sin(a),0,R*cos(a))}
A(G,BM('k=SEA(d);','gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);',{}),0)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}