// giant pastry in the sky, unrotated; params: part 1 road of sixty 3-5 m glowing square crumbs with coral, jade and violet paint wisps (world coordinates, entity at the origin, ends near (-25,250,372)); part 2 two halves of a 40 m golden tart tilted to face north and down, 1 m vertical gap with golden light, drifting sparkling crumbs (origin at the tart centre)
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,abs,PI,round}=Math,N=2*PI,e={value:0},r=c.range,V3=(...a)=>new T.Vector3(...a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.75,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=float(gl_InstanceID);').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'tart1'+f+q;return m},
BM=(f,o,q)=>X(f,0,q,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false,...o})),
BB='(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y)',
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++){let[x,y,z,s,t]=f(V.getX(i),V.getY(i));P.setXYZ(i,x,y,z);if(t!=null)V.setXY(i,s,t)}G.computeVertexNormals();return G},
A=(G,m,P=g)=>{let o=new T.Mesh(G,m);o.frustumCulled=false;P.add(o);return o},
I=(n,G,m,f)=>{let o=new T.InstancedMesh(G,m,n),d=new T.Object3D;for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f&&f(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;g.add(o);return o};
if(p.part==2){
let F=new T.Group;F.rotation.x=-2*PI/3;g.add(F);
let pr=[[0,0],[17,0],[18,1.6],[18.7,3.6],[19.7,4.4],[20,5.3],[19.2,6.1],[17.9,5.8],[17.2,4.7],[0,5]],n=pr.length-1,H=[],Q=[];
for(let s of[-1,1]){
H.push(mk(96,n,(u,v)=>{let k=round(v*n),[R,y]=pr[k],a=u*PI,cr=cos(a*44),q=k>2&&k<8?1:0;R+=q*.45*cr;y+=(k>4&&k<8?.35:0)*cr-2.5;return[s*(R*sin(a)+.5),y,R*cos(a),u*44,k]}));
Q.push(mk(60,8,(u,v)=>{let z=(u-.5)*39.4,a=abs(z),t=a<17.2?4.8:a<19?5.8:5.2,b=a<17?0:(a-17)*1.4;return[s*.5,b+(t-b)*v-2.5,z]}))}
A(c.lib.mergeGeometries(H),X(`float k=w.y,fi=Sm(8.02,8.08,k),R=length(lp.xz),n=fb(lp.xz*.7+60.),fl=vn(vec2(R*5.+20.,atan(lp.x,lp.z)*30.+100.));vec3 cr=mix(vec3(.80,.46,.15),vec3(.36,.13,.03),clamp(Sm(4.,6.,k)*.55+.7*(n-.35),0.,1.))*(.7+.5*fl);
float bu=Sm(.62,.75,vn(lp.xz*.9+30.)),sw=.5+.5*sin(R*1.1+3.*fb(lp.xz*.15+20.)+e*.15);vec3 am=mix(vec3(.90,.28,.02),vec3(1.,.55,.09),.5*sw+.5*n);
D=mix(cr,am,fi);E=mix(cr*.32,am*(.62+.25*sw+.25*bu)+vec3(1.,.6,.2)*1.1*exp(-abs(lp.x)*.35),fi)*(.94+.06*sin(e*.8));`,{roughness:.32}),F);
A(c.lib.mergeGeometries(Q),X(`float y=lp.y+2.5,z=abs(lp.z),fi=Sm(1.1,1.3,y+.2*vn(lp.zy*2.+60.))*Sm(17.1,16.7,z),l=abs(fract(y*3.2+.8*vn(vec2(lp.z*.8+60.,y*2.+9.)))-.5)*2.;vec3 k=mix(vec3(.55,.25,.06),vec3(1.,.72,.34),l),a=mix(vec3(1.,.36,.03),vec3(1.,.62,.14),fb(vec2(lp.z*.5+40.,y*1.5+20.)));D=mix(k,a,fi);E=mix(k*.75+vec3(1.,.5,.12)*.5*Sm(.3,0.,l),a*1.25,fi);`),F);
A(mk(1,1,(u,v)=>[(u-.5)*1.3,-1.8,(v-.5)*38]),BM('float x=abs(w.x-.5)*2.,y=abs(w.y-.5)*2.;D=vec3(1.,.72,.30)*2.6;diffuseColor.a=Sm(1.,.8,y);'),F);
A(mk(1,1,(u,v)=>[(u-.5)*46,4.6,(v-.5)*62]),BM('vec2 q=vec2((w.x-.5)*46.,(w.y-.5)*62.);float k=(.75*exp(-abs(q.x)*.75)+.22*exp(-abs(q.x)*.16))*Sm(28.,12.,abs(q.y));D=vec3(1.,.62,.22)*1.2;diffuseColor.a=k*(.9+.1*sin(e*.9))*Sm(23.,12.,abs(q.x));',{blending:2}),F);
I(260,new T.PlaneGeometry(1,1),BM('vec2 q=abs(w-.5)*2.;float k=Sm(1.,.6,max(q.x,q.y));D=mix(vec3(1.,.52,.12),vec3(1.5,1.1,.6),pow(.5+.5*sin(e*3.+id*2.4),4.));diffuseColor.a=k*.9;',0,`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))+e*.02),t=hs(vec2(a,2.))*6.28318,R=17.+5.*hs(vec2(a,3.));if(hs(vec2(a,7.))<.25){R*=hs(vec2(a,8.));t=0.;}transformed=${BB}*(.15+.45*pow(hs(vec2(a,4.)),2.))*Sm(0.,.1,k)*Sm(1.,.7,k)+vec3(R*sin(t)+2.*sin(e*.3+a),R*cos(t)*.87-2.-16.*k,-R*cos(t)*.5-3.+2.*cos(e*.25+a));}`))
}else{
let K=new T.CatmullRomCurve3([[150,70,-370],[75,165,-210],[-5,225,-30],[-58,256,140],[-55,264,270],[-27,252,368]].map(a=>V3(...a))),G=new T.BoxGeometry(1,1,1,5,8,5),P=G.attributes.position;K.arcLengthDivisions=600;
for(let i=0;i<P.count;i++){let y=P.getY(i),k=1+.12*(c.noise2(round(y*8+4)*3.1+2,5)-.5);P.setXYZ(i,P.getX(i)*k,y,P.getZ(i)*k)}G.computeVertexNormals();
I(60,G,X(`vec3 a=abs(lp);float J=floor(id+.5);vec2 z=a.y>max(a.x,a.z)?lp.xz:a.x>a.z?lp.zy:lp.xy;bool tp=a.y>max(a.x,a.z);
float s=lp.x+lp.z,ly=lp.y*11.+.9*vn(vec2(s*3.+J*5.+30.,lp.y*3.+20.)),la=tp?.5+.5*vn(z*9.+J+20.):abs(fract(ly)-.5)*2.,n=fb(z*5.+J*3.+30.);
D=mix(vec3(.60,.27,.055),vec3(1.,.70,.31),Sm(.05,.7,la))*(.72+.5*n);if(tp)D=mix(D,vec3(.52,.21,.045),.6*Sm(.45,.7,n));
vec2 u=z*7.+J*2.+40.,o=floor(u);u=fract(u)-.5-.4*(vec2(hs(o),hs(o+9.))-.5);float hr=.1+.2*hs(o+5.),ho=step(.45,hs(o+17.))*Sm(hr,hr*.7,length(u*vec2(.75,1.2)));D*=1.-.7*ho;
float ed=max(min(a.x,a.y),max(min(a.x,a.z),min(a.y,a.z)));D*=1.+.35*Sm(.44,.5,ed);
E=D*.38+vec3(1.,.46,.10)*(.55*ho+(tp?0.:.42*Sm(.35,0.,la)))*(.88+.12*sin(e*.9+J));`),(d,i)=>{let u=i/59;d.position.copy(K.getPointAt(u)).add(V3(r(-1.5,1.5),r(-1,1),0));d.rotation.set(r(-.25,.25),r(-.4,.4),r(-.25,.25));d.scale.setScalar(r(3,5))});
A(c.lib.mergeGeometries([0,1,2].map(k=>mk(2,220,(u,v)=>{let o=K.getPointAt(v),t=v*34+k*2.09,R=3.2+1.2*sin(v*21+k),q=t+1.4,W=(u-.5)*(2.2+1.2*sin(v*47+k*2));return[o.x+R*cos(t)+W*cos(q),o.y+R*sin(t)+W*sin(q),o.z,u+2*k,v]}))),BM(`float k=floor(w.x*.5+1e-4),u=clamp(w.x-2.*k,0.,1.),n=fb(vec2(u*4.+k*9.+20.,w.y*70.-e*.35+50.));D=(k<.5?vec3(1.,.068,.03):k<1.5?vec3(.006,.456,.102):vec3(.2,.05,.95))*1.15+vec3(.25)*Sm(.6,.85,n);diffuseColor.a=.75*Sm(.32,.7,n)*Sm(1.,.3,abs(u-.5)*2.)*Sm(0.,.05,w.y)*Sm(1.,.96,w.y);`));
I(160,new T.PlaneGeometry(1,1),BM('float R=length(w-.5)*2.;D=vec3(1.,.66,.26);diffuseColor.a=.8*Sm(1.,.1,R)*(.5+.5*sin(e*2.+id));',{blending:2},`{float a=float(gl_InstanceID),k=fract(hs(vec2(a,1.))+e*.03);transformed=${BB}*(.25+.4*hs(vec2(a,2.)))+vec3((hs(vec2(a,3.))-.5)*9.,-k*12.,(hs(vec2(a,4.))-.5)*9.);}`),d=>d.position.copy(K.getPointAt(c.rng())))}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}