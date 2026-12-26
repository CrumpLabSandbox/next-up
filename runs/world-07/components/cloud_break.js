// hole 5 m across in flat cloud, unrotated, origin at hole centre on the cloud surface, meant to be seen from the north (-Z); params: part 1 torn curling translucent rim (lip high on the far +Z side, low on the near side) with 54 downward-curling wisps, 2 the view through the hole (ray-traced in the shader, no cutting of the ground needed): dark-edged inner cloud wall, falling tufts, deep blue air and sea with a narrow silver glitter path, six coiled blue-grey and rose stone mountains with thin waterfalls and a vivid rose ribbon sliding into the sea with three rings
export function build(T,p,c){let g=new T.Group,{sin,cos,PI,min,max}=Math,N=2*PI,e={value:0},r=c.range,B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float EG(vec2 d){return 2.3+.55*vn(d*2.2+20.)+.2*vn(d*7.+40.);}
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
`,
X=(f,q,m)=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;og=modelMatrix[3].xyz;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'cbreak2'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes,i=0;for(;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G};
if(p.part==2){
let o=new T.Mesh(mk(1,1,(u,v)=>[(u-.5)*6.6,.05,(.5-v)*6.6]),X(`float R=length(lp.xz)+1e-4;vec2 d=lp.xz/R;float ed=EG(d),al=Sm(ed,ed-.2,R+.22*(fb(lp.xz*5.+30.)-.5));if(al<.02)discard;
vec3 rd=normalize(lp+og-cameraPosition);rd.y=min(rd.y,-.02);vec3 v=normalize(vec3(rd.x,rd.y,abs(rd.z)));
float t0=-13./v.y,tt=t0;vec2 s=v.xz*t0;
vec3 k=mix(vec3(.16,.36,.66),vec3(.02,.09,.34),max(Sm(41.,54.,t0),.75*Sm(33.,19.,t0)));
k*=.85+.3*fb(s*vec2(1.2,3.)+vec2(e*.05,60.));
float az=v.x/max(v.z,.05)+.15+.02*(vn(vec2(s.y*2.,5.))-.5);k=mix(k,vec3(.737,.807,.905),.85*Sm(.065,.02,abs(az))*Sm(.45,.7,vn(s*vec2(5.,3.)+vec2(e*.25,30.))));
vec2 a0=vec2(-8.,36.7),b0=vec2(-9.7,35.3)+vec2(-.2,-.12)*sin(e*.12);float rr=length((s-b0)*vec2(1.,.8));
for(int i=0;i<3;i++){float q=fract(e*.05+float(i)/3.);k=mix(k,vec3(.78,.72,.74),.8*Sm(.11,.03,abs(rr-.3-2.*q))*(1.-q));}
vec4 M[6]=vec4[6](vec4(-7.6,37.8,3.1,1.35),vec4(-10.3,38.8,3.3,1.5),vec4(-5.,39.4,2.7,1.2),vec4(-13.,39.8,3.2,1.5),vec4(-1.7,38.4,3.4,1.5),vec4(-3.,17.,3.,1.3));
float ld=9.;for(int i=0;i<6;i++)ld=min(ld,length((s-M[i].xy)*vec2(.8,1.))-M[i].w*1.15);ld+=.5*(vn(s*2.+50.)-.5);
k=mix(k,vec3(.55,.62,.7),.55*Sm(.18,.08,ld));k=mix(k,mix(vec3(.2,.16,.18),vec3(.07,.12,.17),vn(s*3.+70.)),Sm(.08,.0,ld));
vec2 z=s;z+=.12*sin(z.yx*5.);float rb=sg(z,a0,b0);k=mix(k,vec3(.02,.06,.2),.7*Sm(.42,.24,rb));k=mix(k,vec3(1.,.107,.156)*(.85+.4*Sm(-.15,.15,z.x-z.y+44.7)),Sm(.24,.17,rb));
for(int i=0;i<6;i++){vec4 m=M[i];float a=m.w*(1.-.85*13./m.z),b=-m.w*.85*v.y/m.z,A=dot(v.xz,v.xz)-b*b,B=-dot(v.xz,m.xy)-a*b,C=dot(m.xy,m.xy)-a*a,q=B*B-A*C;if(q<0.||abs(A)<1e-4)continue;q=sqrt(q);
for(int j=0;j<2;j++){float t=(-B+(j<1?-q:q))/A;if(t<0.||t>tt)continue;float Y=(v.y*t+13.)/m.z;if(Y<0.||Y>1.)continue;
vec2 n=normalize(v.xz*t-m.xy);float I=float(i),an=atan(n.y,n.x)/6.28318,u=Y*5.5+.45*(vn(vec2(Y*5.+I*4.,8.))-.5)-an+(.16+.22*hs(vec2(I,6.)))*sin(an*12.566+I*2.+e*.25)*Y,f=fract(u),hl=floor(u)+an,wf=step(abs(fract(an*4.+I*.37)-.5),.022);
bool so=f<.56+.3*(vn(vec2(hl*1.7+I*9.+20.,2.))-.5);if(!so&&!(wf>.5&&j<1))continue;tt=t;
vec3 r=mix(vec3(.093,.13,.212),vec3(.392,.102,.122),Sm(.56,.64,vn(vec2(hl*1.3+I*7.+30.,3.))));
r*=(.8+.4*vn(vec2(Y*40.+I*5.,an*9.+20.)))*(.6+.6*Sm(0.,.4,f));float l=Sm(-.45,.75,dot(n,vec2(.84,-.54)));
r=mix(vec3(.042,.069,.162)*.8+r*.3,r*vec3(1.7,1.25,1.)+vec3(1.,.445,.195)*.3,l);if(j>0)r=mix(r,vec3(.02,.09,.34),.65);
if(wf>.5&&j<1)r=mix(r,vec3(.8,.88,1.),so?.2:.4);
k=mix(r,vec3(.75,.5,.42),.25*exp(-Y*7.));}}
k=mix(k,vec3(.1,.25,.6),.08);
for(int i=0;i<6;i++){float I=float(i),q=fract(e*.045+I*.171);vec3 o=vec3(1.7*sin(I*2.4+q),-.1-2.6*q,1.7*cos(I*2.4)+.3*sin(e*.3+I))-lp;vec3 x=cross(o,rd);float r=(.16+.1*hs(vec2(I,4.)))*(1.-.4*q),l=length(x)/r;k=mix(k,mix(vec3(.212,.275,.552),vec3(1.,.552,.254),Sm(-.6,.6,-x.y/r)),.8*Sm(1.,.35,l+.7*(vn(x.xy*14.+I*7.+40.)-.5))*Sm(0.,.1,q)*Sm(1.,.7,q)*step(0.,dot(o,rd)));}
float bb=dot(lp.xz,rd.xz),aa=dot(rd.xz,rd.xz)+1e-5,tw=max(0.,(-bb+sqrt(max(0.,bb*bb-aa*(R*R-7.4))))/aa);vec3 W=lp+rd*tw;vec2 n=normalize(W.xz);float dp=.05-W.y,th=.22+.4*vn(n*3.+30.)+.38*vn(n*13.+50.),l=Sm(-.75,.8,-dot(n,vec2(.84,.54)));
vec3 wc=mix(vec3(.212,.275,.552),vec3(1.,.552,.254),l)*(.65+.5*fb(vec2(dot(n,vec2(3.,5.))*3.+40.,dp*3.+20.)));wc=mix(wc,vec3(.016,.04,.156),.85*Sm(.25,.8,dp/th));
k=mix(k,wc,.94*Sm(th,th*.6,dp));k=mix(k,wc,.6*Sm(ed-.28,ed-.05,R));D=k;diffuseColor.a=al;`,'',new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false,side:2})));o.renderOrder=-.5;g.add(o)
}else{
let MT=_=>c.pbr('#fff',{side:2,roughness:1,transparent:true,depthWrite:false}),
K=new T.CatmullRomCurve3([[1.15,-.1],[.75,.05],[.32,.2],[.02,.26],[-.22,.21],[-.42,.13]].map(a=>new T.Vector3(...a,0)));
let o=new T.Mesh(mk(96,12,(u,v)=>{let q=K.getPoint(v),R=2.6+q.x;return[R*sin(u*N),q.y,R*cos(u*N)]}),X(`vec2 d=normalize(lp.xz);vec3 W=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;if(W.y<0.)W=-W;float l=Sm(-.1,1.,W.x*.75+W.y*.55+.4*(fb(lp.xz*3.+40.)-.5));
D=mix(vec3(.212,.275,.552),vec3(.95,.53,.26),l);D=mix(D,vec3(.016,.04,.156),.75*Sm(.62,.95,w.y));E=D*.08+mix(vec3(.2,.26,.55),vec3(1.,.55,.26),Sm(-.6,.6,d.x))*.2*Sm(.4,.65,w.y)*Sm(.95,.7,w.y);
float tr=fb(d*7.+vec2(w.y*1.5+30.,20.));diffuseColor.a=Sm(0.,.32,w.y)*(1.-Sm(-.08,.22,(w.y-.52)*2.-tr*1.25))*.95;`,
'{vec2 d=normalize(position.xz);transformed.xz+=d*(EG(d)-2.6);transformed.y+=w.y*(.12*(vn(d*5.+9.)-.4)+.015*sin(e*.8+d.x*6.));transformed.y*=mix(.28,1.6,Sm(-.2,.7,d.y));lp=transformed;}',MT()));o.receiveShadow=true;o.renderOrder=-.4;g.add(o);
let Q=[];for(let i=0;i<54;i++){let a=i/54*N+r(-.05,.05),F=B(-.2,.7,cos(a)),l=F>.4?r(.5,.9):r(.3,.55),y0=.08+.3*F,W=r(.14,.34),tw=r(-.16,.16);Q.push(mk(2,7,(u,v)=>{let A=a+((u-.5)*W*(1-v)**.7+tw*v*v)/2.6,R=2.74-l*.9*sin(v*1.45),y=y0+(.075-y0)*v**1.7+.05*sin(PI*v)-.02*(2*u-1)**2*(1-v);return[R*sin(A),y,R*cos(A)]}))}
let q=new T.Mesh(c.lib.mergeGeometries(Q),X(`float n=vn(lp.xz*16.+40.),a=abs(w.x-.5)*2.;D=mix(vec3(.212,.275,.552),vec3(1.,.552,.254),Sm(-1.3,1.3,lp.x+.5*(n-.5)));D=mix(D,vec3(.016,.04,.156),.85*Sm(.45,1.,w.y+.25*(n-.5)));E=D*.22;diffuseColor.a=.9*Sm(0.,.18,w.y)*Sm(1.,.55,a+.5*(n-.5))*Sm(1.,.8,w.y);`,
'{vec2 d=normalize(position.xz);transformed.xz+=d*(EG(d)-2.6);transformed.y+=.012*(1.+sin(e*1.1+d.x*9.))*w.y;lp=transformed;}',MT()));q.receiveShadow=true;q.renderOrder=-.3;g.add(q)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}