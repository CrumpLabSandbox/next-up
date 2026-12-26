// mended evening ground r 500 m, unrotated, same frame as golden_day (origin at the old spot on the road): pebbled rutted dust road, green hill at (4,66), softly blended honey, olive and brown fields, and the friends' very long joined-hands shadows stretching northeast from (-1.2,3) and (-0.606,3.535); no params
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,exp,hypot}=Math,e={value:0},
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
RX=z=>-6*B(10,38,z)+10*B(34,70,z),
HT=(x,z)=>{let R=hypot(x,z);return 12*exp(-((x-4)**2*.8+(z-66)**2)/650)*B(8,32,z)+B(2,14,abs(x-RX(z)))*B(8,30,R)*(.35*sin(x*.13+1)*cos(z*.11)+.25*sin(x*.05+z*.07))+B(110,400,R)*(6+7*sin(x*.013+1)*cos(z*.011+2))},
h=`#define Sm smoothstep
uniform float e;varying vec3 lp;float H=0.;
const vec3 SU=vec3(-.712,.139,.688);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float RX(float z){return -6.*Sm(10.,38.,z)+10.*Sm(34.,70.,z);}
`,m=c.pbr('#fff',{side:2,roughness:.97}),wa=t=>500*(.15*t+.85*t*t*t),G=new T.PlaneGeometry(1,1,110,110),{position:P,uv:V}=G.attributes;
for(let i=0;i<P.count;i++){let x=wa(2*V.getX(i)-1),z=-wa(2*V.getY(i)-1);P.setXYZ(i,x,HT(x,z),z)}G.computeVertexNormals();
m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&lp=position;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
#define D diffuseColor.rgb
{vec2 q=lp.xz;float V=length(vViewPosition),a=abs(q.x-RX(q.y)),n1=fb(q*1.7+40.),nr=Sm(30.,8.,V),rn=Sm(25.,10.,V),pn=Sm(16.,5.,V),fi=mix(.5,vn(q*41.),nr),n2=fb(q*.23+70.),st=mix(.5,vn(q*vec2(7.,2.6)+90.),Sm(70.,20.,V));
float rd=Sm(1.66,1.36,a+.5*(n1-.5)),ac=a+.08*(vn(q*11.+20.)-.5)*rn,ce=Sm(.38,.16,a+.3*(vn(q*3.1+9.)-.5)),rz=(ac-.78)/.19,ru=exp(-rz*rz);rd*=1.-.85*ce;
vec3 du=mix(vec3(.36,.25,.16),vec3(.58,.42,.28),n1*.7+.3*fi)*(1.-.26*ru);
float ex=Sm(.07,0.,abs(abs(ac-.78)-.21))*rn;du*=1.-.5*ex*vn(q*47.+9.);
vec2 u=q*28.,o=floor(u);float pr=.14+.16*hs(o+77.),pd=length(fract(u)-.5-.38*(vec2(hs(o+9.),hs(o+31.))-.5)),ps=step(.80,hs(o+200.))*pn,pb=ps*Sm(pr,pr*.7,pd);
du*=1.-.4*ps*Sm(pr*1.7,pr,pd);du=mix(du,mix(vec3(.22,.165,.12),vec3(.58,.47,.34),hs(o+5.)),pb);
float hh=exp(-((q.x-4.)*(q.x-4.)*.8+(q.y-66.)*(q.y-66.))/650.),hg=Sm(.10,.38,hh+.12*(n2-.5)),ol=Sm(.46,.74,fb(q*.19+60.)),rs=Sm(.52,.80,fb(q*.21+130.));
vec3 gr=mix(vec3(.17,.10,.025),vec3(.46,.28,.08),clamp(.6*n2+.5*st-.05,0.,1.));gr=mix(gr,vec3(.17,.20,.055)*(.55+.9*st),.8*ol);gr=mix(gr,vec3(.30,.16,.05)*(.55+.9*st),.35*rs);
float fr=Sm(60.,170.,V);gr=mix(gr,vec3(.19,.18,.06),.55*fr*Sm(.36,.72,fb(q*vec2(.013,.024)+50.)));gr=mix(gr,vec3(.27,.16,.07),.45*fr*Sm(.40,.75,fb(q*vec2(.021,.012)+90.)));
float sf=mix(.5,fb(q*vec2(1.1,3.4)+40.),Sm(170.,50.,V));gr*=mix(1.,.78+.44*sf,Sm(8.,14.,a)*(1.-hg));
vec3 hc=mix(vec3(.075,.12,.025),vec3(.21,.26,.06),clamp(.7*n2+.3*st,0.,1.));hc=mix(hc,vec3(.40,.27,.08)*(.7+.5*n2),.6*Sm(.42,.80,fb(q*vec2(.10,.13)+20.)));hc*=mix(vec3(1.),vec3(.50,.60,.76),.8*Sm(-3.,10.,q.x-4.));gr=mix(gr,hc,hg);
gr*=mix(.66,1.,Sm(12.,45.,V));gr=mix(gr,vec3(.10,.11,.03)*(.5+fi),.7*ce*rn);
D=mix(gr,du,rd);
float sh=0.;vec2 sd=vec2(.719,-.695),sc=vec2(.695,.719);
for(int i=0;i<3;i++){vec2 k=q-(i==0?vec2(-1.2,3.):i==1?vec2(-.606,3.535):vec2(0.,-19.7));float al=dot(k,sd),cr=abs(dot(k,sc)),so=.05+.018*max(al,0.),W=i==2?.17:.26+.05*Sm(9.4,10.4,al);
sh=max(sh,Sm(W+so,W-so,cr)*Sm(-.12,.12,al)*Sm(13.5,9.,al)*(1.-.03*max(al,0.)));sh=max(sh,.8*exp(-dot(k,k)/.12));}
vec2 lk=q-vec2(-1.2,3.);sh=max(sh,.8*Sm(.5,.36,abs(dot(lk,sc)-.4))*Sm(.75,.15,abs(dot(lk,sd)-6.2)));
D*=mix(vec3(1.),vec3(.34,.35,.50),.88*sh);
H=(-.035*ru*rd+.012*fi*rd+.02*n1)*nr+.007*pb-.008*ex*fi;
float gz=1.-min(1.,abs(dot(normalize(vNormal),normalize(vViewPosition))));
totalEmissiveRadiance=D*.11+vec3(1.,.46,.13)*(.34*hg*pow(gz,3.)*Sm(-1.,13.,4.-q.x)+.05*pow(gz,5.)*(1.-sh)*Sm(6.,30.,V));}`).replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));normal=normalize(normal+mat3(viewMatrix)*SU*.5);}')};m.customProgramCacheKey=_=>'duskground2';
let o=new T.Mesh(G,m);o.receiveShadow=true;o.frustumCulled=false;g.add(o);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}