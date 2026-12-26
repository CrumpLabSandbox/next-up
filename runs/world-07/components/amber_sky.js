// sky of the remembered afternoon: amber to clear blue dome r 3000 m with gilded cloud banks and one small low amber sun in the southwest, plus film grain, vignette and skip scratch overlay (7 s cycle); no params
export function build(T,p,c){let g=new T.Group,e={value:0},
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;
const vec3 SU=vec3(-.46072,.25035,.85149);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
BM=(f,o,pv)=>{let m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;og=modelMatrix[3].xyz;').replace('#include <project_vertex>','$&\n'+pv);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}')};m.customProgramCacheKey=_=>'ambersky1'+f;return m},
A=(G,m,o)=>{let q=new T.Mesh(G,m);q.frustumCulled=false;q.renderOrder=o;g.add(q)};
A(new T.SphereGeometry(3000,48,24),BM(`vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(-d.x,d.z)*57.2958,s=max(0.,dot(d,SU));
vec3 k=mix(vec3(.62,.30,.11),vec3(.86,.44,.15),Sm(-3.,1.,el));k=mix(k,vec3(.86,.50,.27),Sm(2.,6.,el));k=mix(k,vec3(.56,.55,.50),Sm(5.,9.,el));k=mix(k,vec3(.25,.45,.61),Sm(8.,14.,el));k=mix(k,vec3(.11,.27,.50),Sm(20.,55.,el));
k+=vec3(1.,.62,.26)*(.15*pow(s,14.)+.30*pow(s,300.));
vec4 C[8]=vec4[8](vec4(-33.,9.6,24.,1.5),vec4(5.,7.6,19.,.8),vec4(-7.,13.6,23.,1.3),vec4(37.,9.8,21.,1.1),vec4(58.,18.5,28.,1.9),vec4(-62.,18.,30.,2.2),vec4(152.,13.,42.,2.),vec4(-132.,11.,46.,1.8));
for(int i=0;i<8;i++){vec4 b=C[i];float I=float(i),da=mod(az-b.x+180.,360.)-180.,x=da/b.z,y=(el-b.y)/b.w;if(abs(x)>1.||abs(y)>2.)continue;
float n=fb(vec2(da*.17+I*17.+e*.004+60.,el*.8+I*7.+30.)),m=fb(vec2(da*.55+I*9.+90.,el*2.8+40.)),tp=sqrt(1.-x*x)*(.30+1.5*n)+.9*(m-.5),bt=-.75+.9*(m-.5)+.5*(n-.5);
float ci=Sm(0.,.55,tp-y)*Sm(bt-.2,bt+.35,y)*Sm(1.,.45,abs(x)+.5*(m-.5));
float su=.30+.70*pow(s,5.),lo=Sm(bt+1.1,bt+.1,y),ed=Sm(.6,.1,ci);vec3 q=mix(vec3(.34,.265,.30),vec3(.52,.42,.41),Sm(-.2,1.,y)*(.5+.6*m));q=mix(q,vec3(1.,.474,.130)*1.05,clamp((lo+.5*ed)*su,0.,1.));k=mix(k,q,.8*ci);}
k+=vec3(1.,.686,.279)*1.6*Sm(.99975,.99988,s);
vec2 u=normalize(d.xz+1e-5);for(int i=0;i<2;i++){float I=float(i),t=(2.6-1.2*I)*(.35+.8*fb(u*(5.+3.*I)+I*13.+30.));k=mix(mix(vec3(.64,.35,.17),vec3(.48,.27,.13),I),k,Sm(-.05,.05,el-t));}
D=k+(hs(gl_FragCoord.xy)-.5)*.008;diffuseColor.a=1.;`,{},'gl_Position.z=gl_Position.w*.9999999;'),-10);
A(new T.PlaneGeometry(1,1),BM(`float tq=mod(floor(e*12.),97.),n=hs(floor(gl_FragCoord.xy*.6)+tq*vec2(17.,31.)),k=fract(e/7.),v=.26*Sm(.42,.92,length((w-.5)*vec2(1.25,1.1))),a=.06*abs(n-.5),sc=Sm(.955,.965,k)*Sm(.0024,.0006,abs(w.x-.5-.33*sin(tq*9.)+.002*sin(w.y*30.)))*step(.3,vn(vec2(w.y*9.,tq)));
D=mix(vec3(.10,.05,.02),vec3(1.,.82,.55),step(.5,n));D=mix(D,vec3(.07,.03,.015),v/(v+a+.001));D=mix(D,vec3(1.,.86,.6),sc);diffuseColor.a=max(a+v,sc*.55);`,{depthTest:false},'gl_Position=vec4(uv*2.-1.,0.,1.);'),999);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}