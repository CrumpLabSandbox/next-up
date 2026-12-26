// high-altitude morning, unrotated; params: part 1 teal-silver sea r 6000 m at local y -300.5 with peach mist wall (origin at the summit floor of the finished mountain, reflects far_coils at local (0,-300,153) scale 1.3), depth clamped; 2 sky dome r 5900 m centred on the origin: peach horizon, pale aqua, deep blue, warm sun glow, drifting feathered cirrus
export function build(T,p,c){let g=new T.Group,{sin,cos,PI}=Math,N=2*PI,e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
BM=(f,o,m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;og=modelMatrix[3].xyz;').replace('#include <project_vertex>','$&\ngl_Position.z=min(gl_Position.z,gl_Position.w*.999999);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'hiair1'+f;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
A=(G,m)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;g.add(o);return o};
if(p.part==2){
A(new T.SphereGeometry(5900,48,24),BM(`vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(d.x,-d.z);
vec3 k=mix(vec3(.80,.68,.56),vec3(.921,.623,.352),Sm(-2.,.5,el));k=mix(k,vec3(.896,.716,.527),Sm(.5,4.,el));k=mix(k,vec3(.397,.623,.760),Sm(4.,11.,el));k=mix(k,vec3(.078,.309,.631),Sm(11.,26.,el));k=mix(k,vec3(.0103,.107,.423),Sm(26.,50.,el));
float s=max(0.,dot(d,normalize(vec3(.88,.32,-.34))));k=mix(k,vec3(1.,.645,.323),.5*pow(s,6.)*Sm(-3.,2.,el));k+=vec3(1.,.72,.42)*(.35*pow(s,60.)+3.*Sm(.99955,.9998,s));
vec2 q=vec2(az*2.2+el*.035+e*.0035+40.,el*.16+20.);q+=.55*vec2(vn(q*1.3+3.),vn(q*1.3+31.));float n=fb(q*vec2(1.,2.2)),f=fb(vec2(q.x*2.6+q.y*1.5,q.y*13.)),ci=Sm(.48,.82,n+.38*(f-.5))*Sm(9.,15.,el)*Sm(42.,30.,el)*mix(.25,1.,Sm(.12,.5,abs(az-.12)))*Sm(3.1,2.7,abs(az));
k=mix(k,mix(vec3(1.,.66,.42),vec3(1.,.871,.716),Sm(.1,.7,ci)),.35*ci);
D=k+(hs(gl_FragCoord.xy)-.5)*.006;diffuseColor.a=1.;`)).renderOrder=-10
}else{
let M=[[330,-520,1.15],[190,-1000,1.65],[-300,-560,1.25],[-330,-1050,1.7],[-520,-400,.9]].map(([x,z,s])=>`vec3(${(x*1.3).toFixed(2)},${(z*1.3+153).toFixed(2)},${(s*1.3).toFixed(3)})`);
A(mk(64,24,(u,v)=>[6000*v*v*sin(u*N),-300.5,6000*v*v*cos(u*N)]),BM(`vec3 P=lp+og,rd=normalize(P-cameraPosition);float V=length(P-cameraPosition);vec2 q=lp.xz;
vec2 n=(vec2(vn(q*vec2(.05,.09)+e*.06),vn(q*vec2(.05,.09)+vec2(70.,-e*.05)))-.5)*.17*Sm(1500.,200.,V)+(vec2(vn(q*.4+e*.3),vn(q*.4+vec2(9.,-e*.3)))-.5)*.12*Sm(520.,60.,V)+(vec2(vn(q*.012+e*.01),vn(q*.012+30.))-.5)*.06;
vec3 No=normalize(vec3(n.x,1.,n.y)),RR=reflect(rd,No);RR.y=abs(RR.y)+.008;RR=normalize(RR);float fr=mix(.12,1.,pow(1.-clamp(dot(-rd,No),0.,1.),2.6));
float sw=fb(q*vec2(.0011,.0045)+vec2(e*.004,20.)),sy=RR.y+(.10+.16*sw)*Sm(400.,2200.,V);
vec3 k=mix(vec3(.74,.64,.52),vec3(.07,.30,.54),Sm(0.,.5,sy));k=mix(k,vec3(.50,.68,.74),.28);
vec3 C[5]=vec3[5](${M});float fo=Sm(7.,1.,abs(length(q)-151.-2.5*sin(e*.5+vn(q*.08)*9.)));
for(int i=4;i>=0;i--){vec3 c=C[i];float dm=length(q-c.xy)-83.*c.z;fo=max(fo,.6*Sm(9.,1.,abs(dm-3.)));float a=dot(RR.xz,RR.xz)+1e-5,t=dot(c.xy-q,RR.xz)/a;if(t<=0.)continue;float y=RR.y*t/c.z,d=length(q+RR.xz*t-c.xy)/c.z,pr=48.-.165*y+34.*exp(-y/10.),m=Sm(pr+3.,pr-3.,d)*step(y,228.);if(m<=0.)continue;
float bw=abs(fract(y/34.+.2)-.5),b=Sm(.35,.24,bw),hz=min(1.,1.-exp(-t*t*8e-7)+.3*exp(-y/45.));vec3 s=mix(vec3(.05,.08,.14),vec3(.22,.07,.09),Sm(.35,.65,vn(vec2(y*.07+float(i)*9.,3.))));k=mix(k,mix(s,vec3(.60,.55,.52),hz),m*(.1+.7*b));}
vec3 U=mix(vec3(.010,.085,.15),vec3(.02,.27,.33),fb(q*.011+40.));U=mix(U,vec3(.05,.42,.43),.7*Sm(215.,155.,length(q)+30.*(fb(q*.03+20.)-.5)));
D=mix(U,k,fr*.88);
vec2 z=q*vec2(.03,.075)+vec2(e*.05,40.);z+=1.5*vec2(fb(z*.7+5.),fb(z*.7+27.));D+=vec3(.55,.62,.66)*.25*Sm(.55,.82,fb(z*1.7))*Sm(.45,.74,fb(q*vec2(.006,.012)+vec2(e*.01,60.)))*Sm(1500.,500.,V);
float sd=max(0.,dot(RR,normalize(vec3(.88,.32,-.34))));D+=vec3(1.,.66,.36)*(1.6*pow(sd,180.)+.6*pow(sd,14.)*Sm(.45,.85,fb(q*vec2(.1,.22)+vec2(e*.2,-e*.15))));
D=mix(D,vec3(.80,.86,.88),.7*fo*Sm(.42,.68,fb(q*.4+e*.1)));
vec2 u=q*vec2(.0035,.010)+vec2(e*.012,60.);u+=1.8*vec2(fb(u*.8+3.),fb(u*.8+19.));D+=vec3(.80,.84,.82)*.14*Sm(.38,.80,fb(u*1.9+vec2(e*.02,0.)))*Sm(.35,.68,sw)*Sm(600.,1700.,V)*Sm(5800.,2800.,V);
D=mix(D,vec3(.80,.68,.56),.96*Sm(1800.,5600.,V));`,{depthWrite:true})).renderOrder=-7;
A(mk(64,3,(u,v)=>[5950*sin(u*N),-301+260*v,5950*cos(u*N)]),BM('float n=fb(vec2(lp.x*.0014+lp.z*.001+40.,w.y*3.+20.));D=vec3(.80,.68,.56);diffuseColor.a=Sm(1.,.2,w.y+.2*(n-.5));')).renderOrder=-6}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}