// one thin crisp glowing rose-apricot line exactly on the eastern horizon, full from compass 30 to 150 with long feathered ends (starts to show at compass 14, so it is in the right third of a north-facing view), soft halo, and a dimmer second thread just beneath it as its reflection on the wet stone; follows the camera, hidden by anything nearer than 60 m; steady; entity at the world origin, unrotated; no params
export function build(T,p,c){let g=new T.Group,NL=String.fromCharCode(10),h=`#define Sm smoothstep
varying vec3 wp;
`,m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false,side:2});
m.onBeforeCompile=s=>{s.vertexShader=h+s.vertexShader.replace('#include <begin_vertex>','$&'+NL+'{float a=1.5708+(uv.x-.5)*2.75,l=(uv.y-.5)*.26;transformed=cameraPosition+60.*vec3(sin(a),tan(l),-cos(a));wp=transformed;}');
s.fragmentShader=h+s.fragmentShader.replace('#include <color_fragment>','$&'+NL+`{vec3 d=normalize(wp-cameraPosition);float el=asin(clamp(d.y,-1.,1.))*57.3,px=fwidth(el),of=acos(clamp(normalize(d.xz).x,-1.,1.))*57.3,F=Sm(76.,58.,of),
s=max(.085,px*1.05),gp=max(.42,px*4.2),a=(el-.02)/s,b=(el+gp)/(s*.8),L=exp(-a*a),M=exp(-b*b)*.55,H=.34*exp(-abs(el)/.55)+.15*exp(-abs(el)/1.9);
diffuseColor=vec4(vec3(1.,.38,.23)*(1.+.45*L),clamp(L+M+H,0.,1.)*F*Sm(7.,3.5,abs(el)));}`)};m.customProgramCacheKey=_=>'dawnline2';
let o=new T.Mesh(new T.PlaneGeometry(1,1,140,6),m);o.frustumCulled=false;o.renderOrder=2;g.add(o);return g}