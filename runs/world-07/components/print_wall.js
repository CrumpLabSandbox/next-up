// ancient layered slate wall about 12 m long and 2.5-3.2 m high with stepped crest, crisp ochre, grey and green strata, moss, quartz veins, wet streaks and crumbled boulder ends, front faces +Z, origin at the centre of its foot; smooth band 8 x 1.5 m (y 0.7-2.2) pressed with one old pair of hands at (+-0.48,1.42) (glow comes from print_breath), amid about 90 quieter glowing fox paws, shell whorls, antlers, fish coils, feathers and three new pairs of hands; ferns, moss cushions and six-sided crystals along the foot; painted warm raking light; one soft warm light; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,max,min,abs,PI,round,floor}=Math,e={value:0},r=c.range,B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),nz=(x,y)=>c.noise2(x+60,y+60),
h='#define Sm smoothstep'+NL+`uniform float e;varying vec2 w;varying vec3 lp;float H=0.;float rg=.85;float WE=0.;vec3 LG=vec3(0.);
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float T3(vec3 q,vec3 n){n*=n;q+=200.;return vn(q.zy)*n.x+vn(q.xz)*n.y+vn(q.xy)*n.z;}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float HA(vec2 p,float s){p/=s;float d=(length((p+vec2(0.,.012))/vec2(.046,.054))-1.)*.046;for(int i=0;i<4;i++){float k=float(i)-1.5,a=k*.15;vec2 b=vec2(k*.0235,.028);d=min(d,sg(p,b,b+vec2(sin(a),cos(a))*(.080-.011*abs(k+.4)))-.0105);}d=min(d,sg(p,vec2(-.026,-.024),vec2(-.078,.026))-.0125);return d*s;}
float PR(vec2 p,float s){return HA(vec2(abs(p.x)-.13*s,p.y),s);}
float SPI(vec2 p,float R,float n){float l=length(p),s=abs(fract(l/R*n-atan(p.y,p.x+1e-5)/6.28318)-.5)*2.;return max(l-R,(.42-s)*R/n*.5);}
float FX(vec2 p){float d=(length((p+vec2(0.,.05))/vec2(.085,.065))-1.)*.065;for(int i=0;i<4;i++){float k=float(i)-1.5;d=min(d,(length((p-vec2(k*.062,.085-.030*abs(k)))/vec2(.026,.040))-1.)*.026);}return d;}
float PT(float t,vec2 p){if(t<.5)return FX(p);if(t<1.5)return SPI(p,.19,3.);
if(t<2.5){vec2 q=vec2(abs(p.x),p.y);float d=sg(q,vec2(.01,-.19),vec2(.035,-.06));d=min(d,sg(q,vec2(.035,-.06),vec2(.13,.05)));d=min(d,sg(q,vec2(.13,.05),vec2(.12,.18)));d=min(d,sg(q,vec2(.035,-.06),vec2(.045,.10)));d=min(d,sg(q,vec2(.10,.015),vec2(.19,.09)));return d-.013;}
if(t<3.5)return min(SPI(p-vec2(.04,0.),.13,2.5),max(abs(p.y)+(p.x+.07)*.9,-p.x-.21));
vec2 q=vec2(p.x+1.2*p.y*p.y-.02,p.y);float d=(length(q/vec2(.055,.22))-1.)*.055;d=max(d,.005-abs(q.x));return max(d,.004-abs(fract((q.y+abs(q.x)*.9)*13.)-.5)*.07);}
vec3 PC(float t){return t<.5?vec3(1.,.27,.04):t<1.5?vec3(.03,.62,.58):t<2.5?vec3(.60,.76,1.):t<3.5?vec3(1.,.14,.30):vec3(.42,.16,1.);}
void AD(float d,vec3 k,float px){float m=Sm(px,-px,d),z=(d-.012)/.007;LG*=1.-.7*m;LG+=k*(m*(.16+.80*Sm(-.018,0.,d))+.09*exp(-max(d,0.)*28.)*Sm(.08,0.,d)*(1.-m));H-=.11*Sm(.012,-.02,d);H+=.014*exp(-z*z);}
float KP(vec2 P){return min(length((P-vec2(0.,1.42))/vec2(.98,.52)),min(length(vec2(abs(P.x)-1.04,P.y-1.34)/vec2(.40,.27)),length((P-vec2(0.,.84))/vec2(.36,.22))));}
`,
m=c.pbr('#fff',{side:2,roughness:.85});m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+`{vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;float fa=min(1.,abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition)))),fl=length(fwidth(lp)),a=T3(lp*.9,wn),b=T3(lp*4.,wn),d4=mix(.5,T3(lp*19.,wn),Sm(.05,.015,fl));
float bd=step(.3,wn.z)*Sm(4.2,3.95,abs(w.x)+.12*(b-.5))*Sm(.60,.70,w.y+.05*(b-.5))*Sm(2.32,2.2,w.y+.05*(b-.5));
float yy=lp.y+.10*lp.x+.12*a+.035*b,q1=yy*7.,f1=fract(q1),t1=hs(vec2(floor(q1)+40.,3.)),q2=yy*27.,f2=fract(q2),t2=hs(vec2(floor(q2)+90.,8.)),pf=clamp(min(f1*9.,(1.-f1)*4.),0.,1.),pg=mix(1.,clamp(min(f2*5.,(1.-f2)*3.),0.,1.),Sm(.022,.008,fl)),cr=1.-pf;
vec3 D=mix(vec3(.055,.064,.076),vec3(.225,.215,.20),clamp(.35*a+.30*b+.35*t2+.25*d4-.18,0.,1.));
D=mix(D,vec3(.32,.205,.11)*(.55+.6*b),.60*step(.70,t1));D=mix(D,vec3(.10,.165,.155)*(.7+.5*b),.55*step(t1,.24));D*=(1.-.62*cr)*(.72+.28*pg);
D=mix(D,vec3(.085,.087,.093)*(.70+.40*b+.28*d4),.85*bd);
float ck=(1.-bd)*step(.2,wn.z)*Sm(.03+min(fl,.05)*.5,.004,abs(vn(vec2(lp.x*1.7+30.+.35*b,lp.y*.35+9.))-.5));D*=1.-.7*ck;
float mo=(1.-bd)*Sm(.54,.66,T3(lp*1.6+9.,wn)+.34*max(wn.y,0.)+.10*cr+.24*Sm(.7,0.,lp.y)+.14*(d4-.5)-.04);
float qv=(1.-bd)*(1.-mo)*Sm(.018+fl*.5,.004,abs(vn(vec2(lp.x*1.3+yy*2.+30.,yy*1.1+9.))-.5))*Sm(.5,.6,vn(lp.xy*.7+70.));D=mix(D,vec3(.60,.54,.47),.7*qv);
float we=Sm(.48,.70,vn(vec2(lp.x*2.2+20.,lp.y*.3+5.)))*(1.-mo);D*=1.-.38*we*(1.-.5*bd);
D=mix(D,mix(vec3(.025,.060,.014),vec3(.17,.25,.05),.45*b+.55*d4),mo);
H=mix(.10*a+.05*b+.012*d4+.050*pf+.010*pg-.06*ck+mo*(.03*b+.012*d4),.010*b+.003*d4,bd);rg=mix(mix(mix(.85,.20,we),.42,bd),.96,mo);WE=max(we,.35*bd)*(1.-mo);
if(bd>.02){float px=length(fwidth(w))*.6+.002,pu=.88+.12*sin(e*.9+w.x*1.3);vec2 q=w;
H*=1.-.8*Sm(1.,.8,length((q-vec2(0.,1.42))/vec2(.85,.42)));
for(int k=0;k<3;k++){float K=float(k),A=.4+K*1.15;mat2 M=mat2(cos(A),sin(A),-sin(A),cos(A));vec2 u=M*q/.34+vec2(K*17.+40.3,K*31.+60.7),o=floor(u);
for(int i=0;i<9;i++){vec2 ce=o+vec2(float(i%3)-1.,float(i/3)-1.),l=((u-ce-.5-(vec2(hs(ce+21.),hs(ce+37.))-.5)*.9)*.34)*M,P=q-l;
if(dot(l,l)>.09||abs(P.x)>3.8||P.y<.90||P.y>2.0)continue;
if(hs(ce+3.)>.07+.88*Sm(4.,1.3,abs(P.x))||KP(P)<1.)continue;
float an=(hs(ce+9.)-.5)*1.74,sc=.6+.65*hs(ce+13.),j=hs(ce+51.),t=min(4.,floor(hs(ce+71.)*5.));l=mat2(cos(an),sin(an),-sin(an),cos(an))*l/sc;
AD(PT(t,l)*sc,PC(t)*(.45+.45*j+.15*sin(e*.7+j*9.))*.48,px);}}
AD(PR(q-vec2(-1.04,1.30),1.6),mix(vec3(1.,.24,.14),vec3(.05,.70,.45),Sm(1.2,1.45,q.y))*.8,px);AD(PR(q-vec2(1.04,1.38),1.55),vec3(1.,.50,.12)*.7,px);AD(PR(q-vec2(0.,.84),1.1),vec3(1.,.13,.14)*.8,px);
float dO=HA(vec2(abs(q.x)-.48,q.y-1.42),1.6),ou=Sm(-px,px,dO);D*=1.-.85*(1.-ou);H-=.11*Sm(.012,-.02,dO);rg=mix(rg,.3,Sm(.05,.01,abs(dO)));LG*=ou;
LG+=vec3(1.,.72,.34)*.6*Sm(.007+px,.001,abs(dO-.003));LG*=pu*bd;}
diffuseColor.rgb=D;totalEmissiveRadiance=D*vec3(.20,.24,.30)+vec3(1.,.55,.28)*.16*pow(1.-fa,3.)*Sm(-.2,.8,wn.y)+LG;}`).replace('#include <roughnessmap_fragment>','$&'+NL+'roughnessFactor=rg;').replace('#include <normal_fragment_maps>','$&'+NL+'{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a1=cross(sy,normal),a2=cross(normal,sx);float dt=dot(sx,a1);normal=normalize((abs(dt)+1e-9)*normal-sign(dt)*(dFdx(H)*a1+dFdy(H)*a2));vec3 RL=normalize(mat3(viewMatrix)*vec3(.88,.38,.30));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.68,.40)*1.25*max(0.,dot(normal,RL))+vec3(1.,.70,.42)*.55*WE*pow(max(0.,dot(reflect(-normalize(vViewPosition),normal),RL)),26.);}')};m.customProgramCacheKey=_=>'printwall3';
let LD=[[-6,.3],[-5.4,.55],[-4.85,.6],[-4.35,.9],[-2.7,.45],[-1.2,-.3],[.9,.55],[2.5,-.4],[3.7,-.3],[4.35,-.75],[4.95,-.65],[5.5,-.6],[6,-.35]],
G=new T.PlaneGeometry(1,1,180,46),{position:P,uv:V}=G.attributes;
for(let i=0;i<P.count;i++){let x=(V.getX(i)-.5)*12.8,j=round(V.getY(i)*46),a=abs(x),hh=.12+.16*(nz(x*2.3,3)-.5),z0=.02*x*x,y,z;
for(let[q,d]of LD)hh+=d*B(q-.1,q+.1,x);hh=max(.05,hh);
if(j<35){y=hh*j/34;let k=1-B(4.4,4.1,a)*B(.5,.68,y)*B(2.42,2.26,y);z=z0+k*(.34*nz(x*1.1,y*5)+.16*nz(x*4,y*9)-.12+.22*(nz(x*.6,floor(y*3.2)*5.3)-.5)+.18*(nz(x*1.3+9,floor(y*7+x*.7)*3.1)-.5))}else if(j<40){let q=(j-34)/5;y=hh+.06*sin(PI*q)+.10*(nz(x*3,j*2)-.5);z=z0-1.3*q}else{let q=(j-39)/7;y=hh*(1-q)-.05;z=z0-1.3-.6*q-.4*nz(x*1.3,j*1.9)}
P.setXYZ(i,x,y,z);V.setXY(i,x,y)}
G.computeVertexNormals();let add=G=>{let o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;g.add(o)};add(G);
let L=[];for(let i=0;i<20;i++){let s=i%2?1:-1,k=.15+.45*c.rng()**1.6,x=s*r(4.5,6.9),z=.02*x*x+r(-.8,.65),b=new T.IcosahedronGeometry(1,1),Q=b.attributes.position,U=b.attributes.uv,ro=r(0,6),sy=r(.6,.85);
for(let n=0;n<Q.count;n++){let X=Q.getX(n),Y=Q.getY(n),Z=Q.getZ(n),q=k*(.75+.5*nz(X*1.6+i*7,Y*1.6+Z*2.1));Q.setXYZ(n,X*q,Y*q*sy,Z*q*.85);U.setXY(n,0,0)}
b.rotateY(ro).translate(x,k*sy*.6,z);b.computeVertexNormals();L.push(b)}
add(c.lib.mergeGeometries(L));
let d=new T.Object3D,ft=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n);for(let i=0;i<n;i++){let x=(i%2?1:-1)*(1.6+3.9*c.rng()**.9);d.position.set(x,-.01,.02*x*x+r(.32,.8));d.rotation.set(0,r(0,6.28),0);f(i,o);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;g.add(o)},F=[];
for(let i=0;i<8;i++){let t=i*PI/4+r(-.2,.2),l=r(.6,.9),b=new T.PlaneGeometry(1,1,1,5),Q=b.attributes.position,U=b.attributes.uv;for(let n=0;n<Q.count;n++){let v=U.getY(n),o=(U.getX(n)-.5)*.26*sin(PI*min(1,v*.86+.14)),k=.03+l*v;Q.setXYZ(n,k*sin(t)+o*cos(t),2*v*(1.5-v),k*cos(t)-o*sin(t))}b.computeVertexNormals();F.push(b)}
let gl=(m,k)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','$&'+NL+'totalEmissiveRadiance+=diffuseColor.rgb*'+k+';')};m.customProgramCacheKey=_=>'pwfoot'+k;return m};
ft(24,c.lib.mergeGeometries(F),gl(c.pbr('#86a07e',{metalness:.15,roughness:.5,side:2}),'vec3(.24,.24,.18)'),()=>{let s=r(.25,.6);d.scale.set(s,s,s)});
ft(34,new T.SphereGeometry(1,10,6,0,2*PI,0,PI/2),gl(c.pbr('#4a6a1c',{roughness:1}),'vec3(.20,.20,.14)'),(i,o)=>{let s=r(.10,.30);d.position.z-=.12;d.scale.set(s,s*r(.35,.6),s*r(.7,1.1));o.setColorAt(i,new T.Color().setHSL(r(.20,.29),r(.4,.6),r(.55,.85)))});
let K=['#ffa36a','#58d0c4','#cfe0ff','#ff8a9c','#a98af0'];
ft(30,new T.LatheGeometry([[.24,0],[.30,.68],[0,1]].map(a=>new T.Vector2(...a)),6),gl(c.pbr('#ffffff',{roughness:.10,flatShading:true,side:2}),'.30'),(i,o)=>{let s=r(.14,.50);d.rotation.x=r(-.45,.45);d.rotation.z=r(-.45,.45);d.scale.set(s*.5,s,s*.5);o.setColorAt(i,new T.Color(K[(i*3+(i>>2))%5]))});
let l=new T.PointLight('#ffc08a',2,9,1.6);l.position.set(0,1.7,1.8);g.add(l);g.u=t=>{e.value=t;l.intensity=2+.2*sin(t*.9)};return g}export function update(o,t){o.u&&o.u(t)}