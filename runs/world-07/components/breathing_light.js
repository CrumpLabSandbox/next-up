// the distant amber light, origin at its centre: small steady ember, an upright soft-edged almond 1.6 x 0.6 m of deep orange with a honey-gold heart (kept a few pixels large far away) and a warm halo about 5 m across, camera-facing; brightens and dims over 5 s in step with black_stone_plain and never goes dark; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),e={value:0},m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:2,fog:false,side:2});
m.onBeforeCompile=s=>{s.uniforms.e=e;let h='uniform float e;varying vec2 w;varying float ps;'+NL;s.vertexShader=h+s.vertexShader.replace('void main() {','$&w=uv;').replace('#include <begin_vertex>',`$&
float V=distance(modelMatrix[3].xyz,cameraPosition);ps=V*.0021;transformed=(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(0.,1.,0.)*position.y)*14.;`);
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>',`$&
{vec2 q=(w-.5)*14.;float b=.5-.5*cos(e*1.25664),B=.62+.38*b,hx=max(.30,ps*1.4),hy=max(.80,ps*2.8),l=length(q);
q.x+=.025*sin(q.y*3.+e*.8);float y=q.y/hy,x=abs(q.x)/(hx*max(.03,1.-y*y)),co=smoothstep(1.2,.45,x)*smoothstep(1.02,.80,abs(y));vec2 z=q/vec2(hx*.6,hy*.55);float ht=exp(-dot(z,z));
vec3 C=mix(vec3(1.,.21,.030),vec3(1.,.60,.19),ht)*co*(1.0+1.7*ht)*B+vec3(1.,.26,.05)*B*(.55*exp(-l*1.35)+.10*exp(-l*.55))*smoothstep(6.8,3.,l);
diffuseColor=vec4(C,1.);}`)};m.customProgramCacheKey=_=>'amberfar3';
let o=new T.Mesh(new T.PlaneGeometry(1,1),m);o.frustumCulled=false;o.renderOrder=5;g.add(o);g.u=t=>{e.value=t};return g}export function update(o,t){o.u&&o.u(t)}