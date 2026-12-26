// unrotated; params: part 1 scarlet diamond kite seen from the north, sunlit, 3 m knotted ribbon tail streaming to -Z, origin at its centre; part 2 rose thread, origin at the hero's feet: kite at (6.5,5.6,16), reel at (6.5,1.67,10.3), loops round the hero's waist and Wend's waist at (20,1,20)
export function build(T,p,c){let g=new T.Group,{sin,cos,PI}=Math,N=2*PI,e={value:0},V3=(...a)=>new T.Vector3(...a),
h=`#define Sm smoothstep
uniform float e;varying vec2 w;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`,
X=(f,o,q='',m=c.pbr('#fff',{side:2,roughness:.7,...o}))=>{m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;').replace('#include <begin_vertex>','$&\n'+q);s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&\n#define D diffuseColor.rgb\n#define E totalEmissiveRadiance\n{'+f+'}')};m.customProgramCacheKey=_=>'fkite1'+f+q;return m},
mk=(a,b,f)=>{let G=new T.PlaneGeometry(1,1,a,b),{position:P,uv:V}=G.attributes;for(let i=0;i<P.count;i++)P.setXYZ(i,...f(V.getX(i),V.getY(i)));G.computeVertexNormals();return G},
tb=(a,R,i,n,ref=[.1,1,.1])=>{let K=new T.CatmullRomCurve3(a.map(v=>v.isVector3?v:V3(...v)));return mk(i,n,(u,v)=>{let o=K.getPoint(v),t=K.getTangent(v),m=V3(...ref).cross(t).normalize();o.addScaledVector(m,-cos(u*N)*R).addScaledVector(t.cross(m),sin(u*N)*R);return[o.x,o.y,o.z]})},
A=(l,m)=>{let o=new T.Mesh(l.length>1?c.lib.mergeGeometries(l):l[0],m);o.castShadow=!m.transparent;o.frustumCulled=false;g.add(o)};
if(p.part==2){
let lp=(x,y,z,a,b)=>[...Array(25)].map((_,n)=>[x+a*sin(n*N/24),y+.02*sin(n*N/24+1),z+b*cos(n*N/24)]),
S=(R,i)=>[tb([[6.5,5.6,15.95],[6.5,3.65,13.1],[6.5,1.7,10.35]],R,i,20,[1,0,0]),tb([[6.4,1.62,10.3],[4.6,.1,7.4],[2.1,-.1,3],[.2,1,.2]],R,i,60),tb([[6.6,1.62,10.35],[10.5,-.2,13],[15.8,-.3,17.3],[19.8,1,19.85]],R,i,70),tb(lp(0,1,0,.3,.24),R,i,40),tb(lp(20,1,20,.27,.24),R,i,40)],
PU='float pu=pow(.5+.5*sin(e*2.4-w.y*12.56),8.);',SW='{float k=Sm(1.2,-.3,position.y);transformed.y+=k*.12*sin(e*1.7+position.x*.6);transformed.x+=k*.1*sin(e*1.3+position.z*.7);}';
A(S(.016,6),X(PU+'D=vec3(.8,.2,.28);E=vec3(1.,.14,.27)*2.+vec3(1.,.6,.66)*1.2*pu;',{},SW));
A(S(.075,8),X(PU+'float fa=abs(dot(normalize(vNormal),normalize(vViewPosition)));D=vec3(0.);E=vec3(1.,.12,.25)*(1.1+.6*pu);diffuseColor.a=.6*fa*fa*fa;',{transparent:true,depthWrite:false,side:0,blending:2,roughness:1,envMapIntensity:0},SW))
}else{
let U=V3(.16,.93,.33).normalize(),R=V3(.98,-.13,-.12).normalize(),n=R.clone().cross(U),k0=1.2,kp=(a,b,o=0)=>V3().addScaledVector(R,.46*k0*a).addScaledVector(U,.62*k0*b).addScaledVector(n,o),SW='transformed.z+=.03*sin(e*6.+position.y*5.+position.x*4.);transformed.x+=.05*sin(e*1.4);transformed.y+=.07*sin(e*1.1);',
WD=X('D=vec3(.80,.62,.38)*(.75+.4*vn(vec2(w.x*9.,w.y*40.)));E=D*.35;',{},SW);
A([mk(14,14,(u,v)=>kp(u-v,u+v-1,-.08*sin(u*PI)*sin(v*PI)).toArray())],X('float a=min(abs(w.x-w.y),abs(w.x+w.y-1.));vec2 b=min(w,1.-w);float ed=Sm(.035,.022,min(b.x,b.y)),n=vn(w*9.+20.),nr=Sm(12.,4.,length(vViewPosition));D=vec3(.82,.025,.015)*(1.-.5*ed);E=vec3(1.,.055,.02)*(.62+.5*n)*(1.+.2*nr*sin(w.x*500.)*sin(w.y*500.))*(1.-.6*ed)*(1.-.55*Sm(.024,.008,a))+vec3(1.,.36,.06)*.6*Sm(.7,0.,length(w-vec2(.62,.68)));',{},SW));
A([tb([kp(0,-1.03),kp(0,0,.03),kp(0,1.03)],.014,7,6,[1,0,0]),tb([kp(-1.03,0),kp(0,0,.03),kp(1.03,0)],.014,7,6)],WD);
let b=kp(0,-1),TK=new T.CatmullRomCurve3([[0,0,0],[.15,-.3,-.45],[-.1,-.35,-1.1],[.2,-.6,-1.8],[-.05,-.6,-2.5],[.15,-.85,-3.1]].map(a=>V3(...a).add(b))),l=[];
for(let q of[0,1.6])l.push(mk(1,60,(u,v)=>{let o=TK.getPoint(v),a=v*9+q,W=(u-.5)*(.075-.02*v);return[o.x+W*cos(a),o.y+W*sin(a),o.z]}));
for(let i=1;i<9;i++){let o=TK.getPoint(i/9);for(let s of[-1,1])l.push(mk(8,5,(u,v)=>{let H=v*PI,a=u*N;return[o.x+s*.085+.09*cos(H),o.y+s*.025+.045*sin(H)*sin(a),o.z+.02*sin(H)*cos(a)]}))}
A(l,X('D=vec3(.95,.92,.86)*(.8+.25*vn(w*vec2(6.,30.)));E=D*vec3(1.,.86,.68)*.4;',{},SW+'{float k=Sm(-.1,-2.,position.z);transformed.y+=k*.16*sin(e*5.+position.z*4.);transformed.x+=k*.13*sin(e*4.1+position.z*3.4);}'))}
g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}