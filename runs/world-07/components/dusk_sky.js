// whole evening sky dome r 3000 m: apricot horizon, rose, violet, first dusk blue from 13 degrees up, billowed violet-grey clouds with burning undersides, soft light shafts and one deep ember sun 8 degrees up in the southwest (compass 226); no overlay; no params
export function build(T,p,c){let g=new T.Group,e={value:0},m=new T.MeshBasicMaterial({depthWrite:false,transparent:true,side:2,fog:false}),
h=`#define Sm smoothstep
uniform float e;varying vec3 lp;varying vec3 og;
const vec3 SU=vec3(-.7123,.1392,.6879);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
float dm(float x,float s){float i=floor(x),f=fract(x)*2.-1.;return sqrt(max(0.,1.-f*f))*(.35+.65*hs(vec2(i+300.,s)));}
`;
m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&lp=position;og=modelMatrix[3].xyz;').replace('#include <project_vertex>','$&\ngl_Position.z=gl_Position.w*.9999999;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
{vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(-d.x,d.z)*57.2958,s=max(0.,dot(d,normalize(SU)));
vec3 k=mix(vec3(.58,.26,.12),vec3(.86,.38,.15),Sm(-3.,1.,el));k=mix(k,vec3(.78,.32,.22),Sm(2.,6.,el));k=mix(k,vec3(.56,.27,.32),Sm(4.5,9.5,el));k=mix(k,vec3(.27,.21,.41),Sm(8.,14.,el));k=mix(k,vec3(.075,.12,.32),Sm(13.,30.,el));
k=mix(k,vec3(.95,.38,.11),.55*pow(s,9.)*Sm(24.,5.,el));k+=vec3(1.,.36,.10)*.45*pow(s,260.);
vec2 rv=vec2(az-46.,el-8.);float ad=length(rv),ra=atan(rv.x,rv.y)*57.2958;
vec4 C[9]=vec4[9](vec4(19.,11.6,20.,1.8),vec4(71.,12.8,20.,2.2),vec4(42.,16.4,27.,2.),vec4(82.,18.5,26.,3.2),vec4(-6.,14.5,24.,2.6),vec4(-36.,10.,22.,1.2),vec4(-66.,18.,30.,2.2),vec4(152.,13.,42.,2.),vec4(-132.,11.,46.,1.8));
for(int i=0;i<9;i++){vec4 b=C[i];float I=float(i),da=mod(az-b.x+180.,360.)-180.,x=da/b.z,y=(el-b.y)/b.w;if(abs(x)>1.||abs(y)>2.4)continue;
float dr=da+e*.012,n=fb(vec2(dr*.17+I*17.+60.,el*.5+I*7.+30.)),q=fb(vec2(dr*.55+I*9.+90.,el*1.4+40.)),bi=.62*dm(dr*.24+.5*n+I*3.,I+2.)+.34*dm(dr*.61+.8*q+I*5.,I+20.)+.14*dm(dr*1.5+q,I+40.);
float tp=sqrt(1.-x*x)*(.05+.9*n+bi)+.35*(q-.5),bt=-.7+.6*(q-.5)+.5*(n-.5);
float ci=Sm(0.,.38,tp-y)*Sm(bt-.25,bt+.35,y)*Sm(1.,.5,abs(x)+.5*(q-.5))*Sm(2.4,5.5,ad);
float su=.30+.70*pow(s,5.),lo=Sm(bt+1.,bt+.05,y),ed=Sm(.55,.1,ci);vec3 v=mix(vec3(.165,.105,.20),vec3(.36,.22,.31),Sm(-.3,1.3,y)*(.35+.9*q));v=mix(v,vec3(1.,.30,.085),clamp((lo*(.75+.5*q)+.35*ed)*su,0.,1.));k=mix(k,v,.88*ci);}
float A[6]=float[6](-64.,-37.,-13.,12.,36.,67.),W[6]=float[6](4.,2.,3.2,1.8,4.,2.6);float ry=0.;for(int i=0;i<6;i++){float z=(ra-A[i]-1.5*sin(e*.05+float(i)*2.))/W[i];ry+=exp(-z*z);}
k+=vec3(1.,.48,.20)*.10*min(ry,1.)*Sm(25.,5.,ad)*Sm(1.,3.5,ad);
k=mix(k,mix(vec3(1.2,.24,.05),vec3(1.35,.42,.09),Sm(7.1,8.9,el)),Sm(.99972,.99985,s));
vec2 u=normalize(d.xz+1e-5);float wm=pow(s,3.);for(int i=0;i<3;i++){float I=float(i),t=(3.-1.*I)*(.35+.8*fb(u*(5.+3.*I)+I*13.+30.));vec3 r=mix(mix(vec3(.42,.25,.33),vec3(.27,.17,.25),I*.5),mix(vec3(.68,.30,.18),vec3(.44,.20,.15),I*.5),wm);r=mix(mix(vec3(.42,.27,.34),vec3(.80,.36,.17),wm),r,Sm(-.6,t,el));k=mix(r,k,Sm(-.06,.06,el-t));}
float st=step(.9975,hs(floor(vec2(az,el)*3.)+400.))*Sm(.35,.05,length(fract(vec2(az,el)*3.)-.5))*Sm(38.,55.,el);k+=vec3(.5,.55,.7)*st*(.7+.3*sin(e*2.+az));
diffuseColor=vec4(k+(hs(gl_FragCoord.xy)-.5)*.008,1.);}`)};m.customProgramCacheKey=_=>'dusksky2';
let o=new T.Mesh(new T.SphereGeometry(3000,48,24),m);o.frustumCulled=false;o.renderOrder=-10;g.add(o);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}