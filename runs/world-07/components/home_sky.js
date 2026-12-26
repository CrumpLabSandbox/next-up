// golden dusk sky dome r 5900 m centred on the origin: amber horizon, coral and rose band, violet to deep blue zenith, low sun glow in the northwest, gilded cirrus, and three violet mountain ridges painted along the southern half; always behind all geometry; no params
export function build(T,p,c){let g=new T.Group,e={value:0},m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false}),
h=`#define Sm smoothstep
uniform float e;varying vec3 lp;varying vec3 og;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`;
m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&lp=position;og=modelMatrix[3].xyz;').replace('#include <project_vertex>','$&\ngl_Position.z=gl_Position.w*.9999999;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
{vec3 d=normalize(lp+og-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.2958,az=atan(d.x,-d.z);
vec3 k=mix(vec3(.60,.36,.22),vec3(1.,.50,.16),Sm(-2.,.5,el));k=mix(k,vec3(.90,.36,.20),Sm(.5,5.,el));k=mix(k,vec3(.50,.22,.32),Sm(4.,11.,el));k=mix(k,vec3(.17,.15,.40),Sm(10.,21.,el));k=mix(k,vec3(.025,.06,.25),Sm(19.,46.,el));
float s=max(0.,dot(d,normalize(vec3(-.64,.17,-.75))));k=mix(k,vec3(1.,.52,.16),.7*pow(s,4.)*Sm(-3.,2.,el));k+=vec3(1.,.60,.26)*(.5*pow(s,50.)+4.*Sm(.9994,.9998,s));
float za=abs(az)*2.2;vec2 q=vec2(za+el*.035+e*.0035+40.,el*.16+20.);q+=.55*vec2(vn(q*1.3+3.),vn(q*1.3+31.));float n=fb(q*vec2(1.,2.2)),f=fb(vec2(q.x*2.6+q.y*1.5,q.y*13.)),ci=Sm(.46,.80,n+.38*(f-.5))*Sm(3.,8.,el)*Sm(46.,30.,el);
k=mix(k,mix(vec3(.95,.30,.20),vec3(1.,.66,.30),Sm(.1,.7,ci)),.6*ci);
vec2 u=normalize(d.xz+1e-5);float so=Sm(-.05,.35,u.y),aa=max(.03,fwidth(el));
vec3 C[3]=vec3[3](vec3(.46,.27,.33),vec3(.27,.17,.30),vec3(.13,.10,.22)),W=vec3(4.,2.5,1.5);
for(int i=0;i<3;i++){float I=float(i),tp=W[i]*(.38+.62*Sm(.25,.72,fb(u*(5.+2.*I)+I*13.+30.))+.22*(fb(u*(26.+9.*I)+I*17.+60.)-.5));tp=mix(-3.,tp,so);
vec3 r=C[i]*(.92+.16*fb(u*40.+vec2(I*9.+50.,el*.8+20.)));r=mix(r,vec3(.85,.46,.22),.6*Sm(tp+.2,-1.2,el));k=mix(r,k,Sm(-aa,aa,el-tp));}
diffuseColor=vec4(k+(hs(gl_FragCoord.xy)-.5)*.006,1.);}`)};m.customProgramCacheKey=_=>'homesky2dusk';
let o=new T.Mesh(new T.SphereGeometry(5900,48,24),m);o.frustumCulled=false;o.renderOrder=-10;g.add(o);
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}