// five sleeping see-through mountains of loose stone coils, dark blue-grey and rose with gilded eastern edges, unrotated, base at origin y; made for scale 1.3 at the foot of the coast; positions match the reflections in summit_crest part 5; no params
export function build(T,p,c){let g=new T.Group,{sin,cos,max,min,PI,sqrt,exp,round}=Math,N=2*PI,TM=6.7,
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
varying vec2 w;varying vec3 lp;float rg=-1.;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
`,
MT=[[330,-520,1.15,2.3,1],[190,-1000,1.65,4.1,2.4],[-300,-560,1.25,5.2,.3],[-330,-1050,1.7,3.3,1.9],[-520,-400,.9,.6,2.9]],
TB=[];for(let y=0;y<232;){let d=-.165-3.4*exp(-y/10),l=sqrt(1+d*d);TB.push([48-.165*y+34*exp(-y/10),y,d/l,1/l]);y+=.5/l}
let at=S=>{let i=max(0,min(TB.length-1,S*2|0)),q=TB[i],o=S-i/2;return[q[0]+q[2]*o,q[1]+q[3]*o,q[2],q[3]]},
hp=(t,x,z,sd,a0)=>{let a=a0-N*t,k=(1-.4*t/TM)*min(1,sqrt(max(0,t)*6)+.15,sqrt(max(0,TM-t)*3)+.4),am=4.5*B(.7,2,t)+1.5*B(1,1.6,t),s=am*(.5+.5*sin(a*3+sd+t*1.9)+.35*sin(t*11+sd*2)),[R,y,tr,ty]=at(3+34*t+x*k);R+=z*k*ty+s*.6;y-=z*k*tr+s;return[R*sin(a),y-1.5,R*cos(a)]},
cs=[[-9.5,0],[-8.5,2.3],[-7,.5],[0,0],[7,.5],[8.5,2.3],[9.5,0],[5,-2.4],[-5,-2.4],[-9.5,0]],
HX=([cx,cz,s,sd,a0])=>{let l=cs.length-1,G=new T.PlaneGeometry(1,1,l,240),{position:P,uv:V}=G.attributes;for(let j=0;j<P.count;j++){let i=round(V.getX(j)*l),[x,z]=cs[i],t=TM*V.getY(j),q=hp(t,x,z,sd,a0);P.setXYZ(j,cx+q[0]*s,q[1]*s,cz+q[2]*s);V.setXY(j,i==l?28.5:z<0?19-x:x,t*260+sd*70)}G.computeVertexNormals();return G},
m=c.pbr('#fff',{side:2,roughness:.4});
m.onBeforeCompile=s=>{s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;').replace('#include <project_vertex>','$&\ngl_Position.z=min(gl_Position.z,gl_Position.w*.999998);');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
#define D diffuseColor.rgb
#define E totalEmissiveRadiance
{float x=w.x,ax=abs(x),fw=fwidth(x),ns=fb(vec2(x*.35+90.,w.y*.06)),fr=Sm(1.2,.3,fw);
float ed=7.4+1.1*(vn(vec2(w.y*.35,x>0.?3.:9.))-.5),gr=Sm(ed+.12+fw,ed-.12-fw,ax),st=.5+.5*sin(x*7.+7.*vn(vec2(w.y*.035,x*.15+40.)));
vec3 k=mix(vec3(.09,.15,.24),vec3(.40,.10,.13),Sm(.42,.58,vn(vec2(w.y*.013+x*.02+7.,3.))));k*=1.+.4*(st-.5)*fr;
float s2=vn(vec2(x*2.3+30.,w.y*.02)),s3=vn(vec2(x*.8+12.,w.y*.012+5.));
vec3 raw=mix(mix(vec3(.09,.12,.18),vec3(.15,.19,.27),ns),vec3(.29,.12,.13),Sm(.45,.7,s3))*(.65+.7*s2);
D=mix(k,raw,gr);D*=1.-.6*Sm(.6+fw,.15,abs(ax-ed+.3));D*=1.-.4*Sm(2.,9.,x);rg=mix(.25,.85,gr);
vec3 wn=(vec4(normalize(vNormal+1e-5)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz;float fa=abs(dot(normalize(vNormal+1e-5),normalize(vViewPosition))),su=Sm(.1,.85,dot(wn,vec3(.883,.321,-.341)));
float hz=.45*exp(-max(0.,lp.y)/60.);E=D*.24+vec3(.012,.018,.032)+vec3(1.,.55,.22)*su*(.07+.45*pow(1.-fa,2.));E=E*(1.-hz)+vec3(.62,.51,.55)*.75*hz;D*=1.-hz;}`).replace('#include <roughnessmap_fragment>','$&\nif(rg>=0.)roughnessFactor=rg;')};m.customProgramCacheKey=_=>'farcoils1';
let o=new T.Mesh(c.lib.mergeGeometries(MT.map(HX)),m);o.castShadow=false;o.receiveShadow=false;o.frustumCulled=false;g.add(o);return g}