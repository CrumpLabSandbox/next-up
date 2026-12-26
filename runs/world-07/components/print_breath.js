// breathing light for print_wall, same position and rotation: rich gold welling from the old pair of handprints at (+-0.48,1.42) with fine glowing veins in the slate, brightening and dimming over 5 s; one amber light in front of the prints; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},
h='#define Sm smoothstep'+NL+`uniform float e;varying vec2 w;
float hs(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float HA(vec2 p,float s){p/=s;float d=(length((p+vec2(0.,.012))/vec2(.046,.054))-1.)*.046;for(int i=0;i<4;i++){float k=float(i)-1.5,a=k*.15;vec2 b=vec2(k*.0235,.028);d=min(d,sg(p,b,b+vec2(sin(a),cos(a))*(.080-.011*abs(k+.4)))-.0105);}d=min(d,sg(p,vec2(-.026,-.024),vec2(-.078,.026))-.0125);return d*s;}
`,
m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:204,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
m.onBeforeCompile=s=>{s.uniforms.e=e;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=position.xy;');s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+`{float B=.5-.5*cos(e*1.25664),M=Sm(4.1,3.2,abs(w.x))*Sm(.66,.95,w.y)*Sm(2.28,1.95,w.y);
vec2 q=w-vec2(0.,1.42);float d=HA(vec2(abs(q.x)-.48,q.y),1.6),i=Sm(.004,-.004,d),o=max(d,0.),n=vn(w*2.3+40.)*.65+vn(w*5.7+70.)*.35;
float I=i*(.75+.95*Sm(-.030,0.,d))+(1.-i)*(.70*exp(-o*15.)+.17*exp(-o*2.8)*(.6+.8*n));
I+=(1.-i)*Sm(.022,.002,abs(n-.5))*.50*exp(-o*3.4);
vec3 k=mix(vec3(1.,.42,.06),vec3(1.,.70,.24),i*Sm(-.03,0.,d));
diffuseColor=vec4(k*I*(.46+.60*B)*M,mix(1.,.84+.16*B,M));}`)};m.customProgramCacheKey=_=>'printbreath2';
let G=new T.PlaneGeometry(8.4,1.7,40,1).translate(0,1.47,0),P=G.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i);P.setZ(i,.02*x*x+.008)}
let o=new T.Mesh(G,m);o.renderOrder=1;g.add(o);
let l=new T.PointLight('#ffa03c',2,5.5,1.7);l.position.set(0,1.5,.36);g.add(l);
g.u=t=>{e.value=t;l.intensity=1.4+2*(.5-.5*Math.cos(t*1.25664))};g.u(0);return g}export function update(o,t){o.u&&o.u(t)}