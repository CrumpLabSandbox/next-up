// large close-up shy creatures near the friends, unrotated, origin on the ground at the statue man, all rose-lit from the east and amber-lit from the hearth; params: part 1 seven glass moths about 27 cm across with finely veined clear wings, furry banded bodies and a golden grain of light, floating slowly toward +Z near the wings and the usual camera; 2 four snails about 19 cm long with five-turn pearl shells, each at the end of a soft silver trail that begins in a five-turn spiral; 3 twenty-one open milk-white star flowers 14-23 cm across with veined petals, dew and golden stamens along wet cracks beside the friends
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),{sin,cos,PI,max,min,hypot,exp,abs,atan2}=Math,N=2*PI,r=c.range,e={value:0},d=new T.Object3D,PT=p.part||1,
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 wp;varying vec3 nw;varying float id;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
const vec3 RS=vec3(1.,.42,.26),LM=vec3(1.,.70,.42),DD=vec3(.90,.24,-.36);
`,
BM=(q,f,o={})=>{let m=new T.MeshBasicMaterial({fog:false,side:2,...o});m.onBeforeCompile=s=>{s.uniforms.e=e;
s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;id=0.;mat4 MM=modelMatrix;'+NL+'#ifdef USE_INSTANCING'+NL+'id=float(gl_InstanceID);MM=modelMatrix*instanceMatrix;'+NL+'#endif'+NL).replace('#include <begin_vertex>','$&'+NL+q+'wp=(MM*vec4(transformed,1.)).xyz;nw=mat3(MM)*normal;');
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+'{vec3 k=vec3(0.),V=normalize(cameraPosition-wp),n=normalize(nw+1e-6);if(dot(n,V)<0.)n=-n;float al=1.,fr=1.-max(dot(n,V),0.),dw=Sm(-.2,.9,dot(n,DD));vec3 Q=vec3(.1,.7,-102.4)-wp;float la=max(.3+.7*dot(n,normalize(Q)),0.)/(1.+.5*dot(Q,Q));'+f+'diffuseColor=vec4(k,al);}')};m.customProgramCacheKey=_=>'shyclose1'+f+q;return m},
AD={transparent:true,depthWrite:false,blending:2},TR={transparent:true,depthWrite:false},
IN=(G,m,k,ro=0)=>{let o=new T.InstancedMesh(G,m,k);o.frustumCulled=false;o.renderOrder=ro;g.add(o);return o},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
tb=(a,q,n=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v))),n,q,5,false),
sp=(x,y,z,a,b,q,i=14,j=9)=>new T.SphereGeometry(1,i,j).scale(a,b,q).translate(x,y,z),
MG=a=>c.lib.mergeGeometries(a),
BB='transformed=(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*position.y);',
rib=(Ls,hw,f,ro)=>{let PS=[],NR=[],UV=[],IX=[];for(let P of Ls){let m=P.length-1,b0=PS.length/3;P.forEach(([x,z],q)=>{let a=P[max(0,q-1)],b=P[min(m,q+1)],tx=b[0]-a[0],tz=b[1]-a[1],l=hypot(tx,tz)||1;for(let s of[-1,1]){PS.push(x,.013,z);NR.push(tx/l,0,tz/l);UV.push(s,q/m)}if(q<m){let o=b0+q*2;IX.push(o,o+1,o+2,o+1,o+3,o+2)}})}
let G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(PS,3));G.setAttribute('normal',new T.Float32BufferAttribute(NR,3));G.setAttribute('uv',new T.Float32BufferAttribute(UV,2));G.setIndex(IX);let o=new T.Mesh(G,BM('transformed+=vec3(normal.z,0.,-normal.x)*uv.x*'+hw+';',f,AD));o.frustumCulled=false;o.renderOrder=ro;g.add(o)},
curve=(a,n)=>new T.CatmullRomCurve3(a.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal').getPoints(n).map(v=>[v.x,v.z]);
if(PT==1){
let M=[[-.52,2.72,3.3,.6,.13],[1.81,2.78,3.3,-.5,.135],[2.2,2.34,3.2,.35,.14],[-1.2,2.08,2.9,-.4,.14],[1.8,2.86,2,.9,.125],[-.5,2.45,1.5,-.8,.13],[2.9,2.5,3.1,-1.1,.13]],n=M.length,B=[sp(0,.02,-.10,.12,.11,.18),sp(0,0,.24,.09,.085,.34),sp(0,.03,-.34,.08,.075,.08),sp(-.06,.05,-.38,.032,.036,.036,8,6),sp(.06,.05,-.38,.032,.036,.036,8,6)];
for(let s of[-1,1]){for(let k=0;k<3;k++)B.push(tb([[s*.07,-.02,-.18+.10*k],[s*.25,-.08,-.27+.20*k],[s*.33,-.26,-.36+.32*k]],.010));B.push(tb([[s*.03,.07,-.38],[s*.13,.17,-.55],[s*.30,.20,-.80]],.009,10))}
let bd=IN(MG(B),BM('','float f=vn(lp.xz*vec2(60.,26.)+40.),s=.6+.4*sin(lp.z*52.),q=lp.z-.24,t=Sm(.13,.10,length(lp.xy));k=mix(vec3(.16,.13,.11),vec3(.72,.62,.50),f*t)*(.26+1.6*la)+RS*dw*(.16+.6*fr*fr)+vec3(1.,.70,.32)*t*s*(.16+1.05*exp(-q*q*22.));'),n),
wg=IN(new T.PlaneGeometry(2.1,1.7,24,8).rotateX(-PI/2),BM('{float f=.34+.30*sin(e*(1.3+.13*id)+id*2.1),x=position.x;transformed=vec3(x*cos(f),abs(x)*sin(f)+.07+.02*sin(position.z*5.),position.z);}',
`vec2 q=vec2(abs(lp.x),lp.z);float a1=dot(q,vec2(.924,-.382)),c1=dot(q,vec2(.382,.924)),a2=dot(q,vec2(.72,.694)),c2=dot(q,vec2(-.694,.72)),px=length(fwidth(lp.xz)),m1=1.-length(vec2((a1-.53)/.53,c1/(.12+.26*max(a1,0.)))),m2=1.-length(vec2((a2-.37)/.37,c2/(.14+.28*max(a2,0.)))),m=max(m1,m2);if(m<0.)discard;
bool F=m1>0.;float A=(F?a1:a2)+.10,C=F?c1:c2,an=atan(C,A),R=length(q),nv=F?9.:8.,u=an*nv,pw=max(.0075,px*.5);
float ve=Sm(pw*1.8,pw*.4,abs(fract(u+.5)-.5)/nv*A),cr=.7*Sm(pw*1.5,pw*.3,abs(fract(R*5.5+hs(vec2(floor(u)+30.,F?1.:2.)))-.5)/5.5)*Sm(.30,.42,R),v2=.55*Sm(pw*1.4,pw*.3,abs(fract(u*3.+.5)-.5)/nv/3.*A)*Sm(.34,.12,m),ri=Sm(.075,.03,m),li=max(max(ve,cr),max(v2,ri));
n=normalize(cross(dFdx(wp),dFdy(wp))+1e-9);if(dot(n,V)<0.)n=-n;dw=Sm(-.2,.9,dot(n,DD));
k=mix(vec3(.62,.75,.95),vec3(1.,.74,.46),Sm(.95,.15,R));k=mix(k,RS*1.25,.65*Sm(-.3,1.,lp.x)*Sm(.2,1.,R));
k=k*(.16+.84*li)+(.5+.5*cos(vec3(0.,2.1,4.2)+R*6.+id+n.x*4.))*.05+vec3(1.,.80,.68)*.7*pow(max(dot(n,normalize(V+DD)),0.),24.);al=.17+.75*li;`,TR),n,4),
ha=IN(new T.PlaneGeometry(1,1),BM(BB,'float R=length(w-.5)*2.;k=vec3(1.,.69,.32)*(.34*exp(-R*R*30.)+.13*exp(-R*4.5))*Sm(1.,.4,R)*(.85+.15*sin(e*.8+id*2.));',AD),n,5);
g.u=t=>{e.value=t;M.forEach(([x,y,z,a,s],i)=>{d.position.set(x+.13*sin(t*.23+i*2),y+.07*sin(t*.41+i*1.7),z+.12*cos(t*.19+i));d.rotation.set(.95+.08*sin(t*.3+i),a+.18*sin(t*.21+i*3),.12*sin(t*.27+i*2));d.scale.setScalar(s);d.updateMatrix();bd.setMatrixAt(i,d.matrix);wg.setMatrixAt(i,d.matrix);d.rotation.set(0,0,0);d.scale.setScalar(.5);d.updateMatrix();ha.setMatrixAt(i,d.matrix)});for(let o of[bd,wg,ha])o.instanceMatrix.needsUpdate=true}}
else if(PT==2){
let P=[[[4.9,-.3],[4.2,.35],[3.5,.3],[3,.85],[2.5,1]],[[3.1,-2.2],[3.9,-1.7],[4.7,-1.5],[5.2,-.9],[4.6,-.5]],[[-3,-.4],[-2.6,.25],[-2.1,.35],[-1.9,.8],[-1.45,.85]],[[-4.9,-1.9],[-4.2,-1.3],[-4.3,-.6],[-3.7,-.3],[-3.2,0]]],Ls=P.map(a=>{let[x,z]=a[0],f=r(0,N),s=[];for(let k=0;k<=150;k++){let A=k/150*5*N,q=.20*(.05+.95*k/150);s.push([x+q*cos(f+A),z+q*sin(f+A)])}return s.concat(curve([s[150],...a.slice(1)],110).slice(1))});
rib(Ls,'(.0085-.003*uv.y)','float y=wp.x*2.+wp.z*3.,gl=pow(.5+.5*sin(y*2.6-e*.35),10.),q=1.-w.x*w.x;k=(vec3(.66,.77,.95)*(.20+.30*vn(wp.xz*9.+300.)+.75*gl)+RS*.30*vn(wp.xz*3.+400.))*q*q*Sm(0.,.05,w.y);',3);
let SH=mk(12,96,(u,v)=>{let A=v*5*N,q=exp(.11*(A-5*N)),R=.60*q,t=.32*q,a=u*N,C=R+t*cos(a);return[1.25*t*sin(a),1.02-C*cos(A),.12+C*sin(A)]}),
FT=[sp(0,.14,-.15,.34,.17,1.15),sp(0,.10,.75,.20,.10,.62),sp(0,.42,-1.18,.22,.27,.30),sp(0,.26,-.85,.27,.22,.45)];
for(let s of[-1,1])FT.push(tb([[s*.09,.60,-1.26],[s*.17,.88,-1.42],[s*.23,1.12,-1.56]],.034),sp(s*.23,1.14,-1.57,.055,.055,.055,8,6),tb([[s*.08,.36,-1.42],[s*.12,.30,-1.58],[s*.14,.27,-1.66]],.028,4));
let sh=IN(SH,BM('',`float rd=abs(fract(w.y*110.)-.5),a=vn(vec2(w.y*40.+20.,w.x*6.)),sm=Sm(.0,.13,abs(w.x-.5));k=mix(vec3(.56,.50,.47),vec3(.86,.84,.86),a)*(.82+.36*rd)*(.55+.45*sm);k*=.24+1.7*la+.12*n.y;k+=(.5+.5*cos(vec3(0.,1.6,3.2)+w.y*30.+fr*4.))*.07+vec3(.74,.84,1.)*.10+RS*dw*(.26+.5*fr);k+=vec3(1.,.86,.74)*.7*pow(max(dot(n,normalize(V+DD)),0.),40.);`),4),
ft=IN(MG(FT),BM('transformed.x+=.05*sin(e*.9+id*2.)*smoothstep(.55,1.1,position.y)*step(position.z,-1.);','float a=vn(lp.xz*22.+lp.y*9.+40.);k=mix(vec3(.20,.21,.26),vec3(.44,.45,.50),a)*(.30+1.8*la)+RS*dw*(.16+.55*fr*fr)+vec3(.60,.72,.92)*.22*fr*fr;k+=vec3(.9,.92,1.)*.5*pow(max(dot(n,normalize(V+DD)),0.),50.);'),4),
cs=IN(new T.PlaneGeometry(3,4).rotateX(-PI/2),BM('','vec2 q=(w-.5)*2.;al=.75*exp(-dot(q,q)*4.)*Sm(1.,.6,length(q));',TR),4,2);
Ls.forEach((L,i)=>{let b=L[L.length-1],a=L[L.length-6];d.position.set(b[0],.012,b[1]);d.rotation.set(0,atan2(-(b[0]-a[0]),-(b[1]-a[1])),0);d.scale.setScalar(.075);d.updateMatrix();sh.setMatrixAt(i,d.matrix);ft.setMatrixAt(i,d.matrix);cs.setMatrixAt(i,d.matrix)});
g.u=t=>{e.value=t}}
else{
let W=[[[[-.9,.6],[-.4,.85],[.1,.8],[.6,1.05],[1.1,.9]],5],[[[2.7,.85],[3.1,.5],[3.5,.62],[3.9,.2],[4.5,.35],[5.2,0]],6],[[[-1.7,.5],[-2.3,.65],[-2.8,.3],[-3.5,.5],[-4.2,.1]],6],[[[3.5,.62],[3.6,-.2],[3.4,-.9],[3.9,-1.6]],4]],F=[],
Ls=W.map(([a,n],i)=>{let L=curve(a,70).map(([x,z])=>[x+.10*(c.noise2(x*7+40,z*7+60)-.5),z+.10*(c.noise2(x*7+90,z*7+20)-.5)]);for(let k=0;k<n;k++){let q=L[min(70,((k+.5+r(-.25,.25))/n*70)|0)];F.push([q[0],q[1],r(.07,.115)])}return L});
rib(Ls,'(.011-.004*abs(uv.y-.5))','k=(vec3(.12,.22,.23)*(.25+.8*Sm(.35,.75,vn(wp.xz*4.+300.)))+RS*.10*vn(wp.xz*2.+500.))*(1.-w.x*w.x)*Sm(0.,.08,w.y)*Sm(1.,.9,w.y);',2);
let G=[];for(let k=0;k<5;k++)G.push(mk(6,8,(u,v)=>{let x=(u-.5)*.60*max(0,sin(PI*v**.62))**.9+.05*sin(v*3)*v,R=.05+.95*v,a=k*N/5;return[R*sin(a)+x*cos(a),.05+.34*v-.20*v*v*v+.55*x*x,R*cos(a)-x*sin(a)]}));
let st=q=>{let U=q.attributes.uv;for(let i=0;i<U.count;i++)U.setXY(i,3,q.attributes.position.getY(i));return q};
G.push(st(sp(0,.07,0,.11,.07,.11,8,5)));for(let k=0;k<10;k++){let a=(k+.5)*N/10,R=k%2?.17:.13;G.push(st(sp(R*sin(a),.20+.03*(k%2),R*cos(a),.026,.030,.026,6,4)))}
let fl=IN(MG(G),BM('',`if(w.x>2.){k=mix(vec3(.16,.62,.52),vec3(1.,.78,.42),Sm(.13,.18,w.y))*(.75+.5*la);}else{float v=w.y,x=abs(w.x-.5),vd=abs(fract((w.x-.5)*8.+.5)-.5),ve=Sm(.16,.03,vd)*Sm(.04,.2,v)*Sm(1.,.75,v);
vec3 b=mix(vec3(.18,.80,.68),vec3(.80,.88,.86),Sm(.03,.30,v));b*=1.-.20*ve;k=b*(.36+.9*la+.14*n.y)+RS*dw*.24+RS*.16*Sm(.35,.5,x)*Sm(-.3,1.,normalize(lp.xz+1e-5).x);k+=vec3(.10,.12,.12)*Sm(.40,.5,x);
vec2 q=vec2(w.x*9.,v*12.+id*3.),i=floor(q);float hh=hs(i+20.),l=length(fract(q)-.5);if(hh>.90){k*=1.-.25*Sm(.34,.22,l);k+=vec3(1.,.92,.84)*.6*Sm(.13,.03,length(fract(q)-vec2(.58,.62)));}}k*=.95+.05*sin(e*.5+id);`),F.length,3),
ha=IN(new T.PlaneGeometry(1,1).rotateX(-PI/2),BM('','float R=length(w-.5)*2.;k=vec3(.26,.66,.62)*.17*exp(-R*3.2)*Sm(1.,.5,R)*(.88+.12*sin(e*.5+id));',AD),F.length,2);
F.forEach(([x,z,s],i)=>{d.position.set(x,.014,z);d.rotation.set(0,0,0);d.scale.setScalar(s*5.5);d.updateMatrix();ha.setMatrixAt(i,d.matrix);d.position.y=.016+s*.10;d.rotation.set(.24+r(-.06,.06),r(0,N),r(-.08,.08));d.scale.set(s,s*r(.8,1.7),s);d.updateMatrix();fl.setMatrixAt(i,d.matrix)});
g.u=t=>{e.value=t}}
g.u(0);return g}export function update(o,t){o.u&&o.u(t)}