// mooncap root hollow at the foot of the silver tree, unrotated, origin at the hero's feet, door to the south (+Z), tree axis at local (0,23); params: part 1 whole silver trunk and limbs with flat door wall at z 1.3, 2 mossy floor, ferns, moss, silver leaves, mooncaps, picked stump, crumbs, falling spores + gold sky light, 3 pointed door 5x2.6 m centred at x -0.5 with glowing outline, five-turn lock at (-0.5,1.5,0.9) + light, 4 rose thread from reel (-2.2,0.74,0.4) twice round a small arched root to both waists, 5 scarlet kite leaning to +Z with tail on the moss (origin at its lower tip), 6 two great buttress roots
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,exp,hypot,sign,tan,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;float H=0.;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
const vec3 AM=vec3(.22,.29,.38),GL=vec3(.392,1.,.658);
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.85,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}').replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));}')};m.customProgramCacheKey=_=>'hollow1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,sh=!m.transparent)=>{let o=new T.Mesh(G,m);o.castShadow=sh;o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;d.rotation.order='YXZ';for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.receiveShadow=!m.transparent;o.frustumCulled=false;g.add(o);return o},
tb=(a,R,i,n,ref=[.1,1,.1],us=1,vs=1)=>{let K=new T.CatmullRomCurve3(a.map(v=>V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize(),k=R.call?R(v):R;o.addScaledVector(m,-cos(u*N)*k).addScaledVector(t.cross(m),sin(u*N)*k);return[o.x,o.y,o.z,u*us,v*vs]})},
MG=l=>c.lib.mergeGeometries(l),
BK=()=>X(`float V=length(vViewPosition),nr=Sm(45.,12.,V),x=w.x+.5*fb(vec2(w.x*.7+60.,w.y*.22+60.)),q=x*2.6,f=abs(fract(q)-.5)*2.,n=vn(vec2(x*24.+200.,w.y*1.6+90.)),m=fb(w*vec2(.9,.6)+70.),k=mix(.6,Sm(0.,.5,f)*(.6+.4*vn(vec2(x*7.+90.,w.y*.8+50.))),Sm(.8,.25,fwidth(q)));
vec3 wn=(vec4(normalize(vNormal)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;
D=mix(vec3(.05,.065,.085),vec3(.46,.50,.52),clamp(k*.8+.3*n*nr-.12,0.,1.))*(.72+.5*vn(vec2(w.x*.45+90.,w.y*.05+20.)));
D*=1.-.4*Sm(.07,0.,abs(fract(w.y*.9+2.*vn(vec2(floor(q)*3.+300.,w.y*.4+9.)))-.5))*nr;
float mo=Sm(.56,.76,m+.34*wn.y+.2*exp(-max(0.,lp.y)/3.)),mf=vn(w*vec2(26.,22.)+400.);D=mix(D,mix(vec3(.018,.075,.02),vec3(.12,.29,.055),m*.5+.5*mf),.92*mo);
H=mix(.07*k+.012*n,.035*m+.014*mf,mo)*nr;rg=mix(.72,.96,mo);
E=D*AM+D*GL*1.7*exp(-length(lp-vec3(-.5,2.2,.8))/1.9);D*=1.-.5*Sm(80.,125.,lp.y);`);
({1:_=>{
let RR=(y,d)=>{let a=d+PI,s=abs(d),x=-21.7*tan(max(-1,min(1,d)))+.5,
R=13.5-.033*y+7*exp(-max(0,y)/20)+(.5-.5*cos(6*a+.5*sin(2*a)))**4*(40+14*sin(a*2+1))*exp(-max(0,y+3)/9)*B(.55,1,s)+.5*abs(sin(a*17+.6*sin(y*.07)))+.25*sin(a*41+y*.03),
k=B(.5,.3,s)*B(15,6,y);return k?R+((21.7+(.16*sin(d*70+.3*sin(y*.8))+.1*sin(d*150))*B(1.4,2.3,abs(x)))/cos(d)-R)*k:R};
A(mk(180,72,(u,v)=>{let t=2*u-1,d=PI*(.13*t+.87*t**3),y=-4+140*v**2.6,R=RR(y,d);return[-R*sin(d),y,23-R*cos(d),d*21,y]}),BK());
let L=[];for(let i=0;i<15;i++){let a=i*2.4+.4,y=r(83,121),R=r(62,84),s=sin(a),k=cos(a);L.push(tb([[s*6,y-8,23+k*6],[s*R*.35,y+9,23+k*R*.35],[s*R*.7,y+22,23+k*R*.7],[s*R,y+42,23+k*R]],v=>4.6*(1-v)+.9,7,9,[.1,.1,1],20,80))}A(MG(L),BK())},
6:_=>{
let f=x=>sign(x)*abs(x)**.8;
A(MG([-1,1].map(i=>{let K=new T.CatmullRomCurve3([[7.7,9.6,5],[7,7,1.4],[6.6,5.1,-1.5],[6.9,3.9,-5],[8.2,2.5,-10],[10.5,1.2,-16],[14,.1,-23]].map(([x,y,z])=>V3(i*(x+(i<0?.15*sin(z):0)),y,z)));
return mk(44,70,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),l=hypot(t.x,t.z),a=u*N,q=cos(a),W=(2.6*(1-v)+.6)*(1.12-.55*max(0,q))+.13*sin(u*62+v*5)*(1-v)+.5*(c.noise2(u*9+i*20+40,v*16)-.5),s=f(sin(a))*W,y=q>0?(o.y+.3*(c.noise2(v*18,i*9+30)-.5))*q**.7:3*q;return[o.x+s*t.z/l,y,o.z-s*t.x/l,u*12+20*i+30,v*30]})})),BK())},
2:_=>{
let fy=(x,z)=>{let d=hypot(x,z+2),t=hypot(x,z-23);return(8*exp(-t*t/5600)-7.85)*B(11,24,d)-2.5*B(28,34,d)+.06*(c.noise2(x*1.1+50,z*1.1+50)-.5)},
inn=z=>4.45+(z<-1?.02*(z+1)**2:0),wa=t=>.35*t+.65*t**3;
A(mk(64,64,(u,v)=>{let x=32*wa(2*u-1),z=-2+32*wa(2*v-1);return[x,fy(x,z),z]}),X(`float V=length(vViewPosition);vec2 q=lp.xz+80.;float m=fb(q*.55),s=fb(q*2.3+20.),fi=mix(.5,vn(q*38.),Sm(22.,8.,V)),mo=Sm(.32,.48,m+.25*(s-.5)+.04);
D=mix(mix(vec3(.035,.022,.015),vec3(.11,.07,.042),s)*(.6+.8*fi),mix(vec3(.018,.075,.02),vec3(.13,.31,.055),s*.6+.4*vn(q*9.))*(.65+.7*fi),mo);
D=mix(D,vec3(.07,.18,.035)*(.7+.6*s),Sm(13.,22.,length(lp.xz)));H=(.06*s*mo+.012*fi)*Sm(18.,7.,V);
vec2 a=lp.xz/.42,b=(lp.xz-vec2(.9,0.))/.42,d=(lp.xz-vec2(-2.5,.4))/.3;D*=1.-.65*min(1.,exp(-dot(a,a))+exp(-dot(b,b))+exp(-dot(d,d)));
E=D*AM+D*GL*2.4*exp(-length(lp.xz-vec2(-.5,.9))/1.7);`,{roughness:.95}));
let at=(d,x,z,s)=>{d.position.set(x,fy(x,z)-.02,z);d.rotation.y=r(0,N);d.scale.setScalar(s)},
edge=(d,s,o=0)=>{let z=r(-13,.9);at(d,(c.rng()<.5?-1:1)*(inn(z)-r(-.1,.7)-o),z,s)};
let F=MG([...Array(7)].map((_,i)=>{let t=i*N/7+r(-.25,.25),l=r(.75,1.05),q=r(.5,.75);return mk(1,5,(u,v)=>{let R=.05+l*v,o=(u-.5)*.34*sin(PI*min(1,v*.88+.12));return[R*sin(t)+o*cos(t),q*v*(1.75-v),R*cos(t)-o*sin(t)]})}));
I(110,F,X('float a=abs(w.x-.5)*2.;if(fwidth(w.y)<.05&&a>.14&&abs(fract(w.y*11.-a*1.3)-.5)>.36)discard;D=mix(vec3(.014,.10,.03),vec3(.13,.45,.10),clamp(w.y*.8+.4*(hs(vec2(id,3.))-.3),0.,1.))*(1.-.3*Sm(.14,0.,a));E=D*AM*(.8+w.y);',{roughness:.6},'transformed.x+=uv.y*uv.y*.05*sin(e*1.3+id*1.7+position.x*3.);'),(d,i)=>{i<16?at(d,-.5+(i%2?1:-1)*r(1.75,3.6),r(.75,1.1),r(.25,.5)):edge(d,r(.35,.85))}).castShadow=true;
I(64,new T.SphereGeometry(1,9,5,0,N,0,PI/2),X('float n=vn(lp.xz*17.+id*5.+30.)*.6+.4*vn(lp.xy*38.+60.);D=mix(vec3(.016,.08,.02),vec3(.15,.36,.06),n*(.4+.7*lp.y));E=D*AM;',{roughness:1},'transformed*=.85+.35*vn(position.xz*3.+id*7.+20.);'),d=>{let s=r(.14,.5);edge(d,1);d.scale.set(s,s*r(.35,.6),s*r(.7,1.1))});
I(230,mk(2,3,(u,v)=>{let W=.045*sin(PI*min(1,v*.95+.04)),x=2*u-1;return[x*W,.012*abs(x)+.012*sin(v*PI),(v-.5)*.15]}),X('float a=abs(w.x-.5);D=mix(vec3(.62,.70,.74),vec3(.34,.42,.46),hs(vec2(id,2.)))*(1.-.4*Sm(.08,0.,a));E=D*AM*1.2;',{metalness:.35,roughness:.35}),d=>{let z=r(-10,.9);at(d,r(-1,1)*inn(z),z,r(.7,1.4));d.position.y+=.035;d.rotation.x=r(-.3,.3);d.rotation.z=r(-.3,.3)});
I(34,new T.LatheGeometry([[0,0],[.018,0],[.014,.07],[.06,.074],[.056,.1],[.03,.125],[0,.13]].map(a=>new T.Vector2(...a)),10),X('float k=Sm(.07,.076,lp.y);D=mix(vec3(.55,.52,.45),vec3(.80,.86,.80),k);E=D*.15+vec3(.55,.95,.85)*(.18+.5*k)*(.8+.2*sin(e*1.1+id*2.));'),d=>{let s=r(.8,2.4);edge(d,s,.25)});
let st=A(new T.CylinderGeometry(.065,.085,.11,18,2),X('float R=length(lp.xz);D=vec3(.74,.68,.55)*(.8+.3*vn(vec2(w.x*40.,lp.y*20.+9.)));if(lp.y>.054)D=mix(vec3(.90,.86,.74),vec3(.62,.52,.38),Sm(.2,.5,abs(fract(R*90.)-.5))*.5);E=D*AM;'));st.position.set(-1.6,.07,-1.9);
I(34,new T.BoxGeometry(.03,.03,.03),X('D=vec3(.95,.74,.42);E=D*.5;'),(d,i)=>{let z=i<12?-1.9+r(-.25,.25):-2.2-(i-11)*.55;at(d,-1.35+r(-.25,.25)+(i<12?.05:.3*sin(z)),z,r(.8,1.4));d.position.y+=.05});
I(480,new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=mix(vec3(.62,.80,1.),vec3(.75,1.,.88),hs(vec2(floor(id+.5),9.)));diffuseColor.a=.75*Sm(1.,0.,R)*Sm(1.,.1,R)*(.55+.45*sin(e*1.5+id*2.));',{blending:2},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))-e*.014*(.6+hs(vec2(a,2.)))),z=1.-12.*hs(vec2(a,3.));transformed=${BB}*(.018+.035*pow(hs(vec2(a,4.)),3.))+vec3((hs(vec2(a,5.))-.5)*9.+.25*sin(e*.5+a),.05+6.5*k,z+.2*cos(e*.4+a*2.));}`));
let l=new T.PointLight('#ffc46a',90,30,2);l.position.set(2.5,8,-8);g.add(l)},
3:_=>{
let DR='vec2 q=vec2(lp.x+.5,lp.y);float hw=q.y<3.?1.3:1.3*(1.-pow(clamp((q.y-3.)/2.,0.,1.),1.6)),d=max(abs(q.x)-hw,q.y-5.),pu=.86+.14*sin(e*3.4);';
A(mk(30,48,(u,v)=>{let x=(u-.5)*3.1,y=-.15+5.4*v,l=x*x+(y-1.5)**2;return[x-.5,y,1.1-.2*exp(-l/.07)]}),X(DR+`if(d>.14)discard;float x=q.x*4.+.35*fb(vec2(q.x*2.+20.,q.y*.5+20.)),f=abs(fract(x)-.5)*2.,n=vn(vec2(q.x*46.+90.,q.y*2.2+20.)),k=Sm(0.,.35,f);
D=mix(vec3(.05,.065,.08),vec3(.38,.44,.45),k*(.45+.6*n));float gr=Sm(.035,.012,abs(d+.26))+Sm(.03,.01,abs(d+.36))*.6;D*=1.-.6*min(1.,gr);H=.03*k+.006*n-.02*gr;
vec2 l=(q-vec2(0.,1.5))/vec2(.085,.115);float R=length(l),s=abs(fract(R*5.-atan(l.y,l.x+1e-5)/6.28318)-.5)*2.,ri=Sm(.3,.65,s);
D=mix(D,vec3(.24,.30,.31)*(.7+.5*n),Sm(2.1,1.9,R));H+=.03*Sm(2.,1.5,R)-.05*Sm(1.15,.8,R);
E=D*AM+GL*(.14*gr+D*1.1*exp(-length(q-vec2(0.,1.5))*1.1))*pu+vec3(.62,1.,.80)*2.6*exp(-abs(d)*15.)*pu;
E=mix(E,vec3(.72,1.,.86)*(.5+2.8*ri)*pu,Sm(1.06,.94,R));
float t=fract(q.y*.8)*4.;vec3 C=t<1.?vec3(1.,.2,.1):t<2.?vec3(.05,.7,.3):t<3.?vec3(.05,.6,.8):vec3(.4,.2,1.);E+=C*.10*exp(-dot(q-vec2(.45,1.75),q-vec2(.45,1.75))*1.6);`,{roughness:.7}));
let P=[];for(let i=-10;i<=10;i++){let s=sign(i),a=abs(i);P.push(a>7?[s*1.45-.5,3-(a-7)*1.1,1.12]:[s*1.45*(1-(1-a/7)**1.6)-.5,3+2.2*(1-a/7),1.12])}
A(tb(P,v=>.13+.03*sin(v*70),10,90,[0,0,1],.9,12),BK());
A(mk(1,1,(u,v)=>[(u-.5)*11-.5,-.2+9*v,.84]),BM(DR+`vec2 l=q-vec2(0.,1.5);float R=length(l),a=atan(l.y,l.x+1e-5),ry=.6+.4*vn(vec2(a*7.+40.,e*.25+9.));
float k=.30*exp(-max(d,0.)*1.5)*Sm(-.5,0.,d)+.10*exp(-R*.7)*ry+.8*exp(-R*8.)+.55*(exp(-abs(l.x)*60.)*exp(-abs(l.y)*3.)+exp(-abs(l.y)*60.)*exp(-abs(l.x)*3.6));
D=mix(GL,vec3(.85,1.,.94),Sm(.35,.9,k));diffuseColor.a=min(1.,k*pu)*Sm(5.4,3.,abs(q.x))*Sm(8.6,5.,q.y);`,{blending:2})).renderOrder=2;
let L=new T.PointLight('#a8ffd4',9,14,1.7);L.position.set(-.5,1.75,.45);g.add(L);let n0=L.intensity;g.k=t=>{L.intensity=n0*(.86+.14*sin(t*3.4))}},
4:_=>{
A(tb([[-1.9,-.2,1.1],[-1.68,.24,.85],[-1.52,.36,.5],[-1.42,.2,.12],[-1.36,-.2,-.12]],v=>.1+.025*sin(v*9),12,30,[1,0,0],.7,1.8),BK());
let lp=(x,z,a,b,y,ph)=>[...Array(25)].map((_,n)=>{let t=n*N/24+ph;return[x+a*sin(t),y+.03*sin(t),z+b*cos(t)]}),W=[];for(let i=0;i<=28;i++){let t=i/28*2*N-PI/2,k=i/28;W.push([-1.53+.145*sin(t),.35+.145*cos(t),.54-.13*k])}
let S=(R,i)=>MG([tb([[-2.2,.74,.4],[-1.95,.52,.5],...W],R,i,110),tb([W[28],[-1.2,.5,.3],[-.8,.72,0],[-.44,.96,-.1]],R,i,30),tb(lp(0,-.1,.44,.4,.96,-PI/2),R,i,50),tb([[.42,.96,-.2],[.47,.93,-.22],[.52,.97,-.2]],R,i,8),tb(lp(.9,-.1,.41,.4,1,PI/2),R,i,50)]),PU='float pu=pow(.5+.5*sin(e*2.4-w.y*12.56),8.);';
A(S(.009,6),X(PU+'D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*1.8+vec3(1.,.6,.66)*pu;'));
A(S(.04,8),X(PU+'float fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));D=vec3(0.);E=vec3(1.,.12,.25)*(.9+.5*pu);diffuseColor.a=.5*fa*fa*fa;',{transparent:true,depthWrite:false,side:0,blending:2,roughness:1,envMapIntensity:0}))},
5:_=>{
let U=V3(.1,.945,.31),R=V3(.99,-.1,0),n=V3(0,.31,-.95),kp=(a,b,o=0)=>V3().addScaledVector(R,.44*a).addScaledVector(U,.62*(b+1)).addScaledVector(n,o).toArray(),WD=X('D=vec3(.80,.62,.38)*(.75+.4*vn(vec2(w.x*9.,w.y*40.)));E=D*AM;');
A(mk(14,14,(u,v)=>kp(u-v,u+v-1,-.04*sin(u*PI)*sin(v*PI))),X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y));D=vec3(.82,.025,.015)*(1.-.5*ed)*(.85+.3*vn(w*30.));E=vec3(1.,.055,.02)*(.22+.2*vn(w*9.+20.))*(1.-.6*ed)*(1.-.5*Sm(.024,.008,a));',{roughness:.7}));
A(MG([tb([kp(0,-1.03),kp(0,0,.03),kp(0,1.03)],.013,7,6,[1,0,0]),tb([kp(-1.03,0),kp(0,0,.03),kp(1.03,0)],.013,7,6)]),WD);
let K=new T.CatmullRomCurve3([[0,.02,0],[.12,.06,-.15],[.25,.05,-.4],[.08,.05,-.75],[.42,.05,-1.05],[.3,.05,-1.5],[.7,.05,-1.9]].map(a=>V3(...a))),l=[mk(1,60,(u,v)=>{let o=K.getPoint(v),a=v*7,W=(u-.5)*.07;return[o.x+W*cos(a),o.y+.02*abs(sin(a)),o.z+W*sin(a)]})];
for(let i=1;i<9;i++){let o=K.getPoint(i/9);for(let s of[-1,1])l.push(mk(8,5,(u,v)=>{let q=v*PI,a=u*N;return[o.x+s*.075+.08*cos(q),o.y+.01+.022*sin(q)*sin(a),o.z+.045*sin(q)*cos(a)]}))}
A(MG(l),X('D=vec3(.92,.90,.86)*(.8+.25*vn(w*vec2(6.,30.)));E=D*AM;'))}
})[p.part]();
g.u=t=>{e.value=t;g.k&&g.k(t)};return g}export function update(o,t){o.u&&o.u(t)}