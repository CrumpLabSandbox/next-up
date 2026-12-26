// tiny glass-winged moths, wingspan about 2 cm (drawn larger when far away so they stay readable), veined wings, six legs, feelers, one warm golden grain of light in each body; default: thirty-nine clear moths drifting in slow loops within 5 m of the origin, thickest toward -Z, reflected in the still water, keeping about 0.7 m clear of the object named glass_fingertip; params: rose 1 = instead only the single resting moth on glass_fingertip (falls back to local (0.70,0.74,-0.25)), raised wings filled with translucent rose-apricot, deeper coral veins, small blush on the fingertip; unrotated, origin on the ground at the statue man
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},pp={value:new T.Vector3(.70,.74,-.25)},RO=p.rose?1:0,n=RO?1:40,
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;varying float wm;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`,
hv=`uniform vec3 pp;
vec3 PA(float a,float t){if(a<.5)return ${RO?'pp':'vec3(0.,-9.,0.)'};float nn=step(a,12.5),z=mix((hs(vec2(a,1.))+hs(vec2(a,2.))-1.)*2.5,(a-6.5)*.125+.10*(hs(vec2(a,1.))-.5),nn),R=mix(1.3+3.4*hs(vec2(a,3.)),2.4+2.0*hs(vec2(a,3.)),nn),y=mix(.35+1.5*hs(vec2(a,5.)),1.35+.42*hs(vec2(a,5.)),nn),s=a*2.4,A=.25+.35*hs(vec2(a,4.));
vec3 P=vec3(R*sin(z)+A*sin(t*.31+s)+.12*sin(t*.83+s*3.),y+.14*sin(t*.47+s)+.05*sin(t*1.9+s),-R*cos(z)+A*cos(t*.27+s*1.7)),q=P-pp;float l=length(q)+1e-4;P=pp+q/l*sqrt(l*l+.5*exp(-l*l));P.y=max(.3,P.y);return P;}
vec3 PL(vec3 v,float a){vec3 P=PA(a,e),F=vec3(-1.,.12,-.40);if(a>.5){F=PA(a,e+.2)-PA(a,e-.2);F.y*=.4;}F=normalize(F+vec3(0.,0.,-1e-5));vec3 R=normalize(cross(F,vec3(0.,1.,0.))),U=cross(R,F);
float s=.01*clamp(distance(P+modelMatrix[3].xyz,cameraPosition)*${RO?'.55,1.,4.6':'.36,1.,3.6'});if(a<.5)P.y+=.42*s;wm=Sm(3.4,.8,length(P));return P+(R*v.x+U*v.y-F*v.z)*s;}
`,
add=(G,k,q,f,o,ro)=>{let m=new T.MeshBasicMaterial({side:2,fog:false,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;s.uniforms.pp=pp;s.vertexShader=h+hv+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);wm=0.;').replace('#include <begin_vertex>','$&'+NL+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k;float al=1.;'+f+'diffuseColor=vec4(k,al);}')};m.customProgramCacheKey=_=>'glassmoth3'+RO+f;
let I=new T.InstancedMesh(G,m,k),M=new T.Matrix4;for(let i=0;i<k;i++)I.setMatrixAt(i,M);I.frustumCulled=false;I.renderOrder=ro;g.add(I)},
AD={transparent:true,depthWrite:false,blending:2},
tb=(a,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v))),4,r,4,false),
sp=(x,y,z,a,b,d)=>new T.SphereGeometry(1,10,7).scale(a,b,d).translate(x,y,z),
B=[sp(0,.02,-.10,.11,.10,.17),sp(0,0,.24,.085,.08,.33),sp(0,.03,-.33,.075,.07,.075)];
for(let s of[-1,1]){for(let k=0;k<3;k++)B.push(tb([[s*.07,-.02,-.18+.10*k],[s*.27,-.08,-.27+.20*k],[s*.36,-.42,-.38+.33*k]],.014));B.push(tb([[s*.03,.07,-.38],[s*.15,.19,-.55],[s*.30,.22,-.78]],.011))}
add(c.lib.mergeGeometries(B),n,'transformed=PL(position,id);','float bd=Sm(.125,.10,length(lp.xy-vec2(0.,.01))),st=.75+.25*sin(lp.z*60.);k=mix(vec3(.20,.17,.14)+vec3(.20,.12,.05)*wm,vec3(1.,.70,.32)*(.75+1.1*exp(-lp.z*lp.z*9.))*st,bd);',{},0);
add(new T.PlaneGeometry(2.1,1.7,RO?16:4,RO?8:2).rotateX(-Math.PI/2),n,'{float f=id<.5?1.22:.25+.75*sin(e*10.+id*5.),x=position.x;transformed=PL(vec3(x*cos(f),abs(x)*sin(f)+.07,position.z),id);}',
`vec2 q=vec2(abs(lp.x),lp.z);float a1=dot(q,vec2(.924,-.382)),c1=dot(q,vec2(.382,.924)),a2=dot(q,vec2(.72,.694)),c2=dot(q,vec2(-.694,.72)),m1=1.-length(vec2((a1-.53)/.53,c1/(.12+.26*max(a1,0.)))),m2=1.-length(vec2((a2-.37)/.37,c2/(.14+.28*max(a2,0.)))),m=max(m1,m2);if(m<0.)discard;
bool F=m1>0.;float an=atan(F?c1:c2,(F?a1:a2)+.08),R=length(q),`+(RO?`vd=abs(fract(an*(F?8.:7.)+.5)-.5),ve=Sm(.085,.015,vd),cr=Sm(.05,.012,abs(fract(R*4.7+.12*sin(an*20.))-.5))*Sm(.2,.4,R),ri=Sm(.075,.02,m),lit=max(max(ve,cr*.7),ri);
k=mix(vec3(1.,.40,.25),vec3(1.,.56,.36),exp(-R*R*3.))*(1.02+.14*sin(lp.x*7.+lp.z*5.));k=mix(k,vec3(.92,.13,.075),.80*lit);al=.72+.24*lit;`:`ve=Sm(.12,.02,abs(fract(an*(F?6.:5.)+.5)-.5)),cr=Sm(.07,.02,abs(fract(R*3.7)-.5))*Sm(.2,.4,R),ri=Sm(.11,.02,m);
float gl=pow(.5+.5*sin(e*1.1+id*3.7+R*2.5+lp.x*1.5),14.);
k=mix(vec3(.60,.76,1.),vec3(1.,.68,.34),.35+.55*wm)*(.05+.54*ve+.29*cr+.99*ri+.45*gl*(.4+ri));`),RO?{transparent:true,depthWrite:false}:AD,4);
if(RO)add(new T.PlaneGeometry(1,1),1,`{vec3 P=pp+vec3(0.,-.004,0.);float V=distance(P+modelMatrix[3].xyz,cameraPosition),S=.055+V*.022;transformed=P+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*S;}`,
'float R=length(w-.5)*2.;k=vec3(1.,.34,.21)*(.34*exp(-R*4.)+.16*exp(-R*R*30.))*Sm(1.,.4,R);',AD,5);
else add(new T.PlaneGeometry(1,1),n*2,`{float a=mod(id,40.),t=1.;vec3 og=modelMatrix[3].xyz,C=cameraPosition-og,P=PA(a,e);wm=.80+.20*sin(e*(.6+.5*hs(vec2(a,8.)))+a);
if(id>39.5){t=clamp((C.y-.014)/(C.y+P.y),0.,1.);P=mix(C,vec3(P.x,-P.y,P.z),t);P.y=.016;wm*=.36*Sm(1.5,1.95,length(P.xz));}
float V=distance(P,C),S=(.035+V*.020)*step(.5,a);transformed=P+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)*S;}`,
'float R=length(w-.5)*2.;k=vec3(1.,.69,.30)*(2.4*exp(-R*R*90.)+.30*exp(-R*5.5))*Sm(1.,.45,R)*wm;',AD,5);
let tip=null,tick=0,v=new T.Vector3;
g.u=t=>{e.value=t;if((!tip||!tip.parent)&&tick++%30==0){let R=g;while(R.parent)R=R.parent;tip=R.getObjectByName('glass_fingertip')||null}if(tip){tip.getWorldPosition(v);pp.value.copy(g.worldToLocal(v))}};return g}export function update(o,t){o.u&&o.u(t)}