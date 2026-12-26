// twilight land around the silver tree, unrotated; params: part 1 ground r 5200 m in world coordinates (entity at the world origin): green rise around the tree at (-25,490) matching quiet_hollow part 3's edge colour, muted blue-green and umber fields, hedge lines, river, distant low hills, faint rim line to the north; 2 low drifting mist sheets across the hollow's mouth and along the outer roots (entity at the hollow origin)
export function build(T,p,c){let g=new T.Group,{sin,cos,PI,exp,hypot,min,max}=Math,e={value:0},
B=(a,b,x)=>(x=min(1,max(0,(x-a)/(b-a))))*x*(3-2*x),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;varying vec3 lp;varying vec3 og;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 PG(vec2 q){float n=fb(q*.11+300.),m=fb(q*.9+90.);return mix(vec3(.022,.052,.036),vec3(.050,.095,.062),n)*(.7+.6*m);}
`,
X=(m,f,pv='',fg='')=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;lp=position;og=modelMatrix[3].xyz;').replace('#include <project_vertex>','$&\n'+pv);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n{'+f+'}').replace('#include <fog_fragment>','$&\n'+fg)};m.customProgramCacheKey=_=>'twiplain1'+f;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G};
if(p.part==2){
let fy=(x,z)=>{let d=hypot(x,z+2),t=hypot(x,z-23);return(8*exp(-t*t/5600)-7.85)*B(11,24,d)},
l=[mk(36,2,(u,v)=>{let x=(u-.5)*25,z=-17+2.4*cos(x*.16)+.8*sin(x*.5);return[x,fy(x,z)-.25+2.1*v,z]})];
for(let s of[-1,1])l.push(mk(16,2,(u,v)=>{let z=-6-20*u,x=s*(11.2+.006*(z+2)**2+.5*sin(z*.7));return[x,fy(x,z)-.3+1.8*v,z]}));
let o=new T.Mesh(c.lib.mergeGeometries(l),X(new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,fog:false}),`vec2 q=vec2(lp.x+lp.z*.8,lp.y);float n=fb(vec2(q.x*.22+40.+e*.03,q.y*.7+20.)),n2=fb(vec2(q.x*.75+90.-e*.045,q.y*1.5+50.));
D=vec3(.102,.150,.314)*(.85+.3*n2);diffuseColor.a=.22*Sm(0.,.3,w.y)*Sm(1.,.25,w.y+.6*(n-.5)+.35*(n2-.5))*Sm(0.,.22,w.x)*Sm(1.,.78,w.x)*Sm(.22,.52,.6*n+.4*n2)*Sm(1.,4.5,distance(lp+og,cameraPosition));`));
o.frustumCulled=false;o.renderOrder=2;g.add(o)
}else{
let G=mk(120,56,(u,v)=>{let a=u*2*PI,R=5200*v**3.2,x=-25+R*sin(a),z=490+R*cos(a);
return[x,8*exp(-R*R/5600)+.25+B(150,900,R)*(5*sin(x*.006+1)*cos(z*.005)+3*sin(x*.013+z*.009))+B(1500,4800,R)*(45+40*sin(a*7+1)+22*sin(a*17)),z]}),
o=new T.Mesh(G,X(c.pbr('#fff',{side:2,roughness:.95}),`vec2 q=lp.xz;float V=length(vViewPosition),t=length(q-vec2(-25.,490.)),n=fb(q*.02+60.);
vec2 r=mat2(.93,.36,-.36,.93)*q+16.*vec2(vn(q*.02+9.),vn(q*.02+40.)),u=r/vec2(95.,62.),o=floor(u),f=abs(fract(u)-.5);float j=hs(o+400.),st=sin((j<.5?r.x:r.y)*2.2);
vec3 k=mix(vec3(.040,.088,.092),vec3(.092,.074,.066),Sm(.35,.75,j))*(.75+.5*n)*(1.+.07*st*Sm(160.,50.,V));
k*=1.-.45*Sm(.486,.497,max(f.x,f.y));k=mix(k,vec3(.03,.06,.05),.35*Sm(.5,.7,fb(q*.045+20.)));
float rv=abs(q.y-190.-60.*sin(q.x*.008)-20.*sin(q.x*.021));k=mix(k,vec3(.07,.12,.18),Sm(10.,7.,rv));
k=mix(PG(q),k,Sm(80.,190.,t+90.*(n-.5)));
D=k;totalEmissiveRadiance=k*vec3(.22,.30,.46);`,'gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);','gl_FragColor.rgb+=vec3(.16,.11,.17)*exp(-abs(lp.z+650.+lp.x*lp.x*.00012)/22.);'));
o.receiveShadow=true;o.frustumCulled=false;g.add(o)}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}